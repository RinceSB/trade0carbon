"use client";
import { useState } from "react";

export default function AccessForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle"|"submitted">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("submitted");
  };

  if (status === "submitted") {
    return (
      <div className="flex items-center gap-3">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-accent">Application received — we&apos;ll be in touch.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-0 w-full max-w-sm">
      <input
        type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
        placeholder="Corporate email"
        className="flex-1 bg-surface border border-white/[0.07] border-r-0 text-[#e8ede9] font-sans text-sm px-4 py-3.5 outline-none rounded-l-[2px] placeholder:text-muted focus:border-accent transition-colors duration-200"
      />
      <button type="submit" className="font-mono text-[10px] tracking-[0.12em] uppercase bg-accent text-bg font-medium px-5 py-3.5 rounded-r-[2px] hover:opacity-85 transition-opacity duration-150 whitespace-nowrap">Apply</button>
    </form>
  );
}
