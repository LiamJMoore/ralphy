import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-accent">Ralphy</span>
        </h1>
        <p className="hero-tagline">
          The modern CLI tool for rapid development
        </p>
        <p className="hero-description">
          Build, deploy, and scale your projects with a single command.
          Designed for developers who value speed and simplicity.
        </p>
        <div className="hero-cta">
          <a href="#install" className="hero-button primary">
            Get Started
          </a>
          <a href="#docs" className="hero-button secondary">
            Documentation
          </a>
        </div>
      </div>
    </section>
  );
};
