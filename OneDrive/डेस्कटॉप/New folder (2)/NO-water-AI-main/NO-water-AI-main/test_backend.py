"""
Test script to verify backend functionality
"""
import requests
import json
import os

BASE_URL = "http://localhost:8000"

def test_endpoints():
    print("Testing backend endpoints...")
    
    # Test dashboard endpoint
    try:
        response = requests.get(f"{BASE_URL}/api/dashboard")
        print(f"✓ Dashboard endpoint: {response.status_code}")
        print(f"  Response: {response.json()}")
    except Exception as e:
        print(f"✗ Dashboard endpoint failed: {e}")
    
    # Test chip thermal endpoint
    try:
        response = requests.get(f"{BASE_URL}/api/chip-thermal")
        print(f"✓ Chip thermal endpoint: {response.status_code}")
        print(f"  Response: {response.json()}")
    except Exception as e:
        print(f"✗ Chip thermal endpoint failed: {e}")
    
    # Test heat recovery endpoint
    try:
        response = requests.get(f"{BASE_URL}/api/heat-recovery")
        print(f"✓ Heat recovery endpoint: {response.status_code}")
        print(f"  Response: {response.json()}")
    except Exception as e:
        print(f"✗ Heat recovery endpoint failed: {e}")
    
    # Test gemini analysis endpoint (if Gemini is configured)
    try:
        payload = {
            "chip_temp": 65.0,
            "server_load": 75
        }
        response = requests.post(f"{BASE_URL}/api/gemini-analysis", json=payload)
        print(f"✓ Gemini analysis endpoint: {response.status_code}")
        print(f"  Response: {response.json()}")
    except Exception as e:
        print(f"✗ Gemini analysis endpoint failed: {e}")
    
    # Test task transfer endpoint
    try:
        payload = {
            "source_dc_id": "DC_DEL_01",
            "task_size": 100
        }
        response = requests.post(f"{BASE_URL}/api/task-transfer", json=payload)
        print(f"✓ Task transfer endpoint: {response.status_code}")
        print(f"  Response: {response.json()}")
    except Exception as e:
        print(f"✗ Task transfer endpoint failed: {e}")

if __name__ == "__main__":
    test_endpoints()