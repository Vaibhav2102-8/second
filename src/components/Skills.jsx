import { useState } from "react";
import { skills } from "../data/resumeData";
import "./Skills.css";

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-label">technical skills</div>
        <h2 className="section-title">Tech Stack</h2>

        <div className="skills__layout">
          <ul className="skills__tabs">
            {skills.map((g, i) => (
              <li
                key={g.category}
                className={`skills__tab${active === i ? " skills__tab--active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="skills__tab-arrow">{active === i ? "▶" : " "}</span>
                {g.category}
              </li>
            ))}
          </ul>

          <div className="skills__panel">
            <div className="skills__panel-header">
              <span className="skills__panel-file">{skills[active].category.toLowerCase().replace(/ /g, "_")}.txt</span>
            </div>
            <div className="skills__panel-body">
              {skills[active].items.map((item, i) => (
                <div key={item} className="skills__item">
                  <span className="skills__item-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="skills__item-name">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
