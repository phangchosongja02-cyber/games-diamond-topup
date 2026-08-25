/** NOVA Worldline: homepage is a gaming destination first; product checkout lives inside each game ecosystem. */
import { ArrowRight } from "lucide-react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { UniverseHero } from "@/components/UniverseHero";
import { FEATURED_GAMES } from "@/lib/gameRegistry";
import { Link } from "wouter";

export default function Home() {
  const [featured, ...moreGames] = FEATURED_GAMES;
  return <StorefrontLayout>
    <UniverseHero />
    <div className="universe-home">
      <section className="platform-intro"><div><p className="section-kicker"><span /> ONE PLATFORM · MANY WORLDS</p><h2>Every game deserves its own way in.</h2></div><p>NOVA starts with discovery, then lets each game define its visual world, eligible products, player details, regions, and fulfillment journey. No player should have to guess what data is required or what happens after payment.</p></section>
      <section className="featured-world"><div className="featured-world-art" aria-label="Abstract blue crystal arena environment" /><div className="featured-world-copy"><p className="section-kicker"><span /> FEATURED GAME</p><h2>{featured.title}</h2><p>{featured.description}</p><Link href={`/games/${featured.slug}`}>Enter the game world <ArrowRight size={17} /></Link></div></section>
      <section className="world-card-grid" aria-label="Popular game worlds">{moreGames.map((game) => <article className="world-card" key={game.slug} style={{ "--game-accent": game.accent, "--game-hero": game.hero ? `url(${game.hero})` : "none" } as React.CSSProperties}><small>{game.genre.toUpperCase()}</small><h3>{game.name}</h3><p>{game.currency}</p><Link href={`/games/${game.slug}`}>Explore world <ArrowRight size={16} /></Link></article>)}</section>
      <section className="platform-steps"><div><p className="section-kicker"><span /> THE NOVA FLOW</p><h2>Discover. Confirm. Track.</h2></div><div className="platform-step-grid">{[["01","Choose a game","Start with the game world—not a generic payment form."],["02","Explore products","See what is configured for that game and its region."],["03","Confirm the account","Share only the player details that a supported route needs."],["04","Track the order","Keep an order reference through supplier processing."]].map(([number,title,body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <section className="nova-principles"><div className="nova-principles-copy"><p className="section-kicker"><span /> BUILT FOR PLAYERS</p><h2>Gaming commerce, without the blind spots.</h2><p>NOVA is designed to make digital game purchases easier to understand. The experience makes the product, required information, order status, and support path visible before the customer commits.</p><div className="nova-principles-list"><div><strong>Fast</strong><span>Focused flows and responsive interfaces.</span></div><div><strong>Clear</strong><span>Know what you’re choosing before payment.</span></div><div><strong>Reliable</strong><span>Order references and transparent status.</span></div></div></div><div className="nova-principles-art" aria-label="Abstract NOVA platform visual" /></section>
    </div>
  </StorefrontLayout>;
}
