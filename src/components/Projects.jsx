
import "./Projects.css";

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">

        <div className="projects-heading">
          <div>
            <p className="eyebrow">04 / BUILT WITH PURPOSE</p>
            <h2 className="section-title">Selected Works</h2>
          </div>

          <p>
            A selection of ideas turned into interfaces.
            <br />
            Concept previews shown below.
          </p>
        </div>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-preview weather">
              <h2>24° ☀</h2>
              <h3>Weather Dashboard</h3>
              <p>Namangan, Uzbekistan</p>
            </div>
            <h3>Weather Dashboard</h3>
            <p>A modern weather application. Forecasts, at a glance.</p>
            <div className="project-tags">
              <span>React</span>
              <span>REST API</span>
              <span>CSS3</span>
            </div>
            <div className="project-links">
              <span>Live Demo ↗</span>
              <span>GitHub Repository ↗</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-preview fitness">
              <h2>Your strongest self starts here.</h2>
              <p>Move with purpose. Build lasting habits.</p>
            </div>
            <h3>Fit-Lex</h3>
            <p>A fitness and health platform. Built for better habits.</p>
            <div className="project-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
            <div className="project-links">
              <span>Live Demo ↗</span>
              <span>GitHub Repository ↗</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-preview ai">
              <h2>Big ideas.</h2>
              <h3>Meet your unfair advantage.</h3>
              <p>What would you like to create today?</p>
            </div>
            <h3>BazeAI</h3>
            <p>An AI-powered digital product. From thought to possibility.</p>
            <div className="project-tags">
              <span>TypeScript</span>
              <span>React</span>
              <span>REST API</span>
            </div>
            <div className="project-links">
              <span>Live Demo ↗</span>
              <span>GitHub Repository ↗</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-preview coin">
              <h2>2,450</h2>
              <p>YOUR LEARNING BALANCE</p>
              <h3>Algoritm Coin</h3>
            </div>
            <h3>Algoritm Coin</h3>
            <p>A digital platform. Making everyday progress rewarding.</p>
            <div className="project-tags">
              <span>React</span>
              <span>Redux Toolkit</span>
              <span>Node.js</span>
            </div>
            <div className="project-links">
              <span>Live Demo ↗</span>
              <span>GitHub Repository ↗</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-preview travel">
              <h2>Less ordinary.</h2>
              <h3>More out there.</h3>
              <p>Find your next destination.</p>
            </div>
            <h3>TRIPI</h3>
            <p>A travel-related web application. Find your next somewhere.</p>
            <div className="project-tags">
              <span>React</span>
              <span>React Query</span>
              <span>REST API</span>
            </div>
            <div className="project-links">
              <span>Live Demo ↗</span>
              <span>GitHub Repository ↗</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-preview notes">
              <h2>A little space</h2>
              <h3>For your big ideas.</h3>
              <p>Notes · Ideas · Favorites</p>
            </div>
            <h3>NotesPro</h3>
            <p>A productivity and note-taking application. Space to think.</p>
            <div className="project-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>Firebase</span>
            </div>
            <div className="project-links">
              <span>Live Demo ↗</span>
              <span>GitHub Repository ↗</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;
