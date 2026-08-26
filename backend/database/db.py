import sqlite3
import os
import cv2
from datetime import datetime
from backend.utils.vehicle_draw import create_neat_snapshot

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "footguard.db")
SNAPSHOT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "snapshots")

os.makedirs(SNAPSHOT_DIR, exist_ok=True)

def get_db_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def generate_sample_snapshots():
    """Generates clean, neat, high-quality sample snapshots for initial/reset seed records."""
    samples = [
        ("sample1.jpg", "Motorcycle", "TRK-102", "AP39AB1234", "CAM-01", "MG Road Junction"),
        ("sample2.jpg", "Car", "TRK-108", "AP07CD5678", "CAM-02", "City Center Boulevard"),
        ("sample3.jpg", "Scooter", "TRK-114", "AP39EF9012", "CAM-01", "MG Road Junction"),
        ("sample4.jpg", "Auto Rickshaw", "TRK-121", "AP16ZX4321", "CAM-04", "Market Road Express"),
        ("sample5.jpg", "Motorcycle", "TRK-135", "KA05MN8899", "CAM-03", "Park Street Crossing"),
        ("sample6.jpg", "Truck", "TRK-142", "MH12PQ3456", "CAM-05", "Station Road Plaza"),
        ("sample7.jpg", "Bus", "TRK-156", "DL01XY7890", "CAM-02", "City Center Boulevard"),
        ("sample8.jpg", "Car", "TRK-168", "TN09RS2468", "CAM-03", "Park Street Crossing")
    ]
    for filename, v_type, trk_id, plate, cam_id, loc in samples:
        file_path = os.path.join(SNAPSHOT_DIR, filename)
        img = create_neat_snapshot(v_type, trk_id, plate, cam_id, loc)
        cv2.imwrite(file_path, img)

def clear_snapshot_files():
    """Removes all files inside the snapshots directory."""
    if os.path.exists(SNAPSHOT_DIR):
        for f in os.listdir(SNAPSHOT_DIR):
            file_path = os.path.join(SNAPSHOT_DIR, f)
            if os.path.isfile(file_path):
                try:
                    os.remove(file_path)
                except Exception:
                    pass

def reset_storage():
    """Clears all stored violations and snapshots, then re-seeds clean fresh storage."""
    clear_snapshot_files()
    generate_sample_snapshots()

    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute("DELETE FROM violations")
    cursor.execute("UPDATE cameras SET violations_count = 0")
    
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    sample_violations = [
        (now_str, "Motorcycle", "TRK-102", "AP39AB1234", "CAM-01", "MG Road Junction", 0.96, "/snapshots/sample1.jpg", "Flagged"),
        (now_str, "Car", "TRK-108", "AP07CD5678", "CAM-02", "City Center Boulevard", 0.93, "/snapshots/sample2.jpg", "Flagged"),
        (now_str, "Scooter", "TRK-114", "AP39EF9012", "CAM-01", "MG Road Junction", 0.89, "/snapshots/sample3.jpg", "Verified"),
        (now_str, "Auto Rickshaw", "TRK-121", "AP16ZX4321", "CAM-04", "Market Road Express", 0.97, "/snapshots/sample4.jpg", "Flagged"),
        (now_str, "Motorcycle", "TRK-135", "KA05MN8899", "CAM-03", "Park Street Crossing", 0.94, "/snapshots/sample5.jpg", "Verified"),
        (now_str, "Truck", "TRK-142", "MH12PQ3456", "CAM-05", "Station Road Plaza", 0.98, "/snapshots/sample6.jpg", "Flagged"),
        (now_str, "Bus", "TRK-156", "DL01XY7890", "CAM-02", "City Center Boulevard", 0.95, "/snapshots/sample7.jpg", "Flagged"),
        (now_str, "Car", "TRK-168", "TN09RS2468", "CAM-03", "Park Street Crossing", 0.91, "/snapshots/sample8.jpg", "Flagged")
    ]
    cursor.executemany("""
        INSERT INTO violations 
        (timestamp, vehicle_type, vehicle_tracking_id, license_plate, camera_id, location, confidence_score, snapshot_path, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, sample_violations)

    cursor.execute("""
        UPDATE cameras
        SET violations_count = (
            SELECT COUNT(*) FROM violations WHERE violations.camera_id = cameras.id
        )
    """)

    conn.commit()
    conn.close()

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Violations table matching specification
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS violations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            vehicle_type TEXT NOT NULL,
            vehicle_tracking_id TEXT NOT NULL,
            license_plate TEXT DEFAULT 'UNKNOWN',
            camera_id TEXT NOT NULL,
            location TEXT NOT NULL,
            confidence_score REAL NOT NULL,
            snapshot_path TEXT NOT NULL,
            status TEXT DEFAULT 'Flagged'
        )
    """)

    # Cameras metadata table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS cameras (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            location TEXT NOT NULL,
            status TEXT DEFAULT 'Online',
            fps INTEGER DEFAULT 30,
            violations_count INTEGER DEFAULT 0
        )
    """)

    # Populate initial camera metadata if empty
    cursor.execute("SELECT COUNT(*) FROM cameras")
    if cursor.fetchone()[0] == 0:
        sample_cameras = [
            ("CAM-01", "MG Road Junction", "MG Road North Footpath", "Online", 30, 2),
            ("CAM-02", "City Center Boulevard", "City Center West Corridor", "Online", 30, 1),
            ("CAM-03", "Park Street Crossing", "Park Street East Sidewalk", "Online", 28, 1),
            ("CAM-04", "Market Road Express", "Market Road South Passage", "Online", 30, 1),
            ("CAM-05", "Station Road Plaza", "Station Road Main Sidewalk", "Online", 29, 0)
        ]
        cursor.executemany("INSERT INTO cameras VALUES (?, ?, ?, ?, ?, ?)", sample_cameras)

    conn.commit()
    conn.close()

    # Generate sample snapshot images if not existing
    if not os.path.exists(os.path.join(SNAPSHOT_DIR, "sample1.jpg")):
        generate_sample_snapshots()

    # Seed sample violation records if table is empty
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM violations")
    if cursor.fetchone()[0] == 0:
        reset_storage()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully.")

