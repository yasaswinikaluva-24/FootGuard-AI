import uvicorn
from backend.database.db import init_db

if __name__ == "__main__":
    print("=========================================================")
    print(" FootGuard AI - Intelligent Footpath Violation System")
    print(" Starting FastAPI Server on http://localhost:8000")
    print("=========================================================")
    init_db()
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
