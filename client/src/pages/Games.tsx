/** NOVA Worldline: the directory is an editorial game-selection surface with individual routes instead of generic commodity cards. */
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { GAME_REGISTRY } from "@/lib/gameRegistry";
import { Link } from "wouter";

export default function Games() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => GAME_REGISTRY.filter((game) => `${game.name} ${game.genre} ${game.currency}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const featured = GAME_REGISTRY.slice(0, 2);
  return <StorefrontLayout>
    <section className="games-directory-hero"><p className="section-kicker"><span /> GAMES DIRECTORY</p><h1>Choose your <em>world.</em></h1><p>Each environment has its own visual system, product categories, player-ID requirements, region rules, and route state. A game becomes purchasable only when its provider integration supports the product.</p><label className="directory-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games or credits" /><kbd>⌘ K</kbd></label></section>
    {!query && <section className="directory-featured"><div className="directory-section-label"><span>FEATURED WORLDS</span><span>DISCOVERY FIRST</span></div><div className="directory-featured-grid">{featured.map((game) => <article className="directory-featured-card" style={{ "--game-accent": game.accent, "--game-hero": `url(${game.hero})` } as React.CSSProperties} key={game.slug}><div><span>{game.status}</span><h2>{game.name}</h2><p>{game.currency} · {game.genre}</p><Link href={`/games/${game.slug}`}>Enter world <ArrowRight size={17} /></Link></div></article>)}</div></section>}
    <section className="all-worlds"><div className="directory-section-label"><span>ALL GAMES</span><span>{visible.length} CONFIGURED WORLDS</span></div><div className="world-directory-grid">{visible.map((game) => <article className="world-directory-card" style={{ "--game-accent": game.accent, "--game-hero": game.hero ? `url(${game.hero})` : "none" } as React.CSSProperties} key={game.slug}>{!game.hero && <i className="no-world" />}<small>{game.genre.toUpperCase()}</small><h2>{game.name}</h2><p>{game.currency}</p><Link href={`/games/${game.slug}`}>Explore <em>{game.active ? "ACTIVE" : "PREVIEW"}</em><ArrowRight size={16} /></Link></article>)}</div></section>
  </StorefrontLayout>;
}
