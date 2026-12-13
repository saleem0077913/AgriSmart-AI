
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routes.crops import router as crop_router
from app.disease import router as disease_router
from app.chat import router as chat_router
from app.crop_recommendation import router as crop_recommendation_router
from app.irrigation_advisory import router as irrigation_advisory_router
from app.fertilizer_advisory import router as fertilizer_advisory_router
from app.auth import router as auth_router
# Create database tables
Base.metadata.create_all(bind=engine)


# Create FastAPI application
app = FastAPI(
    title="AgriSmart AI Backend",
    version="1.0.0",
    description="Backend API for the AgriSmart AI farming platform"
)


# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Home endpoint
@app.get("/")
def root():
    return {
        "message": "AgriSmart AI Backend is running",
        "status": "success"
    }


# Health check endpoint
@app.get("/api/health")
def health():
    return {
        "status": "healthy"
    }


# Crop management routes
app.include_router(
    crop_router,
    prefix="/api/crops",
    tags=["Crops"]
)


# Disease detection routes
app.include_router(
    disease_router,
    prefix="/api/disease",
    tags=["Disease Detection"]
)
# AI Agriculture Assistant routes
app.include_router(
    chat_router,
    prefix="/api/chat",
    tags=["AI Agriculture Assistant"]
)

# Crop Recommendation routes
app.include_router(crop_recommendation_router)
app.include_router(irrigation_advisory_router)
app.include_router(fertilizer_advisory_router)
# Authentication routes
app.include_router(
    auth_router,
    prefix="/api/auth",
    tags=["Authentication"]
)