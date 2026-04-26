"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12 py-5 transition-all duration-300 ${scrolled ? "border-b border-white/[0.07] bg-bg/90 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent">
        Trade<span className="text-muted">0</span>Carbon
      </div>
      <ul className="hidden md:flex items-center gap-8">
        {["Exchange","Corporates","Verification","About"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted hover:text-[#e8ede9] transition-colors duration-200">{item}</a>
          </li>
        ))}
        <li>
          <a href="#access" className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent border border-accent/30 px-4 py-2 rounded-sm hover:bg-accent-dim transition-all duration-200">Request Access</a>
        </li>
      </ul>
      <a href="#access" className="md:hidden font-mono text-[10px] tracking-[0.12em] uppercase text-accent border border-accent/30 px-3 py-2 rounded-sm">Access</a>
    </nav>
  );
}
