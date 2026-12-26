from fastapi import FastAPI
from calendar_logic import check_appointment
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://smart-appointment-planner.vercel.app"
],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Welcome to Smart Appointment Planner"}
@app.get("/check-appointment")
def appointment(year: int, month: int, date: int):
    weekday, status = check_appointment(year, month, date)

    return {"weekday": weekday, "status": status}