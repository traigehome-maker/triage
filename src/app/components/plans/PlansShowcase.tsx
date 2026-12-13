"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { EASE, GridBackdrop, Magnetic, TiltCard } from "../partnerships/motion-kit";

// Access Plans page only. The shared section in ./index.tsx (home page, /get-access-plans) is unchanged.
// Note: globals.css colours h2/h3 globally, so headings here always set their colour explicitly.

const WHATSAPP_NUMBER = "2349134664547";

type Plan = {
  title: string;
  /** Numeric monthly price in naira, or null for tailored pricing. */
  amount: number | null;
  duration: string;
  description: string;
  tag: string;
  image: string;
  features: string[];
  featured?: boolean;
};

// Assure Plan (most popular) sits in the middle as the highlighted card
const PLANS: Plan[] = [
  {
    title: "TriagePostOp",
    amount: null,
    duration: "Pricing",
    description:
      "Post-surgical recovery support built around safe healing, professional monitoring, and personalized assistance.",
    tag: "Recovery Care",
    image: "/images/plans/postop.webp",
    features: [
      "Post-operative monitoring",
      "Medication assistance",
      "Wound care support",
      "Recovery wellness tracking",
      "Personalized care coordination",
    ],
  },
  {
    title: "Assure Plan",
    amount: 120000,
    duration: "/month",
    description:
      "Premium in-home wellness support designed to provide peace of mind, proactive monitoring, and compassionate care.",
    tag: "Most Popular",
    image: "/images/plans/assure.webp",
    featured: true,
    features: [
      "Routine wellness checks",
      "Medication reminders",
      "Home caregiver support",
      "Priority health coordination",
      "Monthly care monitoring",
    ],
  },
  {
    title: "TriagePassport",
    amount: 450000,
    duration: "/month",
    description:
      "A premium concierge-style healthcare access plan delivering elevated support, coordination, and comfort.",
    tag: "Premium Access",
    image: "/images/plans/passport.webp",
    features: [
      "Priority care coordination",
      "Premium home visits",
      "Dedicated care support",
      "Fast response healthcare access",
      "Wellness and monitoring assistance",
    ],
  },
];

function openWhatsapp(text: string) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

