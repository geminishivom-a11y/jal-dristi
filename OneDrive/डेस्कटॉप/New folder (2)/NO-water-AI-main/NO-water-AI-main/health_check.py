"""
Health check script for Jal-Drishti Water Conservation System
Verifies that all services are running and accessible
"""

import requests
import sys
import time

def check_backend_health():
    """Check if the backend server is running and responding"""
    try:
        response = requests.get("http://localhost:8000/api/status", timeout=5)
        if response.status_code == 200:
            print("✓ Backend server: RUNNING")
            print(f"  Response: {response.json()}")
            return True
        else:
            print(f"✗ Backend server: ERROR (Status Code: {response.status_code})")
            return False
    except requests.exceptions.ConnectionError:
        print("✗ Backend server: NOT RUNNING (Connection Error)")
        return False
    except Exception as e:
        print(f"✗ Backend server: ERROR ({str(e)})")
        return False

def check_frontend_proxy():
    """Check if the frontend proxy can reach backend APIs"""
    try:
        # This would work when frontend is running with proxy configured
        response = requests.get("http://localhost:5173/api/dashboard", timeout=5)
        if response.status_code == 200:
            print("✓ Frontend proxy: WORKING")
            data = response.json()
            print(f"  Dashboard data received: ML Model={'READY' if data.get('ml_model_loaded') else 'OFFLINE'}, AI={'ACTIVE' if data.get('gemini_api_ready') else 'INACTIVE'}")
            return True
        else:
            print(f"✗ Frontend proxy: ERROR (Status Code: {response.status_code})")
            return False
    except requests.exceptions.ConnectionError:
        print("⚠ Frontend proxy: NOT ACCESSIBLE (Frontend server may not be running)")
        return False
    except Exception as e:
        print(f"⚠ Frontend proxy: ISSUE ({str(e)})")
        return False

def check_api_endpoints():
    """Check if all major API endpoints are accessible"""
    endpoints = [
        "/api/dashboard",
        "/api/chip-thermal", 
        "/api/heat-recovery",
        "/api/gemini-analysis",
        "/api/task-transfer"
    ]
    
    print("\nChecking API endpoints:")
    all_working = True
    
    for endpoint in endpoints:
        try:
            response = requests.get(f"http://localhost:8000{endpoint}", timeout=5)
            if response.status_code == 200:
                print(f"  ✓ {endpoint}: OK")
            else:
                print(f"  ✗ {endpoint}: ERROR (Status: {response.status_code})")
                all_working = False
        except Exception as e:
            print(f"  ✗ {endpoint}: ERROR ({str(e)})")
            all_working = False
    
    return all_working

def main():
    print("🔍 Jal-Drishti Health Check")
    print("="*50)
    
    backend_ok = check_backend_health()
    
    if backend_ok:
        print("\n📋 API Endpoint Tests:")
        api_ok = check_api_endpoints()
        
        print("\n🌐 Frontend Proxy Test:")
        proxy_ok = check_frontend_proxy()
        
        print("\n" + "="*50)
        print("📊 Health Check Summary:")
        print(f"  Backend: {'✓ Healthy' if backend_ok else '✗ Unhealthy'}")
        print(f"  API Endpoints: {'✓ Healthy' if api_ok else '✗ Some Issues'}")
        print(f"  Frontend Proxy: {'✓ Working' if proxy_ok else '⚠ May Need Attention'}")
        
        if backend_ok and api_ok:
            print("\n🎉 System is ready for use!")
            print("   - Backend running on http://localhost:8000")
            print("   - Frontend available at http://localhost:5173")
            print("   - All API endpoints responding correctly")
        else:
            print("\n⚠️  Please check the issues above before using the system")
    else:
        print("\n❌ Backend server is not running. Please start it first.")
        print("   Run: python main.py in the project root directory")

if __name__ == "__main__":
    main()