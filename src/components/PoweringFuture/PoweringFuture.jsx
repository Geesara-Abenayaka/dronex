import orb from "@/assets/aaa.png";
import spheres from "@/assets/spheres.jpg";
import lll from "@/assets/lll.png";
import "./PoweringFuture.css";

export function PoweringFuture() {
  return (
    <section className="section" id="features" style={{ position: "relative", overflow: "hidden" }}>
      
      {/* <img src={spheres} alt="" style={{ position: "absolute", bottom: -60, right: -80, width: 360, opacity: 0.6, mixBlendMode: "multiply" }} /> */}
      <div className="container" style={{ position: "relative" }}>
        <div className="section-head">
          <h2>
          <div >Powering the Future with</div>
          Dronex + DronexAI</h2>
          <p>Unlock smarter automation, trustless systems, and secure drone intelligence — all backed by blockchain AI. Dronex combines AI with decentralized networks to deliver speed, transparency, and autonomous power to every drone mission. It's not just advanced. It's the future of autonomous systems.</p>
        </div>
        <div className="powering-img-wrapper">
          <img src={lll} alt="Powering the Future Cards" className="powering-img" />
          
        </div>
        {/* <img src={orb} alt="" style={{ position: "absolute", top: 380, left:  250, width: 780, opacity: 0.5 }} /> */}
      </div>
    </section>
  );
}
