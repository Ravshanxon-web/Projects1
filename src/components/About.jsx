import "./About.css";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-main">
          <div className="portrait-card">
            <span className="portrait-label">PORTRAIT / 01</span>
            <strong>R.Q.</strong>
            <div><h3>Qosimxonov Ravshanxon</h3><p>Professional portrait to be added</p></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">01 / THE PERSON BEHIND THE PIXELS</p>
            <h2>A Little About Me</h2>
            <p>I'm a Frontend Developer who enjoys creating modern web applications. I work with frontend technologies, focusing on clean interfaces, performance, and great user experiences. I also enjoy learning new technologies and sharing what I learn.</p>
            <div className="about-points"><span>Clean architecture</span><span>Thoughtful interfaces</span><span>Lifelong learning</span></div>
          </div>
        </div>
        <div className="stats-row">
          <div><strong>3+</strong><span>Years of Experience</span></div>
          <div><strong>15+</strong><span>Projects</span></div>
          <div><strong>100+</strong><span>Students Mentored</span></div>
        </div>
      </div>
    </section>
  );
}