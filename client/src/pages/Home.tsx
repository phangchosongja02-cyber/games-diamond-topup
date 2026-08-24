/** Signal Core: home prioritizes trust, account verification, and product clarity over spectacle. */
import { ArrowRight, Clock3, CreditCard, Crosshair, Fingerprint, PackageCheck, ShieldCheck, Sparkles } from "lucide-react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { TopupWorkspace } from "@/components/TopupWorkspace";
import { useLocation } from "wouter";

const trustItems = [
  { icon: Clock3, label: "Fast delivery", text: "Processed when the supplier is available." },
  { icon: CreditCard, label: "Secure checkout", text: "Payments stay with your configured provider." },
  { icon: Fingerprint, label: "No password required", text: "Only delivery identifiers are collected." },
  { icon: PackageCheck, label: "Order tracking", text: "Every purchase has a unique reference." },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const goToTopup = () => document.getElementById("topup")?.scrollIntoView({ behavior: "smooth" });

  return (
    <StorefrontLayout>
      <div className="announce-bar"><span>BUILD PREVIEW</span><p>Supplier delivery and payment connections remain server-side. This interface does not collect credentials.</p></div>

      <section className="hero-section">
        <div className="hero-copy">
          <p className="section-kicker"><span /> MLBB DIAMOND TOP-UP · INDIA</p>
          <h1>Power up your <em>MLBB</em> account.</h1>
          <p className="hero-subtitle">Fast, secure diamond top-ups with a clear Player ID flow. Verify the account, choose your pack, and keep your login to yourself.</p>
          <div className="hero-actions">
            <button className="hero-primary" onClick={goToTopup}>Top up MLBB <ArrowRight size={18} /></button>
            <button className="hero-secondary" onClick={() => setLocation("/track-order")}>Track an order</button>
          </div>
          <div className="hero-facts">
            <span><ShieldCheck size={17} /> No passwords</span>
            <span><Crosshair size={17} /> Account check first</span>
            <span><Sparkles size={17} /> Region-aware catalog</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract floating diamond illustration">
          <div className="hero-art-frame" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-status-card"><i /><span>READY FOR<br /><b>ACCOUNT CHECK</b></span></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Store assurances">
        {trustItems.map(({ icon: Icon, label, text }, index) => (
          <article key={label}>
            <span className="trust-index">0{index + 1}</span>
            <Icon size={20} />
            <div><strong>{label}</strong><p>{text}</p></div>
          </article>
        ))}
      </section>

      <section id="topup" className="workspace-section">
        <div className="signal-rail"><span>01</span><i /><span>02</span><i /><span>03</span></div>
        <TopupWorkspace />
      </section>

      <section className="popular-section">
        <div className="popular-visual"><img src="/manus-storage/nova-topup-pack-visual_2452a136.png" alt="Blue crystal diamond product illustration" /></div>
        <div className="popular-copy">
          <p className="section-kicker"><span /> POPULAR RIGHT NOW</p>
          <h2>Choose the credit that fits your next match.</h2>
          <p>Popular packs help with quick skin purchases, passes, and larger account balances. Product availability and final price should always be confirmed against the eligible supplier catalog.</p>
          <div className="popular-pack-list">
            <button onClick={goToTopup}><span>156 + 16</span><small>172 total diamonds</small><ArrowRight size={17} /></button>
            <button onClick={goToTopup}><span>Weekly Pass</span><small>Daily rewards over its pass period</small><ArrowRight size={17} /></button>
            <button onClick={goToTopup}><span>625 + 81</span><small>706 total diamonds</small><ArrowRight size={17} /></button>
          </div>
        </div>
      </section>

      <section className="how-section">
        <div className="how-heading">
          <p className="section-kicker"><span /> THE NOVA FLOW</p>
          <h2>From Player ID to order reference in four clear steps.</h2>
        </div>
        <div className="how-grid">
          {[
            ["01", "Enter ID", "Use the Player ID and Zone ID shown in your MLBB profile."],
            ["02", "Confirm account", "Check the returned account details before selecting a product."],
            ["03", "Pay securely", "Complete payment only through the configured payment provider."],
            ["04", "Track delivery", "Follow the order status while supplier processing is in progress."],
          ].map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="support-banner">
        <div className="support-copy">
          <p className="section-kicker"><span /> BEFORE YOU PAY</p>
          <h2>Clarity matters when a top-up can’t be reversed.</h2>
          <p>Verify the Player ID, Zone ID, account region, and selected offer. Delivery timing can vary with payment confirmation, supplier availability, and publisher-side processing.</p>
          <button className="hero-secondary" onClick={() => setLocation("/help")}>Read help center <ArrowRight size={17} /></button>
        </div>
        <div className="trust-art"><img src="/manus-storage/nova-topup-trust-visual_4d8de4fc.png" alt="Abstract blue security mark with signal lines" /></div>
      </section>
    </StorefrontLayout>
  );
}
