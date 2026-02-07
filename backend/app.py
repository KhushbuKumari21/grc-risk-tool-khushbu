from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_NAME = "risks.db"

@app.on_event("startup")
def create_db():
    conn = sqlite3.connect(DB_NAME)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS risks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            asset TEXT,
            threat TEXT,
            likelihood INTEGER,
            impact INTEGER,
            score INTEGER,
            level TEXT
        )
    """)
    conn.commit()
    conn.close()

class RiskInput(BaseModel):
    asset: str
    threat: str
    likelihood: int
    impact: int

def calculate_level(score: int):
    if score <= 5:
        return "Low"
    elif score <= 12:
        return "Medium"
    elif score <= 18:
        return "High"
    return "Critical"

@app.post("/assess-risk")
def assess_risk(risk: RiskInput):
    if not (1 <= risk.likelihood <= 5 and 1 <= risk.impact <= 5):
        raise HTTPException(
            status_code=400,
            detail="Invalid range: Likelihood and Impact must be 1–5."
        )

    score = risk.likelihood * risk.impact
    level = calculate_level(score)

    conn = sqlite3.connect(DB_NAME)
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO risks(asset, threat, likelihood, impact, score, level) VALUES(?,?,?,?,?,?)",
        (risk.asset, risk.threat, risk.likelihood, risk.impact, score, level)
    )
    conn.commit()
    risk_id = cur.lastrowid
    conn.close()

    return {
        "id": risk_id,
        **risk.dict(),
        "score": score,
        "level": level
    }

@app.get("/risks")
def get_risks(level: str = None):
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row

    if level:
        rows = conn.execute(
            "SELECT * FROM risks WHERE level = ?", (level,)
        ).fetchall()
    else:
        rows = conn.execute("SELECT * FROM risks").fetchall()

    conn.close()
    return [dict(row) for row in rows]
