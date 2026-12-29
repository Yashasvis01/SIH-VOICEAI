"""Audio upload validation utilities (extension, MIME, size limits)."""

from pathlib import Path
from fastapi import HTTPException, UploadFile
from .config import settings

ALLOWED_EXTENSIONS = {".wav", ".mp3", ".ogg", ".m4a", ".webm", ".flac"}


async def validate_audio_upload(file: UploadFile) -> dict:
    filename = file.filename or "unknown"
    ext = Path(filename).suffix.lower()
    content_type = (file.content_type or "").lower()

    if ext not in ALLOWED_EXTENSIONS and not content_type.startswith("audio/"):
        raise HTTPException(
            status_code=415,
            detail=f"Unsupported media type. Allowed formats: {', '.join(sorted(ALLOWED_EXTENSIONS))}",
        )

    payload = await file.read()
    size = len(payload)

    if size == 0:
        raise HTTPException(status_code=400, detail="Uploaded audio file is empty.")
    if size > settings.max_upload_bytes:
        raise HTTPException(
            status_code=413,
            detail=f"Audio exceeds maximum allowed size ({settings.max_upload_bytes // (1024 * 1024)} MB).",
        )

    return {
        "filename": filename,
        "extension": ext or "unknown",
        "content_type": content_type or "unknown",
        "size_bytes": size,
    }
