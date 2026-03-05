import "./Services.css";

import uiux from "../images/uiux.jpg";
import web from "../images/webdevelopment.jpg";
import branding from "../images/branding.jpg";
import marketing from "../images/digitalmarketing.png.avif";

function Services() {
  return (
    <section className="services">

      <p className="services-sub">EXPERTISE</p>
      <h2 className="services-title">Our Services</h2>

      <div className="services-container">

        <div className="service-card" style={{backgroundImage:`url(${uiux})`}}>
          <div className="service-content">
            <h3>UI/UX Design</h3>
            <p>Modern and intuitive user experiences designed for engagement.</p>
          </div>
        </div>

        <div className="service-card" style={{backgroundImage:`url(${web})`}}>
          <div className="service-content">
            <h3>Web Development</h3>
            <p>Fast and scalable websites built using modern technologies.</p>
          </div>
        </div>

        <div className="service-card" style={{backgroundImage:`url(${branding})`}}>
          <div className="service-content">
            <h3>Branding</h3>
            <p>Building strong brand identities that stand out in the market.</p>
          </div>
        </div>

        <div className="service-card" style={{backgroundImage:`url(${marketing})`}}>
          <div className="service-content">
            <h3>Digital Marketing</h3>
            <p>Strategic campaigns that increase visibility and conversions.</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Services;