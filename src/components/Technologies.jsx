
import "./Technologies.css";

function Technologies() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <p className="eyebrow">02 / MY TOOLKIT</p>

        <h2 className="section-title">
          Technologies I Work With
        </h2>

        <div className="tech-grid">

          <div className="tech-card">
            <h3>Frontend <span>08</span></h3>
            <div className="tech-tags">
              <span>JS - JavaScript</span>
              <span>TS - TypeScript</span>
              <span>⚛ React</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Sass</span>
              <span>Redux Toolkit</span>
              <span>React Query</span>
            </div>
          </div>

          <div className="tech-card">
            <h3>Backend <span>05</span></h3>
            <div className="tech-tags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST API</span>
              <span>JWT Authentication</span>
              <span>Swagger</span>
            </div>
          </div>

          <div className="tech-card">
            <h3>Database <span>03</span></h3>
            <div className="tech-tags">
              <span>MongoDB</span>
              <span>PostgreSQL</span>
              <span>Firebase</span>
            </div>
          </div>

          <div className="tech-card">
            <h3>Tools <span>05</span></h3>
            <div className="tech-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
              <span>Figma</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Technologies;
