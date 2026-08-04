"""FastAPI application entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.routes import router


app = FastAPI(
    title="CIS6005 Pit Stop Prediction API",
    description=(
        "API for predicting whether a Formula 1 driver "
        "is likely to make a pit stop on the next lap."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    """Return API health status."""

    return {
        "status": "ok",
        "service": "pit-stop-prediction-api",
    }


app.include_router(
    router,
    prefix="/api",
    tags=["Prediction"],
)
