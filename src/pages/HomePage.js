import React from 'react';
import { foundationData } from '../data/foundationData';

function HomePage() {
  return (
    <div className="page-container">
      <section className="hero-section fade-in-up">
        <h1>Welcome to Purnachandra Foundation</h1>
        <p className="hero-description">{foundationData.mission}</p>
        <button className="cta-button">Learn More</button>
      </section>

      <section className="cards-section">
        <h2 className="fade-in-up" style={{ animationDelay: '0.2s' }}>Our Focus</h2>
        <div className="card-container">
          <div className="card fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h3>Health & Education</h3>
            <p>The foundation actively undertakes CSR work including health camps, workshops, and orientation programs for community welfare.</p>
          </div>
          <div className="card fade-in-up" style={{ animationDelay: '0.6s' }}>
            <h3>Corporate Governance</h3>
            <p>As a Section 8 company, we adhere to high standards of governance, ensuring transparency and accountability in all our initiatives.</p>
          </div>
          <div className="card fade-in-up" style={{ animationDelay: '0.8s' }}>
            <h3>Long-Term Projects</h3>
            <p>We are dedicated to initiating and completing long-term CSR projects that create a lasting positive impact on society.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;