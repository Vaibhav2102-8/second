import { personal } from "../data/resumeData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__text">
          <span className="footer__green">// </span>
          {personal.name} · {new Date().getFullYear()}
        </span>
        <span className="footer__text">
          <span className="footer__green">built with</span> React + Vite · GitHub Pages
        </span>
      </div>
    </footer>
  );
}
