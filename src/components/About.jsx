import { personal } from "../data/resumeData";
import "./About.css";

const stats = [
  { val: "4+", label: "Years Experience" },
  { val: "3", label: "Cloud Platforms" },
  { val: "4", label: "Certifications" },
  { val: "200M+", label: "Daily Records Processed" },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-label">about me</div>
        <h2 className="section-title">Who I Am</h2>

        <div className="about__grid">
          <div className="about__left">
            <div className="about__terminal">
              <div className="about__terminal-bar">
                <span></span><span></span><span></span>
                <span className="about__terminal-title">profile.json</span>
              </div>
              <pre className="about__code">{`{
  "name": "Vaibhav Reddy Bommidi",
  "role": "Data Engineer",
  "experience": "4+ years",
  "location": "United States",
  "email": "${personal.email}",
  "phone": "${personal.phone}",
  "clouds": ["AWS", "Azure", "GCP"],
  "status": "open_to_opportunities"
}`}</pre>
            </div>
          </div>

          <div className="about__right">
            <p className="about__summary">{personal.summary}</p>
            <div className="about__stats">
              {stats.map((s) => (
                <div key={s.label} className="about__stat">
                  <span className="about__stat-val">{s.val}</span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
