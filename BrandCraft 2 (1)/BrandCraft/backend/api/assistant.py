from fastapi import APIRouter
from services.gemini_service import gemini_service
from pydantic import BaseModel
from typing import List, Dict

router = APIRouter()

class ChatRequest(BaseModel):
    messages: List[Dict[str, str]]

@router.post("/")
async def brand_assistant(request: ChatRequest):
    # Simple history passing to Gemini
    history = "\n".join([f"{m['role']}: {m['content']}" for m in request.messages])
    prompt = f"You are an expert brand consultant. Based on the following conversation history, provide advice:\n{history}"
    result = await gemini_service.generate_content(prompt)
    return {"reply": result}
