import Nav from "@/components/Nav";
import OrderBook from "@/components/OrderBook";
import AccessForm from "@/components/AccessForm";

const STATS = [
  { value:"$4.2B", label:"Global VCM traded annually" },
  { value:"47+",   label:"Active ETS jurisdictions" },
  { value:"T+1",   label:"Settlement standard" },
  { value:"100%",  label:"On-chain verification" },
];

const STEPS = [
  { num:"01 — Issuance",   title:"Verified Credit Ingestion",        body:"Credits from Verra, Gold Standard, and Puro registries are ingested and tokenised on-chain. Each unit carries a full provenance trail — project, vintage, methodology, and additionality score." },
  { num:"02 — Trading",    title:"Bilateral & Order Book Markets",    body:"Institutional buyers access spot, forward, and structured block trades. API-native execution for programmatic compliance buyers. Full pre-trade and post-trade transparency." },
  { num:"03 — Settlement", title:"On-Chain Retirement",               body:"Settlement is atomic and immutable. Retired credits are permanently burned and publicly auditable, satisfying HMRC, SEC, and Article 6 double-counting rules simultaneously." },
];

const AUDIENCES = [
  { title:"Oil & Energy Majors",                    body:"Structured access to compliance-grade credits satisfying Scope 1 and 2 obligations. Bulk settlement with HMRC-recognised audit trails for UK and US tax offset treatment.",       tags:["Scope 1 & 2","Bulk settlement","Tax-documented"] },
  { title:"Compliance Desks & Treasuries",           body:"API-first integration for programmatic purchasing against annual emission targets. Real-time matching, forward contracts, and retirement scheduling for fiscal year planning.",    tags:["API-native","Forward contracts","Scheduled retirement"] },
  { title:"Asset Managers & Structured Products",    body:"Carbon credit exposure without registry complexity. Standardised instruments for portfolio construction, ESG fund mandates, and Article 9 SFDR alignment.",                     tags:["SFDR Article 9","Standardised","Custodian-ready"] },
  { title:"Project Developers & Origination Desks", body:"List verified credit inventory at transparent market prices. Access institutional liquidity without broker intermediation. Retain 100% of sale proceeds on settlement.",         tags:["Direct listing","Transparent pricing","Zero broker fee"] },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-accent mb-5">
      <span className="block w-6 h-px bg-accent flex-shrink-0" />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="relative min-h-screen grid md:grid-cols-2 pt-20 overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-48 -right-48 w-[700px] h-[700px] rounded-full" style={{background:"radial-gradient(circle, rgba(0,200,150,0.04) 0%, transparent 70%)"}} />
        <div className="flex flex-col justify-center px-8 md:px-16 py-20">
          <Eyebrow>Carbon Credit Infrastructure</Eyebrow>
          <h1 className="animate-fade-up-2 font-serif text-[clamp(40px,4.5vw,66px)] font-normal leading-[1.07] tracking-[-0.01em] mb-7">
            The exchange layer for <em className="italic text-accent">compliance</em> carbon markets.
          </h1>
          <p className="animate-fade-up-3 text-base text-muted font-light leading-relaxed max-w-md mb-12">
            Trade0Carbon provides institutional-grade infrastructure for verified carbon credit settlement. Built for energy companies, compliance buyers, and structured product desks — not retail.
          </p>
          <div className="animate-fade-up-4 flex items-center gap-6 flex-wrap">
            <a href="#access" className="font-mono text-[11px] tracking-[0.12em] uppercase bg-accent text-bg font-medium px-7 py-3.5 rounded-sm hover:opacity-85 transition-opacity duration-150">Request Institutional Access</a>
            <a href="#exchange" className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted hover:text-[#e8ede9] transition-colors duration-200 flex items-center gap-2 group">How it works <span className="group-hover:translate-x-0.5 transition-transform duration-150">→</span></a>
          </div>
        </div>
        <div className="hidden md:flex items-center justify-center px-8 py-20">
          <OrderBook />
        </div>
      </section>

      {/* STATS */}
      <div className="border-t border-b border-white/[0.07] bg-surface px-8 md:px-16 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s,i) => (
          <div key={i} className={`${i!==STATS.length-1?"md:border-r md:border-white/[0.07]":""} md:pr-8`}>
            <div className="font-serif text-[34px] font-normal text-[#e8ede9] leading-none mb-1.5">{s.value}</div>
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <section id="exchange" className="px-8 md:px-16 py-24">
        <Eyebrow>Exchange Architecture</Eyebrow>
        <h2 className="font-serif text-[clamp(30px,3vw,46px)] font-normal leading-[1.15] max-w-xl mb-16">Institutional settlement, <em className="italic text-accent">without</em> the friction.</h2>
        <div className="grid md:grid-cols-3 gap-px bg-white/[0.07] border border-white/[0.07] rounded-[3px] overflow-hidden">
          {STEPS.map((step) => (
            <div key={step.num} className="bg-surface p-10 hover:bg-white/[0.015] transition-colors duration-200">
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted mb-6">{step.num}</div>
              <div className="w-8 h-0.5 bg-accent mb-5" />
              <h3 className="font-serif text-[22px] font-normal mb-3 leading-snug">{step.title}</h3>
              <p className="text-sm text-muted font-light leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-px bg-white/[0.07] mx-8 md:mx-16" />

      {/* AUDIENCES */}
      <section id="corporates" className="px-8 md:px-16 py-24">
        <Eyebrow>Market Participants</Eyebrow>
        <h2 className="font-serif text-[clamp(30px,3vw,46px)] font-normal leading-[1.15] max-w-xl mb-16">Built for buyers with <em className="italic text-accent">regulatory exposure.</em></h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl">
          {AUDIENCES.map((a) => (
            <div key={a.title} className="border-l border-white/[0.07] pl-7">
              <h3 className="font-serif text-[20px] font-normal mb-3">{a.title}</h3>
              <p className="text-sm text-muted font-light leading-relaxed mb-4">{a.body}</p>
              <div className="flex flex-wrap gap-2">
                {a.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[10px] tracking-[0.1em] uppercase text-accent bg-accent/10 px-2.5 py-1 rounded-sm">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="access" className="border-t border-white/[0.07] px-8 md:px-16 py-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <div>
            <Eyebrow>Institutional Access</Eyebrow>
            <h2 className="font-serif text-[clamp(28px,2.8vw,42px)] font-normal leading-[1.15]">Access is <em className="italic text-accent">by application.</em></h2>
            <p className="text-sm text-muted font-light leading-relaxed mt-4 max-w-md">We are onboarding a limited cohort of corporate buyers, compliance teams, and liquidity providers. Retail access is not available.</p>
          </div>
          <div>
            <AccessForm />
            <p className="font-mono text-[10px] tracking-[0.06em] text-muted mt-3">For energy, finance, and compliance teams only.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] px-8 md:px-16 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-muted">Trade0Carbon — Exchange Infrastructure</div>
        <div className="flex items-center gap-6">
          {["Privacy","Terms","API Docs","Contact"].map((link) => (
            <a key={link} href="#" className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted hover:text-[#e8ede9] transition-colors duration-200">{link}</a>
          ))}
        </div>
        <div className="font-mono text-[10px] text-muted tracking-[0.05em]">© 2026 Trade0Carbon Ltd. Not a financial adviser.</div>
      </footer>
    </>
  );
}
