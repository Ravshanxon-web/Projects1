import "./Header.css";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home">
          <strong>R.Q.</strong>
          <span>Qosimxonov Ravshanxon</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-cv" href="#contact">Download CV <span>↗</span></a>
      </div>
    </header>
  );
}