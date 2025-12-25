from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- DATABASE ---
db = {
    "drivers": {},
    "vehicles": {},
    "chargers": {},
    "telemetry": [] # List to store logs
}

# --- MODELS ---
class DriverUpdate(BaseModel):
    id: str
    name: str
    status: str
    current_vehicle_id: Optional[str] = None

class VehicleUpdate(BaseModel):
    id: str
    model: str
    status: str
    battery: int
    location: str

class ChargerUpdate(BaseModel):
    id: str
    location: str
    status: str
    current_vehicle_id: Optional[str] = None
    connected_ev_model: Optional[str] = None # Added field for UI

class TelemetryLog(BaseModel):
    ev_id: str
    battery_percent: int
    speed_kmh: int
    status: str
    timestamp: Optional[str] = None

# --- READ ENDPOINTS (Frontend Uses These) ---

@app.get("/api/drivers")
def get_drivers():
    return list(db["drivers"].values())

@app.get("/api/vehicles")
def get_vehicles():
    return list(db["vehicles"].values())

@app.get("/api/chargers")
def get_chargers():
    return list(db["chargers"].values())

@app.get("/api/telemetry")
def get_telemetry():
    # Return last 20 logs reversed (newest first)
    return sorted(db["telemetry"], key=lambda x: x['timestamp'], reverse=True)[:20]

@app.get("/api/stats")
def get_stats():
    # Calculate live stats from the DB
    total_evs = len(db["vehicles"])
    active_evs = len([v for v in db["vehicles"].values() if v['status'] == 'ON_TRIP'])
    charging_evs = len([v for v in db["vehicles"].values() if v['status'] == 'CHARGING'])
    avail_chargers = len([c for c in db["chargers"].values() if c['status'] == 'FREE'])
    
    return {
        "total_evs": total_evs,
        "active_evs": active_evs,
        "charging_evs": charging_evs,
        "avail_chargers": avail_chargers
    }

# --- WRITE ENDPOINTS (Simulator Uses These) ---

@app.post("/api/update/driver")
def update_driver(data: DriverUpdate):
    db["drivers"][data.id] = data.dict()
    return {"msg": "Driver updated"}

@app.post("/api/update/vehicle")
def update_vehicle(data: VehicleUpdate):
    db["vehicles"][data.id] = data.dict()
    return {"msg": "Vehicle updated"}

@app.post("/api/update/charger")
def update_charger(data: ChargerUpdate):
    db["chargers"][data.id] = data.dict()
    return {"msg": "Charger updated"}

@app.post("/api/telemetry")
def add_telemetry(data: TelemetryLog):
    log_entry = data.dict()
    log_entry["timestamp"] = datetime.now().isoformat()
    db["telemetry"].append(log_entry)
    # Keep list small (last 100 logs) to save memory
    if len(db["telemetry"]) > 100:
        db["telemetry"].pop(0)
    return {"msg": "Log added"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)