import { education } from "../data/resumeData";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-label">academic background</div>
        <h2 className="section-title">Education</h2>

        <div className="edu__list">
          {education.map((e) => (
            <div key={e.degree} className="edu__card">
              <div className="edu__prompt">
                <span className="edu__ps1">$</span>
                <span className="edu__cmd">cat education.txt</span>
              </div>
              <div className="edu__content">
                <div className="edu__degree">{e.degree}</div>
                <div className="edu__school">
                  <span className="edu__key">institution:</span> {e.school}
                </div>
                <div className="edu__location">
                  <span className="edu__key">location:</span> {e.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
