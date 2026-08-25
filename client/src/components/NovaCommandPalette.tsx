/** NOVA Worldline: keyboard-first search is a fast route into games, shopping, tracking, and help. */
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { CircleHelp, Gamepad2, PackageSearch, ShoppingBag, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { GAME_REGISTRY } from "@/lib/gameRegistry";

type NovaCommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function NovaCommandPalette({ open, onOpenChange }: NovaCommandPaletteProps) {
  const [, setLocation] = useLocation();
  const navigate = (path: string) => {
    setLocation(path);
    onOpenChange(false);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange, open]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search NOVA" description="Search games, products, offers, and support." className="nova-command-dialog">
      <CommandInput placeholder="Search games, products or support…" />
      <CommandList>
        <CommandEmpty>No games, products, or support routes matched.</CommandEmpty>
        <CommandGroup heading="Games">
          {GAME_REGISTRY.map((game) => (
            <CommandItem key={game.slug} value={`${game.name} ${game.currency}`} onSelect={() => navigate(`/games/${game.slug}`)}>
              <Gamepad2 style={{ color: game.accent }} />
              <span>{game.name}</span>
              <CommandShortcut>{game.active ? "ACTIVE" : "PREVIEW"}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="NOVA routes">
          <CommandItem value="store products product explorer" onSelect={() => navigate("/store")}><ShoppingBag /><span>Open product explorer</span><CommandShortcut>STORE</CommandShortcut></CommandItem>
          <CommandItem value="track order status receipt" onSelect={() => navigate("/track-order")}><PackageSearch /><span>Track an order</span><CommandShortcut>ORDER</CommandShortcut></CommandItem>
          <CommandItem value="help support refunds" onSelect={() => navigate("/help")}><CircleHelp /><span>Open help center</span><CommandShortcut>HELP</CommandShortcut></CommandItem>
          <CommandItem value="offers promotions campaigns" onSelect={() => navigate("/offers")}><Sparkles /><span>View confirmed offers</span><CommandShortcut>OFFERS</CommandShortcut></CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
