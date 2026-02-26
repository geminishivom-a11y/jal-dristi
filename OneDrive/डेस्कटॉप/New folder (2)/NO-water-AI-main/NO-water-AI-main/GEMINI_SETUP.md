# Gemini API Integration Guide

## Overview
This project integrates with Google's Gemini API to provide AI-powered analysis for thermal management and water conservation in data centers. The backend uses the Gemini API to analyze thermal data and provide recommendations for optimizing cooling systems while conserving water.

## Setup Instructions

### 1. Obtain a Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click on "Get API Key" or "Create API Key"
4. Copy your API key

### 2. Configure the API Key
1. Navigate to the `backend` directory
2. Open the `.env` file
3. Replace `your_api_key_here` with your actual Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

### 3. Install Dependencies
Run the following command in the `backend` directory:
```bash
pip install -r requirements.txt
```

### 4. Start the Backend Server
Run the start script in the `backend` directory:
```bash
# On Windows
start_server.bat

# On Linux/Mac
./start_server.sh  # (you may need to create this script)
```

Or manually run:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## API Endpoints

### GET /api/chip-thermal
Returns thermal data for the chip including temperature and status, with a detailed Gemini analysis of the thermal state and water conservation recommendations.

Response:
```json
{
  "temp": 67,
  "status": "stable",
  "gemini_analysis": "Detailed analysis from Gemini about thermal state and water conservation..."
}
```

### POST /api/gemini-analysis
Accepts thermal data and returns a detailed Gemini analysis with recommendations.

Request Body:
```json
{
  "chip_temp": 67.5,
  "server_load": 75
}
```

Response:
```json
{
  "analysis": "Detailed analysis from Gemini...",
  "success": true
}
```

## Frontend Integration

The frontend includes:
- A `GeminiAnalysis` component that allows users to input thermal data and get AI analysis
- Integration with the thermal monitoring page to display Gemini-powered analysis

## Features

- Real-time thermal monitoring with AI-powered analysis
- Water conservation recommendations for data center cooling
- Dynamic chip temperature visualization
- Server load analysis and optimization suggestions

## Troubleshooting

1. **API Key Not Working**: Ensure your API key is correctly placed in the `.env` file and that the backend server has been restarted.

2. **Connection Issues**: Make sure the backend server is running on port 8000 and that the frontend is configured to connect to the correct API endpoint.

3. **Rate Limiting**: If you encounter rate limiting errors, check your Gemini API quota and consider implementing request caching or reducing polling frequency.

## Security Best Practices

- Never commit API keys to version control
- Use environment variables to store sensitive information
- Restrict API key permissions to only the necessary services
- Rotate API keys periodically