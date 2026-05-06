import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Download, User } from "lucide-react";
import SiteFooter from "../../../components/SiteFooter";

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen bg-[#F7F8F4] px-5 py-5 text-[#111315] selection:bg-[#12B886]/20 selection:text-[#111315] sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-4xl flex-col">
        <header className="flex items-center justify-between gap-4 rounded-2xl border border-[#DDE4DC] bg-white/85 px-4 py-3 shadow-[0_10px_30px_rgba(17,19,21,0.05)] backdrop-blur">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/fovea-logo.png"
              alt="Fovea"
              width={36}
              height={36}
              className="rounded-xl"
            />
            <span className="text-sm font-semibold text-[#111315]">Fovea</span>
          </Link>
          <Link
            href="/account"
            className="text-sm font-medium text-[#5E6861] transition hover:text-[#111315]"
          >
            Account
          </Link>
        </header>

        <section className="flex flex-1 items-center justify-center py-20">
          <div className="max-w-xl rounded-[28px] border border-[#DDE4DC] bg-white p-8 text-center shadow-[0_24px_70px_rgba(37,48,41,0.08)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F8F2]">
              <CheckCircle2 className="h-7 w-7 text-[#0D8F69]" />
            </div>
            <h1 className="mt-6 text-3xl font-semibold tracking-tight text-[#111315]">
              Pro is active.
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#5A665F]">
              Stripe confirmed the checkout. Fovea will pick up your Pro status after the
              billing webhook updates your account.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/account"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 text-sm font-semibold text-white transition hover:bg-[#222]"
              >
                <User className="h-4 w-4" />
                View account
              </Link>
              <Link
                href="/download"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#D8E1DA] bg-white px-5 text-sm font-semibold text-[#111315] transition hover:border-[#AFC2B5]"
              >
                <Download className="h-4 w-4" />
                Download app
              </Link>
            </div>
          </div>
        </section>

        <SiteFooter text="© 2026 FOVEA AI. ALL RIGHTS RESERVED." variant="light" />
      </div>
    </main>
  );
}
