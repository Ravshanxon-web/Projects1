import "./Hero.css";
import heroMark from "../assets/hero-mark.svg";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="availability"><i /> AVAILABLE FOR OPPORTUNITIES</div>
          <h1>Building Digital<br />Experiences That<br /><span>Make an Impact.</span></h1>
          <p className="hero-description">
            I'm Qosimxonov Ravshanxon, a Frontend Developer passionate about building scalable web applications, intuitive interfaces, and meaningful digital products.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View My Projects <span>↗</span></a>
            <a className="button button-outline" href="#contact">Contact Me</a>
          </div>
          <div className="social-links"><a href="#projects">♧ GitHub ↗</a><a href="#contact">▣ LinkedIn ↗</a></div>
        </div>
        <div className="hero-art"><img src={heroMark} alt="Abstract orange and charcoal RQ 3D mark" /></div>
        <div className="hero-bottom"><span>BASED IN NAMANGAN, UZBEKISTAN　 /　 WORKING WORLDWIDE</span><a href="#skills">SCROLL TO EXPLORE ↓</a></div>
      </div>
    </section>
  );
}