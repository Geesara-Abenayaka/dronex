import orb from "@/assets/aaa.png";
import bbb from "@/assets/bbb.png";
import "./BuildSmarter.css";

const toolsData = [
  { title: "Real-Time API Control", text: "Instantly connect to and manage drone functions. Fast, reliable, and ready for real-world automation." },
  { title: "Blockchain Security Layer", text: "Every task and command is secured by blockchain, ensuring trust, transparency, and protection." },
  { title: "Smart Automation Kit", text: "Easily build custom flight patterns, delivery paths, or patrols using our visual logic tools — no coding needed." },
];

export function BuildSmarter() {
  return (
    <section className="section section-tools" id="tools">
      <div className="container">
        <div className="section-head">
          <h2>
      Build Smarter,<br/>
          Safer, and Faster with Dronex</h2>
          <p>The Dronex toolkit helps you develop, test, and manage drone-based systems with ease. From automation to integration, everything you need is just a few clicks away.</p>
        </div>
        <div className="tools">
          <div className="tools-image">
            <img src={bbb} alt="composite grid" />
          </div>
          <div className="tools-list">
            {toolsData.map((t) => (
              <div key={t.title} className="tool-item">
                <div className="tool-icon">
                  <img src={orb} alt="" style={{ width: 24, height: 24, display: "block" }} />
                </div>
                <div className="tool-text">
                  <h4>{t.title}</h4>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
