from fastapi import APIRouter
from services.gemini_service import gemini_service
from pydantic import BaseModel

router = APIRouter()

class BrandRequest(BaseModel):
    description: str

@router.post("/")
async def generate_brand_names(request: BrandRequest):
    prompt = f"Generate 10 creative and catchy brand names for a business with the following description: {request.description}. Provide a brief reason for each name."
    result = await gemini_service.generate_content(prompt)
    return {"names": result}
