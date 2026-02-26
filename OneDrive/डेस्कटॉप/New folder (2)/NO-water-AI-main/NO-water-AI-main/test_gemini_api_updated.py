import google.generativeai as genai

# Set the API key
api_key = "AIzaSyDrBz5Z8P_rvFuNJpJc7aJQEpvoVbf3C5M"
genai.configure(api_key=api_key)

try:
    # Test the API with the correct model
    model = genai.GenerativeModel('gemini-pro-latest')
    response = model.generate_content("Hello, world!")
    print("API test successful!")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"API test failed: {e}")