/** NOVA Worldline: the store is a product-exploration layer and avoids treating preview data as live supplier inventory. */
import { ArrowRight, Filter, SlidersHorizontal } from "lucide-react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { GAME_REGISTRY } from "@/lib/gameRegistry";
import { Link } from "wouter";

export default function Store() {
  const products = GAME_REGISTRY.flatMap((game) => game.products.map((product) => ({ ...product, game })));
  return <StorefrontLayout>
    <section className="store-hero"><p className="section-kicker"><span /> NOVA STORE</p><h1>Explore products by <em>game</em>, not guesswork.</h1><p>Filterable discovery belongs here. Live prices, availability, and eligibility must be returned by an authorized server-side provider before checkout is enabled.</p><div className="store-tools"><button><Filter size={16} /> Game</button><button><Filter size={16} /> Category</button><button><Filter size={16} /> Region</button><button><SlidersHorizontal size={16} /> Popular</button></div></section>
    <section className="store-grid-wrap"><div className="store-grid-heading"><span>PRODUCT EXPLORER</span><p>{products.length} configured presentation cards</p></div><div className="store-product-grid">{products.map(({ game, ...product }, index) => <article key={`${game.slug}-${product.title}`} style={{ "--game-accent": game.accent } as React.CSSProperties}><div><span>{game.name}</span><b>{game.active ? "CATALOG PREVIEW" : "ROUTE PENDING"}</b></div><i>◆</i><small>{product.category}</small><h2>{product.title}</h2><p>{product.total}</p><div className="store-product-trace"><span>OBJECT · {game.slug.toUpperCase()}-{String(index + 1).padStart(2, "0")}</span><span>GATE · {game.active ? "REGION + ACCOUNT" : "PROVIDER ROUTE"}</span></div><strong>{product.price}</strong><em>{product.note}</em><Link href={`/games/${game.slug}`}>Explore game <ArrowRight size={16} /></Link></article>)}</div></section>
  </StorefrontLayout>;
}
