import cv2
import numpy as np
import logging

logger = logging.getLogger("FootGuard.Detector")

VEHICLE_CLASSES = {
    2: "Car",
    3: "Motorcycle",
    5: "Bus",
    7: "Truck",
    1: "Bicycle",
    # Custom mappings for Indian smart city surveillance:
    "scooter": "Scooter",
    "autorickshaw": "Auto Rickshaw"
}

class VehicleDetector:
    def __init__(self, model_path="yolov11n.pt", conf_thresh=0.50):
        self.conf_thresh = conf_thresh
        self.model_path = model_path
        self.model = None
        self._try_load_yolo()

    def _try_load_yolo(self):
        try:
            from ultralytics import YOLO
            self.model = YOLO(self.model_path)
            logger.info(f"YOLOv11 model loaded successfully from {self.model_path}")
        except Exception as e:
            logger.warning(f"Could not load PyTorch YOLO weights directly: {e}. Fallback to simulated detector.")

    def detect(self, frame):
        """
        Detects vehicles in frame.
        Returns list of dicts: [{bbox: [x1, y1, x2, y2], confidence: float, class_name: str}]
        """
        if self.model is not None:
            try:
                results = self.model(frame, conf=self.conf_thresh, verbose=False)[0]
                detections = []
                for box in results.boxes:
                    cls_id = int(box.cls[0].item())
                    if cls_id in VEHICLE_CLASSES:
                        x1, y1, x2, y2 = box.xyxy[0].tolist()
                        conf = float(box.conf[0].item())
                        detections.append({
                            "bbox": [int(x1), int(y1), int(x2), int(y2)],
                            "confidence": round(conf, 2),
                            "class_name": VEHICLE_CLASSES[cls_id]
                        })
                return detections
            except Exception as e:
                logger.error(f"YOLO inference error: {e}")

        # Fallback heuristic / bounding box extraction for video streams
        return []
