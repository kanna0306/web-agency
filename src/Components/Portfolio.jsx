import "./Portfolio.css";

import project1 from "../images/uiux2.jpg";
import project2 from "../images/web.avf";
import project3 from "../images/brand.jpg";
import project4 from "../images/marketing.jpg";

function Portfolio(){
  return(

    <section className="portfolio">

      <p className="portfolio-sub">OUR WORK</p>
      <h2 className="portfolio-title">Recent Projects</h2>

      <div className="portfolio-container">

        <div className="project-card">
          <img src={project1} alt="Project"/>
          <div className="project-overlay">
            <h3>UI/UX Landing Page</h3>
          </div>
        </div>

        <div className="project-card">
          <img src={project2} alt="Project"/>
          <div className="project-overlay">
            <h3>Business Website</h3>
          </div>
        </div>

        <div className="project-card">
          <img src={project3} alt="Project"/>
          <div className="project-overlay">
            <h3>Brand Identity Design</h3>
          </div>
        </div>

        <div className="project-card">
          <img src={project4} alt="Project"/>
          <div className="project-overlay">
            <h3>Marketing Campaign</h3>
          </div>
        </div>

      </div>

    </section>

  );
}

export default Portfolio;