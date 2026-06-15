import { personal } from "../data/resumeData";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-label">get in touch</div>
        <h2 className="section-title">Contact</h2>

        <div className="contact__terminal">
          <div className="contact__bar">
            <span></span><span></span><span></span>
            <span className="contact__bar-title">contact.sh</span>
          </div>
          <div className="contact__body">
            <div className="contact__line">
              <span className="contact__ps1">$</span>
              <span className="contact__cmd">echo $EMAIL</span>
            </div>
            <a href={`mailto:${personal.email}`} className="contact__output contact__link">
              {personal.email}
            </a>

            <div className="contact__line mt">
              <span className="contact__ps1">$</span>
              <span className="contact__cmd">echo $PHONE</span>
            </div>
            <a href={`tel:${personal.phone}`} className="contact__output contact__link">
              {personal.phone}
            </a>

            <div className="contact__line mt">
              <span className="contact__ps1">$</span>
              <span className="contact__cmd">echo $LOCATION</span>
            </div>
            <div className="contact__output">{personal.location}</div>

            <div className="contact__line mt">
              <span className="contact__ps1">$</span>
              <span className="contact__cmd">echo $STATUS</span>
            </div>
            <div className="contact__output">
              <span className="contact__status-dot" /> open_to_opportunities
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
