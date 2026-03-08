from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class LogRequest(BaseModel):
    logs: str


@app.post("/analyze")
def analyze_logs(req: LogRequest):

    logs = req.logs

    if "ModuleNotFoundError" in logs:
        return {
            "problem": "Missing dependency",
            "fix": "Add 'requests' to requirements.txt"
        }

    return {
        "problem": "Unknown",
        "fix": "Manual investigation required"
    }