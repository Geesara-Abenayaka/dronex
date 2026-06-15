import orb from "@/assets/aaa.png";
import sketch from "@/assets/sketch.png";
import rrr from "@/assets/rrr.png";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero">
      {/* Background sketch grid, inverted to white background with light green/teal lines */}
      <div 
        className="hero-bg-sketch" 
        style={{ 
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${sketch})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.12,
          filter: "grayscale(1) brightness(1.35) contrast(0.65)",
          mixBlendMode: "normal",
          pointerEvents: "none",
          zIndex: 1
        }} 
      />

      {/* Concentric circles and small green orbs from rrr.png */}
      <div className="hero-bg-circles-container">
        <img src={rrr} alt="" className="hero-bg-circles" />
      </div>

      <div className="container hero-content">
        <h1 className="hero-title">
          Your Key to the
          <br />
          AI-Driven Utility Ecosystem
        </h1>
        <p className="lead">
          "Dronex bridges the physical and digital worlds,<br />
          using advanced tech to create seamless, user-controlled interactions."
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary">Get Started</button>
        </div>
        <div className="hero-card">
          <h3>Smart Utility, Instant Power</h3>
          <p>
            Experience real-time transactions, unmatched scalability, and cutting-edge
            blockchain innovation – all driven by the intelligence of Dronex.
          </p>
        </div>
      </div>

      <div className="hero-orb-glow left" />
      <div className="hero-orb-glow right" />
      <img src={orb} alt="" className="hero-orb left" />
      <img src={orb} alt="" className="hero-orb right" />
    </section>
  );
}
