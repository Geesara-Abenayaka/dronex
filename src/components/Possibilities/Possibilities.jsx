import { useRef, useEffect } from "react";
import orb from "@/assets/aaa.png";
import kkk from "@/assets/kkk.png";
import "./Possibilities.css";

export function Possibilities() {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      // Center the scroll container on mount
      container.scrollLeft = (container.scrollWidth - container.clientWidth) / 2;
    }
  }, []);

  return (
    <section className="section" id="solutions">
      <div className="container">
        <div className="section-head possibilities-head">
          <div className="aaa">Why DronexAI + Dronex</div>
          <p style={{ fontWeight: 600, color: "var(--teal-deep)", marginBottom: 6 }}>Smarter. Safer. Stronger.</p>
          <p>Dronex uses the power of blockchain AI to unlock a new level of drone intelligence — where every task is fast, secure, and automated.</p>
        </div>
        <div className="possibilities">
          <img src={orb} alt="Orb background" className="orb-bg left" />
          <img src={orb} alt="Orb background" className="orb-bg right" />
          <div className="possibilities-img-wrapper" ref={scrollRef}>
            <img src={kkk} alt="Swap Dashboard" className="possibilities-img" />
          </div>
        </div>
      </div>
    </section>
  );
}
