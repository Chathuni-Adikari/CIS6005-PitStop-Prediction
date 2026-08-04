"""API routes for health, model information, and predictions."""

from fastapi import APIRouter, HTTPException

from backend.app.schemas.prediction import (
    PredictionRequest,
    PredictionResponse,
)
from backend.app.services.prediction_service import (
    load_artifacts,
    predict_pit_stop,
)


router = APIRouter()


@router.get("/model-info")
def model_info() -> dict[str, object]:
    """Return basic information about the deployed model."""

    try:
        model, preprocessing = load_artifacts()

        return {
            "model_name": type(model).__name__,
            "problem_type": "Binary classification",
            "target": "PitNextLap",
            "feature_count": len(
                preprocessing["final_feature_names"]
            ),
            "threshold": 0.5,
            "status": "ready",
        }

    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail=f"Model is unavailable: {exc}",
        ) from exc


@router.post(
    "/predict",
    response_model=PredictionResponse,
)
def predict(
    request: PredictionRequest,
) -> PredictionResponse:
    """Predict the probability of a pit stop on the next lap."""

    try:
        result = predict_pit_stop(request)

        return PredictionResponse(**result)

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {exc}",
        ) from exc
