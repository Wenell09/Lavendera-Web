"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaSection() {
  const [businessName, setBusinessName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const business = businessName.trim();
    const wa = whatsappNumber.trim();

    if (!business || !wa) {
      setFeedback("");
      setError("Mohon lengkapi nama usaha laundry dan nomor WhatsApp Anda.");
      return;
    }

    setError("");
    setFeedback(
      `Terima kasih! Permintaan demo untuk "${business}" telah dicatat. Tim Lavendera akan menghubungi ${wa} segera.`
    );
  };

  return (
    <section id="cta" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[26px] border border-white/15 px-6 py-12 text-white shadow-[var(--shadow-md)] md:px-12 md:py-14"
            style={{
              background:
                "linear-gradient(135deg, #185863 0%, #377D8F 48%, #5B3370 100%)",
            }}
          >
            <div className="mx-auto max-w-[820px] text-center">
              <h2 className="mx-auto max-w-[680px] text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white text-balance">
                Siap merapikan operasional laundry Anda?
              </h2>

              <p className="mx-auto mt-3.5 max-w-[580px] text-[16px] leading-[1.6] text-white/85">
                Jadwalkan demo atau aktifkan akun Free Trial PRO 14 hari bersama
                tim Lavendera.
              </p>

              <form
                id="demoForm"
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto mt-8 grid max-w-[780px] grid-cols-1 gap-3 md:grid-cols-[1fr_1fr_auto]"
              >
                <div>
                  <label htmlFor="businessName" className="sr-only">
                    Nama Usaha Laundry Anda
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Nama Usaha Laundry Anda"
                    className="h-12 w-full rounded-full border border-white/25 bg-white/12 px-4 text-[14px] text-white placeholder:text-white/70 focus:border-white focus:bg-white/18 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="whatsappNumber" className="sr-only">
                    Nomor WhatsApp
                  </label>
                  <input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="Nomor WhatsApp (cth: 0812...)"
                    className="h-12 w-full rounded-full border border-white/25 bg-white/12 px-4 text-[14px] text-white placeholder:text-white/70 focus:border-white focus:bg-white/18 focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="cta-white" size="lg">
                  <span>Jadwalkan Demo Gratis</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div
                id="formFeedback"
                aria-live="polite"
                className="mt-4 min-h-[24px] text-[13.5px]"
              >
                {error && (
                  <p className="font-medium text-[#FEE2E2]">{error}</p>
                )}
                {feedback && (
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-medium text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6EE7B7]" />
                    <span>{feedback}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
