import { certifications } from "../data/resumeData";
import "./Certifications.css";

const cloudColor = { AWS: "#f59e0b", GCP: "#22c55e", Azure: "#3b82f6" };

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <div className="section-label">credentials</div>
        <h2 className="section-title">Certifications</h2>

        <div className="cert__grid">
          {certifications.map((c, i) => (
            <div key={c.name} className="cert__card">
              <div className="cert__card-index">{String(i + 1).padStart(2, "0")}</div>
              <div className="cert__cloud" style={{ color: cloudColor[c.cloud] }}>
                [{c.cloud}]
              </div>
              <h3 className="cert__name">{c.name}</h3>
              <div className="cert__code" style={{ color: cloudColor[c.cloud] }}>{c.code}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
