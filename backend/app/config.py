"""Configuration for VoxShield AI FastAPI backend scaffold."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "VoxShield AI API"
    api_prefix: str = "/api/v1"
    allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    max_upload_bytes: int = 15 * 1024 * 1024  # 15 MB
    model_weights_path: str = ""  # Empty until trained PyTorch/ONNX model is mounted

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]

    @property
    def model_loaded(self) -> bool:
        return False


settings = Settings()
