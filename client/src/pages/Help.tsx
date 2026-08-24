/** Signal Core: help is concise, direct, and explicit about privacy, delivery timing, and irreversible actions. */
import { ArrowRight, KeyRound, MessageCircleQuestion, ShieldAlert } from "lucide-react";
import { StorefrontLayout } from "@/components/StorefrontLayout";
import { useLocation } from "wouter";

const faqs = [
  ["How do I find my MLBB Player ID?", "Open Mobile Legends, visit your profile, and copy the Player ID plus Zone ID shown in your account area."],
  ["What is a Zone ID?", "The Zone ID identifies the relevant account server. It is normally displayed alongside your Player ID."],
  ["Do you need my password?", "No. Direct top-up needs only the required player identifiers. Never share a password, OTP, or payment-card credential."],
  ["How long does delivery take?", "Delivery depends on payment confirmation, supplier availability, and publisher-side processing. Do not assume an order is complete until the supplier confirms delivery."],
  ["Can I cancel or refund an order?", "Digital top-ups can be difficult or impossible to reverse after successful delivery. Request help quickly, but eligibility depends on the payment and fulfillment state."],
  ["What if I entered the wrong ID?", "Do not proceed unless you recognize the validated account. A completed top-up to an incorrect account may not be reversible."],
];

export default function Help() {
  const [, setLocation] = useLocation();
  return <StorefrontLayout>
    <section className="help-hero">
      <div className="page-signal-rail help-rail" aria-hidden="true"><span>01</span><i /><span>02</span><i /><span>03</span></div>
      <div><p className="section-kicker"><span /> HELP CENTER</p><h1>Useful answers before you <em>top up.</em></h1><p>We designed the flow around the questions that matter most: which details are safe to share, how validation works, and what to expect after payment.</p></div>
      <div className="password-card"><KeyRound size={24} /><span>PRIVACY RULE</span><strong>We never need your MLBB password or OTP.</strong><p>Only the delivery identifiers required by the authorized supplier route.</p></div>
    </section>
    <section className="help-body">
      <div className="help-sidebar"><MessageCircleQuestion size={23} /><h2>Popular help</h2><p>Use order tracking for the latest status instead of attempting a second payment.</p><button onClick={() => setLocation("/track-order")}>Track an order <ArrowRight size={16} /></button></div>
      <div className="faq-list"><p className="section-kicker"><span /> FREQUENT QUESTIONS</p>{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="warning-banner"><ShieldAlert size={25} /><div><span>BEFORE YOU PAY</span><p>Verify your Player ID, Zone ID, region, and selected offer. If a supplier cannot complete the request, the order should enter review—you should not place another order until you check its status.</p></div></section>
  </StorefrontLayout>;
}
