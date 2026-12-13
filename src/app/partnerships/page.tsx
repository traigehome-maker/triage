"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  CheckCircle2,
  Building2,
  HeartHandshake,
  Globe2,
  Plane,
  ShieldCheck,
  Gift,
  Network,
  Cpu,
  Activity,
  ClipboardList,
  CalendarClock,
  Layers,
  FlaskConical,
  Repeat,
  Send,
  Mail,
  Phone,
} from "lucide-react";
import {
  EASE,
  GridBackdrop,
  Magnetic,
  Marquee,
  Reveal,
  ScrollProgress,
  SplitWords,
  TiltCard,
} from "../components/partnerships/motion-kit";

type IconType = React.ComponentType<{ className?: string }>;

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

const PARTNER_TYPES = [
  "HMOs",
  "Healthcare Providers",
  "Businesses",
  "Governments",
  "Foundations",
  "UN Agencies",
  "Healthcare Institutions",
  "Private Sector Partners",
];

const PARTNERSHIP_MODEL = [
  {
    number: "01",
    title: "Access",
    subtitle: "Bringing Healthcare Closer",
    desc: "Connects people with registered nurses, health assistants, and medical doctors through mobile services and local access points.",
    icon: Network,
  },
  {
    number: "02",
    title: "Infrastructure",
    subtitle: "Coordinating Delivery",
    desc: "Combines verified clinicians, Peace of Mind Representatives, equipment, scheduling, and digital workflows to run reliable care.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Continuity",
    subtitle: "Care Beyond the Visit",
    desc: "Delivers structured Health Snapshots, follow up coordination, and agreed programme reporting across your network.",
    icon: Activity,
  },
];

const DELIVERABLES: { title: string; desc: string; href: string; linkLabel: string; icon: IconType }[] = [
  {
    title: "Workplace Wellness",
    desc: "Health checks and wellness programmes for employees, supported by Health Snapshots and programme insights.",
    href: "/triage-pods",
    linkLabel: "Explore Workplace Wellness",
    icon: Building2,
  },
  {
    title: "Community & Public Health",
    desc: "Organised screenings, health education, and outreach programmes where people live and gather.",
    href: "/triage-pods",
    linkLabel: "Explore Community Programmes",
    icon: Globe2,
  },
  {
    title: "TriagePods",
    desc: "Coordinated clinical stations for workplaces, communities, conferences, and agreed locations.",
    href: "/triage-pods",
    linkLabel: "Discover TriagePods",
    icon: HeartHandshake,
  },
  {
    title: "Travel & Conference Support",
    desc: "Planned clinical cover for travelling teams, executives, delegates, and organised events.",
    href: "#enquiry",
    linkLabel: "Arrange Event Support",
    icon: Plane,
  },
  {
    title: "Healthcare Access & TriageConcierge",
    desc: "Dedicated clinical access for employees, executives, and eligible beneficiaries.",
    href: "/triage-concierge",
    linkLabel: "View TriageConcierge",
    icon: ShieldCheck,
  },
  {
    title: "Gift of Peace of Mind",
    desc: "Thoughtful health gifts and clinical care packages for employees and valued stakeholders.",
    href: "/gift-peace-of-mind",
    linkLabel: "Explore Health Gifting",
    icon: Gift,
  },
];

const INSTITUTIONAL_ROLES: { title: string; desc: string; icon: IconType }[] = [
  { title: "Local Delivery Partner", desc: "Professional deployment and field healthcare delivery.", icon: Network },
  {
    title: "Programme Implementation Partner",
    desc: "Planning, staffing, clinical delivery, and structured reporting.",
    icon: ClipboardList,
  },
  {
    title: "Consortium & Vendor Partner",
    desc: "Local clinical capacity supporting wider institutional programmes.",
    icon: Building2,
  },
  {
    title: "Digital Health Collaboration",
    desc: "Structured Health Snapshots and connected digital workflows.",
    icon: Cpu,
  },
];

const WAYS_TO_PARTNER: { title: string; desc: string; icon: IconType }[] = [
  { title: "Single Engagements", desc: "Workplace wellness days, health campaigns, and events.", icon: CalendarClock },
  { title: "Pilot Programmes", desc: "Test a delivery model with a defined group or location.", icon: FlaskConical },
  { title: "Ongoing Partnerships", desc: "Scheduled clinical access and agreed programme reporting.", icon: Repeat },
  {
    title: "Implementation & Consortium",
    desc: "Defined local delivery within wider healthcare initiatives.",
    icon: Layers,
  },
];

