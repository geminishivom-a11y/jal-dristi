import google.generativeai as genai

# Set the API key
api_key = "AIzaSyDrBz5Z8P_rvFuNJpJc7aJQEpvoVbf3C5M"
genai.configure(api_key=api_key)

# Try different models
models_to_try = [
    'gemini-flash-latest',
    'gemini-2.0-flash',
    'gemini-2.5-flash',
    'gemma-3-1b-it'
]

for model_name in models_to_try:
    try:
        print(f"Trying model: {model_name}")
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Hello")
        print(f"Success with {model_name}!")
        print(f"Response: {response.text[:100]}...")
        break
    except Exception as e:
        print(f"Failed with {model_name}: {e}")
        print()