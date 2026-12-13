"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import Plan from "../components/plans";
import { BookCare, OfferStack, ServicesExplorer } from "../components/plans/AccessSections";
import { ScrollProgress } from "../components/partnerships/motion-kit";

const WHATSAPP_URL = `https://wa.me/2349134664547?text=${encodeURIComponent(
  "Hello, I got this from the website. Can you help me choose the right access plan?"
)}`;

const PLAN_SUMMARY = [
  { name: "Assure Plan", price: "₦120,000", note: "/month" },
  { name: "TriagePostOp", price: "Tailored", note: "pricing" },
  { name: "TriagePassport", price: "₦450,000", note: "/month" },
];

const AVATARS = ["oyin", "praise", "solomon"];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function AccessPlansPage() {
  return (
    <>
      <ScrollProgress />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F9FFFE] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Giant faded word behind the photo */}
          <motion.p
            aria-hidden="true"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="select-none whitespace-nowrap text-center font-raleway text-[11vw] font-extrabold uppercase leading-[0.85] tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(2,56,90,0.22)] xl:text-[9rem]"
          >
            Access Plans
          </motion.p>

          <div className="relative -mt-[4vw] grid items-center gap-10 xl:-mt-[3.5rem] lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="relative h-[420px] overflow-hidden rounded-[28px] bg-[#e9e5e0] shadow-[0_30px_70px_-35px_rgba(2,56,90,0.35)] sm:h-[500px] sm:rounded-[36px] lg:h-[580px]"
            >
              <motion.img
                src="/images/hero/girl2.webp"
                alt="TriageHome nurse with a stethoscope"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </motion.div>

            {/* Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
                className="inline-flex items-center gap-3 rounded-full border border-triage-navy/10 bg-white py-1.5 pl-1.5 pr-4 shadow-sm"
              >
                <div className="flex -space-x-2">
                  {AVATARS.map((slug) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={slug}
                      src={`/images/providers/${slug}.webp`}
                      alt=""
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                  ))}
                </div>
                <span className="flex items-center gap-1.5 font-nunito text-xs font-semibold text-triage-navy sm:text-sm">
                  <ShieldCheck className="h-4 w-4 text-triage-teal" />
                  Verified nurses &amp; doctors
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
                className="mt-6 font-raleway text-4xl font-semibold leading-[1.1] tracking-tight text-triage-navy sm:text-5xl lg:text-[3.4rem]"
              >
                Ongoing Care at Home, on a Plan That Fits You.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.65 }}
                className="mt-5 max-w-lg font-nunito text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                Monthly wellness support, guided recovery after surgery, or premium concierge access, all delivered by
                trusted professionals in your home.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#plans"
                  className="inline-flex items-center gap-2 rounded-full bg-triage-orange px-6 py-3 font-nunito text-sm font-semibold text-white transition hover:bg-[#8c5c27]"
                >
                  View Plans
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-triage-navy/20 px-6 py-3 font-nunito text-sm font-semibold text-triage-navy transition hover:border-triage-navy/50 hover:bg-triage-navy/5"
                >
                  Speak to Concierge
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>

              {/* Plan strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.95 }}
                className="mt-10 grid grid-cols-3 border-t border-triage-navy/10 pt-6"
              >
                {PLAN_SUMMARY.map((plan, i) => (
                  <a
                    key={plan.name}
                    href="#plans"
                    className={`group pr-2 ${i > 0 ? "border-l border-triage-navy/10 pl-3 sm:pl-5" : ""}`}
                  >
                    <p className="font-nunito text-[10px] uppercase tracking-wider text-slate-500 transition group-hover:text-triage-orange sm:text-xs">
                      {plan.name}
                    </p>
                    <p className="mt-1 font-raleway text-base font-bold text-triage-navy sm:text-xl">{plan.price}</p>
                    <p className="font-nunito text-[11px] text-slate-400 sm:text-xs">{plan.note}</p>
                  </a>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PLANS: giant title with the cards sitting over its lower half */}
      <Plan id="plans" bigTitle="Access Plans" eyebrow="Choose your plan" />

      <ServicesExplorer />
      <OfferStack />
      <BookCare />
    </>
  );
}
