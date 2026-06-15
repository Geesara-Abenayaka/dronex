import orb from "@/assets/aaa.png";
import "./Footer.css";

export function Footer() {
  return (
    <>
       <footer className="footer">
      <div className="footer-top">
        <div>
          <a href="#" className="logo">
            <img src={orb} alt="" style={{ width: 32, height: 32 }} />
            DRONEX
          </a>
          <h2>Dronex — Own the Future of Autonomous Blockchain</h2>
          <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="Email" />
            <button type="submit" className="btn btn-primary">Try Now</button>
          </form>
        </div>
        <div className="footer-nav">
          <div className="footer-side">
            <div className="footer-links">
              <a href="#about">About</a>
              <a href="#features">Features</a>
              <a href="#tools">Tools</a>
              <a href="#why-dronex-ai">Why Dronex AI</a>
              <a href="#solutions">Solutions</a>
            </div>
            <div className="socials">
              <a className="social" href="#" aria-label="Telegram">✈</a>
              <a className="social" href="#" aria-label="X">𝕏</a>
              <a className="social" href="#" aria-label="Discord">◎</a>
              <a className="social" href="#" aria-label="Medium">M</a>
            </div>
          </div>
        </div>
      </div>
      
    </footer>
    <div className="footer-bottom">
        <div className="footer-legal">
          <a href="#">Terms of service</a>
          <span>|</span>
          <a href="#">Policy service</a>
        </div>
        <div>© 2025 <strong>Dronex.</strong> All rights reserved.</div>
      </div>
    
    </>
   
  );
}
