import requests
import json

url = "http://localhost:8000/api/gemini-analysis"
data = {
    "chip_temp": 65,
    "server_load": 75
}

try:
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")