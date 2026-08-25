/** NOVA Worldline: promotions remain transparent—no discounts are invented before the backend confirms eligibility and timing. */
import { CalendarClock, ShieldCheck, Sparkles } from "lucide-react";
import { StorefrontLayout } from "@/components/StorefrontLayout";

export default function Offers() {
  return <StorefrontLayout>
    <section className="offers-hero"><p className="section-kicker"><span /> NOVA OFFERS</p><h1>Only real offers earn a <em>place</em> here.</h1><p>Campaigns should display their exact eligibility, start time, end time, applicable product, and confirmed discount. NOVA does not invent coupon pressure.</p></section>
    <section className="offer-empty-state"><Sparkles size={28} /><span>OFFER STATUS · CLEAR</span><h2>No supplier-confirmed campaigns are active in this frontend preview.</h2><p>When an authorized provider and promotion service are connected, this page can surface the exact products, eligibility criteria, and valid period without overstating availability.</p><div><article><CalendarClock size={19} /><strong>Defined timing</strong><small>Every campaign needs a start and end time.</small></article><article><ShieldCheck size={19} /><strong>Defined eligibility</strong><small>Only qualified players should see a promotion.</small></article></div><dl className="offer-status-trace"><div><dt>ROUTE STATE</dt><dd>AWAITING SOURCE</dd></div><div><dt>RELEASE GATE</dt><dd>ELIGIBILITY CONFIRMED</dd></div><div><dt>DISPLAY RULE</dt><dd>NO INVENTED DISCOUNT</dd></div></dl></section>
  </StorefrontLayout>;
}
