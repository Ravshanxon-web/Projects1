import "./Technologies.css";

const groups = [
  { title: "Frontend", count: "08", items: [["JS","JavaScript"],["TS","TypeScript"],["⚛","React"],["5","HTML5"],["3","CSS3"],["Sass","Sass"],["◉","Redux Toolkit"],["✿","React Query"]] },
  { title: "Backend", count: "05", items: [["⬡","Node.js"],["ex","Express.js"],["{}","REST API"],["jwt","JWT Authentication"],["◉","Swagger"]] },
  { title: "Database", count: "03", items: [["●","MongoDB"],["▤","PostgreSQL"],["♨","Firebase"]] },
  { title: "Tools", count: "05", items: [["◇","Git"],["♧","GitHub"],["⌁","VS Code"],["◉","Postman"],["⠿","Figma"]] },
];

export default function Technologies() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <p className="eyebrow">02 / MY TOOLKIT</p>
        <h2 className="section-title">Technologies I Work With</h2>
        <div className="tech-grid">
          {groups.map(group => (
            <article className="tech-card" key={group.title}>
              <div className="tech-heading"><h3>{group.title}</h3><span>{group.count}</span></div>
              <div className="tech-tags">{group.items.map(([icon, name]) => <span className="tech-tag" key={name}><b>{icon}</b>{name}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}