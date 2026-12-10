
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <div className="logo">
          <h2>R.Q.</h2>
          <p>Qosimxonov Ravshanxon</p>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="cv">
          Download CV ↗
        </a>

      </div>
    </header>
  );
}

export default Header;
