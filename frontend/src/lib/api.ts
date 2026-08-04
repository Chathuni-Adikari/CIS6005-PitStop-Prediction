export type PredictionRequest = {
  Driver: string;
  Compound: "SOFT" | "MEDIUM" | "HARD" | "INTERMEDIATE" | "WET";
  Race: string;
  Year: number;
  PitStop: number;
  LapNumber: number;
  Stint: number;
  TyreLife: number;
  Position: number;
  "LapTime (s)": number;
  LapTime_Delta: number;
  Cumulative_Degradation: number;
  RaceProgress: number;
  Position_Change: number;
};

export type PredictionResponse = {
  pit_next_lap_probability: number;
  predicted_class: 0 | 1;
  prediction_label: string;
  threshold: number;
};

export type ModelInfo = {
  model_name: string;
  problem_type: string;
  target: string;
  feature_count: number;
  threshold: number;
  status: string;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

async function parseError(response: Response): Promise<string> {
  try {
    const data = await response.json();

    if (typeof data.detail === "string") {
      return data.detail;
    }

    if (Array.isArray(data.detail)) {
      return data.detail
        .map((item: { msg?: string }) => item.msg)
        .filter(Boolean)
        .join(", ");
    }
  } catch {
    return "Unable to read the server response.";
  }

  return `Request failed with status ${response.status}.`;
}

export async function getModelInfo(): Promise<ModelInfo> {
  const response = await fetch(`${API_BASE_URL}/api/model-info`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json();
}

export async function predictPitStop(
  payload: PredictionRequest,
): Promise<PredictionResponse> {
  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json();
}

