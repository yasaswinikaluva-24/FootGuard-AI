# FootGuard AI – Intelligent Footpath Vehicle Violation Detection System 🛡️🚗🚨

**FootGuard AI** is a production-ready, real-time AI surveillance web application designed as a Smart City workshop assignment and real-world computer vision solution. It monitors live CCTV camera streams and automatically detects vehicles illegally driving or parking on pedestrian footpaths while completely ignoring pedestrians.

---

## 🌟 Key Features

- **Object Detection & Classification**: Detects **Motorcycle**, **Scooter**, **Car**, **Bus**, **Truck**, **Auto Rickshaw**, and **Bicycle** using YOLOv11.
- **Footpath Boundary Segmentation**: Defines protected footpath polygons (YOLOv11-Seg / OpenCV ROI) and measures vehicle IoU polygon intersection.
- **Multi-Object Tracking**: Integrates **ByteTrack** to track unique vehicle IDs across frames.
- **License Plate OCR**: Extracts vehicle license plate numbers automatically upon violation breach using **EasyOCR**.
- **Violation Logging & Database**: Stores timestamped violation records, vehicle types, confidence scores, locations, and crop snapshots into an SQLite database.
- **Cyber-Security Dark Glassmorphic UI**: High-tech dashboard featuring KPI analytics, live CCTV canvas streams, 4-camera grid, searchable violation tables, interactive report charts, and real-time alerts.

---

## 🏗️ AI Pipeline Architecture

```
Live CCTV Stream ──► OpenCV Preprocessing ──► YOLOv11 Vehicle Detector 
                                                      │
                                                      ▼
Database & Dashboard ◄── EasyOCR ◄── Plate Detection ◄── ByteTrack Tracker
                                                      │
                                                      ▼
                                           Footpath Polygon Check
                                                      │
                                            (Overlap Threshold > 15%)
```

---

## 📁 Project Structure

```
footguard_ai/
├── backend/
│   ├── api/             # REST & WebSocket Endpoints (routes.py, websocket.py)
│   ├── detection/       # YOLOv11 Vehicle Detection (detector.py)
│   ├── segmentation/    # Footpath Polygon Intersection (footpath.py)
│   ├── tracking/        # ByteTrack Multi-Object Tracker (tracker.py)
│   ├── plate_detection/ # License Plate Cropper (plate.py)
│   ├── ocr/             # EasyOCR Reader Engine (ocr_engine.py)
│   ├── alerts/          # Cooldown Manager & Alert Notifier (notifier.py)
│   ├── database/        # SQLite Schema & CRUD Operations (db.py, crud.py)
│   └── utils/           # Live Synthetic CCTV Streamer (simulator.py)
├── config/              # YAML Configuration File (settings.yaml)
├── frontend/            # React + Vite Glassmorphic Dashboard
│   ├── src/
│   │   ├── components/  # Reusable HUD elements & canvas viewers
│   │   ├── layouts/     # Sidebar & TopNavbar
│   │   ├── pages/       # Dashboard, LiveMonitor, Violations, Vehicles, Cameras, Reports, Alerts, Settings, Profile
│   │   └── index.css    # Dark glassmorphism styling
├── snapshots/           # Saved evidence snapshots (.jpg)
├── app.py               # Main Python Backend Runner
├── Dockerfile           # Docker Deployment Setup
└── requirements.txt     # Python Dependencies
```

---

## 🚀 Quick Start Guide

### Option 1: Running Locally

1. **Backend Setup (FastAPI & AI Pipeline)**:
   ```bash
   # Install dependencies
   pip install -r requirements.txt

   # Start the backend server
   python app.py
   ```
   The backend API will run on `http://localhost:8000`.

2. **Frontend Setup (React + Vite)**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 📡 API Endpoints

- `GET /api/health` - Server health check.
- `GET /api/violations` - Retrieve violation logs (supports `search`, `vehicle_type`, `camera_id` parameters).
- `GET /api/stats/kpis` - Retrieve total vehicles, violations, active cameras, and accuracy stats.
- `GET /api/cameras` - Retrieve list of cameras and ROI polygon bounds.
- `GET /api/export/csv` - Export violation records as a downloadable CSV file.
- `POST /api/settings` - Dynamically update confidence thresholds and cooldown periods.
- `WS /ws/stream/{camera_id}` - Real-time WebSocket video frame & alert stream.

---

## ⚙️ Configuration (`config/settings.yaml`)

```yaml
detection:
  confidence_threshold: 0.50
  iou_footpath_threshold: 0.15
  cooldown_seconds: 45
```

---

## 🎓 Workshop Demonstration Instructions

1. Launch both **Backend** (`python app.py`) and **Frontend** (`npm run dev`).
2. Navigate to `http://localhost:5173` to view the **Dashboard Overview**.
3. Observe live moving vehicles (Cars, Motorcycles, Scooters) crossing into the highlighted **Footpath Zone**.
4. When a vehicle enters the protected region, notice:
   - The bounding box turns **RED** with a **VIOLATION** banner.
   - An alert popup appears on top of the live CCTV canvas.
   - The violation is logged into the **Recent Violations** list with snapshot preview.
   - The license plate is automatically extracted via OCR.
5. Click on **Violations** in the sidebar to search by plate number or click **View Evidence** to inspect the high-resolution snapshot modal.
6. Click **Export CSV** to download the official violation report log.
