"use client";
import { useState, useEffect, useRef } from "react";

interface Instrument {
  id: string; name: string; sub: string;
  price: number; currency: string; decimals: number; change: number;
}

const INITIAL: Instrument[] = [
  { id:"eua",  name:"EU-ETS Allowance",       sub:"EUA · Dec 2025",        price:62.40,  currency:"€", decimals:2, change:1.2  },
  { id:"redd", name:"REDD+ Forest Credit",     sub:"VCS · Verified",        price:14.85,  currency:"$", decimals:2, change:0.7  },
  { id:"dac",  name:"Direct Air Capture",       sub:"Puro · CDR Registry",   price:310.00, currency:"$", decimals:2, change:-0.3 },
  { id:"iet",  name:"IET Compliance Credit",    sub:"Article 6.2 · Gold Std",price:28.60,  currency:"$", decimals:2, change:2.1  },
  { id:"irec", name:"Renewable Energy Cert.",   sub:"I-REC · Bundled",       price:4.20,   currency:"$", decimals:2, change:-0.5 },
];

export default function OrderBook() {
  const [instruments, setInstruments] = useState<Instrument[]>(INITIAL);
  const [flashing, setFlashing]       = useState<string|null>(null);
  const [volume, setVolume]           = useState(482300);
  const tickRef = useRef(instruments);
  tickRef.current = instruments;

  useEffect(() => {
    const tid = setInterval(() => {
      const list = [...tickRef.current];
      const idx  = Math.floor(Math.random() * list.length);
      const item = { ...list[idx] };
      const delta = (Math.random() - 0.48) * item.price * 0.006;
      item.price  = Math.max(0.01, item.price + delta);
      item.change = parseFloat(((delta / item.price) * 100).toFixed(1));
      list[idx]   = item;
      setInstruments(list);
      setFlashing(item.id);
      setTimeout(() => setFlashing(null), 420);
    }, 1800);
    const vid = setInterval(() => setVolume(v => Math.max(0, v + Math.floor((Math.random()-0.3)*800))), 3000);
    return () => { clearInterval(tid); clearInterval(vid); };
  }, []);

  return (
    <div className="w-full max-w-[420px] border border-white/[0.07] rounded-[3px] bg-surface overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">Live Order Book — VCU / tCO₂e</span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
          <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-accent">Live</span>
        </span>
      </div>
      {instruments.map((inst) => (
        <div key={inst.id} className="grid grid-cols-[1fr_auto_auto] gap-4 items-center px-5 py-3.5 border-b border-white/[0.07] last:border-b-0 hover:bg-white/[0.02] transition-colors duration-150">
          <div>
            <div className={`font-mono text-[12px] tracking-[0.04em] text-[#e8ede9] ${flashing===inst.id?"ticker-flash":""}`}>{inst.name}</div>
            <div className="font-mono text-[10px] text-muted mt-0.5">{inst.sub}</div>
          </div>
          <div className={`font-mono text-[13px] text-[#e8ede9] text-right ${flashing===inst.id?"ticker-flash":""}`}>{inst.currency}{inst.price.toFixed(inst.decimals)}</div>
          <div className={`font-mono text-[11px] text-right px-1.5 py-0.5 rounded-sm min-w-[58px] ${inst.change>=0?"text-accent bg-accent/10":"text-[#e05c5c] bg-[rgba(224,92,92,0.1)]"}`}>
            {inst.change>=0?"+":""}{inst.change.toFixed(1)}%
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between px-5 py-3 border-t border-white/[0.07]">
        <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">24h Volume</span>
        <span className="font-mono text-[11px] text-[#e8ede9]">{volume.toLocaleString()} tCO₂e</span>
      </div>
    </div>
  );
}
