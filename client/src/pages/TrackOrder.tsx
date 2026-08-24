/** Signal Core: tracking puts the customer in control with an explicit, text-led order-status timeline. */
import { Check, CircleDot, Clock3, Copy, PackageSearch, Search, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { StorefrontLayout } from "@/components/StorefrontLayout";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [showResult, setShowResult] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!orderId.trim()) return toast.error("Enter an order ID to track a purchase.");
    setShowResult(true);
  };

  return <StorefrontLayout>
    <section className="tracking-layout">
      <div className="page-signal-rail tracking-rail" aria-hidden="true"><span>01</span><i /><span>02</span><i /><span>03</span></div>
      <div className="tracking-intro">
        <p className="section-kicker"><span /> ORDER STATUS</p>
        <h1>Track what happens <em>after</em> you pay.</h1>
        <p>Use the reference from your receipt. A live store should fetch the latest status from its server, not from the browser.</p>
        <div className="tracking-assurances"><span><ShieldCheck size={17} /> Unique order reference</span><span><Clock3 size={17} /> Status updates when available</span></div>
      </div>
      <form className="tracking-card" onSubmit={submit}>
        <div className="tracking-icon"><PackageSearch size={25} /></div>
        <h2>Track your order</h2>
        <p>Enter your NOVA order reference to see the latest processing state.</p>
        <label><span>Order ID</span><div><Search size={18} /><input value={orderId} onChange={(event) => setOrderId(event.target.value)} placeholder="Example: NV-8F3A29" /></div></label>
        <label><span>Email or phone <small>Optional</small></span><div><input placeholder="Used during checkout" /></div></label>
        <button type="submit">Track order</button>
        <small className="form-note">Preview mode only. A production result must be fetched from secure server-side order records.</small>
      </form>
    </section>
    {showResult && <section className="tracking-result">
      <div className="result-top"><div><span className="section-kicker"><span /> PREVIEW RESULT</span><h2>Order #{orderId.toUpperCase()}</h2><p>Mobile Legends · 156 + 16 Diamonds</p></div><span className="processing-pill"><CircleDot size={15} /> Processing</span></div>
      <div className="result-facts"><div><span>PLAYER ID</span><strong>123456789</strong></div><div><span>ZONE ID</span><strong>12345</strong></div><div><span>ESTIMATED DELIVERY</span><strong>After supplier confirmation</strong></div><button onClick={() => { navigator.clipboard?.writeText(orderId); toast.success("Order ID copied."); }}><Copy size={15} /> Copy reference</button></div>
      <div className="status-timeline"><div className="done"><i><Check size={14} /></i><span>Payment confirmed</span></div><div className="done"><i><Check size={14} /></i><span>Order created</span></div><div className="current"><i><CircleDot size={15} /></i><span>Supplier processing</span></div><div><i /><span>Diamonds delivered</span></div></div>
    </section>}
  </StorefrontLayout>;
}
