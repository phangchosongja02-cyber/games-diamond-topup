/** NOVA Worldline: game detail pages are unique microsites generated from registry data; only active routes expose a top-up interaction. */
import { ArrowRight, Check, ChevronRight, CircleAlert, Gamepad2, MapPinned, ShieldCheck, Sparkles } from "lucide-react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { TopupWorkspace } from "@/components/TopupWorkspace";
import { getGame } from "@/lib/gameRegistry";
import { Link, useRoute } from "wouter";

export default function GameDetail() {
  const [, params] = useRoute("/games/:slug");
  const game = getGame(params?.slug);

  if (!game) {
    return <StorefrontLayout><section className="missing-game"><Gamepad2 size={28} /><h1>That game world is not configured.</h1><p>The NOVA registry only exposes games with defined discovery content.</p><Link href="/games">Return to games <ArrowRight size={17} /></Link></section></StorefrontLayout>;
  }

  const themeStyle = { "--game-accent": game.accent, "--game-soft": game.accentSoft, "--game-hero": game.hero ? `url(${game.hero})` : "none" } as React.CSSProperties;
  const gameFaq = [
    ["Which details do I need?", `This game route is configured to ask only for ${game.playerFields.join(" and ")}. A live provider may require a narrower or different field set.`],
    ["Can NOVA verify my account?", game.active ? "This prototype shows a clear validation preview. A production validation result must come from an authorized provider through the backend." : "This route is not connected to a provider yet, so NOVA must not claim automatic account validation."],
    ["Is delivery instant?", "Delivery timing depends on verified payment, supplier availability, account eligibility, and publisher-side processing. Never assume an order is complete before supplier confirmation."],
    ["Do you need my password?", "No. NOVA never needs a game password, email password, OTP, or payment-card credentials for a direct top-up flow."],
  ];

  return <StorefrontLayout>
    <div className="game-world" style={themeStyle}>
      <section className="game-world-hero">
        <div className="game-world-copy">
          <p className="section-kicker"><span /> {game.status}</p>
          <h1>{game.title}</h1>
          <p>{game.description}</p>
          <div className="game-world-actions">
            <a href="#topup">{game.active ? "Explore top ups" : "Explore this world"} <ArrowRight size={18} /></a>
            <a className="game-outline-action" href="#how-it-works">How it works</a>
          </div>
          <div className="game-world-meta"><span>{game.genre}</span><span>{game.platform}</span><span>{game.currency}</span></div>
        </div>
        <div className="game-world-route"><span>GAME ROUTE</span><b>{game.slug.toUpperCase()}</b><i>{game.active ? "VERIFIED FLOW READY" : "PROVIDER GATE REQUIRED"}</i></div>
      </section>

      <nav className="game-subnav" aria-label={`${game.name} sections`}><a href="#overview">Overview</a><a href="#products">Products</a><a href="#topup">Top up</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>

      <section id="products" className="game-products-section">
        <div className="section-heading-row"><div><p className="section-kicker"><span /> FEATURED FOR THIS WORLD</p><h2>Popular with players.</h2></div><span className="route-flag"><i /> {game.active ? "Catalog preview" : "No route activated"}</span></div>
        <div className="game-product-grid">
          {game.products.map((product, index) => <article className="game-inventory-card" key={product.title}><div className="inventory-top"><span>OBJECT · 0{index + 1}</span>{product.badge && <b>{product.badge}</b>}</div><div className="inventory-mark">◆</div><small>{product.category}</small><h3>{product.title}</h3><p>{product.total}</p><div className="inventory-trace"><span>ROUTE · {game.slug.toUpperCase()}</span><span>GATE · {game.active ? "ACCOUNT + REGION" : "PROVIDER REVIEW"}</span></div><div><strong>{product.price}</strong><span>{product.note}</span></div><button disabled={!game.active}>{game.active ? <>View product <ChevronRight size={16} /></> : "Provider route required"}</button></article>)}
        </div>
      </section>

      <section id="topup" className="game-topup-zone">
        {game.active ? <><div className="game-topup-intro"><p className="section-kicker"><span /> ACCOUNT-SPECIFIC CHECKOUT</p><h2>Confirm the player. Then choose the product.</h2><p>The MLBB experience collects the Player ID and Zone ID required for an eligible direct top-up. Every product and price remains a preview until a server-side supplier response confirms availability.</p></div><TopupWorkspace /></> : <div className="pending-route"><Sparkles size={25} /><p className="section-kicker"><span /> PROVIDER GATE</p><h2>This world is ready for discovery, not checkout.</h2><p>The configured player fields, regions, catalog, price, and delivery route need an approved provider connection before NOVA can make any product purchasable.</p><div><span><Check size={15} /> Dedicated visual identity</span><span><Check size={15} /> Region and player-field model</span><span><CircleAlert size={15} /> Provider route pending</span></div></div>}
      </section>

      <section id="overview" className="game-about-section"><div><p className="section-kicker"><span /> ABOUT THE GAME</p><h2>One platform. A distinct game environment.</h2></div><p>{game.about}</p><dl><div><dt>GENRE</dt><dd>{game.genre}</dd></div><div><dt>PLATFORM</dt><dd>{game.platform}</dd></div><div><dt>TOP-UP CURRENCY</dt><dd>{game.currency}</dd></div><div><dt>REGIONS</dt><dd>{game.regions.join(" · ")}</dd></div></dl></section>

      <section id="how-it-works" className="game-how-section"><div className="game-how-heading"><p className="section-kicker"><span /> GAME-SPECIFIC FLOW</p><h2>How to move through this world.</h2></div><div className="game-how-steps">{["Choose an eligible product", `Enter ${game.playerFields.join(" + ")}`, "Review account details", "Pay through a verified provider", "Track supplier processing"].map((item, index) => <article key={item}><span>0{index + 1}</span><p>{item}</p></article>)}</div></section>

      <section className="game-warning"><ShieldCheck size={25} /><div><span>IMPORTANT INFORMATION</span><p>Check the account identifiers, selected region, and product eligibility before payment. Digital credit can be difficult or impossible to reverse once fulfillment succeeds. Never share a password or OTP.</p></div></section>

      <section id="faq" className="game-faq"><div><p className="section-kicker"><span /> {game.name.toUpperCase()} FAQ</p><h2>Answers before action.</h2></div><div>{gameFaq.map(([question, answer], index) => <details open={index === 0} key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>

      <section className="game-support-cta"><MapPinned size={23} /><div><p>Need a status update?</p><h2>Track the reference before you try again.</h2></div><Link href="/track-order">Track an order <ArrowRight size={17} /></Link></section>
    </div>
  </StorefrontLayout>;
}
