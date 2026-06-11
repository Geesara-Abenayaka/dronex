import { useState } from "react";
import orb from "@/assets/orb.png";

const links = ["About", "Features", "Tools", "Why Dronex AI", "Solutions"];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#" className="logo">
          <img src={orb} alt="" className="logo-mark" style={{ width: 32, height: 32 }} />
          DRONEX
        </a>
        <nav className="nav-links">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}>{l}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="btn btn-primary">LOGIN</button>
          <button className="btn btn-primary">SIGN UP</button>
        </div>
        <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="close" onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
        <nav>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setOpen(false)}>{l}</a>
          ))}
        </nav>
        <div className="mm-actions">
          <button className="btn btn-outline">LOGIN</button>
          <button className="btn btn-outline">SIGNUP</button>
        </div>
      </div>
    </header>
  );
}
