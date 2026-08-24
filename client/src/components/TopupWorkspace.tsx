/** Signal Core: the top-up workspace makes verification, product choice, and safe progress visible at every step. */
import { Check, ChevronRight, CircleAlert, Info, ShieldCheck, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Offer = {
  name: string;
  total: string;
  price: string;
  note: string;
  badge?: "Popular" | "Best value" | "First recharge";
};

const offerGroups: Record<string, Offer[]> = {
  Diamonds: [
    { name: "50 + 5", total: "55 diamonds", price: "₹79", note: "Quick skin boost" },
    { name: "156 + 16", total: "172 diamonds", price: "₹239", note: "Best for skins", badge: "Popular" },
    { name: "234 + 23", total: "257 diamonds", price: "₹349", note: "More per rupee" },
    { name: "625 + 81", total: "706 diamonds", price: "₹899", note: "High-volume top-up", badge: "Best value" },
    { name: "1860 + 335", total: "2,195 diamonds", price: "₹2,499", note: "Large account credit" },
    { name: "3099 + 589", total: "3,688 diamonds", price: "₹4,099", note: "Extended value" },
  ],
  Passes: [
    { name: "Weekly Pass", total: "Daily diamond rewards", price: "₹149", note: "7-day claim period", badge: "Popular" },
    { name: "Twilight Pass", total: "Premium monthly pass", price: "₹749", note: "Subject to account eligibility" },
    { name: "Super Value Pass", total: "Supplier-defined rewards", price: "₹299", note: "Catalog availability varies" },
  ],
  "Special offers": [
    { name: "First top-up", total: "Account eligibility required", price: "₹—", note: "Check after validation", badge: "First recharge" },
    { name: "Weekly Elite", total: "Supplier-defined benefits", price: "₹—", note: "Available by region" },
    { name: "Monthly Elite", total: "Supplier-defined benefits", price: "₹—", note: "Available by region" },
  ],
};

export function TopupWorkspace() {
  const [playerId, setPlayerId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [category, setCategory] = useState("Diamonds");
  const [validated, setValidated] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [selected, setSelected] = useState<Offer | null>(offerGroups.Diamonds[1]);
  const [guideOpen, setGuideOpen] = useState(false);

  const validate = () => {
    if (!playerId.trim() || !zoneId.trim()) {
      toast.error("Enter both the Player ID and Zone ID.", {
        description: "These are the identifiers required for direct MLBB top-up.",
      });
      return;
    }
    setValidated(true);
    setConfirmed(false);
    toast.success("Prototype validation complete.", {
      description: "A live store would validate this information through its authorized server-side provider.",
    });
  };

  const selectCategory = (nextCategory: string) => {
    setCategory(nextCategory);
    setSelected(offerGroups[nextCategory][0]);
  };

  const continueToCheckout = () => {
    if (!validated || !confirmed || !selected) {
      toast.error("Confirm the account before continuing.", {
        description: "The player identifiers and selected product must be reviewed before payment.",
      });
      return;
    }
    toast("Checkout preview is ready", {
      description: "Payment and supplier fulfillment remain intentionally disconnected in this frontend prototype.",
      icon: <ShieldCheck size={18} />,
    });
  };

  return (
    <section className="topup-workspace" aria-labelledby="topup-title">
      <div className="workspace-side">
        <div className="section-kicker"><span /> STEP 01 — ACCOUNT CHECK</div>
        <h2 id="topup-title">Top up MLBB without sharing your login.</h2>
        <p>Use the Player ID and Zone ID from your profile. Verify the account, choose an eligible offer, then continue securely.</p>
        <div className="safe-data-callout">
          <ShieldCheck size={20} />
          <span><strong>Only what’s required.</strong> We never need your password, email password, or OTP.</span>
        </div>
        <button className="text-button" onClick={() => setGuideOpen(true)}>
          How do I find my ID? <ChevronRight size={16} />
        </button>
      </div>

      <div className="workspace-panel">
        <div className="panel-heading">
          <div>
            <p>Mobile Legends: Bang Bang</p>
            <span>Enter your account details to continue</span>
          </div>
          <span className="live-chip"><i /> CATALOG PREVIEW</span>
        </div>

        <div className="field-row">
          <label>
            <span>Player ID</span>
            <input value={playerId} onChange={(event) => { setPlayerId(event.target.value); setValidated(false); }} placeholder="Enter Player ID" inputMode="numeric" aria-describedby="player-help" />
            <small id="player-help">Find this on your MLBB profile.</small>
          </label>
          <label>
            <span>Zone ID</span>
            <input value={zoneId} onChange={(event) => { setZoneId(event.target.value); setValidated(false); }} placeholder="Enter Zone ID" inputMode="numeric" aria-describedby="zone-help" />
            <small id="zone-help">Usually shown beside your Player ID.</small>
          </label>
        </div>

        <button className="validate-button" onClick={validate}>
          <Sparkles size={17} /> Validate account
        </button>

        {validated && (
          <div className="validation-result" role="status">
            <div className="validation-check"><Check size={17} /></div>
            <div>
              <strong>Account found <em>— prototype preview</em></strong>
              <span>Player: ShadowX · Region: India · ID: {playerId} · Zone: {zoneId}</span>
            </div>
            <label className="confirm-control">
              <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
              <span>I confirm this is the correct account.</span>
            </label>
          </div>
        )}

        <div className={`catalog-area ${validated && confirmed ? "is-unlocked" : ""}`}>
          <div className="catalog-header">
            <div>
              <span className="catalog-step">STEP 02</span>
              <h3>Choose your credit</h3>
            </div>
            <span className="catalog-hint">{validated && confirmed ? "Eligible offers unlocked" : "Validate the account to unlock"}</span>
          </div>
          <div className="category-tabs" role="tablist" aria-label="Product category">
            {Object.keys(offerGroups).map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => selectCategory(item)} role="tab" aria-selected={category === item}>
                {item}
              </button>
            ))}
          </div>
          <div className="offers-grid">
            {offerGroups[category].map((offer) => (
              <button key={offer.name} className={`offer-card ${selected?.name === offer.name ? "selected" : ""}`} onClick={() => setSelected(offer)} disabled={!validated || !confirmed}>
                <div className="offer-topline">
                  <span className="diamond-icon">◆</span>
                  {offer.badge && <span className="offer-badge">{offer.badge}</span>}
                </div>
                <strong>{offer.name}</strong>
                <span>{offer.total}</span>
                <div className="offer-bottom"><b>{offer.price}</b><small>{offer.note}</small></div>
                {selected?.name === offer.name && <span className="selected-tick"><Check size={14} /></span>}
              </button>
            ))}
          </div>
          <p className="pricing-note"><Info size={14} /> Preview prices only. Live price and eligibility must come from the server-side supplier catalog.</p>
        </div>

        <div className="selection-strip">
          <div>
            <span>YOUR SELECTION</span>
            <strong>{selected ? `${selected.name} · ${selected.total}` : "Choose an offer"}</strong>
          </div>
          <div className="selection-price"><small>Estimated total</small><strong>{selected?.price ?? "₹—"}</strong></div>
          <button onClick={continueToCheckout}>Continue <ChevronRight size={17} /></button>
        </div>
      </div>

      {guideOpen && (
        <div className="guide-backdrop" role="presentation" onMouseDown={() => setGuideOpen(false)}>
          <section className="id-guide-dialog" role="dialog" aria-modal="true" aria-labelledby="id-guide-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="dialog-close" onClick={() => setGuideOpen(false)} aria-label="Close Player ID guide"><X size={18} /></button>
            <img src="/manus-storage/nova-topup-id-guide_e09bba28.png" alt="Illustration of a player finding their account identifiers in a mobile game profile" />
            <div className="guide-copy">
              <span className="section-kicker"><span /> QUICK GUIDE</span>
              <h2 id="id-guide-title">Find your Player ID and Zone ID.</h2>
              <ol>
                <li><b>01</b><span>Open Mobile Legends, then open your profile.</span></li>
                <li><b>02</b><span>Find the Player ID and Zone ID displayed in your account area.</span></li>
                <li><b>03</b><span>Copy both values carefully. Never send your password or OTP.</span></li>
              </ol>
              <button className="topup-nav-cta" onClick={() => setGuideOpen(false)}>Got it</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
