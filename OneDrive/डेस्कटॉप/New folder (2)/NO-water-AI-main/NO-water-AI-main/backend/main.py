from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini API
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel("gemini-pro")
else:
    model = None

class GeminiRequest(BaseModel):
    prompt: str


class ThermalData(BaseModel):
    chip_temp: float
    server_load: int


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/get-data")
def get_data():
    return {"tasks": 12, "migrated": 3, "status": "ok"}

@app.get("/api/chip-thermal")
async def chip_thermal():
    temp = 67
    status = "stable" if temp <= 75 else "warning"
    
    if model is not None:
        try:
            prompt = f"Microchip temperature is {temp}°C. Give a high-level thermal safety report for an IT Officer, with specific recommendations for water-conserving cooling methods. Temperature status: {status}."
            response = model.generate_content(prompt)
            gemini_analysis = response.text
        except Exception as e:
            gemini_analysis = f"Gemini API error: {str(e)}"
    else:
        gemini_analysis = "Gemini API not configured. Please set GEMINI_API_KEY environment variable."
    
    return {
        "temp": temp,
        "status": status,
        "gemini_analysis": gemini_analysis
    }

@app.post("/api/gemini-analysis")
async def gemini_analysis(request: ThermalData):
    if model is None:
        return {"analysis": "Gemini API not configured. Please set GEMINI_API_KEY environment variable.", "success": False}
    
    try:
        prompt = f"Analyze this thermal data: Chip temperature is {request.chip_temp}°C and server load is {request.server_load}%. Provide recommendations for optimizing cooling and preventing overheating, especially considering water conservation techniques for data centers."
        response = model.generate_content(prompt)
        return {"analysis": response.text, "success": True}
    except Exception as e:
        return {"analysis": f"Error calling Gemini API: {str(e)}", "success": False}


@app.get("/api/heat-recovery")
def heat_recovery():
    return {"efficiency": 0.42, "output_kw": 3.1}
