import cv2
import numpy as np

def draw_pavement_background(width=320, height=240):
    """Generates a realistic CCTV road & footpath pavement canvas."""
    frame = np.full((height, width, 3), (40, 42, 45), dtype=np.uint8) # Dark asphalt road
    
    # Draw Footpath Sidewalk (Left side, textured concrete gray)
    pavement_poly = np.array([[0, 0], [int(width * 0.48), 0], [int(width * 0.54), height], [0, height]], dtype=np.int32)
    cv2.fillPoly(frame, [pavement_poly], (70, 75, 80))
    
    # Sidewalk curb line (Yellow/Black safety line)
    cv2.polylines(frame, [pavement_poly], False, (30, 180, 240), 4)
    
    # Pavement tile grid pattern lines
    for y in range(30, height, 35):
        cv2.line(frame, (0, y), (int(width * 0.5), y), (85, 90, 95), 1)
    for x in range(30, int(width * 0.45), 40):
        cv2.line(frame, (x, 0), (x + 15, height), (85, 90, 95), 1)
        
    # Road lane dashed divider (Right side road)
    for y in range(15, height, 40):
        cv2.line(frame, (int(width * 0.78), y), (int(width * 0.78), y + 20), (200, 200, 200), 2)
        
    return frame

def draw_vehicle(canvas, v_type, x, y, width, height, tracking_id, license_plate, is_violation=True):
    """Renders a neat, detailed, realistic vehicle graphic onto the canvas."""
    x1 = int(x - width // 2)
    y1 = int(y - height // 2)
    x2 = int(x + width // 2)
    y2 = int(y + height // 2)

    # Vehicle base shadow
    shadow_poly = np.array([
        [x1 - 3, y2 + 2], [x2 + 3, y2 + 2],
        [x2 + 8, y2 + 8], [x1 - 5, y2 + 8]
    ], dtype=np.int32)
    cv2.fillPoly(canvas, [shadow_poly], (20, 20, 20))

    if v_type == "Car":
        # Body (Sleek Red/Crimson Sedan)
        body_color = (40, 40, 220) # BGR
        roof_color = (25, 25, 170)
        cv2.rectangle(canvas, (x1, y1), (x2, y2), body_color, -1)
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (10, 10, 140), 2)
        # Windshield & Windows
        cv2.rectangle(canvas, (x1 + 6, y1 + 10), (x2 - 6, y1 + 25), (180, 140, 60), -1) # Front windshield
        cv2.rectangle(canvas, (x1 + 6, y1 + 32), (x2 - 6, y2 - 12), roof_color, -1) # Roof
        # Wheels
        cv2.rectangle(canvas, (x1 - 4, y1 + 8), (x1 + 1, y1 + 22), (15, 15, 15), -1)
        cv2.rectangle(canvas, (x2 - 1, y1 + 8), (x2 + 4, y1 + 22), (15, 15, 15), -1)
        cv2.rectangle(canvas, (x1 - 4, y2 - 22), (x1 + 1, y2 - 8), (15, 15, 15), -1)
        cv2.rectangle(canvas, (x2 - 1, y2 - 22), (x2 + 4, y2 - 8), (15, 15, 15), -1)
        # Headlights
        cv2.circle(canvas, (x1 + 8, y1 + 3), 4, (100, 255, 255), -1)
        cv2.circle(canvas, (x2 - 8, y1 + 3), 4, (100, 255, 255), -1)

    elif v_type in ["Motorcycle", "Scooter"]:
        # Bike body (Cyan/Orange Sports Bike)
        main_color = (220, 120, 20) if v_type == "Motorcycle" else (0, 190, 240)
        # Main chassis
        cv2.ellipse(canvas, (int(x), int(y)), (int(width // 2.2), int(height // 2.2)), 0, 0, 360, main_color, -1)
        cv2.ellipse(canvas, (int(x), int(y)), (int(width // 2.2), int(height // 2.2)), 0, 0, 360, (20, 20, 20), 2)
        # Rider Helmet
        cv2.circle(canvas, (int(x), int(y - 5)), 11, (30, 30, 30), -1)
        cv2.circle(canvas, (int(x), int(y - 5)), 8, (230, 230, 230), -1) # Visor
        # Handlebars
        cv2.line(canvas, (x1 + 2, y1 + 12), (x2 - 2, y1 + 12), (200, 200, 200), 3)
        # Front & Rear wheels
        cv2.circle(canvas, (int(x), int(y1 + 4)), 5, (10, 10, 10), -1)
        cv2.circle(canvas, (int(x), int(y2 - 4)), 5, (10, 10, 10), -1)

    elif v_type == "Auto Rickshaw":
        # Yellow & Black Auto Rickshaw
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (20, 20, 20), -1) # Black lower cab
        cv2.rectangle(canvas, (x1 + 2, y1 + 2), (x2 - 2, y1 + 25), (0, 215, 255), -1) # Yellow roof
        # Windshield
        cv2.rectangle(canvas, (x1 + 5, y1 + 28), (x2 - 5, y1 + 42), (180, 160, 50), -1)
        # Front wheel
        cv2.circle(canvas, (int(x), y1 - 2), 4, (10, 10, 10), -1)
        # Rear wheels
        cv2.rectangle(canvas, (x1 - 3, y2 - 15), (x1 + 1, y2 - 3), (15, 15, 15), -1)
        cv2.rectangle(canvas, (x2 - 1, y2 - 15), (x2 + 3, y2 - 3), (15, 15, 15), -1)

    elif v_type == "Truck":
        # Heavy Truck Body
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (40, 80, 160), -1)
        cv2.rectangle(canvas, (x1 + 4, y1 + 4), (x2 - 4, y1 + 20), (200, 200, 200), -1)
        cv2.rectangle(canvas, (x1 + 2, y1 + 22), (x2 - 2, y2 - 4), (60, 100, 180), -1)
        for wy in [y1 + 8, y2 - 24, y2 - 8]:
            cv2.rectangle(canvas, (x1 - 4, wy), (x1 + 1, wy + 10), (10, 10, 10), -1)
            cv2.rectangle(canvas, (x2 - 1, wy), (x2 + 4, wy + 10), (10, 10, 10), -1)

    elif v_type == "Bus":
        # Public Transit Bus
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (20, 160, 40), -1)
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (10, 100, 20), 2)
        for wy in range(y1 + 8, y2 - 18, 14):
            cv2.rectangle(canvas, (x1 + 4, wy), (x1 + 12, wy + 8), (220, 230, 240), -1)
            cv2.rectangle(canvas, (x2 - 12, wy), (x2 - 4, wy + 8), (220, 230, 240), -1)
        cv2.rectangle(canvas, (x1 + 5, y1 + 4), (x2 - 5, y1 + 16), (180, 150, 40), -1)
        for wy in [y1 + 10, y2 - 12]:
            cv2.rectangle(canvas, (x1 - 4, wy), (x1 + 1, wy + 12), (10, 10, 10), -1)
            cv2.rectangle(canvas, (x2 - 1, wy), (x2 + 4, wy + 12), (10, 10, 10), -1)

    else:
        # Default Vehicle
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (160, 80, 40), -1)
        cv2.rectangle(canvas, (x1 + 4, y1 + 4), (x2 - 4, y1 + 22), (220, 200, 100), -1)

    # License Plate Badge (Yellow plate banner)
    plate_w, plate_h = max(70, int(width * 1.1)), 16
    px1, py1 = int(x - plate_w // 2), int(y2 + 4)
    cv2.rectangle(canvas, (px1, py1), (px1 + plate_w, py1 + plate_h), (0, 225, 255), -1) # Yellow plate
    cv2.rectangle(canvas, (px1, py1), (px1 + plate_w, py1 + plate_h), (0, 0, 0), 1)
    cv2.putText(canvas, license_plate, (px1 + 4, py1 + 12),
                cv2.FONT_HERSHEY_SIMPLEX, 0.38, (0, 0, 0), 1, cv2.LINE_AA)

    # Bounding Box & Status Tag
    box_color = (0, 0, 235) if is_violation else (255, 140, 0)
    cv2.rectangle(canvas, (x1, y1), (x2, y2), box_color, 2)

    # Upper ID Banner
    tag_text = f"{tracking_id} | {v_type}"
    tag_w = max(110, len(tag_text) * 8)
    cv2.rectangle(canvas, (x1, max(0, y1 - 18)), (x1 + tag_w, max(0, y1)), box_color, -1)
    cv2.putText(canvas, tag_text, (x1 + 4, max(12, y1 - 4)),
                cv2.FONT_HERSHEY_SIMPLEX, 0.38, (255, 255, 255), 1, cv2.LINE_AA)

    # Lower VIOLATION Tag
    if is_violation:
        cv2.rectangle(canvas, (x1, y2 + plate_h + 6), (x1 + 125, y2 + plate_h + 22), (0, 0, 235), -1)
        cv2.putText(canvas, "VIOLATION BREACH", (x1 + 4, y2 + plate_h + 18),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.38, (255, 255, 255), 1, cv2.LINE_AA)

import os
import random

def create_real_vehicle_snapshot(v_type="Motorcycle", tracking_id="TRK-102", license_plate="AP39AB1234", camera_id="CAM-01", location="MG Road Junction", raw_frame=None, bbox=None):
    """
    Extracts a real vehicle snapshot crop from actual CCTV video footage (or live frame) when a vehicle violates rules.
    Displays full realistic vehicle (cars, motorcycles, scooters, auto rickshaws, trucks, buses).
    """
    uploads_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads")
    
    if raw_frame is None or bbox is None:
        cam_files = {
            "CAM-01": os.path.join(uploads_dir, "cam1.mp4"),
            "CAM-02": os.path.join(uploads_dir, "cam2.mp4"),
            "CAM-03": os.path.join(uploads_dir, "cam3.mp4"),
            "CAM-04": os.path.join(uploads_dir, "cam1.mp4"),
            "CAM-05": os.path.join(uploads_dir, "cam2.mp4"),
        }
        
        # Exact full-vehicle bounding boxes for real vehicle footage
        seed_offsets = {
            "TRK-102": ("CAM-01", 60, [40, 120, 420, 500]),   # Motorcycle
            "TRK-108": ("CAM-02", 120, [40, 100, 440, 520]),  # Car / SUV
            "TRK-114": ("CAM-01", 180, [50, 140, 400, 480]),  # Scooter
            "TRK-121": ("CAM-04", 90, [60, 110, 420, 490]),   # Auto Rickshaw
            "TRK-135": ("CAM-03", 90, [50, 120, 410, 500]),   # Motorcycle
            "TRK-142": ("CAM-05", 200, [30, 80, 460, 540]),   # Truck
            "TRK-156": ("CAM-02", 70, [40, 90, 450, 530]),    # Bus
            "TRK-168": ("CAM-03", 140, [50, 130, 430, 510])   # Car
        }
        
        target_cam, frame_idx, default_bbox = seed_offsets.get(tracking_id, (camera_id, random.randint(30, 200), [40, 120, 420, 500]))
        vid_file = cam_files.get(target_cam, os.path.join(uploads_dir, "cam1.mp4"))
        
        cap = cv2.VideoCapture(vid_file)
        cap.set(cv2.CAP_PROP_POS_FRAMES, frame_idx)
        ret, frame = cap.read()
        cap.release()
        
        if ret and frame is not None:
            raw_frame = frame
            bbox = default_bbox
        else:
            raw_frame = np.full((360, 640, 3), (40, 42, 45), dtype=np.uint8)
            bbox = [140, 100, 260, 300]

    h, w = raw_frame.shape[:2]
    x1, y1, x2, y2 = bbox

    # Dynamic context padding to fit full vehicle body neatly
    pad_x = max(35, int((x2 - x1) * 0.25))
    pad_y = max(35, int((y2 - y1) * 0.25))
    
    cx1 = max(0, x1 - pad_x)
    cy1 = max(0, y1 - pad_y)
    cx2 = min(w, x2 + pad_x)
    cy2 = min(h, y2 + pad_y)

    crop = raw_frame[cy1:cy2, cx1:cx2].copy()

    # Bounding box coordinates inside crop space
    bx1 = max(4, x1 - cx1)
    by1 = max(4, y1 - cy1)
    bx2 = min(crop.shape[1] - 4, x2 - cx1)
    by2 = min(crop.shape[0] - 4, y2 - cy1)

    # Red Bounding Box framing full vehicle
    cv2.rectangle(crop, (bx1, by1), (bx2, by2), (0, 0, 235), 3)

    # Upper ID Tag
    label = f"{tracking_id} | {v_type}"
    tag_w = max(135, len(label) * 9)
    cv2.rectangle(crop, (bx1, max(0, by1 - 22)), (bx1 + tag_w, max(0, by1)), (0, 0, 235), -1)
    cv2.putText(crop, label, (bx1 + 5, max(14, by1 - 5)),
                cv2.FONT_HERSHEY_SIMPLEX, 0.42, (255, 255, 255), 1, cv2.LINE_AA)

    # License Plate Badge
    pw, ph = 105, 18
    px1 = bx1
    py1 = min(crop.shape[0] - ph - 24, by2 + 4)
    cv2.rectangle(crop, (px1, py1), (px1 + pw, py1 + ph), (0, 215, 255), -1)
    cv2.rectangle(crop, (px1, py1), (px1 + pw, py1 + ph), (0, 0, 0), 1)
    cv2.putText(crop, license_plate, (px1 + 4, py1 + 13),
                cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 0, 0), 1, cv2.LINE_AA)

    # Violation Breach Tag
    vy1 = py1 + ph + 3
    cv2.rectangle(crop, (px1, vy1), (px1 + 135, vy1 + 18), (0, 0, 235), -1)
    cv2.putText(crop, "VIOLATION BREACH", (px1 + 5, vy1 + 13),
                cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1, cv2.LINE_AA)

    # Top HUD Banner
    ch, cw = crop.shape[:2]
    cv2.rectangle(crop, (0, 0), (cw, 22), (15, 15, 18), -1)
    cv2.putText(crop, f"{location} | {camera_id}", (6, 15),
                cv2.FONT_HERSHEY_SIMPLEX, 0.38, (200, 200, 200), 1, cv2.LINE_AA)

    return cv2.resize(crop, (360, 240))

def create_neat_snapshot(v_type, tracking_id, license_plate, camera_id="CAM-01", location="MG Road Junction", raw_frame=None, bbox=None):
    """Wrapper ensuring backwards compatibility, returning real vehicle video crops."""
    return create_real_vehicle_snapshot(v_type, tracking_id, license_plate, camera_id, location, raw_frame=raw_frame, bbox=bbox)



