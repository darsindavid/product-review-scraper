import { useState } from "react";
import reviewsData from "./reviews.json";

type Review = {
  title: string;
  review: string;
  date: string;
  rating: number | null;
  reviewer: string;
  source: string;
};

function highlight(text: string, query: string) {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${query})`, "gi"));
  return parts.map((p, i) =>
    p.toLowerCase() === query.toLowerCase() ? <mark key={i}>{p}</mark> : p
  );
}

export default function App() {
  const reviews: Review[] = reviewsData;
  const [query, setQuery] = useState("");

  const filtered = reviews.filter((r) =>
    r.review.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", padding: 40 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", color: "#e5e7eb" }}>
        <h1>Product Reviews Explorer</h1>
        <p>Structured SaaS review data parsed from multiple sources</p>

        <div style={{ background: "#fef3c7", padding: 12, marginTop: 16 }}>
          Offline mode enabled using captured HTML snapshots for reliability
        </div>

        <input
          placeholder="Search reviews"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ marginTop: 24, padding: 10, width: "100%" }}
        />

        <div style={{ marginTop: 32 }}>
          {filtered.map((r, i) => (
            <div
              key={i}
              style={{
                background: "#ffffff",
                color: "#111",
                padding: 20,
                borderRadius: 8,
                marginBottom: 16,
              }}
            >
              <h3>{r.title}</h3>
              <small>
                {r.source} · {r.date} · {r.reviewer}
              </small>
              <p>{highlight(r.review, query)}</p>
            </div>
          ))}

          {filtered.length === 0 && (
            <p style={{ color: "#9ca3af" }}>No matching reviews found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
