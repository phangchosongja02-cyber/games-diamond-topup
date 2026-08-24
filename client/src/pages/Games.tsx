/** Signal Core: the games route treats catalog visibility as a trust decision—only connected routes are active. */
import { Search, ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import { useMemo, useState } from "react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { useLocation } from "wouter";

const games = [
  { name: "Mobile Legends", unit: "Diamonds & passes", category: "MOBA", active: true, route: "RT-MLBB-IN", gate: "PLAYER ID + ZONE", description: "Account validation route is active." },
  { name: "PUBG Mobile", unit: "UC", category: "Battle Royale", active: false, route: "RT-PUBG-IN", gate: "SUPPLIER AUTHORISATION", description: "A supplier route is required before activation." },
  { name: "Free Fire", unit: "Diamonds", category: "Battle Royale", active: false, route: "RT-FF-IN", gate: "SUPPLIER AUTHORISATION", description: "A supplier route is required before activation." },
  { name: "Genshin Impact", unit: "Genesis Crystals", category: "RPG", active: false, route: "RT-GEN-IN", gate: "REGION COMPATIBILITY", description: "A supplier route is required before activation." },
  { name: "Valorant", unit: "VP", category: "Shooter", active: false, route: "RT-VP-IN", gate: "PUBLISHER APPROVAL", description: "A supplier route is required before activation." },
  { name: "Call of Duty Mobile", unit: "CP", category: "Shooter", active: false, route: "RT-CODM-IN", gate: "PUBLISHER APPROVAL", description: "A supplier route is required before activation." },
];

export default function Games() {
  const [query, setQuery] = useState("");
  const [, setLocation] = useLocation();
  const visibleGames = useMemo(() => games.filter((game) => `${game.name} ${game.unit} ${game.category}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return <StorefrontLayout>
    <section className="page-hero games-hero">
      <div className="page-signal-rail" aria-hidden="true"><span>01</span><i /><span>02</span><i /><span>03</span></div>
      <p className="section-kicker"><span /> GAME CATALOG</p>
      <h1>Pick a title. <em>Verify</em> the route.</h1>
      <p>Only products backed by an authorized supplier route should be available for purchase. We show upcoming categories without pretending they are live.</p>
      <label className="catalog-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games or credits" /><kbd>⌘ K</kbd></label>
    </section>
    <section className="game-catalog">
      <div className="catalog-filter"><span>{visibleGames.length} titles</span><p>MOBA · Battle Royale · RPG · Shooter</p></div>
      <div className="game-grid">
        {visibleGames.map((game, index) => <article className={`game-card ${game.active ? "live" : "upcoming"}`} key={game.name}>
          <div className="game-card-top"><span className="game-no">0{index + 1}</span>{game.active ? <span className="route-live"><CheckCircle2 size={14} /> LIVE ROUTE</span> : <span className="route-soon"><Clock3 size={14} /> UPCOMING</span>}</div>
          <div className="game-symbol" aria-hidden="true"><span>◆</span><i /></div>
          <span className="game-category">{game.category}</span><h2>{game.name}</h2><p>{game.unit}</p><small>{game.description}</small>
          <div className="game-route-meta"><span>ROUTE · {game.route}</span><span>GATE · {game.gate}</span></div>
          <button disabled={!game.active} onClick={() => setLocation("/")}>{game.active ? <>Choose packs <ArrowRight size={16} /></> : "Not active yet"}</button>
        </article>)}
      </div>
    </section>
  </StorefrontLayout>;
}
