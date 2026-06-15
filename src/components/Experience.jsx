import { useState } from "react";
import { experience } from "../data/resumeData";
import "./Experience.css";

const cloudColor = {
  AWS: "#f59e0b",
  Azure: "#3b82f6",
  GCP: "#22c55e",
  Data: "#a78bfa",
};

function getCloud(title) {
  if (title.includes("AWS")) return "AWS";
  if (title.includes("Azure")) return "Azure";
  if (title.includes("GCP")) return "GCP";
  return "Data";
}

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-label">work history</div>
        <h2 className="section-title">Experience</h2>

        <div className="exp__timeline">
          {experience.map((job, i) => {
            const cloud = getCloud(job.title);
            const color = cloudColor[cloud];
            const isOpen = open === i;
            return (
              <div key={i} className={`exp__item${isOpen ? " exp__item--open" : ""}`}>
                <div className="exp__line">
                  <div className="exp__dot" style={{ borderColor: color, boxShadow: isOpen ? `0 0 10px ${color}40` : "none" }} />
                  {i < experience.length - 1 && <div className="exp__connector" />}
                </div>

                <div className="exp__card" onClick={() => setOpen(isOpen ? -1 : i)}>
                  <div className="exp__card-top">
                    <div>
                      <div className="exp__cloud" style={{ color }}>[{cloud}]</div>
                      <h3 className="exp__title">{job.title}</h3>
                      <div className="exp__company">
                        {job.company} <span>·</span> {job.location}
                      </div>
                    </div>
                    <div className="exp__right">
                      <div className="exp__period" style={{ color }}>{job.period}</div>
                      <span className={`exp__toggle${isOpen ? " exp__toggle--open" : ""}`}>+</span>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="exp__body">
                      <div className="exp__env">
                        <span className="exp__env-label">$ env</span> {job.environment}
                      </div>
                      <ul className="exp__bullets">
                        {job.bullets.map((b, j) => (
                          <li key={j}>
                            <span className="exp__bullet-arrow" style={{ color }}>›</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
