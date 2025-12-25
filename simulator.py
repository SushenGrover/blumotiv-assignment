# simulator.py
import random
import time
import requests
import uuid

API_URL = "http://localhost:8000/api/update"

# --- MOCK CLASSES ---
class Driver:
    def __init__(self, id, name):
        self.id = str(id)
        self.name = name
        self.status = "IDLE"
        self.vehicle_id = None

class Vehicle:
    def __init__(self, id, model):
        self.id = str(id)
        self.model = model
        self.status = "AVAILABLE"
        self.battery = random.randint(50, 100)
        self.location = "Hub_A"

class Charger:
    def __init__(self, id, location):
        self.id = str(id)
        self.location = location
        self.status = "FREE"
        self.vehicle_id = None

# --- INITIALIZATION ---
drivers = [Driver(i, n) for i, n in enumerate(["Amit", "Priya", "Rahul", "Sara", "John"], 1)]
vehicles = [Vehicle(i, m) for i, m in enumerate(["Tesla M3", "Nexon EV", "MG ZS", "Hyundai Ioniq", "Kia EV6"], 1)]
chargers = [Charger(i, l) for i, l in enumerate(["Connaught Place", "Cyber Hub", "Indiranagar"], 1)]

# --- SYNC FUNCTIONS ---
def sync_driver(d):
    payload = {"id": d.id, "name": d.name, "status": d.status, "current_vehicle_id": d.vehicle_id}
    try: requests.post(f"{API_URL}/driver", json=payload)
    except: pass

def sync_vehicle(v):
    payload = {"id": v.id, "model": v.model, "status": v.status, "battery": v.battery, "location": v.location}
    try: requests.post(f"{API_URL}/vehicle", json=payload)
    except: pass

def sync_charger(c):
    payload = {"id": c.id, "location": c.location, "status": c.status, "current_vehicle_id": c.vehicle_id}
    try: requests.post(f"{API_URL}/charger", json=payload)
    except: pass

# --- INITIAL SYNC ---
print("--- 📡 Initializing Digital Twin ---")
for d in drivers: sync_driver(d)
for v in vehicles: sync_vehicle(v)
for c in chargers: sync_charger(c)

# --- MAIN LOOP ---
while True:
    action = random.choice(["START_TRIP", "END_TRIP", "BATTERY_DRAIN", "PLUG_IN", "UNPLUG"])
    
    if action == "START_TRIP":
        # Find idle driver & available vehicle
        free_drivers = [d for d in drivers if d.status == "IDLE"]
        free_vehicles = [v for v in vehicles if v.status == "AVAILABLE" and v.battery > 20]
        
        if free_drivers and free_vehicles:
            d = random.choice(free_drivers)
            v = random.choice(free_vehicles)
            
            d.status = "DRIVING"; d.vehicle_id = v.id
            v.status = "ON_TRIP"
            
            print(f"🟢 TRIP START: {d.name} in {v.model}")
            sync_driver(d); sync_vehicle(v)

    elif action == "END_TRIP":
        driving_drivers = [d for d in drivers if d.status == "DRIVING"]
        if driving_drivers:
            d = random.choice(driving_drivers)
            # Find the vehicle they are driving
            v = next((x for x in vehicles if x.id == d.vehicle_id), None)
            
            if v:
                d.status = "IDLE"; d.vehicle_id = None
                v.status = "AVAILABLE"; v.battery -= random.randint(5, 15)
                
                print(f"🏁 TRIP END: {d.name} parked {v.model}")
                sync_driver(d); sync_vehicle(v)

    elif action == "PLUG_IN":
        # Find low battery car & free charger
        low_bat = [v for v in vehicles if v.status == "AVAILABLE" and v.battery < 100]
        free_ch = [c for c in chargers if c.status == "FREE"]
        
        if low_bat and free_ch:
            v = random.choice(low_bat)
            c = random.choice(free_ch)
            
            v.status = "CHARGING"
            c.status = "OCCUPIED"; c.vehicle_id = v.id
            
            print(f"⚡ CHARGING: {v.model} at {c.location}")
            sync_vehicle(v); sync_charger(c)
            
    elif action == "UNPLUG":
        busy_ch = [c for c in chargers if c.status == "OCCUPIED"]
        if busy_ch:
            c = random.choice(busy_ch)
            v = next((x for x in vehicles if x.id == c.vehicle_id), None)
            
            if v:
                c.status = "FREE"; c.vehicle_id = None
                v.status = "AVAILABLE"; v.battery = 100
                
                print(f"🔋 CHARGED: {v.model} is full")
                sync_vehicle(v); sync_charger(c)

    time.sleep(1) # Wait 2 seconds before next event