import { useState } from "react";
import { Link } from "wouter";
import { formatIndianCurrency } from "@/lib/utils";

interface Estimate {
  low: number;
  mid: number;
  high: number;
  confidence: "low" | "medium" | "high";
  insight: string;
}

const STEPS = [
  { icon: "📸", title: "List your home", desc: "Add photos, details, and set your price. It's free to list on Zaloxy." },
  { icon: "👀", title: "Get seen by buyers", desc: "Your listing reaches lakhs of buyers actively searching in Tricity." },
  { icon: "🤝", title: "Close the deal", desc: "Connect with verified agents or sell directly. We guide you through every step." },
];

export default function Sell() {
  const [step, setStep] = useState<1 | 2>(1);
  const [addr, setAddr] = useState("");
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [error, setError] = useState("");

  const getEstimate = async () => {
    if (!addr.trim()) return;
    setLoading(true);
    setError("");
    setEstimate(null);
    try {
      const res = await fetch("/api/valuation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: addr.trim() }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setEstimate(data);
      setStep(2);
    } catch {
      setError("Could not generate an estimate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const confidenceColor = estimate?.confidence === "high" ? "#2d7d32" : estimate?.confidence === "medium" ? "#f57c00" : "#c62828";

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 20px", fontFamily: "inherit" }}>
      <h1 style={{ fontSize: 36, fontWeight: 800, color: "#2d2d2d", marginBottom: 8 }}>
        Sell your home faster with Zaloxy
      </h1>
      <p style={{ fontSize: 18, color: "#595959", marginBottom: 40 }}>
        Find out how much your Mohali or Chandigarh home is worth — powered by AI.
      </p>

      {/* Estimate Card */}
      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 32, marginBottom: 48 }}>
        {step === 1 && (
          <>
            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: "#2d2d2d" }}>
              What's your home worth?
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input
                value={addr}
                onChange={(e) => setAddr(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && getEstimate()}
                placeholder="Enter your home address, e.g. Sector 82, Mohali or Phase 7, SAS Nagar"
                style={{
                  flex: 1, minWidth: 240,
                  border: "1px solid #ccc", borderRadius: 4,
                  padding: "12px 16px", fontSize: 15, outline: "none",
                  fontFamily: "inherit",
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#1277e1"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#ccc"; }}
              />
              <button
                onClick={getEstimate}
                disabled={loading || !addr.trim()}
                style={{
                  background: "#1277e1", color: "#fff", border: "none", borderRadius: 4,
                  padding: "12px 28px", fontWeight: 700, fontSize: 15,
                  cursor: loading || !addr.trim() ? "not-allowed" : "pointer",
                  opacity: !addr.trim() ? 0.6 : 1,
                  fontFamily: "inherit",
                  whiteSpace: "nowrap",
                }}
              >
                {loading ? "Estimating…" : "Get Zaloxy Estimate"}
              </button>
            </div>
            {error && (
              <div style={{ marginTop: 12, color: "#c62828", fontSize: 14 }}>{error}</div>
            )}
          </>
        )}

        {step === 2 && estimate && (
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "#2d2d2d" }}>
              Zaloxy Estimate for: <span style={{ color: "#1277e1" }}>{addr}</span>
            </div>

            {/* Three estimate cards */}
            <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
              {([
                ["Low Estimate", estimate.low, "#e8f4e8", "#2d7d32"],
                ["Zaloxy Estimate", estimate.mid, "#e8f0ff", "#1277e1"],
                ["High Estimate", estimate.high, "#fff8e1", "#f57c00"],
              ] as [string, number, string, string][]).map(([label, val, bg, col]) => (
                <div key={label} style={{ flex: 1, minWidth: 140, background: bg, borderRadius: 8, padding: "20px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: col }}>{formatIndianCurrency(val)}</div>
                </div>
              ))}
            </div>

            {/* Confidence badge */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: "#666" }}>Confidence:</span>
              <span style={{ background: "#f4f4f4", borderRadius: 4, padding: "3px 10px", fontSize: 12, fontWeight: 700, color: confidenceColor, textTransform: "capitalize" }}>
                {estimate.confidence}
              </span>
            </div>

            {/* Insight */}
            <div style={{ background: "#f9f9f9", borderRadius: 6, padding: "14px 18px", fontSize: 14, color: "#595959", marginBottom: 24, lineHeight: 1.6 }}>
              💡 {estimate.insight}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/post-property">
                <button style={{ flex: 1, minWidth: 180, background: "#1277e1", color: "#fff", border: "none", borderRadius: 4, padding: "13px 20px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>
                  List My Home on Zaloxy
                </button>
              </Link>
              <button
                onClick={() => { setStep(1); setAddr(""); setEstimate(null); }}
                style={{ border: "1px solid #ccc", borderRadius: 4, padding: "13px 24px", fontWeight: 600, fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}
              >
                Try Another Address
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3 Steps */}
      <div>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: "#2d2d2d" }}>3 steps to sell on Zaloxy</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {STEPS.map(({ icon, title, desc }) => (
            <div key={title} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: "28px 24px" }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{icon}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#2d2d2d", marginBottom: 8 }}>{title}</div>
              <div style={{ fontSize: 14, color: "#595959", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Zaloxy */}
      <div style={{ marginTop: 48, background: "#f0f6ff", borderRadius: 8, padding: "32px 28px" }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20, color: "#2d2d2d" }}>Why sell with Zaloxy?</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {[
            { stat: "Free", label: "to list your property" },
            { stat: "10,000+", label: "active buyers in Tricity" },
            { stat: "48 hrs", label: "avg. time to first inquiry" },
            { stat: "AI-powered", label: "instant home valuation" },
          ].map(({ stat, label }) => (
            <div key={stat} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#1277e1", marginBottom: 4 }}>{stat}</div>
              <div style={{ fontSize: 14, color: "#595959" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
