import "./Footer.css";

const links = [["Home","#home"],["About","#about"],["Skills","#skills"],["Experience","#experience"],["Projects","#projects"],["Contact","#contact"]];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home"><strong>R.Q.</strong><span>Qosimxonov Ravshanxon</span></a>
        <nav>{links.map(([label,href])=><a href={href} key={label}>{label}</a>)}</nav>
      </div>
    </footer>
  );
}