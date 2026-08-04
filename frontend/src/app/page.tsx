"use client";

import { FormEvent, useEffect, useState } from "react";

import {
  getModelInfo,
  ModelInfo,
  predictPitStop,
  PredictionRequest,
  PredictionResponse,
} from "@/lib/api";
import {
  compounds,
  drivers,
  races,
  years,
} from "@/data/form-options";

const initialForm: PredictionRequest = {
  Driver: "VER",
  Compound: "MEDIUM",
  Race: "Bahrain Grand Prix",
  Year: 2025,
  PitStop: 0,
  LapNumber: 24,
  Stint: 2,
  TyreLife: 16,
  Position: 3,
  "LapTime (s)": 92.45,
  LapTime_Delta: -0.35,
  Cumulative_Degradation: -28.4,
  RaceProgress: 0.42,
  Position_Change: 1,
};

const featuredWinners = [
  {
    code: "VER",
    name: "Max Verstappen",
    role: "Race-winning driver",
    number: "01",
  },
  {
    code: "HAM",
    name: "Lewis Hamilton",
    role: "Race-winning driver",
    number: "44",
  },
  {
    code: "LEC",
    name: "Charles Leclerc",
    role: "Race-winning driver",
    number: "16",
  },
];

export default function Home() {
  const [form, setForm] = useState<PredictionRequest>(initialForm);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [modelLoading, setModelLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadModelStatus() {
      try {
        const info = await getModelInfo();
        setModelInfo(info);
      } catch {
        setModelInfo(null);
      } finally {
        setModelLoading(false);
      }
    }

    loadModelStatus();
  }, []);

  function updateField<K extends keyof PredictionRequest>(
    field: K,
    value: PredictionRequest[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const prediction = await predictPitStop(form);
      setResult(prediction);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Prediction request failed.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function resetForm() {
    setForm(initialForm);
    setResult(null);
    setError("");
  }

  const probability = result
    ? Math.round(result.pit_next_lap_probability * 100)
    : 0;

  return (
    <main className="app-shell">
      <div className="ambient-light ambient-light-one" />
      <div className="ambient-light ambient-light-two" />

      <header className="site-header">
        <div className="page-container flex min-h-20 items-center justify-between gap-6">
          <div className="brand">
            <span className="brand-mark" />

            <div>
              <p className="brand-title">PitSense AI</p>
              <p className="brand-subtitle">Motorsport Intelligence</p>
            </div>
          </div>

          <div className="model-status">
            <span
              className={`model-status-dot ${
                modelInfo?.status === "ready"
                  ? "model-status-ready"
                  : "model-status-warning"
              }`}
            />

            <span>
              {modelLoading
                ? "Checking model"
                : modelInfo?.status === "ready"
                  ? "Model ready"
                  : "Model unavailable"}
            </span>
          </div>
        </div>
      </header>

      <section className="hero-section">
        <div className="page-container hero-grid">
          <div className="hero-content">
            <div className="hero-kicker">
              <span className="hero-kicker-line" />
              Next-lap strategy prediction
            </div>

            <h1 className="hero-title">
              Predict the next
              <span>pit-stop decision.</span>
            </h1>

            <p className="hero-description">
              Transform live race conditions into an intelligent strategy
              signal using a trained XGBoost machine-learning model.
            </p>

            <div className="hero-actions">
              <a href="#prediction-form" className="primary-link">
                Start prediction
                <span aria-hidden="true">→</span>
              </a>

              <div className="hero-model-summary">
                <span>Powered by</span>
                <strong>{modelInfo?.model_name ?? "XGBoost"}</strong>
              </div>
            </div>
          </div>

          <div className="car-stage" aria-hidden="true">
            <div className="speed-line speed-line-one" />
            <div className="speed-line speed-line-two" />
            <div className="speed-line speed-line-three" />

            <div className="car-shadow" />

            <div className="formula-car">
              <div className="car-rear-wing" />
              <div className="car-engine-cover" />
              <div className="car-cockpit" />
              <div className="car-halo" />
              <div className="car-nose" />
              <div className="car-front-wing" />

              <div className="car-wheel car-wheel-rear-left" />
              <div className="car-wheel car-wheel-rear-right" />
              <div className="car-wheel car-wheel-front-left" />
              <div className="car-wheel car-wheel-front-right" />

              <div className="car-number">AI</div>
            </div>

            <div className="track-surface">
              <div className="track-line" />
            </div>
          </div>
        </div>
      </section>

      <section className="page-container winner-section">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">Strategy profiles</p>
            <h2 className="section-title">Featured race winners</h2>
          </div>

          <p className="section-description">
            Example driver profiles available within the prediction interface.
          </p>
        </div>

        <div className="winner-grid">
          {featuredWinners.map((winner, index) => (
            <WinnerCard
              key={winner.code}
              winner={winner}
              index={index}
              selected={form.Driver === winner.code}
              onSelect={() => updateField("Driver", winner.code)}
            />
          ))}
        </div>
      </section>

      <section
        id="prediction-form"
        className="page-container prediction-section"
      >
        <div className="dashboard-heading">
          <div>
            <p className="section-eyebrow">Race intelligence</p>
            <h2 className="dashboard-title">
              Build your strategy prediction
            </h2>
          </div>

          <div className="metric-grid">
            <Metric
              label="Model"
              value={modelInfo?.model_name ?? "XGBoost"}
            />
            <Metric
              label="Features"
              value={String(modelInfo?.feature_count ?? 43)}
            />
            <Metric
              label="Threshold"
              value={String(modelInfo?.threshold ?? 0.5)}
            />
          </div>
        </div>

        <div className="dashboard-grid">
          <form
            onSubmit={handleSubmit}
            className="surface-card prediction-form-card"
          >
            <div className="card-heading">
              <div>
                <p className="section-eyebrow">Race input</p>
                <h3>Current race conditions</h3>
              </div>

              <span className="input-count">14 inputs</span>
            </div>

            <div className="form-grid">
              <Field label="Driver">
                <select
                  className="form-control"
                  value={form.Driver}
                  onChange={(event) =>
                    updateField("Driver", event.target.value)
                  }
                >
                  {drivers.map((driver) => (
                    <option key={driver.code} value={driver.code}>
                      {driver.code} — {driver.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Tyre compound">
                <select
                  className="form-control"
                  value={form.Compound}
                  onChange={(event) =>
                    updateField(
                      "Compound",
                      event.target.value as PredictionRequest["Compound"],
                    )
                  }
                >
                  {compounds.map((compound) => (
                    <option key={compound} value={compound}>
                      {compound}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Race">
                <select
                  className="form-control"
                  value={form.Race}
                  onChange={(event) =>
                    updateField("Race", event.target.value)
                  }
                >
                  {races.map((race) => (
                    <option key={race} value={race}>
                      {race}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Season year">
                <select
                  className="form-control"
                  value={form.Year}
                  onChange={(event) =>
                    updateField("Year", Number(event.target.value))
                  }
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </Field>

              <NumberField
                label="Current pit-stop count"
                value={form.PitStop}
                min={0}
                max={1}
                step={1}
                onChange={(value) => updateField("PitStop", value)}
              />

              <NumberField
                label="Lap number"
                value={form.LapNumber}
                min={1}
                max={100}
                step={1}
                onChange={(value) => updateField("LapNumber", value)}
              />

              <NumberField
                label="Stint"
                value={form.Stint}
                min={1}
                max={10}
                step={1}
                onChange={(value) => updateField("Stint", value)}
              />

              <NumberField
                label="Tyre life"
                value={form.TyreLife}
                min={0}
                step={1}
                onChange={(value) => updateField("TyreLife", value)}
              />

              <NumberField
                label="Race position"
                value={form.Position}
                min={1}
                max={20}
                step={1}
                onChange={(value) => updateField("Position", value)}
              />

              <NumberField
                label="Lap time (seconds)"
                value={form["LapTime (s)"]}
                min={0.01}
                step={0.01}
                onChange={(value) => updateField("LapTime (s)", value)}
              />

              <NumberField
                label="Lap-time delta"
                value={form.LapTime_Delta}
                step={0.01}
                onChange={(value) => updateField("LapTime_Delta", value)}
              />

              <NumberField
                label="Cumulative degradation"
                value={form.Cumulative_Degradation}
                step={0.01}
                onChange={(value) =>
                  updateField("Cumulative_Degradation", value)
                }
              />

              <NumberField
                label="Race progress"
                value={form.RaceProgress}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => updateField("RaceProgress", value)}
              />

              <NumberField
                label="Position change"
                value={form.Position_Change}
                step={1}
                onChange={(value) =>
                  updateField("Position_Change", value)
                }
              />
            </div>

            {error && (
              <div className="error-message" role="alert">
                <strong>Prediction failed</strong>
                <span>{error}</span>
              </div>
            )}

            <div className="form-actions">
              <button
                type="submit"
                className="primary-button"
                disabled={isLoading || modelInfo?.status !== "ready"}
              >
                {isLoading ? (
                  <>
                    <span className="button-loader" />
                    Analysing race data
                  </>
                ) : (
                  <>
                    Generate prediction
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Reset
              </button>
            </div>
          </form>

          <aside
            className={`surface-card result-card ${
              result ? "result-card-active" : ""
            }`}
          >
            <div className="card-heading">
              <div>
                <p className="section-eyebrow">Prediction result</p>
                <h3>Strategy signal</h3>
              </div>

              {result && (
                <span
                  className={`result-badge ${
                    result.predicted_class === 1
                      ? "result-badge-pit"
                      : "result-badge-stay"
                  }`}
                >
                  {result.predicted_class === 1
                    ? "Pit signal"
                    : "Stay out"}
                </span>
              )}
            </div>

            {result ? (
              <div className="result-content">
                <div className="probability-ring-wrapper">
                  <div
                    className="probability-ring"
                    style={{
                      background: `conic-gradient(
                        #e10600 ${probability}%,
                        rgba(255, 255, 255, 0.08) ${probability}% 100%
                      )`,
                    }}
                  >
                    <div className="probability-ring-inner">
                      <span className="probability-value">
                        {probability}
                      </span>
                      <span className="probability-symbol">%</span>
                    </div>
                  </div>
                </div>

                <div className="result-message">
                  <p>Model decision</p>
                  <h4>{result.prediction_label}</h4>
                  <span>
                    Confidence calculated from the submitted race conditions.
                  </span>
                </div>

                <div className="result-details">
                  <ResultDetail
                    label="Prediction class"
                    value={String(result.predicted_class)}
                  />
                  <ResultDetail
                    label="Threshold"
                    value={String(result.threshold)}
                  />
                  <ResultDetail
                    label="Probability"
                    value={result.pit_next_lap_probability.toFixed(4)}
                  />
                </div>
              </div>
            ) : (
              <div className="empty-result">
                <div className="mini-car" aria-hidden="true">
                  <span className="mini-car-body" />
                  <span className="mini-car-wheel mini-wheel-one" />
                  <span className="mini-car-wheel mini-wheel-two" />
                </div>

                <h4>Awaiting race data</h4>

                <p>
                  Complete the race-condition form and generate a prediction
                  to view the strategy probability.
                </p>
              </div>
            )}
          </aside>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-container footer-content">
          <div>
            <strong>PitSense AI</strong>
            <span>CIS6005 Computational Intelligence</span>
          </div>

          <p>
            Machine-learning decision support for academic analysis
          </p>
        </div>
      </footer>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="field-wrapper">
      <span className="form-label">{label}</span>
      {children}
    </label>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <Field label={label}>
      <input
        className="form-control"
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        required
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </Field>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="metric-card">
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  );
}

function WinnerCard({
  winner,
  index,
  selected,
  onSelect,
}: {
  winner: {
    code: string;
    name: string;
    role: string;
    number: string;
  };
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`winner-card ${selected ? "winner-card-selected" : ""}`}
      onClick={onSelect}
      style={{
        animationDelay: `${index * 120}ms`,
      }}
    >
      <span className="winner-number">{winner.number}</span>

      <span className="winner-card-content">
        <span className="winner-code">{winner.code}</span>
        <strong>{winner.name}</strong>
        <small>{winner.role}</small>
      </span>

      <span className="winner-arrow" aria-hidden="true">
        ↗
      </span>
    </button>
  );
}

function ResultDetail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}