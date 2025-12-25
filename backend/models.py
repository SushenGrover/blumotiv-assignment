from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
import datetime

class EV(Base):
    __tablename__ = "evs"

    id = Column(Integer, primary_key=True, index=True)
    registration = Column(String, unique=True, index=True)
    model = Column(String)
    battery_capacity_kwh = Column(Float)
    current_battery_percent = Column(Float, default=100.0)
    # Status: IDLE, DRIVING, CHARGING, MAINTENANCE
    status = Column(String, default="IDLE")
    last_latitude = Column(Float, nullable=True)
    last_longitude = Column(Float, nullable=True)
    last_ping_time = Column(DateTime, default=datetime.datetime.utcnow)

class Charger(Base):
    __tablename__ = "chargers"

    id = Column(Integer, primary_key=True, index=True)
    location_name = Column(String)
    max_power_kw = Column(Float)
    # Status: AVAILABLE, IN_USE, FAULTY
    status = Column(String, default="AVAILABLE")

class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    phone = Column(String)
    license_id = Column(String, unique=True)
    active = Column(Boolean, default=True)

class Telemetry(Base):
    __tablename__ = "telemetry"

    id = Column(Integer, primary_key=True, index=True)
    ev_id = Column(Integer, ForeignKey("evs.id"))
    battery_percent = Column(Float)
    status = Column(String)
    odometer_km = Column(Float)
    latitude = Column(Float)
    longitude = Column(Float)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

    ev = relationship("EV")