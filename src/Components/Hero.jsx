import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        <h3 className="agency-name">Creative Studio</h3>

        <h1 className="hero-title">
          We craft <span>digital</span> masterpieces
        </h1>

        <p className="hero-tagline">
          We design beautiful digital experiences
        </p>

        <button className="hero-btn">
          Get Started
        </button>

      </div>

    </section>
  );
}

export default Hero;