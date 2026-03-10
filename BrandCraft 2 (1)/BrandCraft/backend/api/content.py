from fastapi import APIRouter
from services.gemini_service import gemini_service
from pydantic import BaseModel

router = APIRouter()

class ContentRequest(BaseModel):
    brand_name: str
    topic: str
    platform: str # e.g., "Twitter", "Instagram", "Blog"

@router.post("/")
async def generate_content(request: ContentRequest):
    prompt = f"Write a high-converting {request.platform} post for the brand '{request.brand_name}' about {request.topic}. Use engaging emojis and a professional yet friendly tone."
    result = await gemini_service.generate_content(prompt)
    return {"content": result}