/** Naira price that counts up from zero the first time it scrolls into view. */
function CountUpPrice({ amount }: { amount: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(reduce ? amount : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, amount, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v / 1000) * 1000),
    });
    return () => controls.stop();
  }, [inView, amount, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      ₦{value.toLocaleString("en-NG")}
    </span>
  );
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const reduce = useReducedMotion();
  const featured = !!plan.featured;
  // Side cards fan in from behind the middle one
  const side = index === 0 ? -1 : index === 2 ? 1 : 0;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 80, x: side * -60, rotate: side * 6, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: EASE, delay: featured ? 0 : 0.15 }}
      className={`relative h-full ${featured ? "z-10" : ""}`}
    >
      {/* Highlighted card: slowly rotating gradient border */}
      {featured && (
        <div aria-hidden="true" className="absolute -inset-[1.5px] overflow-hidden rounded-[30px]">
          <motion.div
            className="absolute -inset-[60%] bg-[conic-gradient(from_0deg,#a6d200,#00b99d,transparent_40%,transparent_60%,#00b99d,#a6d200)]"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      <TiltCard
        max={5}
        glareColor={featured ? "rgba(166, 210, 0, 0.14)" : "rgba(255, 255, 255, 0.1)"}
        className="h-full rounded-[30px]"
      >
        <div
          className={`relative flex h-full flex-col overflow-hidden rounded-[30px] border p-3 backdrop-blur-xl ${
            featured
              ? "border-transparent bg-[#022b47]/90 shadow-[0_40px_90px_-30px_rgba(0,185,157,0.55)]"
              : "border-white/10 bg-white/[0.05] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.7)]"
          }`}
        >
          {/* Plan image card */}
          <div className="relative overflow-hidden rounded-[22px] bg-[#F6FAF9]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={plan.image}
              alt={plan.title}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-contain transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#011f36]/45 via-transparent to-transparent" />
            <span
              className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-raleway text-[11px] font-bold shadow-md backdrop-blur-xl ${
                featured ? "bg-triage-lime text-triage-navy" : "bg-white/90 text-triage-navy"
              }`}
            >
              {featured && <Sparkles className="h-3 w-3" />}
              {plan.tag}
            </span>
          </div>

          <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5">
            <h3 className="font-raleway text-sm font-bold uppercase tracking-[0.16em] text-white/70">{plan.title}</h3>

            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 font-raleway text-white">
              <span className="text-4xl font-extrabold tracking-tight sm:text-[2.6rem]">
                {plan.amount === null ? "Tailored" : <CountUpPrice amount={plan.amount} />}
              </span>
              <span className="text-sm font-semibold text-white/55">{plan.duration}</span>
            </p>

            <p className="mt-4 text-sm leading-relaxed text-white/65">{plan.description}</p>

            <div className="my-6 h-px bg-gradient-to-r from-white/15 via-white/10 to-transparent" />

            <ul className="flex-1 space-y-3.5">
              {plan.features.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.5 + i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <motion.span
                    initial={reduce ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.55 + i * 0.08 }}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      featured ? "bg-triage-lime text-triage-navy" : "bg-white/10 text-triage-teal"
                    }`}
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </motion.span>
                  {feature}
                </motion.li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => openWhatsapp(`Hello, I got this from the website and I want access to the ${plan.title} plan.`)}
              className={`group/btn relative mt-8 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full py-4 font-raleway text-sm font-bold transition-colors duration-300 ${
                featured
                  ? "bg-white text-triage-navy hover:bg-triage-lime"
                  : "border border-white/20 bg-white/[0.04] text-white hover:border-white/50 hover:bg-white/[0.1]"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-[320%]"
              />
              <span className="relative">Get Access</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </button>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function PlansShowcase() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const titleScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);

  return (
    <section ref={ref} id="plans" className="relative isolate scroll-mt-20 overflow-hidden bg-[#011f36] px-5 pb-24 pt-24 sm:px-6 sm:pb-32 sm:pt-32">
      <GridBackdrop />

      {/* Giant title; the glass cards blur it where they overlap */}
      <motion.p
        aria-hidden="true"
        style={reduce ? undefined : { y: titleY, scale: titleScale }}
        className="pointer-events-none absolute inset-x-0 top-28 -z-10 select-none whitespace-nowrap text-center font-raleway text-[19vw] font-extrabold leading-none tracking-tighter text-white sm:top-24 lg:text-[15vw]"
      >
        Access Plans
      </motion.p>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-raleway text-[11px] font-bold uppercase tracking-[0.2em] text-triage-lime backdrop-blur-md">
            Premium Healthcare Access
          </p>
          <h2 className="sr-only">Access Plans</h2>
        </motion.div>

        <div className="mt-[16vw] grid items-stretch gap-6 sm:mt-[12vw] md:grid-cols-2 lg:mt-[9vw] lg:grid-cols-3 lg:gap-7">
          {PLANS.map((plan, i) => (
            <div
              key={plan.title}
              className={
                plan.featured
                  ? "md:order-first md:col-span-2 md:mx-auto md:w-full md:max-w-md lg:order-none lg:col-span-1 lg:max-w-none lg:-translate-y-6"
                  : ""
              }
            >
              <PlanCard plan={plan} index={i} />
            </div>
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-6 text-center"
        >
          <p className="font-raleway text-xl font-bold text-white sm:text-2xl">
            Healthcare plans designed around care, comfort, and peace of mind.
          </p>
          <p className="text-sm leading-relaxed text-white/65 sm:text-base">
            Choose a care experience tailored to your needs, from proactive wellness support to premium recovery and
            concierge healthcare access.
          </p>
          <Magnetic>
            <button
              type="button"
              onClick={() => openWhatsapp("Hello, I got this from the website. Can you help me choose the right access plan?")}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 font-raleway text-sm font-bold text-white backdrop-blur-md transition-colors duration-300 hover:border-triage-lime/60 hover:bg-white/[0.12]"
            >
              <MessageCircle className="h-4 w-4 text-triage-lime" />
              Not sure which plan fits? Ask us
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
