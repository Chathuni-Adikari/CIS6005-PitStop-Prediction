"""Application configuration."""

import os
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[3]


class Settings:
    """Backend application settings."""

    environment: str = os.getenv("ENVIRONMENT", "development")
    api_host: str = os.getenv("API_HOST", "127.0.0.1")
    api_port: int = int(os.getenv("API_PORT", "8000"))

    model_path: Path = Path(
        os.getenv(
            "MODEL_PATH",
            PROJECT_ROOT / "models" / "trained" / "xgboost_model.joblib",
        )
    )

    preprocessing_path: Path = Path(
        os.getenv(
            "PREPROCESSING_PATH",
            PROJECT_ROOT
            / "data"
            / "processed"
            / "preprocessing_objects.joblib",
        )
    )


settings = Settings()
