"""Prediction request and response schemas."""

from typing import Literal

from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    """Validated input data for pit-stop prediction."""

    Driver: str = Field(min_length=1)
    Compound: Literal[
        "SOFT",
        "MEDIUM",
        "HARD",
        "INTERMEDIATE",
        "WET",
    ]
    Race: str = Field(min_length=1)
    Year: int = Field(ge=2022, le=2025)
    PitStop: int = Field(ge=0, le=1)
    LapNumber: int = Field(ge=1, le=100)
    Stint: int = Field(ge=1, le=10)
    TyreLife: float = Field(ge=0)
    Position: int = Field(ge=1, le=20)
    LapTime_s: float = Field(alias="LapTime (s)", gt=0)
    LapTime_Delta: float
    Cumulative_Degradation: float
    RaceProgress: float = Field(ge=0, le=1)
    Position_Change: float

    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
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
        },
    }


class PredictionResponse(BaseModel):
    """Prediction result returned by the API."""

    pit_next_lap_probability: float
    predicted_class: int
    prediction_label: str
    threshold: float
