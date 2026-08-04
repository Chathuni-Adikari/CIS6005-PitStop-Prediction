"""Model loading, preprocessing, and prediction service."""

from functools import lru_cache
from typing import Any

import joblib
import numpy as np
import pandas as pd

from backend.app.core.config import settings
from backend.app.schemas.prediction import PredictionRequest


@lru_cache(maxsize=1)
def load_artifacts() -> tuple[Any, dict[str, Any]]:
    """Load and cache the trained model and preprocessing objects."""

    if not settings.model_path.exists():
        raise FileNotFoundError(
            f"Model file was not found: {settings.model_path}"
        )

    if not settings.preprocessing_path.exists():
        raise FileNotFoundError(
            "Preprocessing file was not found: "
            f"{settings.preprocessing_path}"
        )

    model = joblib.load(settings.model_path)
    preprocessing = joblib.load(settings.preprocessing_path)

    return model, preprocessing


def preprocess_input(
    request: PredictionRequest,
    preprocessing: dict[str, Any],
) -> pd.DataFrame:
    """Transform one API request into the trained model feature format."""

    payload = request.model_dump(by_alias=True)
    input_data = pd.DataFrame([payload])

    driver_frequency = preprocessing["driver_frequency"]
    one_hot_encoder = preprocessing["one_hot_encoder"]
    robust_scaler = preprocessing["robust_scaler"]
    clipping_limits = preprocessing["clipping_limits"]
    scaling_features = preprocessing["scaling_features"]
    one_hot_features = preprocessing["one_hot_features"]
    final_feature_names = preprocessing["final_feature_names"]

    input_data["Driver_Frequency"] = (
        input_data["Driver"]
        .map(driver_frequency)
        .fillna(0)
    )

    input_data = input_data.drop(columns=["Driver"])

    for column, limits in clipping_limits.items():
        input_data[column] = input_data[column].clip(
            lower=limits["lower"],
            upper=limits["upper"],
        )

    scaled_values = robust_scaler.transform(
        input_data[scaling_features]
    )

    encoded_values = one_hot_encoder.transform(
        input_data[one_hot_features]
    )

    processed_array = np.hstack([
        scaled_values,
        encoded_values,
    ])

    processed_data = pd.DataFrame(
        processed_array,
        columns=final_feature_names,
    )

    return processed_data


def predict_pit_stop(
    request: PredictionRequest,
    threshold: float = 0.5,
) -> dict[str, Any]:
    """Generate the next-lap pit-stop probability and class."""

    model, preprocessing = load_artifacts()

    processed_data = preprocess_input(
        request,
        preprocessing,
    )

    probability = float(
        model.predict_proba(processed_data)[0, 1]
    )

    predicted_class = int(probability >= threshold)

    prediction_label = (
        "Pit stop likely on next lap"
        if predicted_class == 1
        else "Pit stop unlikely on next lap"
    )

    return {
        "pit_next_lap_probability": probability,
        "predicted_class": predicted_class,
        "prediction_label": prediction_label,
        "threshold": threshold,
    }