const PROCESS_STEPS = [
  { step: "01", title: "Understand", desc: "Listen to your goals, population, and locations." },
  { step: "02", title: "Agree", desc: "Define the clinical model, staffing, and reporting." },
  { step: "03", title: "Deliver", desc: "Coordinate verified clinical teams on the ground." },
  { step: "04", title: "Document & Review", desc: "Provide structured insights and plan next steps." },
];

const PARTNERSHIP_INTERESTS = [
  "Workplace Wellness",
  "Community & Public Health",
  "TriagePods & Local Healthcare Delivery",
  "Travel Health & Conference Support",
  "Healthcare Access & TriageConcierge",
  "Gift of Peace of Mind",
  "Institutional / Consortium Partnership",
  "Digital Health Collaboration",
  "Pilot Programme",
  "Other Partnership Enquiry",
];

const WHATSAPP_NUMBER = "2349134664547";

// ---------------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------------

function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-raleway text-xs font-bold uppercase tracking-[0.22em] ${
        tone === "dark" ? "text-triage-lime" : "text-triage-orange"
      }`}
    >
      <span className={`h-[2px] w-8 ${tone === "dark" ? "bg-triage-lime" : "bg-triage-orange"}`} />
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = "light",
  align = "center",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>
      <Reveal>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </Reveal>
      <h2
        className={`mt-4 font-raleway text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl ${
          tone === "dark" ? "text-white" : "text-triage-navy"
        }`}
      >
        <SplitWords text={title} inView stagger={0.05} />
      </h2>
      {sub && (
        <Reveal delay={0.15}>
          <p
            className={`mt-5 text-base leading-relaxed sm:text-lg ${
              tone === "dark" ? "text-white/75" : "text-slate-600"
            } ${centered ? "mx-auto max-w-2xl" : ""}`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Orange pill button with a light sweep on hover. */
function ShineButton({
  href,
  onClick,
  children,
  type,
  className = "",
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  type?: "button" | "submit";
  className?: string;
}) {
  const classes = `group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-triage-orange px-8 py-4 font-raleway text-sm font-bold tracking-wide text-white shadow-[0_14px_34px_-10px_rgba(170,113,48,0.75)] transition-colors duration-300 hover:bg-[#9a6428] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-triage-lime ${className}`;
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-[320%]"
      />
      <span className="relative inline-flex items-center gap-3">{children}</span>
    </>
  );
  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

// ---------------------------------------------------------------------------
// 1. Hero
// ---------------------------------------------------------------------------

const HERO_TILES: { icon: IconType; title: string; sub: string }[] = [
  { icon: ShieldCheck, title: "Verified", sub: "Clinical teams" },
  { icon: Globe2, title: "Mobile", sub: "Homes · Workplaces" },
  { icon: Activity, title: "Snapshots", sub: "Structured reporting" },
];

