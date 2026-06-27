import { FaArrowRight, FaBolt, FaShieldAlt, FaChartLine } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-left">
        <div className="hero-badge">
          <FaBolt />
          <span>Trusted by high-growth teams worldwide</span>
        </div>

        <h1>
          Build smarter operations with
          <span> AI-first business software</span>
        </h1>

        <p>
          Unite CRM, HR, finance, projects, and support in one elegant platform.
          Accelerate delivery, reduce manual work, and delight your customers with
          real-time visibility.
        </p>

        <div className="hero-buttons">
          <a className="primary-btn" href="#contact">
            Get Started
            <FaArrowRight />
          </a>

          <a className="secondary-btn" href="#products">
            Explore Products
          </a>
        </div>

        <div className="hero-metrics">
          <div>
            <strong>99.9%</strong>
            <span>uptime</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>support</span>
          </div>
          <div>
            <strong>50k+</strong>
            <span>happy users</span>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
            alt="Business team collaborating"
          />
          <div className="hero-card-badge">
            <FaShieldAlt />
            <span>Enterprise-ready security</span>
          </div>
          <div className="hero-card-badge secondary">
            <FaChartLine />
            <span>Live insights and forecasting</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;