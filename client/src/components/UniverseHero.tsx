/** NOVA Worldline: the home hero leads with game discovery, using the supplied carousel rather than an immediate checkout form. */
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ArrowRight, CirclePlay, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { GAME_REGISTRY } from "@/lib/gameRegistry";

const heroGames = GAME_REGISTRY.slice(0, 3);

export function UniverseHero() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!api) return;
    const syncCurrent = () => setCurrent(api.selectedScrollSnap());
    syncCurrent();
    api.on("select", syncCurrent);
    return () => {
      api.off("select", syncCurrent);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const timer = window.setInterval(() => api.scrollNext(), 7000);
    return () => window.clearInterval(timer);
  }, [api]);

  return (
    <section className="universe-hero" aria-label="Featured NOVA game worlds">
      <Carousel setApi={setApi} opts={{ loop: true }} className="universe-carousel">
        <CarouselContent className="ml-0">
          {heroGames.map((game) => (
            <CarouselItem className="pl-0" key={game.slug}>
              <article className="universe-slide" style={{ "--game-accent": game.accent, "--hero-image": `url(${game.hero})` } as React.CSSProperties}>
                <div className="universe-slide-content">
                  <p className="section-kicker"><span /> {game.genre.toUpperCase()} · {game.active ? "ACTIVE DISCOVERY" : "PREVIEW WORLD"}</p>
                  <h1>{game.kicker}. <em>{game.name}</em></h1>
                  <p>{game.description}</p>
                  <div className="universe-actions">
                    <button onClick={() => setLocation(`/games/${game.slug}`)}>Explore {game.name} <ArrowRight size={18} /></button>
                    <button className="universe-how" onClick={() => setLocation(`/games/${game.slug}#how-it-works`)}><CirclePlay size={17} /> How it works</button>
                  </div>
                  <div className="universe-assurance"><ShieldCheck size={16} /><span>Every game uses its own delivery requirements. NOVA never needs a game password.</span></div>
                </div>
                <div className="universe-slide-stamp"><span>GAME WORLD</span><b>{game.name}</b><i>{game.active ? "ROUTE READY" : "ROUTE REVIEW"}</i></div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="universe-arrow universe-prev" aria-label="Previous game world" />
        <CarouselNext className="universe-arrow universe-next" aria-label="Next game world" />
      </Carousel>
      <div className="universe-dots" role="tablist" aria-label="Choose featured game world">
        {heroGames.map((game, index) => <button key={game.slug} className={current === index ? "active" : ""} role="tab" aria-selected={current === index} onClick={() => api?.scrollTo(index)}><span>0{index + 1}</span>{game.name}</button>)}
      </div>
    </section>
  );
}
