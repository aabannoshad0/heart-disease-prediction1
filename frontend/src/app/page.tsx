
"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    age: "45",
    sex: "1",
    cp: "0",
    trestbps: "120",
    chol: "200",
    fbs: "0",
    restecg: "1",
    thalach: "150",
    exang: "0",
    oldpeak: "1",
    slope: "1",
    ca: "0",
    thal: "2",
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setError("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          Object.fromEntries(
            Object.entries(form).map(([key, value]) => [key, Number(value)])
          )
        ),
      });

      if (!response.ok) throw new Error("Prediction failed");

      const data = await response.json();
      setResult(data.result);
    } catch {
      setError("Unable to connect to the prediction server.");
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    ["age", "Age", "number"],
    ["trestbps", "Resting Blood Pressure", "number"],
    ["chol", "Cholesterol", "number"],
    ["thalach", "Maximum Heart Rate", "number"],
    ["oldpeak", "Oldpeak", "number"],
  ];

  const options: Record<string, string[]> = {
    sex: ["0", "1"],
    cp: ["0", "1", "2", "3"],
    fbs: ["0", "1"],
    restecg: ["0", "1", "2"],
    exang: ["0", "1"],
    slope: ["0", "1", "2"],
    ca: ["0", "1", "2", "3", "4"],
    thal: ["0", "1", "2", "3"],
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20";

  return (
    <main className="min-h-screen bg-[#080f1e] text-white">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0b1426] p-6 lg:block">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/15 text-2xl">
              ♥
            </div>
            <div>
              <h2 className="font-bold">CardioAI</h2>
              <p className="text-xs text-slate-500">Prediction System</p>
            </div>
          </div>

          <div className="mt-12">
            <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">
              Workspace
            </p>
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm font-medium text-cyan-300">
              ◈ Overview
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-sm font-semibold">Model Information</p>
            <p className="mt-3 text-xs text-slate-400">Algorithm</p>
            <p className="mt-1 text-sm">Logistic Regression</p>
            <p className="mt-3 text-xs text-slate-400">Framework</p>
            <p className="mt-1 text-sm">Scikit-learn</p>
            <p className="mt-3 text-xs text-slate-400">Backend</p>
            <p className="mt-1 text-sm">FastAPI</p>
          </div>

          <div className="mt-8 text-xs leading-6 text-slate-500">
            Educational Machine Learning Project
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1 p-5 md:p-10">

          {/* Header */}
          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-cyan-400">MACHINE LEARNING DASHBOARD</p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">
                Heart Disease Prediction
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Explore an educational Logistic Regression model.
              </p>
            </div>

            <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
              ● API Connected
            </div>
          </header>

          {/* Overview Cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-[#101b30] p-5">
              <p className="text-sm text-slate-400">ML Algorithm</p>
              <h3 className="mt-3 text-xl font-bold">Logistic Regression</h3>
              <p className="mt-2 text-xs text-cyan-400">Classification Model</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#101b30] p-5">
              <p className="text-sm text-slate-400">Dataset</p>
              <h3 className="mt-3 text-xl font-bold">Heart Disease</h3>
              <p className="mt-2 text-xs text-cyan-400">13 Input Features</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#101b30] p-5 sm:col-span-2 xl:col-span-1">
              <p className="text-sm text-slate-400">Application Status</p>
              <h3 className="mt-3 text-xl font-bold">Development</h3>
              <p className="mt-2 text-xs text-cyan-400">Local Environment</p>
            </div>
          </div>

          {/* Prediction Form */}
          <div className="grid gap-7 xl:grid-cols-[1.5fr_1fr]">

            <div className="rounded-2xl border border-slate-800 bg-[#101b30] p-6 md:p-8">
              <div className="mb-7">
                <p className="text-sm font-semibold text-cyan-400">MODEL INPUT</p>
                <h2 className="mt-2 text-2xl font-bold">Prediction Form</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Enter sample feature values to test the model.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  {fields.map(([name, label]) => (
                    <label key={name} className="text-sm text-slate-300">
                      {label}
                      <input
                        required
                        type="number"
                        step="any"
                        name={name}
                        value={form[name as keyof typeof form]}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </label>
                  ))}

                  {Object.entries(options).map(([name, choices]) => (
                    <label key={name} className="text-sm text-slate-300">
                      {name.toUpperCase()}
                      <select
                        name={name}
                        value={form[name as keyof typeof form]}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {choices.map((value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 w-full rounded-xl bg-cyan-400 px-5 py-4 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Run Model Prediction →"}
                </button>
              </form>
            </div>

            {/* Result Panel */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-slate-800 bg-[#101b30] p-6">
                <p className="text-sm font-semibold text-cyan-400">MODEL OUTPUT</p>
                <h2 className="mt-2 text-2xl font-bold">Prediction Result</h2>

                {!result && !error && (
                  <div className="mt-8 rounded-xl border border-dashed border-slate-700 p-8 text-center">
                    <div className="text-4xl text-slate-600">⌁</div>
                    <p className="mt-4 font-medium text-slate-300">
                      No prediction yet
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      Submit the form to display the model output.
                    </p>
                  </div>
                )}

                {result && (
                  <div className="mt-8 rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-6">
                    <div className="text-3xl text-cyan-300">✓</div>
                    <p className="mt-4 text-sm text-slate-400">Model-generated result</p>
                    <h3 className="mt-2 text-xl font-bold text-cyan-300">
                      {result}
                    </h3>
                  </div>
                )}

                {error && (
                  <p className="mt-6 rounded-xl bg-red-400/10 p-4 text-sm text-red-300">
                    {error}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#101b30] p-6">
                <h3 className="font-bold">About This Project</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  This project demonstrates how a Logistic Regression
                  classification model can process structured sample data
                  and return a predicted class.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Python", "Pandas", "Scikit-learn", "FastAPI", "Next.js"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-700 px-3 py-1 text-xs text-cyan-300"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <footer className="mt-8 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
            <p className="text-sm font-semibold text-amber-300">
              Educational Disclaimer
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              This application is an educational machine learning demonstration.
              It has not been clinically validated and is not intended for
              diagnosis, treatment, or healthcare decisions.
            </p>
          </footer>

          <p className="mt-8 text-center text-xs text-slate-600">
            CardioAI · Built with Next.js, FastAPI and Scikit-learn
          </p>
        </section>
      </div>
    </main>
  );
}

