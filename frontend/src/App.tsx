import { useState } from "react";
import reviewsData from "./reviews.json";

type Review = {
  title: string;
  review: string;
  source: string;
  tags: string[];
};


function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div
      style={{
        padding: "12px 16px",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        background: "#ffffff",
        minWidth: "160px",
      }}
    >
      <div style={{ fontSize: "12px", color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: "18px", fontWeight: 600 }}>{value}</div>
    </div>
  );
}

function highlightText(text: string, query: string) {
  if (!query) return text;

  const parts = text.split(new RegExp(`(${query})`, "gi"));

  return parts.map((part, idx) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark
        key={idx}
        style={{
          backgroundColor: "#fde68a",
          padding: "0 2px",
          borderRadius: "3px",
        }}
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function App() {
  const reviews: Review[] = reviewsData;
  const [query, setQuery] = useState("");

  const filteredReviews = reviews.filter((r) =>
    r.review.toLowerCase().includes(query.toLowerCase())
  );

  const avgLength =
    reviews.length === 0
      ? 0
      : Math.round(
          reviews.reduce((acc, r) => acc + r.review.length, 0) /
            reviews.length
        );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111827",
        padding: "40px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <h1 style={{ fontSize: "36px", fontWeight: 700, color: "#f9fafb" }}>
          Product Reviews
        </h1>
        <p style={{ color: "#9ca3af", marginTop: "8px" }}>
          Extracted reviews visualized from scraper output
        </p>
        <div
  style={{
    marginTop: "16px",
    padding: "12px 16px",
    background: "#fef3c7",
    border: "1px solid #fde68a",
    borderRadius: "8px",
    color: "#92400e",
    maxWidth: "700px",
  }}
>
  Running in offline mode using captured HTML snapshots to ensure deterministic
  parsing and reliable review extraction.
</div>


        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "24px",
            flexWrap: "wrap",
          }}
        >
          <Stat label="Total Reviews" value={reviews.length} />
          <Stat label="Avg Review Length" value={avgLength} />
          <Stat label="Source" value="SoftwareAdvice (Offline)" />
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search reviews..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            marginTop: "32px",
            padding: "12px 14px",
            width: "100%",
            maxWidth: "420px",
            borderRadius: "8px",
            border: "1px solid #374151",
            background: "#1f2933",
            color: "#f9fafb",
            outline: "none",
          }}
        />
        <div
  style={{
    marginTop: "32px",
    padding: "20px",
    borderRadius: "12px",
    background: "#1f2937",
    color: "#e5e7eb",
  }}
>
  <h3 style={{ marginBottom: "8px" }}>Insights</h3>
  <ul style={{ paddingLeft: "20px", lineHeight: 1.6 }}>
    <li>Most common theme: <b>business evaluation</b></li>
    <li>Reviews frequently mention <b>pricing</b> and <b>features</b></li>
    <li>Data source currently running in <b>offline mode</b></li>
  </ul>
</div>


        {/* Reviews */}
        
        <div
          style={{
            marginTop: "32px",
            display: "grid",
            gap: "20px",
          }}
        >
          {filteredReviews.map((r, idx) => (
            <div
              key={idx}
              style={{
                background: "#ffffff",
                borderRadius: "12px",
                padding: "20px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                {r.title}
              </h3>
              <p style={{ color: "#374151", lineHeight: 1.6 }}>
                {highlightText(r.review, query)}
              </p>
              <div
  style={{
    marginTop: "12px",
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  }}
>
  {r.tags.map((tag, i) => (
    <span
      key={i}
      style={{
        fontSize: "12px",
        padding: "4px 10px",
        background: "#e0f2fe",
        color: "#0369a1",
        borderRadius: "999px",
        fontWeight: 500,
      }}
    >
      #{tag}
    </span>
  ))}
</div>

            </div>
            
          ))}
          
          

          {filteredReviews.length === 0 && (
            <div
              style={{
                marginTop: "24px",
                padding: "32px",
                border: "2px dashed #374151",
                borderRadius: "12px",
                color: "#9ca3af",
                textAlign: "center",
              }}
            >
              No reviews match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
