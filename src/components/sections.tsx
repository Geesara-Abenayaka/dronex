import orb from "@/assets/orb.png";
import bust from "@/assets/bust.jpg";
import globe from "@/assets/globe.jpg";
import flow from "@/assets/flow.jpg";
import brain from "@/assets/brain.jpg";
import cube from "@/assets/cube.jpg";
import hand from "@/assets/hand.jpg";
import face from "@/assets/face.jpg";
import spheres from "@/assets/spheres.jpg";

export function Hero() {
  return (
    <section className="hero">
      <img src={orb} alt="" className="hero-orb left" />
      <img src={orb} alt="" className="hero-orb right" />
      <div className="container hero-content">
        <h1>
          <span className="accent">Your Key to the</span>
          <br />
          AI-Driven Utility Ecosystem
        </h1>
        <p className="lead">
          "Dronex bridges the physical and digital worlds,<br />
          using advanced tech to create seamless, user-controlled interactions."
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" style={{ padding: "14px 36px" }}>Get Started</button>
        </div>
        <div className="hero-card">
          <h3>Smart Utility, Instant Power</h3>
          <p>
            Experience real-time transactions, unmatched scalability, and cutting-edge
            blockchain innovation — all driven by the intelligence of Dronex.
          </p>
        </div>
      </div>
    </section>
  );
}

const archData = [
  { img: bust, title: "Instant Execution", text: "Execute operations with near-zero delay. Dronex enables ultra-fast responses for time-sensitive environments." },
  { img: globe, title: "Trusted Security", text: "Backed by blockchain, every transaction and action is recorded, encrypted, and protected from manipulation." },
  { img: flow, title: "Seamless Integration", text: "Easily connect with systems across industries. Dronex adapts to logistics, agriculture, defense, and more." },
  { img: brain, title: "Intelligent Processing", text: "AI-driven performance ensures smarter decisions, optimized efficiency, and continuous learning over time." },
];

