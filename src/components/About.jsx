
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="about-main">

          <div className="portrait-card">
            <p>PORTRAIT / 01</p>
            <h1>R.Q.</h1>
            <div>
              <h3>Qosimxonov Ravshanxon</h3>
              <p>Professional portrait to be added</p>
            </div>
          </div>

          <div className="about-copy">
            <p className="eyebrow">
              01 / THE PERSON BEHIND THE PIXELS
            </p>

            <h2>A Little About Me</h2>

            <p>
              I'm a Frontend Developer who enjoys creating modern
              web applications. I work with frontend technologies,
              focusing on clean interfaces, performance, and great
              user experiences. I also enjoy learning new
              technologies and sharing what I learn.
            </p>

            <div className="about-points">
              <span>Clean architecture</span>
              <span>Thoughtful interfaces</span>
              <span>Lifelong learning</span>
            </div>
          </div>

        </div>

        <div className="stats-row">
          <div>
            <h2>3+</h2>
            <p>Years of Experience</p>
          </div>

          <div>
            <h2>15+</h2>
            <p>Projects</p>
          </div>

          <div>
            <h2>100+</h2>
            <p>Students Mentored</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
