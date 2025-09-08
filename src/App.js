import React, { useState, useEffect } from "react";

import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 768) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="app-root">
      <header className="nav">
        <div className="nav-left">
          <div className="logo">
            Fission<span className="logo-dot">.</span>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#home">Work</a>
          <a href="#services">Services</a>
          <a href="#work">Clients</a>
          <a href="#about">About</a>
          <a href="#knowledge">Knowledge</a>
        </nav>

        <div className="nav-actions">
          <button className="btn btn-ghost">Sign in</button>
          <button className="btn btn-primary">Get Started</button>
          <button className="mobile-btn" onClick={() => setOpen(!open)}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d={
                  open
                    ? "M6 18L18 6M6 6l12 12"
                    : "M3 6h18M3 12h18M3 18h18"
                }
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {open && (
          <div className="mobile-menu">
            <a href="#home" onClick={() => setOpen(false)}>Work</a>
            <a href="#services" onClick={() => setOpen(false)}>Services</a>
            <a href="#work" onClick={() => setOpen(false)}>Clients</a>
            <a href="#about" onClick={() => setOpen(false)}>About</a>
            <a href="#knowledge" onClick={() => setOpen(false)}>Knowledge</a>
            <div className="mobile-cta">
              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        )}
      </header>

   
      <main className="hero" id="home">
        <div className="hero-inner">
          <section className="hero-content">
            <p className="eyebrow">Design · Transform · Accelerate</p>
            <h1>
              Build modern interfaces that <br />
              <span className="highlight">feel fast and alive</span>
            </h1>
            <p className="lead">
              We are a global creative agency that combines design expertise with
              technology and intelligence to deliver next-gen digital solutions.
            </p>

            <div className="hero-ctas">
              <a className="btn btn-primary" href="#contact">
                Design a Quote
              </a>
              <a className="btn btn-ghost" href="#services">
                Learn More
              </a>
            </div>

            <div className="stats">
              <div><h2>200+</h2><span>Projects</span></div>
              <div><h2>50+</h2><span>Clients</span></div>
              <div><h2>10+</h2><span>Years</span></div>
            </div>
          </section>

         <aside className="hero-media">
  <div className="mockup">
    <svg
      viewBox="0 0 200 140"
      className="mockup-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0" stopColor="#f97316" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <rect
        x="6"
        y="6"
        width="188"
        height="128"
        rx="12"
        fill="url(#g1)"
        opacity="0.95"
      />
    </svg>

    {/* 🔹 Text inside the orange box */}
    <div className="box-text">
      <h2>Our Vision</h2>
      <p>
        Empowering businesses with modern, scalable, and creative digital
        solutions for a better tomorrow.
      </p>
    </div>
  </div>
</aside>

        </div>
      </main>
            
  

      <footer className="site-footer">
        <div>© {new Date().getFullYear()} Fission Infotech — Demo</div>
      </footer>
    </div>
  );
}
