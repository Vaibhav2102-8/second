import { useEffect, useState } from "react";
import { personal } from "../data/resumeData";
import "./Hero.css";

const roles = ["Data Engineer", "Pipeline Architect", "Cloud Data Engineer", "Big Data Specialist"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero">
      <div className="hero__inner">
        <div className="hero__prompt">
          <span className="hero__ps1">vaibhav@portfolio<span className="hero__tilde">:~$</span></span>
          <span className="hero__cmd"> whoami</span>
        </div>

        <h1 className="hero__name">{personal.name}</h1>

        <div className="hero__role-line">
          <span className="hero__role-prefix">role: </span>
          <span className="hero__role">{displayed}</span>
          <span className="hero__cursor">|</span>
        </div>

        <p className="hero__summary">{personal.summary}</p>

        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={() => go("#experience")}>
            ./view-experience.sh
          </button>
          <button className="hero__btn hero__btn--ghost" onClick={() => go("#contact")}>
            ./contact.sh
          </button>
        </div>

        <div className="hero__tags">
          {["Spark", "Databricks", "Kafka", "AWS", "Azure", "GCP", "Airflow", "PySpark"].map((t) => (
            <span key={t} className="hero__tag">#{t}</span>
          ))}
        </div>
      </div>

      <div className="hero__grid-overlay" aria-hidden="true" />
    </section>
  );
}
