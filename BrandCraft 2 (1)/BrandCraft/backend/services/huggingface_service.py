import os
import requests
from dotenv import load_dotenv

load_dotenv()

class HuggingFaceService:
    @property
    def api_key(self):
        return os.getenv("HUGGINGFACE_API_KEY")

    def get_url(self):
        # Use the modern Hugging Face Inference Router URL
        # Switching to FLUX.1-schnell for better quality and higher availability
        return "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell"

    async def query_image(self, prompt: str):
        key = self.api_key
        if not key:
            return None
        
        headers = {"Authorization": f"Bearer {key}"}
        url = self.get_url()
        try:
            print(f"Querying HF at {url} with prompt: {prompt[:50]}...")
            response = requests.post(url, headers=headers, json={"inputs": prompt}, timeout=30)
            if response.status_code != 200:
                print(f"HuggingFace Error {response.status_code}: {response.text}")
            return response.content
        except Exception as e:
            print(f"Error connecting to HuggingFace: {str(e)}")
            return None

huggingface_service = HuggingFaceService()
