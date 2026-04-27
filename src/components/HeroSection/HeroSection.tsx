import Image from 'next/image';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-background">
        <Image 
          src="/portal.png" 
          alt="Glowing tech portal" 
          fill 
          priority
          className="hero-image pulse-effect"
          style={{ objectFit: 'cover', opacity: 0.5 }}
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content animate-fade-in">
        <h1 className="hero-title">
          Smart <span className="gradient-text">Food Choices</span><br />
          For a Healthier You.
        </h1>
        <p className="hero-subtitle">
          Leverage real-time data and contextual inputs to build sustainable, healthier eating habits.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Get Started Now
          </button>
          <button className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem', marginLeft: '16px' }}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
