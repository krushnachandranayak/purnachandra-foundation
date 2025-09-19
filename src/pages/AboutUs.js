import React from 'react';
import { foundationData } from '../data/foundationData';

function AboutUs() {
  return (
    <div className="page-container fade-in-up">
      <h1 className="page-title">About Us</h1>
      <p className="page-intro">Purnachandra Foundation is a non-profit organization and a wholly owned subsidiary of Bekem Infra Projects Private Limited, committed to sustainable social change.</p>
      
      <section className="director-section">
        <h2>Board of Directors</h2>
        <div className="director-card-container">
          {foundationData.directors.map((director, index) => (
            <div className="director-card fade-in-up" key={index} style={{ animationDelay: `${0.2 + index * 0.2}s` }}>
              <h3>{director.name}</h3>
              <p className="director-role">{director.role}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mission-section fade-in-up" style={{ animationDelay: '0.6s' }}>
        <h2>Our Mission</h2>
        <p>{foundationData.mission}</p>
      </section>
      <section className="vision-section fade-in-up" style={{ animationDelay: '0.8s' }}>
        <h2>Our Vision</h2>
        <p>{foundationData.vision}</p>
      </section>
    </div>
  );
}

export default AboutUs;