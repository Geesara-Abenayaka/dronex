import orb from "@/assets/aaa.png";
import "./Scalable.css";

export function Scalable() {
  return (
    <section className="scalable">
      <img src={orb} alt="" className="scalable-orb" />
      <div className="scalable-inner">
        <div className="abc">Scalable Solutions, Powered by Dronex</div>
        <p>
          Transform drone operations with fast, secure, and intelligent blockchain tools designed for real-world impact.
          From delivery networks to smart patrols, Dronex delivers reliable automation, seamless control, and trusted data — all on one powerful platform.
        </p>
        <div className="cta-row">
          <button className="btn btn-primary">ACCEPT APP</button>
          <button className="btn btn-outline">DOCUMENTATION</button>
        </div>
      </div>
    </section>
  );
}
