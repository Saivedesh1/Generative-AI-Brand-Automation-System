from fastapi import APIRouter
from services.gemini_service import gemini_service
from pydantic import BaseModel

router = APIRouter()

class SentimentRequest(BaseModel):
    text: str

@router.post("/")
async def analyze_sentimentList(request: SentimentRequest):
    prompt = f"Analyze the sentiment of the following brand feedback: '{request.text}'. Provide a sentiment score from 1-10 and a brief summary of the key points."
    result = await gemini_service.generate_content(prompt)
    return {"analysis": result}
