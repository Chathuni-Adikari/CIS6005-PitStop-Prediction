"""Tests for FastAPI health, model information, and prediction endpoints."""

from fastapi.testclient import TestClient

from backend.app.main import app


client = TestClient(app)


def valid_prediction_payload() -> dict[str, object]:
    """Return one valid prediction request."""

    return {
        "Driver": "VER",
        "Compound": "MEDIUM",
        "Race": "Bahrain Grand Prix",
        "Year": 2025,
        "PitStop": 0,
        "LapNumber": 24,
        "Stint": 2,
        "TyreLife": 16,
        "Position": 3,
        "LapTime (s)": 92.45,
        "LapTime_Delta": -0.35,
        "Cumulative_Degradation": -28.4,
        "RaceProgress": 0.42,
        "Position_Change": 1,
    }


def test_health_endpoint_returns_ok() -> None:
    """Verify the health endpoint."""

    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "pit-stop-prediction-api",
    }


def test_model_info_endpoint_returns_ready() -> None:
    """Verify that the model is loaded and ready."""

    response = client.get("/api/model-info")
    body = response.json()

    assert response.status_code == 200
    assert body["model_name"] == "XGBClassifier"
    assert body["target"] == "PitNextLap"
    assert body["feature_count"] == 43
    assert body["status"] == "ready"


def test_prediction_endpoint_returns_valid_result() -> None:
    """Verify a valid prediction request."""

    response = client.post(
        "/api/predict",
        json=valid_prediction_payload(),
    )
    body = response.json()

    assert response.status_code == 200
    assert 0 <= body["pit_next_lap_probability"] <= 1
    assert body["predicted_class"] in [0, 1]
    assert body["threshold"] == 0.5
    assert body["prediction_label"] in [
        "Pit stop likely on next lap",
        "Pit stop unlikely on next lap",
    ]


def test_prediction_endpoint_rejects_invalid_input() -> None:
    """Verify automatic request validation."""

    invalid_payload = valid_prediction_payload()
    invalid_payload["Compound"] = "UNKNOWN"
    invalid_payload["Year"] = 2030
    invalid_payload["RaceProgress"] = 2

    response = client.post(
        "/api/predict",
        json=invalid_payload,
    )

    assert response.status_code == 422
    assert "detail" in response.json()
