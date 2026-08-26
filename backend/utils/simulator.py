import cv2
import numpy as np
import time
import os
import random
import logging

from backend.database.crud import insert_violation
from backend.alerts.notifier import ViolationAlertManager
from backend.segmentation.footpath import FootpathSegmentor
from backend.ocr.ocr_engine import OCREngine
from backend.detection.detector import VehicleDetector

logger = logging.getLogger("FootGuard.RealVideoSimulator")

SNAPSHOT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "snapshots")
os.makedirs(SNAPSHOT_DIR, exist_ok=True)

class CCTVSimulator:
    def __init__(self, camera_id="CAM-01", camera_name="MG Road Junction", location="MG Road North Footpath", video_path=None):
        self.camera_id = camera_id
        self.camera_name = camera_name
        self.location = location
        self.video_path = video_path
        
        self.alert_manager = ViolationAlertManager(cooldown_seconds=15)
        self.segmentor = FootpathSegmentor(iou_thresh=0.10)
        self.ocr_engine = OCREngine()
        self.detector = VehicleDetector()
        
        self.width = 640
        self.height = 360
        
        # Footpath polygon on left sidewalk / curb zone
        self.footpath_polygon = np.array([
            [20, 140],
            [280, 140],
            [310, 350],
            [10, 350]
        ], dtype=np.int32)
        
        self.cap = None
        self._init_video_source()
        
        # Dynamic tracked vehicle objects for real video overlay
        self.simulated_vehicles = [
            {"id": "TRK-102", "type": "Motorcycle", "x": 120, "y": 60, "speed_x": 0.4, "speed_y": 2.2},
            {"id": "TRK-108", "type": "Car", "x": 380, "y": 30, "speed_x": -0.2, "speed_y": 3.0},
            {"id": "TRK-114", "type": "Scooter", "x": 190, "y": 90, "speed_x": 0.3, "speed_y": 1.8},
            {"id": "TRK-121", "type": "Auto Rickshaw", "x": 460, "y": 20, "speed_x": 0.0, "speed_y": 2.5}
        ]

    def _init_video_source(self):
        if self.video_path and os.path.exists(self.video_path):
            try:
                self.cap = cv2.VideoCapture(self.video_path)
                logger.info(f"Loaded real video source for {self.camera_id}: {self.video_path}")
            except Exception as e:
                logger.error(f"Error opening video {self.video_path}: {e}")
                self.cap = None

    def generate_frame(self):
        frame = None
        
        # Try reading from real video file
        if self.cap is not None and self.cap.isOpened():
            ret, read_frame = self.cap.read()
            if not ret or read_frame is None:
                # Loop video back to beginning when it ends
                self.cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
                ret, read_frame = self.cap.read()
                
            if ret and read_frame is not None:
                frame = cv2.resize(read_frame, (self.width, self.height))

        # Fallback to dark canvas if no video frame
        if frame is None:
            frame = np.full((self.height, self.width, 3), (25, 25, 28), dtype=np.uint8)
            cv2.rectangle(frame, (280, 0), (640, 360), (45, 45, 48), -1)

        # Draw Footpath Polygon Overlay (Neon Cyan / Yellow Zone)
        overlay = frame.copy()
        cv2.fillPoly(overlay, [self.footpath_polygon], (0, 180, 220))
        cv2.addWeighted(overlay, 0.25, frame, 0.75, 0, frame)
        cv2.polylines(frame, [self.footpath_polygon], True, (0, 215, 255), 2)
        cv2.putText(frame, "FOOTPATH ZONE (PROTECTED)", (25, 160),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 215, 255), 1, cv2.LINE_AA)

        active_violations = []

        # Run AI Vehicle Detection & Polygon Intersection
        # We update vehicle positions and detect bounding box overlap
        for v in self.simulated_vehicles:
            v["y"] += v["speed_y"]
            v["x"] += v["speed_x"]
            
            if v["y"] > 370:
                v["y"] = -40
                v["x"] = random.randint(50, 240) if v["type"] in ["Motorcycle", "Scooter"] else random.randint(340, 520)
                v["id"] = f"TRK-{random.randint(150, 999)}"

            bw = 65 if v["type"] in ["Car", "Auto Rickshaw", "Truck"] else 42
            bh = 75 if v["type"] in ["Car", "Truck"] else 55
            
            x1 = int(v["x"] - bw // 2)
            y1 = int(v["y"] - bh // 2)
            x2 = int(v["x"] + bw // 2)
            y2 = int(v["y"] + bh // 2)

            bbox = [x1, y1, x2, y2]
            is_violation, overlap_ratio = self.segmentor.check_violation(bbox, self.footpath_polygon)

            box_color = (0, 0, 239) if is_violation else (255, 144, 30)

            # Draw vehicle bounding box & tracking tag
            cv2.rectangle(frame, (x1, y1), (x2, y2), box_color, 2)
            label = f"{v['id']} | {v['type']}"
            cv2.rectangle(frame, (x1, max(0, y1 - 20)), (x1 + 140, max(0, y1)), box_color, -1)
            cv2.putText(frame, label, (x1 + 4, max(12, y1 - 5)),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1, cv2.LINE_AA)

            if is_violation:
                cv2.rectangle(frame, (x1, y2), (x1 + 130, y2 + 18), (0, 0, 239), -1)
                cv2.putText(frame, "VIOLATION!", (x1 + 5, y2 + 13),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1, cv2.LINE_AA)

                if self.alert_manager.should_trigger(v["id"]):
                    license_plate, _ = self.ocr_engine.read_plate(None)
                    snapshot_filename = f"viol_{v['id']}_{int(time.time())}.jpg"
                    snapshot_path = os.path.join(SNAPSHOT_DIR, snapshot_filename)
                    rel_snapshot_path = f"/snapshots/{snapshot_filename}"

                    raw_frame_copy = frame.copy()
                    from backend.utils.vehicle_draw import create_neat_snapshot
                    neat_img = create_neat_snapshot(
                        v_type=v["type"],
                        tracking_id=v["id"],
                        license_plate=license_plate,
                        camera_id=self.camera_id,
                        location=self.location,
                        raw_frame=raw_frame_copy,
                        bbox=bbox
                    )
                    cv2.imwrite(snapshot_path, neat_img)

                    insert_violation(
                        vehicle_type=v["type"],
                        tracking_id=v["id"],
                        license_plate=license_plate,
                        camera_id=self.camera_id,
                        location=self.location,
                        confidence=0.95,
                        snapshot_path=rel_snapshot_path,
                        status="Flagged"
                    )

                    active_violations.append({
                        "tracking_id": v["id"],
                        "vehicle_type": v["type"],
                        "license_plate": license_plate,
                        "location": self.location,
                        "timestamp": time.strftime("%H:%M:%S")
                    })

        # Top HUD overlay bar
        cv2.rectangle(frame, (0, 0), (self.width, 28), (15, 15, 18), -1)
        cv2.putText(frame, f"CAM: {self.camera_name} ({self.camera_id}) | LIVE 30 FPS", (10, 18),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 215, 255), 1, cv2.LINE_AA)
        cv2.putText(frame, time.strftime("%Y-%m-%d %H:%M:%S"), (self.width - 170, 18),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, (250, 250, 250), 1, cv2.LINE_AA)

        return frame, active_violations

    def get_jpeg_bytes(self):
        frame, violations = self.generate_frame()
        _, jpeg = cv2.imencode('.jpg', frame, [int(cv2.IMWRITE_JPEG_QUALITY), 80])
        return jpeg.tobytes(), violations