function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#011f36] pb-28 pt-32 text-white">
      {/* Photo: full bleed on mobile, right side on desktop; slow zoom on load, parallax on scroll */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: photoY }}
        className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]"
      >
        <motion.img
          src="/images/hero/team5.webp"
          alt=""
          initial={reduce ? false : { scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="h-full w-full object-cover object-top"
        />
        {/* Readability: solid wash on mobile, fade into navy from the left on desktop */}
        <div className="absolute inset-0 bg-[#011f36]/75 lg:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-2/3 bg-gradient-to-r from-[#011f36] to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#011f36] to-transparent" />
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full lg:w-1/2">
        <GridBackdrop />
      </div>

      {/* Giant drifting word behind the content */}
      <motion.p
        aria-hidden="true"
        animate={reduce ? undefined : { x: ["0%", "-12%"] }}
        transition={{ duration: 28, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-6 left-0 -z-10 whitespace-nowrap font-raleway text-[22vw] font-extrabold leading-none tracking-tight text-white/[0.04] lg:text-[13vw]"
      >
        Partnerships
      </motion.p>

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="max-w-2xl">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-triage-teal opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-triage-teal" />
            </span>
            <span className="font-raleway text-[10px] font-bold uppercase tracking-[0.22em] text-white/80 sm:text-[11px]">
              One Connection. More Ways To Deliver Care
            </span>
          </motion.div>

          <h1 className="mt-8 font-raleway text-[2.7rem] font-medium text-white leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem]">
            <SplitWords text="Your Healthcare Partner." delay={0.15} className="block" />
            <SplitWords text="Beyond Conventional Facilities." delay={0.4} className="block text-[#bfe6dc]" />
          </h1>

          <motion.p {...fadeUp(0.75)} className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            TriageHome is a mobile healthcare access network partnering with HMOs, providers, businesses, and
            institutions to deliver coordinated clinical care in workplaces, homes, and communities.
          </motion.p>

          <motion.div {...fadeUp(0.9)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#partnership-model"
                className="group/btn inline-flex items-center gap-3 rounded-full bg-triage-teal px-7 py-4 font-raleway text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(0,185,157,0.8)] transition-colors duration-300 hover:bg-[#029e88]"
              >
                Explore Partnership Opportunities
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#enquiry"
                className="group/btn inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 font-raleway text-sm font-bold text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/[0.06]"
              >
                Request a Proposal
                <Send className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.05 } } }}
            className="mt-12 flex flex-wrap gap-3"
          >
            {HERO_TILES.map(({ icon: Icon, title, sub }) => (
              <motion.li
                key={title}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 backdrop-blur-sm transition-colors duration-300 hover:border-triage-teal/60"
              >
                <Icon className="h-4 w-4 text-triage-teal" />
                <span>
                  <span className="block font-raleway text-sm font-bold text-white">{title}</span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">{sub}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.p {...fadeUp(1.4)} className="mt-5 flex items-center gap-2 text-xs text-white/60">
            <CheckCircle2 className="h-3.5 w-3.5 text-triage-teal" />
            Partnering with HMOs, providers, businesses, and institutions.
          </motion.p>
        </motion.div>
      </div>

      {/* Floating enquiry card over the photo */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
        className="absolute bottom-24 right-6 hidden w-[340px] lg:block xl:right-[8%]"
      >
        <motion.a
          href="#enquiry"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="group block rounded-2xl bg-white p-4 text-triage-navy shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]"
        >
          <p className="flex items-center gap-2 font-raleway text-[10px] font-bold uppercase tracking-[0.2em] text-triage-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-triage-teal" />
            Partnership enquiry
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-triage-teal/10 text-triage-teal">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-raleway text-sm font-bold">Let’s build your care programme</span>
              <span className="block text-xs text-slate-500">Tailored partnership proposal</span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-triage-navy text-white transition-transform duration-300 group-hover:-rotate-45">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </motion.a>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#partnership-model"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-raleway text-[10px] font-bold uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-white sm:flex"
      >
        Partnerships, reimagined
        <motion.span
          animate={reduce ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Partner marquee
// ---------------------------------------------------------------------------

function MarqueeItem({ text, outline, small }: { text: string; outline: boolean; small?: boolean }) {
  return (
    <span className="flex items-center gap-10 whitespace-nowrap">
      <span
        className={`font-raleway font-extrabold tracking-tight ${small ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"} ${
          outline ? "text-transparent [-webkit-text-stroke:1.5px_#02385a]" : "text-triage-navy"
        }`}
      >
        {text}
      </span>
      <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-triage-lime" />
    </span>
  );
}

function PartnerMarquee() {
  return (
    <section aria-label="Who we partner with" className="relative border-b border-slate-100 bg-white py-12 sm:py-16">
      <Reveal>
        <p className="mb-8 text-center font-raleway text-[11px] font-bold uppercase tracking-[0.28em] text-slate-400">
          Partnering across the healthcare ecosystem
        </p>
      </Reveal>
      <Marquee duration={45}>
        {PARTNER_TYPES.map((t, i) => (
          <MarqueeItem key={t} text={t} outline={i % 2 === 1} />
        ))}
      </Marquee>
      <Marquee reverse duration={55} className="mt-5">
        {DELIVERABLES.map((d, i) => (
          <MarqueeItem key={d.title} text={d.title} outline={i % 2 === 0} small />
        ))}
      </Marquee>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. Partnership model: sticky story with per-capability visuals
// ---------------------------------------------------------------------------

function ModelVisual({ index }: { index: number }) {
  const reduce = useReducedMotion();

  if (index === 0) {
    // Access: signal radiating outward from a care point
    return (
      <div className="relative h-32 w-32">
        {[0, 1, 2].map((k) => (
          <motion.span
            key={k}
            className="absolute inset-0 rounded-full border-2 border-triage-teal/50"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={reduce ? { scale: 0.4 + k * 0.3, opacity: 0.4 } : { scale: [0.3, 1.1], opacity: [0.9, 0] }}
            transition={{ duration: 2.7, repeat: Infinity, delay: k * 0.9, ease: "easeOut" }}
          />
        ))}
        <motion.div
          className="absolute inset-2"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <span
                key={deg}
                className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-triage-orange"
                style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
              />
            );
          })}
        </motion.div>
        <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-triage-teal shadow-[0_0_28px_rgba(0,185,157,0.85)]" />
      </div>
    );
  }

  if (index === 1) {
    // Infrastructure: stacked, floating layers
    const layers = ["bg-triage-navy/15 border-triage-navy/30", "bg-triage-orange/20 border-triage-orange/50", "bg-triage-teal/25 border-triage-teal/60"];
    return (
      <div className="relative h-32 w-32">
        {layers.map((cls, k) => (
          <motion.div
            key={k}
            className={`absolute left-1/2 h-16 w-16 rounded-xl border-2 ${cls}`}
            style={{ top: `${46 - k * 18}%`, x: "-50%", rotateX: 58, rotateZ: -45 }}
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: k * 0.35 }}
          />
        ))}
      </div>
    );
  }

  // Continuity: a loop that keeps closing, with a marker travelling round it
  return (
    <svg viewBox="0 0 120 120" className="h-32 w-32" aria-hidden="true">
      <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(2,56,90,0.1)" strokeWidth="8" />
      <motion.circle
        cx="60"
        cy="60"
        r="44"
        fill="none"
        stroke="#00b99d"
        strokeWidth="8"
        strokeLinecap="round"
        style={{ rotate: -90, transformOrigin: "60px 60px" }}
        initial={{ pathLength: 0 }}
        animate={reduce ? { pathLength: 0.75 } : { pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 1] }}
      />
      <motion.g
        style={{ transformOrigin: "60px 60px" }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="60" cy="16" r="7" fill="#aa7130" />
      </motion.g>
      <circle cx="60" cy="60" r="16" fill="#02385a" />
      <path d="M53 60l5 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ModelCard({
  item,
  index,
  onActive,
}: {
  item: (typeof PARTNERSHIP_MODEL)[number];
  index: number;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  const Icon = item.icon;

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 70, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <TiltCard max={4} glareColor="rgba(0, 185, 157, 0.1)" className="rounded-[30px]">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-200/80 bg-white p-8 shadow-[0_30px_70px_-30px_rgba(2,56,90,0.25)] sm:p-11 lg:min-h-[400px]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-8 font-raleway text-[9rem] font-black leading-none text-transparent [-webkit-text-stroke:2px_rgba(2,56,90,0.07)]"
          >
            {item.number}
          </span>
          <div className="relative flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-triage-navy text-white shadow-[0_10px_24px_-8px_rgba(2,56,90,0.6)]">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-raleway text-3xl font-extrabold tracking-tight text-triage-navy sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-2 font-raleway text-xs font-bold uppercase tracking-[0.18em] text-triage-orange">
                {item.subtitle}
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-600">{item.desc}</p>
            </div>
            <div className="shrink-0 self-center sm:self-start">
              <ModelVisual index={index} />
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

function ModelSection() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.6", "end 0.6"] });

  return (
    <section id="partnership-model" className="relative scroll-mt-20 bg-slate-50/80 px-6 py-24 sm:py-32">
      <GridBackdrop color="rgba(2, 56, 90, 0.05)" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow>Our Partnership Model</Eyebrow>
            </Reveal>
            <h2 className="mt-5 font-raleway text-5xl font-extrabold leading-[1.02] tracking-tight text-triage-navy sm:text-6xl">
              {PARTNERSHIP_MODEL.map((m, i) => (
                <motion.span
                  key={m.title}
                  className="block"
                  animate={{ opacity: active === i ? 1 : 0.22, x: active === i ? 0 : -6 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  {m.title}.
                </motion.span>
              ))}
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg font-semibold text-triage-teal">
                3 Connected Capabilities. One Healthcare Network.
              </p>
            </Reveal>

            <div className="mt-10 hidden gap-5 lg:flex">
              <div className="relative w-[2px] rounded-full bg-slate-200">
                <motion.div
                  style={{ scaleY: scrollYProgress }}
                  className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-triage-teal to-triage-orange"
                />
              </div>
              <ol className="space-y-6">
                {PARTNERSHIP_MODEL.map((m, i) => (
                  <li key={m.title} className="font-raleway">
                    <p className={`transition-colors duration-500 ${active === i ? "text-triage-navy" : "text-slate-400"}`}>
                      <span className="text-xs font-bold tracking-[0.2em]">{m.number}</span>
                      <span className="ml-3 text-lg font-bold">{m.title}</span>
                    </p>
                    <p className="mt-0.5 pl-9 font-nunito text-sm text-slate-500">{m.subtitle}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div ref={listRef} className="space-y-6 lg:col-span-7 lg:space-y-10">
          {PARTNERSHIP_MODEL.map((m, i) => (
            <ModelCard key={m.title} item={m} index={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Deliverables bento
// ---------------------------------------------------------------------------

function FeatureCard({ item }: { item: (typeof DELIVERABLES)[number] }) {
  const Icon = item.icon;
  return (
    <TiltCard max={5} className="h-full rounded-[30px]">
      <div className="relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#02385a] p-8 sm:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/team1.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#011f36] via-[#011f36]/70 to-[#011f36]/10" />
        <span className="absolute left-8 top-8 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-raleway text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:left-10 sm:top-10">
          Featured
        </span>
        <div className="relative max-w-lg">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-triage-lime text-triage-navy shadow-[0_0_30px_rgba(166,210,0,0.45)]">
            <Icon className="h-6 w-6" />
          </span>
          <h3 className="mt-6 font-raleway text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{item.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-white/80">{item.desc}</p>
          <Link
            href={item.href}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-raleway text-sm font-bold text-triage-navy transition-colors duration-300 hover:bg-triage-lime"
          >
            {item.linkLabel}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}

function BentoCard({ item, index }: { item: (typeof DELIVERABLES)[number]; index: number }) {
  const Icon = item.icon;
  const accent = index % 2 === 0 ? "from-triage-teal to-[#027a68]" : "from-triage-orange to-[#7d521f]";
  return (
    <TiltCard max={7} glareColor="rgba(0, 185, 157, 0.12)" className="h-full rounded-[26px]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_30px_-18px_rgba(2,56,90,0.2)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-24px_rgba(2,56,90,0.35)]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-triage-lime via-triage-teal to-triage-orange transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
        <div className="flex items-start justify-between">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <span className="font-raleway text-sm font-black text-slate-200 transition-colors duration-300 group-hover:text-triage-teal">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-6 font-raleway text-xl font-bold text-triage-navy">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
        <Link
          href={item.href}
          className="mt-6 inline-flex items-center gap-2 font-raleway text-xs font-bold uppercase tracking-wider text-triage-orange transition-colors duration-300 group-hover:text-triage-navy"
        >
          {item.linkLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </TiltCard>
  );
}

function DeliverablesSection() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Deliver"
          title="Different Needs. One Delivery Network."
          sub="From workplace wellness and on ground clinical teams to population health access."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(240px,auto)]">
          {DELIVERABLES.map((item, idx) => (
            <motion.div
              key={item.title}
              className={idx === 0 ? "sm:col-span-2 lg:row-span-2" : ""}
              initial={reduce ? false : { opacity: 0, y: 50, scale: 0.95, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE, delay: (idx % 3) * 0.1 }}
            >
              {idx === 0 ? <FeatureCard item={item} /> : <BentoCard item={item} index={idx} />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Institutional: live network diagram
// ---------------------------------------------------------------------------

function RoleCard({ role }: { role: (typeof INSTITUTIONAL_ROLES)[number] }) {
  const Icon = role.icon;
  return (
    <TiltCard max={6} glareColor="rgba(166, 210, 0, 0.14)" className="h-full rounded-2xl">
      <div className="h-full rounded-2xl border border-white/10 bg-[#022b47]/85 p-5 backdrop-blur-xl transition-colors duration-300 group-hover:border-triage-lime/40">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-triage-lime transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-raleway text-base font-bold leading-snug text-white">{role.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/70">{role.desc}</p>
      </div>
    </TiltCard>
  );
}

/**
 * The white TriageHome logo. The SVG file sits on a full A4 artboard, so we frame just the artwork
 * (x 25-554, y 289-419 of its 595 x 842 canvas).
 */
function TriageLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="24 287 532 134" className={className} role="img" aria-label="TriageHome">
      <image href="/images/logo/triage-white.svg" x="0" y="0" width="595.3" height="841.9" />
    </svg>
  );
}

function NetworkDiagram() {
  const reduce = useReducedMotion();
  // Card positions (corners) and where each connector ends, in a 0-100 square
  const spokes = [
    { pos: "left-0 top-0", end: [26, 24] },
    { pos: "right-0 top-0", end: [74, 24] },
    { pos: "left-0 bottom-0", end: [26, 76] },
    { pos: "right-0 bottom-0", end: [74, 76] },
  ];

  return (
    <>
      <div className="relative mx-auto hidden aspect-square w-full max-w-[600px] lg:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {spokes.map(({ end }, i) => (
            <g key={i}>
              <line x1="50" y1="50" x2={end[0]} y2={end[1]} stroke="rgba(255,255,255,0.1)" strokeWidth="0.35" />
              <motion.line
                x1="50"
                y1="50"
                x2={end[0]}
                y2={end[1]}
                stroke="#a6d200"
                strokeWidth="0.45"
                strokeDasharray="1.2 2.4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                animate={reduce ? undefined : { strokeDashoffset: [0, -7.2] }}
                transition={{
                  pathLength: { duration: 1.2, delay: 0.3 + i * 0.15, ease: EASE },
                  strokeDashoffset: { duration: 1.4, repeat: Infinity, ease: "linear" },
                }}
              />
              {!reduce && (
                <motion.circle
                  r="1"
                  fill="#c9e265"
                  animate={{ cx: [50, end[0]], cy: [50, end[1]], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
                />
              )}
            </g>
          ))}
        </svg>

        {/* Hub */}
        <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2">
          {[0, 1].map((k) => (
            <motion.span
              key={k}
              className="absolute inset-0 rounded-full border border-triage-lime/40"
              animate={reduce ? undefined : { scale: [1, 1.7], opacity: [0.6, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: k * 1.5, ease: "easeOut" }}
            />
          ))}
          <motion.div
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-triage-teal/50 bg-[#02385a] text-center shadow-[0_0_40px_rgba(0,185,157,0.3)]"
          >
            <TriageLogo className="w-24" />
            <span className="mt-2 font-raleway text-[9px] font-bold uppercase tracking-[0.18em] text-triage-lime">
              Last mile delivery
            </span>
          </motion.div>
        </div>

        {spokes.map(({ pos }, i) => (
          <motion.div
            key={INSTITUTIONAL_ROLES[i].title}
            className={`absolute w-[42%] ${pos}`}
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 + i * 0.12 }}
          >
            <RoleCard role={INSTITUTIONAL_ROLES[i]} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {INSTITUTIONAL_ROLES.map((role, i) => (
          <Reveal key={role.title} delay={i * 0.08}>
            <RoleCard role={role} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

function InstitutionalSection({ onDiscuss }: { onDiscuss: () => void }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#011f36] px-6 py-24 text-white sm:py-32">
      <div className="absolute inset-0 -z-10">
        <GridBackdrop />
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            align="left"
            eyebrow="Institutional & Strategic Partnerships"
            title="Your Last Mile Healthcare Delivery Partner."
            sub="We collaborate with governments, foundations, UN agencies, healthcare institutions, and private sector partners seeking dependable teams, coordinated services, and reliable documentation."
          />
          <Reveal delay={0.25} className="mt-10">
            <Magnetic>
              <ShineButton onClick={onDiscuss}>
                Discuss an Institutional Partnership
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </ShineButton>
            </Magnetic>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <NetworkDiagram />
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 6. Ways to partner: a scale from lighter touch to deeper integration
// ---------------------------------------------------------------------------

function WaysSection() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-slate-50/80 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Ways to Partner" title="Flexible Partnerships. Practical Delivery." />

        <Reveal className="mx-auto mt-14 hidden max-w-5xl items-center gap-4 lg:flex">
          <span className="font-raleway text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Lighter touch</span>
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-triage-teal to-triage-orange"
            />
          </div>
          <span className="font-raleway text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            Deeper integration
          </span>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS_TO_PARTNER.map((way, idx) => {
            const Icon = way.icon;
            return (
              <Reveal key={way.title} delay={idx * 0.1}>
                <TiltCard max={7} glareColor="rgba(170, 113, 48, 0.1)" className="h-full rounded-[24px]">
                  <div className="relative flex h-full flex-col rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_30px_-18px_rgba(2,56,90,0.2)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-24px_rgba(2,56,90,0.3)]">
                    <div className="flex items-end justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-triage-navy/[0.06] text-triage-navy transition-colors duration-300 group-hover:bg-triage-navy group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      {/* Commitment level: one more bar per step */}
                      <div className="flex h-10 items-end gap-1" aria-hidden="true">
                        {[0, 1, 2, 3].map((bar) => (
                          <motion.span
                            key={bar}
                            className={`w-2 origin-bottom rounded-full ${bar <= idx ? "bg-gradient-to-t from-triage-teal to-triage-lime" : "bg-slate-200"}`}
                            style={{ height: `${(bar + 1) * 25}%` }}
                            initial={reduce ? false : { scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: EASE, delay: 0.3 + idx * 0.1 + bar * 0.08 }}
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="mt-6 font-raleway text-lg font-bold text-triage-navy">{way.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{way.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 7. Process: a timeline that fills as you scroll
// ---------------------------------------------------------------------------

function ProcessSection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const [reached, setReached] = useState(reduce ? PROCESS_STEPS.length : 0);
  const last = PROCESS_STEPS.length - 1;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    // Step i lights up once the line has reached its node
    setReached(PROCESS_STEPS.filter((_, i) => v >= i / last - 0.02).length);
  });

  return (
    <section className="relative bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="From Idea To Delivery"
          title="You Have A Need. We Help Build the Response."
          sub="We listen to your goals, agree on the clinical model and reporting, deploy our team, and review outcomes together."
        />

        <div ref={ref} className="relative mt-20">
          {/* Track + fill: horizontal on large screens, vertical on small */}
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-[2px] rounded-full bg-slate-200 lg:block">
            <motion.div
              style={{ scaleX: reduce ? 1 : scrollYProgress }}
              className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-triage-teal via-triage-lime to-triage-orange"
            />
          </div>
          <div className="absolute bottom-0 left-7 top-0 w-[2px] rounded-full bg-slate-200 lg:hidden">
            <motion.div
              style={{ scaleY: reduce ? 1 : scrollYProgress }}
              className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-triage-teal via-triage-lime to-triage-orange"
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((item, idx) => {
              const isReached = idx < reached;
              return (
                <li key={item.step} className="flex gap-6 lg:flex-col lg:items-center lg:text-center">
                  <motion.span
                    animate={{ scale: isReached ? 1 : 0.85 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 font-raleway text-sm font-extrabold transition-colors duration-500 ${
                      isReached
                        ? "border-triage-navy bg-triage-navy text-white shadow-[0_0_0_8px_rgba(0,185,157,0.15)]"
                        : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    {item.step}
                  </motion.span>
                  <div className="pt-2 lg:pt-6">
                    <h3
                      className={`font-raleway text-xl font-bold transition-colors duration-500 ${
                        isReached ? "text-triage-navy" : "text-slate-400"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 lg:mx-auto lg:max-w-[220px]">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 8. Enquiry
// ---------------------------------------------------------------------------

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-triage-navy placeholder:text-slate-400 transition-all duration-300 focus:border-triage-teal focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,185,157,0.12)] focus:outline-none";
const labelClass = "mb-1.5 block font-raleway text-xs font-bold uppercase tracking-wider text-slate-600";

function EnquirySection({ interest, setInterest }: { interest: string; setInterest: (v: string) => void }) {
  const reduce = useReducedMotion();
  const [organisation, setOrganisation] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*New Partnership Proposal Request*
• *Organisation:* ${organisation}
• *Contact Person:* ${contactPerson}
• *Email:* ${email}
• *Phone:* ${phone}
• *Partnership Interest:* ${interest}
• *Brief Description:* ${description || "Not provided"}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  return (
    <section id="enquiry" className="relative isolate scroll-mt-20 overflow-hidden bg-[#011f36] px-6 py-24 text-white sm:py-32">
      <div className="absolute inset-0 -z-10">
        <GridBackdrop />
      </div>

      <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            align="left"
            eyebrow="Start A Conversation"
            title="Let’s Put Healthcare Within Reach, Together."
            sub="Share your goals and our team will prepare a tailored partnership proposal."
          />

          <div className="mt-10 space-y-4">
            {[
              { icon: Mail, label: "Email", value: "support@triage-home.com", href: "mailto:support@triage-home.com" },
              {
                icon: Phone,
                label: "Phone / WhatsApp",
                value: "+234 913 466 4547",
                href: `https://wa.me/${WHATSAPP_NUMBER}`,
              },
            ].map(({ icon: Icon, label, value, href }, i) => (
              <Reveal key={label} delay={0.2 + i * 0.1}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md transition-colors duration-300 hover:border-triage-lime/40 hover:bg-white/[0.08]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-triage-lime transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white/50">{label}</span>
                    <span className="font-raleway font-bold text-white">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-triage-lime" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          {/* Rotating gradient border */}
          <div className="relative overflow-hidden rounded-[30px] p-[1.5px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]">
            <motion.div
              aria-hidden="true"
              className="absolute -inset-[60%] bg-[conic-gradient(from_0deg,#a6d200,#00b99d,#02385a,#aa7130,#a6d200)]"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative rounded-[29px] bg-white p-7 text-slate-800 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="py-12 text-center"
                  >
                    <svg viewBox="0 0 64 64" className="mx-auto h-20 w-20" aria-hidden="true">
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="#00b99d"
                        strokeWidth="4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, ease: EASE }}
                      />
                      <motion.path
                        d="M20 33l8 8 16-18"
                        fill="none"
                        stroke="#00b99d"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
                      />
                    </svg>
                    <h3 className="mt-6 font-raleway text-2xl font-extrabold text-triage-navy">
                      Partnership Enquiry Ready
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                      Your proposal details are ready. You can also reach us directly at{" "}
                      <span className="font-semibold text-triage-navy">support@triage-home.com</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 rounded-full border border-slate-200 px-6 py-2.5 font-raleway text-xs font-bold uppercase tracking-wider text-triage-navy transition hover:bg-slate-50"
                    >
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <p className="font-raleway text-xl font-extrabold text-triage-navy">Request a Partnership Proposal</p>
                      <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="organisation" className={labelClass}>
                          Organisation *
                        </label>
                        <input
                          id="organisation"
                          type="text"
                          required
                          value={organisation}
                          onChange={(e) => setOrganisation(e.target.value)}
                          placeholder="e.g. Acme Corp / Foundation"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="contactPerson" className={labelClass}>
                          Contact Person *
                        </label>
                        <input
                          id="contactPerson"
                          type="text"
                          required
                          value={contactPerson}
                          onChange={(e) => setContactPerson(e.target.value)}
                          placeholder="Full name"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@organisation.com"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className={labelClass}>
                          Phone *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 ..."
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="interest" className={labelClass}>
                        Partnership Interest *
                      </label>
                      <select
                        id="interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className={inputClass}
                      >
                        {PARTNERSHIP_INTERESTS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="description" className={labelClass}>
                        Brief Description
                      </label>
                      <textarea
                        id="description"
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell us about your objectives, target group, locations, or timeline..."
                        className={inputClass}
                      />
                    </div>

                    <ShineButton type="submit" className="w-full">
                      Request a Partnership Proposal
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </ShineButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function PartnershipPage() {
  const [interest, setInterest] = useState(PARTNERSHIP_INTERESTS[0]);

  const handleInstitutionalClick = () => {
    setInterest("Institutional / Consortium Partnership");
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    // overflow-x-clip (not hidden) so the sticky partnership-model column keeps working
    <main className="relative overflow-x-clip bg-white font-nunito text-slate-800">
      <ScrollProgress />
      <Hero />
      <PartnerMarquee />
      <ModelSection />
      <DeliverablesSection />
      <InstitutionalSection onDiscuss={handleInstitutionalClick} />
      <WaysSection />
      <ProcessSection />
      <EnquirySection interest={interest} setInterest={setInterest} />
    </main>
  );
}
