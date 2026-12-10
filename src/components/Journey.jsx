import "./Journey.css";

const points = [
  "Developing modern web applications.",
  "Building reusable UI components.",
  "Mentoring frontend development students.",
  "Teaching JavaScript and React.",
  "Working on real-world educational projects.",
];

export default function Journey() {
  return (
    <section className="section journey-section" id="experience">
      <div className="container">
        <p className="eyebrow">03 / LEARNING, BUILDING, GROWING</p>
        <h2 className="section-title">Professional Journey</h2>
        <div className="journey-item">
          <div className="journey-date"><strong>October 2023 — Present</strong><span>Namangan, Uzbekistan</span></div>
          <div className="journey-details">
            <h3>Frontend Developer &amp; Instructor</h3>
            <h4>Algoritm Ta'lim</h4>
            <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}