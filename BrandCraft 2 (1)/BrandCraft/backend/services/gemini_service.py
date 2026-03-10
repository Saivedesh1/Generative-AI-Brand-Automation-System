import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

class GroqService:
    def __init__(self):
        self._client = None

    @property
    def client(self):
        if self._client is None:
            api_key = os.getenv("GROQ_API_KEY")
            if api_key:
                self._client = Groq(api_key=api_key)
        return self._client

    async def generate_content(self, prompt: str):
        if not self.client:
            return f"Groq API Key not configured. (Current Key: {os.getenv('GROQ_API_KEY')[:5] if os.getenv('GROQ_API_KEY') else 'None'})"
        
        try:
            chat_completion = self.client.chat.completions.create(
                messages=[
                    {
                        "role": "user",
                        "content": prompt,
                    }
                ],
                model="llama-3.3-70b-versatile",
            )
            return chat_completion.choices[0].message.content
        except Exception as e:
            return f"Error connecting to Groq: {str(e)}"

# Keep the variable name same to avoid changing all API routes
gemini_service = GroqService()
