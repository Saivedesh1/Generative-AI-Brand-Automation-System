import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Load environment variables at the very beginning
load_dotenv()
from api import brand_name, logo, content, sentiment, assistant

app = FastAPI(title="BrandCraft API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(brand_name.router, prefix="/api/brand-name", tags=["Branding"])
app.include_router(logo.router, prefix="/api/logo", tags=["Branding"])
app.include_router(content.router, prefix="/api/content", tags=["Branding"])
app.include_router(sentiment.router, prefix="/api/sentiment", tags=["Analysis"])
app.include_router(assistant.router, prefix="/api/assistant", tags=["Assistant"])

@app.get("/")
async def root():
    return {"message": "Welcome to BrandCraft AI API"}
