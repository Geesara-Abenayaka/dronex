import { useState } from "react";
import orb from "@/assets/aaa.png";
import "./Nav.css";

const links = ["About", "Features", "Tools", "Why Dronex Ai", "Solutions"];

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

      {open && <div className="mobile-menu-overlay" onClick={() => setOpen(false)} />}

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="close" onClick={() => setOpen(false)} aria-label="Close menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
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
