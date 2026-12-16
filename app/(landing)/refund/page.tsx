import type { Metadata } from "next";
import SiteFoot from "../../../components/book/SiteFoot";
import TopBar from "../../../components/book/TopBar";

// Where "Refunds & Billing Help" in Fovea Gaze's account menu leads (Dec 16). The way to ask is an email, with the
// address in plain sight for anyone whose Mac has no mail app set up. A person answers and makes the refund in Stripe.
export const metadata: Metadata = {
  title: "Refunds · Fovea Gaze",
  description: "How to get a refund for Fovea Gaze.",
  alternates: { canonical: "/refund" },
};

const Address = "hello@hellofovea.com";
const Mail = `mailto:${Address}?subject=${encodeURIComponent("Refund request: Fovea Gaze")}&body=${encodeURIComponent(
  "Please refund my Fovea Gaze subscription.\n\nThe email I sign in to Fovea Gaze with: ",
)}`;

export default function RefundPage() {
  return (
    <>
      <TopBar />
      <main className="text-page acct">
        <h1 className="rise">Refunds</h1>
        <p className="rise" style={{ ["--i" as string]: 1 }}>
          If Fovea Gaze isn’t for you, ask within 14 days of your first payment and we’ll refund it in full, no questions asked.
        </p>
        <div className="gp-act rise" style={{ ["--i" as string]: 2 }}>
          <a className="act-line" href={Mail}>Request a refund <span className="ar" aria-hidden="true">→</span></a>
          <span className="req">Or write to {Address} from the email you sign in with.</span>
        </div>
        <p className="rise" style={{ ["--i" as string]: 3 }}>
          We’ll cancel your subscription and send the money back to the card you paid with. Banks usually take 5 to 10 business days to show it.
        </p>
        <p className="rise" style={{ ["--i" as string]: 3 }}>Any other question about billing goes to the same address.</p>
      </main>
      <SiteFoot />
    </>
  );
}
