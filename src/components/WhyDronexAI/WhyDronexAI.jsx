import orb from "@/assets/aaa.png";
import excludeShape from "@/assets/Exclude.png";
import z1 from "@/assets/z1.png";
import z2 from "@/assets/z2.png";
import z3 from "@/assets/z3.png";
import "./WhyDronexAI.css";

export function WhyDronexAI() {
  return (
    <section className="section" id="why-dronex-ai" style={{ position: "relative" }}>
      <img src={orb} alt="" style={{ position: "absolute", top: 20, right: -120, width: 320, opacity: 0.5 }} />
      <img src={orb} alt="" style={{ position: "absolute", bottom: 20, left: -120, width: 280, opacity: 0.5 }} />
      <div className="container" style={{ position: "relative" }}>
        <div className="section-head">
          <div className="www">Why DronexAI + Dronex</div>
          <p style={{ fontWeight: 600, color: "var(--teal-deep)", marginBottom: 6 }}>Smarter. Safer. Stronger.</p>
          <p>Dronex uses the power of blockchain AI to unlock a new level of drone intelligence — where every task is fast, secure, and automated.</p>
        </div>
        <div className="bento bento-ref">
          <div className="bento-row-1">
            <div className="bento-card custom-shape-card left-card">
              <div className="card-shape-bg" style={{ backgroundImage: `url(${excludeShape})` }} />
              <div className="card-content">
                <h4>Adaptive AI<br />Intelligence</h4>
                <p>Dronex learns from its environment in real-time. With AI-powered learning, each flight becomes smarter and more efficient.</p>
              </div>
            </div>
            <div className="bento-card image mid" style={{ backgroundImage: `url(${z3})` }} />
            <div className="bento-card custom-shape-card right-card">
              <div className="card-shape-bg bottom-left-cutout" style={{ backgroundImage: `url(${excludeShape})` }} />
              <div className="card-content">
                <h4>Trustless<br />Autonomy</h4>
                <p>No middlemen. Every command and action is verified through blockchain, ensuring fully autonomous and tamper-proof operations.</p>
              </div>
            </div>
          </div>

          <div className="bento-row-2">
            <div className="bento-card image wide" style={{ backgroundImage: `url(${z2})` }} />
            <div className="bento-card custom-shape-card mid-card">
              <div className="card-shape-bg top-right-cutout" style={{ backgroundImage: `url(${excludeShape})` }} />
              <div className="card-content">
                <h4>Smart Swarm<br />Control</h4>
                <p>Coordinate multiple drones as one smart unit. BlockAI enables seamless and intelligent teamwork across entire drone fleets.</p>
              </div>
            </div>
            <div className="bento-card face">
              <img src={z1} alt="Portrait" className="face-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
