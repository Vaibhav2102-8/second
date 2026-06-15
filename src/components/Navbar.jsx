import { useState, useEffect } from "react";
import "./Navbar.css";

const links = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "experience", href: "#experience" },
  { label: "certifications", href: "#certifications" },
  { label: "education", href: "#education" },
  { label: "contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav__inner">
        <a href="#hero" className="nav__logo" onClick={(e) => go(e, "#hero")}>
          <span className="nav__logo-bracket">&lt;</span>
          VRB
          <span className="nav__logo-bracket">/&gt;</span>
        </a>

        <button className="nav__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
        </button>

        <ul className={`nav__links${menuOpen ? " nav__links--open" : ""}`}>
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => go(e, l.href)}>
                <span className="nav__num">0{i + 1}.</span> {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
