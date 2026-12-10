import "./BeyondCoding.css";

const activities = [
  ["01","Frontend Development Instructor","Making JavaScript and React approachable."],
  ["02","Student mentoring","Guidance, feedback, and the confidence to grow."],
  ["03","Practical project-based learning","Real briefs. Real challenges. Real progress."],
  ["04","Technical knowledge sharing","Because what we learn is better when shared."],
];

export default function BeyondCoding() {
  return (
    <section className="beyond-section">
      <div className="container beyond-grid">
        <div className="beyond-copy">
          <p className="eyebrow">05 / GROWING TOGETHER</p>
          <h2>Beyond Coding</h2>
          <h3>Good developers build.<br/>Great communities share.</h3>
          <p>Helping the next generation turn curiosity into confidence, one project at a time.</p>
          <div className="mentored"><strong>100+</strong><span>students mentored.<br/>Countless possibilities.</span></div>
        </div>
        <div className="beyond-list">
          {activities.map(([n,title,desc])=><div className="beyond-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}