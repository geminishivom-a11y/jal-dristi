import google.generativeai as genai

# Set the API key
api_key = "AIzaSyDrBz5Z8P_rvFuNJpJc7aJQEpvoVbf3C5M"
genai.configure(api_key=api_key)

try:
    # List available models
    for model in genai.list_models():
        print(f"Model: {model.name}")
        if hasattr(model, 'supported_generation_methods'):
            print(f"  Supported methods: {model.supported_generation_methods}")
        print()
except Exception as e:
    print(f"Error listing models: {e}")