export function WhyDronex() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Why Dronex?</div>
          <h2>It's Smarter, Safer, and Built for the Real World</h2>
          <p>
            Dronex brings together AI, blockchain, and automation to power the next generation of
            connected systems. Whether flying, analyzing, or processing, Dronex makes every action
            faster, more secure, and fully decentralized — giving you full control in real-time.
          </p>
        </div>
        <div className="arches">
          {archData.map((a) => (
            <article key={a.title} className="arch">
              <img src={a.img} alt={a.title} loading="lazy" />
              <div className="arch-body">
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const tools = [
  { title: "Real-Time API Control", text: "Instantly connect to and manage drone functions. Fast, reliable, and ready for real-world automation." },
  { title: "Blockchain Security Layer", text: "Every task and command is secured by blockchain, ensuring trust, transparency, and protection." },
  { title: "Smart Automation Kit", text: "Easily build custom flight patterns, delivery paths, or patrols using our visual logic tools — no coding needed." },
];

export function BuildSmarter() {
  return (
    <section className="section" id="tools" style={{ background: "linear-gradient(180deg, #fcfbf8 0%, #eaf8f2 100%)" }}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Build Smarter,</div>
          <h2>Safer, and Faster with Dronex</h2>
          <p>The Dronex toolkit helps you develop, test, and manage drone-based systems with ease. From automation to integration, everything you need is just a few clicks away.</p>
        </div>
        <div className="tools">
          <div className="tools-grid">
            {Array.from({ length: 9 }).map((_, i) => <div key={i} className="tile" />)}
          </div>
          <div className="tools-list">
            {tools.map((t) => (
              <div key={t.title} className="tool-item">
                <span className="tool-icon" />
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

export function WhyDronexAI() {
  return (
    <section className="section" id="why-dronex-ai" style={{ position: "relative" }}>
      <img src={orb} alt="" style={{ position: "absolute", top: 20, right: -120, width: 320, opacity: 0.5 }} />
      <img src={orb} alt="" style={{ position: "absolute", bottom: 20, left: -120, width: 280, opacity: 0.5 }} />
      <div className="container" style={{ position: "relative" }}>
        <div className="section-head">
          <div className="eyebrow">Why DronexAI + Dronex</div>
          <p style={{ fontWeight: 600, color: "var(--teal-deep)", marginBottom: 6 }}>Smarter. Safer. Stronger.</p>
          <p>Dronex uses the power of blockchain AI to unlock a new level of drone intelligence — where every task is fast, secure, and automated.</p>
        </div>
        <div className="bento">
          <div className="bento-card solid notch">
            <h4>Adaptive AI<br />Intelligence</h4>
            <p>Dronex learns from its environment in real-time. With AI-powered learning, each flight becomes smarter and more efficient.</p>
          </div>
          <div className="bento-card image" style={{ backgroundImage: `url(${cube})`, gridRow: "1" }} />
          <div className="bento-card solid">
            <h4 style={{ textAlign: "right" }}>Trustless<br />Autonomy</h4>
            <p style={{ textAlign: "right" }}>No middlemen. Every command and action is verified through blockchain, ensuring fully autonomous and tamper-proof operations.</p>
          </div>
          <div className="bento-card image" style={{ backgroundImage: `url(${hand})` }} />
          <div className="bento-card solid notch">
            <h4>Smart Swarm<br />Control</h4>
            <p>Coordinate multiple drones as one smart unit. BlockAI enables seamless and intelligent teamwork across entire drone fleets.</p>
          </div>
          <div className="bento-card image" style={{ backgroundImage: `url(${face})` }} />
        </div>
      </div>
    </section>
  );
}

export function PoweringFuture() {
  return (
    <section className="section" id="features" style={{ position: "relative", overflow: "hidden" }}>
      <img src={orb} alt="" style={{ position: "absolute", top: -40, left: -100, width: 280, opacity: 0.5 }} />
      <img src={spheres} alt="" style={{ position: "absolute", bottom: -60, right: -80, width: 360, opacity: 0.6, mixBlendMode: "multiply" }} />
      <div className="container" style={{ position: "relative" }}>
        <div className="section-head">
          <div className="eyebrow">Powering the Future with</div>
          <h2>Dronex + DronexAI</h2>
          <p>Unlock smarter automation, trustless systems, and secure drone intelligence — all backed by blockchain AI. Dronex combines AI with decentralized networks to deliver speed, transparency, and autonomous power to every drone mission. It's not just advanced. It's the future of autonomous systems.</p>
        </div>
        <div className="power-cards">
          <div className="power-card">
            <h4>AI That Learns & Adapts</h4>
            <p>DronexAI lets Dronex drones learn from real-time environments, improving performance with every flight.</p>
          </div>
          <div className="power-card">
            <h4>Decentralized Decision-Making</h4>
            <p>No central control. Dronex uses blockchain AI to make instant, secure, and smart decisions.</p>
          </div>
          <div className="power-card">
            <h4>Autonomous Swarm Coordination</h4>
            <p>Control fleets in perfect sync. Dronex + DronexAI allows safe and intelligent swarm operations anywhere.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Possibilities() {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Powering Possibilities with Dronex</div>
          <p>Unlock real-time drone finance, AI precision, and decentralized freedom — all from one powerful token.</p>
        </div>
        <div className="possibilities">
          <img src={orb} alt="" className="orb-bg left" />
          <img src={orb} alt="" className="orb-bg right" />
          <div className="stack">
            <div className="crypto-card">
              <div className="crypto-row"><span className="name"><span className="coin">B</span>Bitcoin</span><span>$18,932</span></div>
              <div className="crypto-row"><span className="name"><span className="coin">E</span>Ethereum</span><span>$1,326</span></div>
              <div className="crypto-row"><span className="name"><span className="coin">T</span>Tether</span><span>$1.00</span></div>
            </div>
            <div className="swap-card">
              <h3>Swap</h3>
              <div className="swap-field">
                <div className="label">From</div>
                <div className="val"><span className="coin">E</span>ETH</div>
              </div>
              <div className="swap-arrow">↓</div>
              <div className="swap-field">
                <div className="label">1nch token</div>
                <div className="val"><span className="coin">F</span>FTM</div>
              </div>
              <div className="swap-rate"><span>1inch</span><span>26.18084</span></div>
              <div className="swap-rate"><span>1inch cost 1.0.0118 (=1.56)</span><span>=2633</span></div>
              <button className="swap-btn">Swap</button>
            </div>
            <div className="balance-card">
              <div className="lbl">Active balance</div>
              <div className="val">$ 6892.77</div>
            </div>
            <div className="bnb-card">
              <div className="name"><span className="coin">B</span> BNB</div>
              <div className="val">$245.23</div>
              <div className="sub">$265.23</div>
            </div>
            <div className="chart-card">
              <svg viewBox="0 0 200 80" preserveAspectRatio="none">
                <text x="4" y="14" fontSize="9" fill="#0d3b34">$600</text>
                <text x="4" y="30" fontSize="9" fill="#0d3b34">$500</text>
                <text x="4" y="46" fontSize="9" fill="#0d3b34">$400</text>
                <text x="4" y="62" fontSize="9" fill="#0d3b34">$300</text>
                <text x="4" y="76" fontSize="9" fill="#0d3b34">$200</text>
                <polyline fill="none" stroke="#2ea890" strokeWidth="2" points="40,60 70,55 100,40 130,30 160,15 190,8" />
                <circle cx="100" cy="40" r="3" fill="#2ea890" />
                <circle cx="160" cy="15" r="3" fill="#2ea890" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Scalable() {
  return (
    <section className="scalable">
      <img src={orb} alt="" className="scalable-orb" />
      <div className="scalable-inner">
        <h2>Scalable Solutions, Powered by Dronex</h2>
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

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <a href="#" className="logo">
            <img src={orb} alt="" style={{ width: 32, height: 32 }} />
            DRONEX
          </a>
          <h2>Dronex — Own the Future of Autonomous Blockchain</h2>
          <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
            <button type="submit" className="btn btn-primary">TRY NOW</button>
            <input type="email" placeholder="Enter your email" aria-label="Email" />
          </form>
        </div>
        <div className="footer-nav">
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#tools">Tools</a>
            <a href="#why-dronex-ai">Why Dronex AI</a>
            <a href="#solutions">Solutions</a>
          </div>
          <div className="socials">
            <a className="social" href="#" aria-label="Telegram">✈</a>
            <a className="social" href="#" aria-label="Twitter">𝕏</a>
            <a className="social" href="#" aria-label="Discord">◎</a>
            <a className="social" href="#" aria-label="Medium">M</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div style={{ display: "flex", gap: 24 }}>
          <a href="#">Term of service</a>
          <span style={{ opacity: 0.4 }}>|</span>
          <a href="#">Policy service</a>
        </div>
        <div>© 2025 <strong>Dronex.</strong> All rights reserved.</div>
      </div>
    </footer>
  );
}
