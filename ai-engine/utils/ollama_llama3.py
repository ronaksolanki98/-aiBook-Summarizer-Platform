import requests

def get_llama3_summary(text: str) -> str:
    prompt = f"Summarize the following content clearly and concisely:\n\n{text}"
    
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3",
            "prompt": prompt,
            "stream": False
        },
        timeout=120
    )
    
    if response.status_code != 200:
        raise Exception(f"Ollama API Error: {response.text}")
    
    data = response.json()
    return data.get("response", "No summary generated.")