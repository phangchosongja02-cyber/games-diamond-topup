/** Signal Core: global navigation is a clear, high-contrast operational rail—not decorative chrome. */
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { CircleHelp, Gamepad2, House, Menu, PackageSearch, Search, ShoppingBag, UserRound } from "lucide-react";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { GAME_REGISTRY } from "@/lib/gameRegistry";
import { NovaCommandPalette } from "./NovaCommandPalette";

type StorefrontLayoutProps = {
  children: ReactNode;
};

export function StorefrontLayout({ children }: StorefrontLayoutProps) {
  const [location] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const showFutureFeature = (feature: string) => {
    toast(`${feature} is ready for the connected account service.`, {
      description: "This frontend prototype keeps personal data and payments out of the browser.",
    });
  };

  return (
    <div className="app-shell nova-platform-shell">
      <header className="platform-header">
        <div className="platform-header-inner">
          <Link href="/" className="platform-brand" aria-label="NOVA Worldline home"><img src="/manus-storage/nova-topup-mark_f8b1353b.png" alt="" /><span><b>NOVA</b><small>WORLDLINE · GAME PLATFORM</small></span></Link>
          <nav className="platform-nav" aria-label="Primary navigation">
            <NavigationMenu viewport={false} className="nova-menu"><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger className="nova-games-trigger">Games</NavigationMenuTrigger><NavigationMenuContent className="nova-mega-menu"><div className="mega-menu-shell"><div className="mega-featured"><span className="mega-menu-label">FEATURED WORLDS</span><div className="mega-game-grid">{GAME_REGISTRY.slice(0, 4).map((game) => <Link href={`/games/${game.slug}`} className="mega-game-tile" style={{ "--game-hero": game.hero ? `url(${game.hero})` : "none" } as React.CSSProperties} key={game.slug}><span>{game.name}</span><small>{game.genre} · {game.currency}</small></Link>)}</div></div><div className="mega-more"><span className="mega-menu-label">MORE GAMES</span><div className="mega-more-list">{GAME_REGISTRY.slice(4).map((game) => <Link href={`/games/${game.slug}`} key={game.slug}><span>{game.name}</span><small>{game.active ? "ACTIVE" : "PREVIEW"}</small></Link>)}<Link href="/games"><span>View all games</span><small>DIRECTORY</small></Link></div></div></div></NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>
            <Link href="/store" className={location === "/store" ? "active" : ""}>Store</Link><Link href="/offers" className={location === "/offers" ? "active" : ""}>Offers</Link><button onClick={() => showFutureFeature("Order history")}>Orders</button><Link href="/track-order" className={location === "/track-order" ? "active" : ""}>Track order</Link><Link href="/help" className={location === "/help" ? "active" : ""}>Help</Link>
          </nav>
          <div className="platform-header-actions"><button className="platform-search" onClick={() => setSearchOpen(true)}><Search size={15} /><span>Search</span><kbd>⌘ K</kbd></button><button className="platform-icon" aria-label="Open cart" onClick={() => showFutureFeature("Cart")}><ShoppingBag size={18} /></button><button className="platform-account" onClick={() => showFutureFeature("Account")}><UserRound size={16} /> Account</button><button className="platform-mobile-menu" onClick={() => setSearchOpen(true)} aria-label="Open NOVA search"><Menu size={18} /></button></div>
        </div>
      </header>

      <main className="platform-main"><div className="worldline-rail" aria-hidden="true"><span>DISCOVER</span><i /><span>VERIFY</span><i /><span>TRACK</span></div>{children}</main>

      <footer className="platform-footer"><div className="platform-footer-main"><div><div className="platform-footer-brand"><img src="/manus-storage/nova-topup-mark_f8b1353b.png" alt="" /><span><b>NOVA</b><small>WORLDLINE · GAME PLATFORM</small></span></div><p>Gaming commerce, built around game-specific discovery, careful account confirmation, and transparent order tracking.</p></div><div className="platform-footer-links"><div><h3>GAMES</h3><Link href="/games">Directory</Link><Link href="/games/mobile-legends">Mobile Legends</Link><Link href="/games/valorant">VALORANT</Link></div><div><h3>STORE</h3><Link href="/store">All products</Link><Link href="/offers">Offers</Link><Link href="/track-order">Track order</Link></div><div><h3>SUPPORT</h3><Link href="/help">Help center</Link><button onClick={() => showFutureFeature("Contact support")}>Contact</button><button onClick={() => showFutureFeature("Policy pages")}>Policies</button></div></div></div><div className="platform-footer-bottom"><span>© 2026 NOVA WORLDLINE</span><span>Not affiliated with game publishers unless officially authorized.</span><span>NO PASSWORDS · NO OTPs</span></div></footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation"><Link href="/" className={location === "/" ? "active" : ""}><House size={18} /><span>Home</span></Link><Link href="/games" className={location === "/games" ? "active" : ""}><Gamepad2 size={18} /><span>Games</span></Link><Link href="/store" className={location === "/store" ? "active" : ""}><ShoppingBag size={18} /><span>Store</span></Link><Link href="/track-order" className={location === "/track-order" ? "active" : ""}><PackageSearch size={18} /><span>Orders</span></Link><button onClick={() => showFutureFeature("Account")}><UserRound size={18} /><span>Account</span></button></nav>
      <NovaCommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
