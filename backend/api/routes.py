from fastapi import APIRouter, HTTPException, Query, Response
from fastapi.responses import FileResponse, StreamingResponse
from pydantic import BaseModel
import os
from typing import Optional, List

from backend.database.crud import (
    get_all_violations, get_dashboard_kpis, get_vehicle_distribution,
    get_top_locations, export_violations_csv
)
from backend.database.db import get_db_connection

router = APIRouter()

SNAPSHOT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "snapshots")

class SettingsUpdateModel(BaseModel):
    confidence_threshold: float
    iou_threshold: float
    cooldown_seconds: int

@router.get("/health")
def health_check():
    return {"status": "ok", "system": "FootGuard AI System Active"}

@router.get("/stats/kpis")
def get_kpis():
    return get_dashboard_kpis()

@router.get("/stats/vehicle-distribution")
def get_distribution():
    return get_vehicle_distribution()

@router.get("/stats/top-locations")
def get_locations():
    return get_top_locations()

@router.get("/violations")
def list_violations(
    search: Optional[str] = "",
    vehicle_type: Optional[str] = "All",
    camera_id: Optional[str] = "All",
    limit: int = 100
):
    return get_all_violations(search=search, vehicle_type=vehicle_type, camera_id=camera_id, limit=limit)

@router.get("/cameras")
def list_cameras():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM cameras")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@router.get("/export/csv")
def export_csv():
    csv_data = export_violations_csv()
    return Response(
        content=csv_data,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=footguard_violations.csv"}
    )

@router.post("/settings")
def update_settings(settings: SettingsUpdateModel):
    # Update state
    return {"message": "Settings updated successfully", "settings": settings}

@router.post("/storage/reset")
def reset_storage_endpoint():
    from backend.database.db import reset_storage
    reset_storage()
    return {"message": "Storage successfully reset. All old files deleted and fresh neat snapshots re-seeded."}

@router.get("/export/pdf")
def export_pdf():
    from datetime import datetime
    import io
    from reportlab.lib.pagesizes import letter
    from reportlab.lib import colors
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=30, leftMargin=30, topMargin=30, bottomMargin=30)
    story = []
    
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'TitleStyle',
        parent=styles['Heading1'],
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#0F172A'),
        alignment=1
    )
    subtitle_style = ParagraphStyle(
        'SubtitleStyle',
        parent=styles['Normal'],
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#64748B'),
        alignment=1
    )
    
    story.append(Paragraph("<b>FootGuard AI — Surveillance & Compliance Report</b>", title_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph(f"Generated on {datetime.now().strftime('%Y-%m-%d %H:%M:%S')} | Smart City Footpath Violation Detection System", subtitle_style))
    story.append(Spacer(1, 14))
    
    violations = get_all_violations(limit=100)
    
    data = [["ID", "Timestamp", "Vehicle", "Tracking ID", "Plate Number", "Camera Location", "Conf.", "Status"]]
    for v in violations:
        data.append([
            str(v.get('id', '')),
            str(v.get('timestamp', '')),
            str(v.get('vehicle_type', '')),
            str(v.get('vehicle_tracking_id', '')),
            str(v.get('license_plate', '')),
            str(v.get('location', '')),
            f"{int(v.get('confidence_score', 0) * 100)}%",
            str(v.get('status', 'Flagged'))
        ])
        
    t = Table(data, colWidths=[24, 100, 65, 75, 75, 110, 48, 48])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1E293B')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.whitesmoke),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,0), 9),
        ('BOTTOMPADDING', (0,0), (-1,0), 7),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('FONTSIZE', (0,1), (-1,-1), 8),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')])
    ]))
    
    story.append(t)
    doc.build(story)
    
    buffer.seek(0)
    return Response(
        content=buffer.getvalue(),
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=footguard_surveillance_report.pdf"}
    )


