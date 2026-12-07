
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-content">
          <p className="eyebrow">
            ● DIGITAL MARKETING PROFESSIONAL
          </p>

          <h1>
            Growing Brands Through
            <span> Digital Marketing.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Rihan. I help businesses build their
            online presence through Meta Ads, Google Ads,
            SEO, social media marketing and AI-powered
            creative videos.
          </p>

          <div className="hero-buttons">
            <Link to="/portfolio" className="primary-btn">
              Explore My Work ↗
            </Link>

            <Link to="/contact" className="secondary-btn">
              Contact Me
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>06+</h3>
              <p>Months Experience</p>
            </div>

            <div>
              <h3>05+</h3>
              <p>Marketing Skills</p>
            </div>

            <div>
              <h3>AI</h3>
              <p>Video Creativity</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-circle">R</div>
            <h2>RIHAN</h2>
            <p>Digital Marketer & Creative Strategist</p>

            <div className="profile-tags">
              <span>Meta Ads</span>
              <span>SEO</span>
              <span>AI Videos</span>
              <span>Social Media</span>
            </div>
          </div>

          <div className="floating-card">
            <span>✦</span> Creative Marketing
          </div>
        </div>

      </div>
    </section>
  );
}
