from fastapi import APIRouter, Response
from services.huggingface_service import huggingface_service
from services.gemini_service import gemini_service
from pydantic import BaseModel
import io

router = APIRouter()

class LogoRequest(BaseModel):
    brand_name: str
    style: str

@router.post("/generate")
async def generate_logo(request: LogoRequest):
    # Use Gemini to generate an optimized prompt for Stable Diffusion
    prompt_gen = f"Create a highly detailed, professional logo design prompt for a brand named '{request.brand_name}' in the style of {request.style}. Focus on minimalism, modern aesthetics, and vector style."
    sd_prompt = await gemini_service.generate_content(prompt_gen)
    
    image_bytes = await huggingface_service.query_image(sd_prompt)
    if image_bytes:
        return Response(content=image_bytes, media_type="image/png")
    return {"error": "Logo generation failed or API key missing"}
