/** Signal Core: global navigation is a clear, high-contrast operational rail—not decorative chrome. */
import {
  CircleHelp,
  Gamepad2,
  House,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { type ReactNode } from "react";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";

type StorefrontLayoutProps = {
  children: ReactNode;
};

const navItems = [
  { href: "/games", label: "Games" },
  { href: "/#topup", label: "Diamonds" },
  { href: "/#topup", label: "Passes" },
  { href: "/help", label: "Help" },
];

export function StorefrontLayout({ children }: StorefrontLayoutProps) {
  const [location, setLocation] = useLocation();

  const scrollToTopup = () => {
    if (location !== "/") {
      setLocation("/");
      window.setTimeout(() => document.getElementById("topup")?.scrollIntoView({ behavior: "smooth" }), 80);
      return;
    }
    document.getElementById("topup")?.scrollIntoView({ behavior: "smooth" });
  };

  const showFutureFeature = (feature: string) => {
    toast(`${feature} is ready for the connected account service.`, {
      description: "This frontend prototype keeps personal data and payments out of the browser.",
    });
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="NOVA TOPUP home">
            <img className="brand-mark" src="/manus-storage/nova-topup-mark_f8b1353b.png" alt="" />
            <span className="brand-type">
              <strong>NOVA</strong>
              <small><i /> TOPUP · SECURE CREDIT</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) =>
              item.href.startsWith("/#") ? (
                <button key={item.label} className="nav-link" onClick={scrollToTopup}>
                  {item.label}
                </button>
              ) : (
                <Link key={item.label} href={item.href} className={`nav-link ${location === item.href ? "is-active" : ""}`}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="header-actions">
            <Link href="/track-order" className="track-link">
              <PackageSearch size={16} /> Track order
            </Link>
            <button className="header-icon" aria-label="Search games" onClick={() => showFutureFeature("Search")}>
              <Search size={19} />
            </button>
            <button className="header-icon desktop-only" aria-label="Open account" onClick={() => showFutureFeature("Account") }>
              <UserRound size={19} />
            </button>
            <button className="header-icon" aria-label="Open cart" onClick={() => showFutureFeature("Cart") }>
              <ShoppingBag size={19} />
            </button>
            <button className="header-icon menu-only" aria-label="Open menu" onClick={() => showFutureFeature("Menu") }>
              <Menu size={20} />
            </button>
            <button className="topup-nav-cta" onClick={scrollToTopup}>
              Top up now
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              <img src="/manus-storage/nova-topup-mark_f8b1353b.png" alt="" />
              <span><b>NOVA</b><small>TOPUP · SECURE CREDIT</small></span>
            </div>
            <p>Clear game credit purchases with verification-first checkout and order tracking.</p>
          </div>
          <div className="footer-links">
            <div>
              <span>Store</span>
              <Link href="/games">Games</Link>
              <button onClick={scrollToTopup}>MLBB diamonds</button>
              <button onClick={scrollToTopup}>Passes</button>
            </div>
            <div>
              <span>Orders</span>
              <Link href="/track-order">Track order</Link>
              <button onClick={() => showFutureFeature("Order history")}>My orders</button>
              <Link href="/help">Order help</Link>
            </div>
            <div>
              <span>Support</span>
              <Link href="/help">Help center</Link>
              <Link href="/help">FAQ</Link>
              <button onClick={() => showFutureFeature("Support contact")}>Contact</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 NOVA TOPUP</span>
          <span>Digital game top-up service · Not affiliated with Moonton.</span>
          <span className="secure-footer">NO PASSWORDS · NO OTPs</span>
        </div>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <Link href="/" className={location === "/" ? "active" : ""}><House size={18} /><span>Home</span></Link>
        <Link href="/games" className={location === "/games" ? "active" : ""}><Gamepad2 size={18} /><span>Games</span></Link>
        <Link href="/track-order" className={location === "/track-order" ? "active" : ""}><PackageSearch size={18} /><span>Orders</span></Link>
        <Link href="/help" className={location === "/help" ? "active" : ""}><CircleHelp size={18} /><span>Help</span></Link>
        <button onClick={() => showFutureFeature("Account")}><UserRound size={18} /><span>Account</span></button>
      </nav>
    </div>
  );
}
