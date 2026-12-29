"""VoxShield AI — FastAPI Backend Scaffold (No Fabricated AI Inference)."""

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .services.audio_validator import ALLOWED_EXTENSIONS, validate_audio_upload

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description=(
        "Backend API scaffold for VoxShield AI (Team Alphax). "
        "Validates audio uploads cleanly and transparently reports 501 Not Implemented "
        "when no trained ML model is loaded."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get(f"{settings.api_prefix}/health")
def health_check():
    return {
        "status": "ok",
        "service": settings.app_name,
        "model_loaded": settings.model_loaded,
        "mode": "production" if settings.model_loaded else "scaffold-demo-only",
        "supported_formats": sorted(ALLOWED_EXTENSIONS),
        "max_upload_mb": settings.max_upload_bytes // (1024 * 1024),
    }


@app.post(f"{settings.api_prefix}/analyze")
async def analyze_audio(audio: UploadFile = File(...)):
    metadata = await validate_audio_upload(audio)

    if not settings.model_loaded:
        raise HTTPException(
            status_code=501,
            detail=(
                f"Audio '{metadata['filename']}' ({metadata['size_bytes']} bytes) passed validation, "
                "but no trained PyTorch/ONNX detection model is currently loaded. "
                "Use the frontend Illustrative Demo Mode or mount validated weights in inference_pipeline.py."
            ),
        )

    return {"status": "accepted", "metadata": metadata}
