import { HIGHLIGHTS } from "@/lib/siteData";

export default function HighlightsGrid() {
  return (
    <div className="highlights-grid">
      {HIGHLIGHTS.map((item) => (
        <article key={item.category} className="highlight-card">
          <h3>{item.category}</h3>
          <span className="highlight-subtitle">{item.subtitle}</span>
          <ul className="highlight-bullets">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
