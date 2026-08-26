from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
import base64
import os
import logging
from backend.utils.simulator import CCTVSimulator

logger = logging.getLogger("FootGuard.WebSocket")
ws_router = APIRouter()

UPLOADS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads")

simulators = {
    "CAM-01": CCTVSimulator("CAM-01", "MG Road Junction", "MG Road North Footpath", os.path.join(UPLOADS_DIR, "cam1.mp4")),
    "CAM-02": CCTVSimulator("CAM-02", "City Center Boulevard", "City Center West Corridor", os.path.join(UPLOADS_DIR, "cam2.mp4")),
    "CAM-03": CCTVSimulator("CAM-03", "Park Street Crossing", "Park Street East Sidewalk", os.path.join(UPLOADS_DIR, "cam3.mp4")),
    "CAM-04": CCTVSimulator("CAM-04", "Market Road Express", "Market Road South Passage", os.path.join(UPLOADS_DIR, "sample_traffic.mp4"))
}

@ws_router.websocket("/ws/stream/{camera_id}")
async def websocket_video_stream(websocket: WebSocket, camera_id: str):
    await websocket.accept()
    sim = simulators.get(camera_id, simulators["CAM-01"])
    
    try:
        while True:
            jpeg_bytes, active_violations = sim.get_jpeg_bytes()
            b64_frame = base64.b64encode(jpeg_bytes).decode('utf-8')
            
            payload = {
                "type": "frame",
                "camera_id": camera_id,
                "frame": f"data:image/jpeg;base64,{b64_frame}",
                "fps": 30,
                "active_violations": active_violations
            }
            
            await websocket.send_json(payload)
            await asyncio.sleep(0.033) # 30 FPS stream
    except WebSocketDisconnect:
        logger.info(f"WebSocket client disconnected for {camera_id}")
    except Exception as e:
        logger.error(f"WebSocket error for {camera_id}: {e}")
