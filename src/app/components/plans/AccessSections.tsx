"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Check, Clock, MapPin, Plus, Send, ShieldCheck, Stethoscope } from "lucide-react";
import { EASE, SplitWords } from "../partnerships/motion-kit";

// Light, Access Plans–only versions of "What We Do", "What We Offer" and "Get care in minutes".
// The home page keeps the shared components in ../home/history, ../home/types and ../home/testimonial.
// globals.css colours h2/h3 globally, so every heading here sets its colour explicitly.

/* -------------------------------------------------------------------------- */
/*                                  WHAT WE DO                                */
/* -------------------------------------------------------------------------- */

const SERVICE_DETAILS = [
  {
    title: "Elderly Care",
    slug: "elderly-care",
    desc: "Compassionate, dignified support for elderly or physically challenged clients, from daily assistance and companionship to medication management and regular health monitoring, helping them live independently at home.",
    image: "/images/blog/elderly-care.webp",
    accent: "#00B59D",
  },
  {
    title: "Post-Surgery Care",
    slug: "post-surgery-care",
    desc: "Professional recovery support with vital signs monitoring, surgical site care, medication reminders, and early detection of complications, ensuring a smooth and safe healing process.",
    image: "/images/blog/8.webp",
    accent: "#7C5CFC",
  },
  {
    title: "Chronic Disease Management",
    slug: "chronic-disease-management",
    desc: "Ongoing support for conditions like diabetes and hypertension, including regular monitoring, medication guidance, and client education to help maintain stability and improve quality of life.",
    image: "/images/blog/chronic-health.webp",
    accent: "#02385A",
  },
  {
    title: "IV Therapy",
    slug: "iv-therapy",
    desc: "Safe administration of prescribed IV fluids, vitamins, and medications in the comfort of your home, delivered by trained healthcare professionals.",
    image: "/images/blog/iv.webp",
    accent: "#AA7130",
  },
  {
    title: "Wellness Check",
    slug: "wellness-check",
    desc: "A complete health review including vital signs check, risk assessment, and lifestyle consultation, helping you stay proactive about your health.",
    image: "/images/blog/wellness-check.webp",
    accent: "#8DB300",
  },
  {
    title: "Health Screenings",
    slug: "health-screening",
    desc: "Quick and reliable on-the-spot tests including malaria, typhoid, HIV, blood pressure, glucose, and BMI, giving you clarity and peace of mind instantly.",
    image: "/images/blog/hs.webp",
    accent: "#E0A800",
  },
  {
    title: "Wound Care",
    slug: "wound-care",
    desc: "Expert wound assessment, cleaning, dressing, and infection monitoring, ensuring proper healing and reducing the risk of complications.",
    image: "/images/blog/7.webp",
    accent: "#00B59D",
  },
];

const AUTO_ADVANCE_MS = 6000;

export function ServicesExplorer() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  // Auto-advance until the visitor picks a service themselves
  const [auto, setAuto] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const playing = auto && inView && !reduce;
  const current = SERVICE_DETAILS[active];
  const pad = (n: number) => String(n).padStart(2, "0");

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % SERVICE_DETAILS.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [playing, active]);

  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section ref={sectionRef} className="relative bg-white px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="font-nunito text-xs font-semibold uppercase tracking-[0.25em] text-triage-teal sm:text-sm"
            >
              What we do
            </motion.p>
            <h2 className="mt-4 font-raleway text-4xl font-bold tracking-tight text-triage-navy sm:text-5xl lg:text-6xl">
              <SplitWords text="Personalized care, designed around you." inView />
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="flex items-end gap-6 lg:justify-end"
          >
            <p className="max-w-xs font-nunito text-base text-slate-600">
              Healthcare services delivered at home by trained professionals, whenever you need them.
            </p>
            <p className="shrink-0 font-raleway text-5xl font-extrabold leading-none text-triage-navy/10">
              {pad(SERVICE_DETAILS.length)}
            </p>
          </motion.div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          {/* Image panel */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative h-80 overflow-hidden rounded-[28px] bg-slate-100 sm:h-[460px] sm:rounded-[36px] lg:sticky lg:top-28 lg:order-2 lg:h-[600px]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1.04 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

            <span className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1.5 font-raleway text-xs font-bold text-triage-navy backdrop-blur">
              {pad(active + 1)} / {pad(SERVICE_DETAILS.length)}
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-white/15 py-2 pl-3 pr-4 backdrop-blur-md sm:bottom-7 sm:left-7"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: current.accent }} />
                <span className="font-raleway text-sm font-semibold text-white">{current.title}</span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Service list */}
          <ul className="lg:order-1">
            {SERVICE_DETAILS.map((s, i) => {
              const open = i === active;
              return (
                <motion.li
                  key={s.slug}
                  initial={reduce ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
                  className="relative border-b border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-expanded={open}
                    className="group flex w-full items-center gap-5 py-5 text-left"
                  >
                    <span
                      className="font-raleway text-sm font-bold tabular-nums transition-colors"
                      style={{ color: open ? s.accent : "#94a3b8" }}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`flex-1 font-raleway text-xl font-bold transition-colors sm:text-2xl ${
                        open ? "text-triage-navy" : "text-slate-400 group-hover:text-triage-navy"
                      }`}
                    >
                      {s.title}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        open ? "border-transparent text-white" : "border-slate-200 text-slate-400"
                      }`}
                      style={open ? { backgroundColor: s.accent } : undefined}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-10 sm:pl-11">
                          <p className="max-w-lg font-nunito text-base leading-relaxed text-slate-600">{s.desc}</p>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                              href={`/access-plans/${s.slug}`}
                              className="group/l inline-flex items-center gap-2 rounded-full bg-triage-navy px-5 py-2.5 font-nunito text-sm font-semibold text-white transition hover:bg-[#03466f]"
                            >
                              Learn More
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/l:rotate-45" />
                            </Link>
                            <Link
                              href="/contact"
                              className="inline-flex items-center rounded-full border border-slate-200 px-5 py-2.5 font-nunito text-sm font-semibold text-triage-navy transition hover:border-triage-navy/40"
                            >
                              Book Care
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Auto-advance progress along the active row */}
                  {open && playing && (
                    <motion.span
                      key={`bar-${active}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                      className="absolute -bottom-px left-0 h-0.5 w-full origin-left"
                      style={{ backgroundColor: s.accent }}
                    />
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 WHAT WE OFFER                              */
/* -------------------------------------------------------------------------- */

const OFFERS = [
  {
    title: "Standard Care",
    desc: "Book a qualified nurse instantly through our app. Get reliable, professional care at home, with transparent pricing and seamless management.",
    cta: "Explore Care Plans",
    href: "/access-plans",
    image: "/images/blog/3.webp",
    bg: "bg-white",
    accent: "text-triage-orange",
  },
  {
    title: "TriageConcierge",
    desc: "Your personal health expert manages everything. Enjoy discreet, priority care with dedicated coordination wherever you are.",
    cta: "Explore TriageConcierge",
    href: "/triage-concierge",
    image: "/images/blog/10.webp",
    bg: "bg-[#EEF8F6]",
    accent: "text-triage-teal",
  },
  {
    title: "Partnerships",
    desc: "TriageHome partners with organisations, healthcare providers and institutions to expand access to quality healthcare. Through certified RNs, coordinated clinical services and technology-supported operations, we deliver care across workplaces, homes, programmes and communities.",
    cta: "Partner With Us",
    href: "/partnerships",
    image: "/images/blog/9.webp",
    bg: "bg-[#FBF4EC]",
    accent: "text-triage-orange",
  },
];

function OfferCard({
  offer,
  index,
  total,
  progress,
}: {
  offer: (typeof OFFERS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  // Earlier cards shrink slightly as the next one stacks on top of them
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.05]);
  const flip = index % 2 === 1;

  return (
    <div className="sticky top-24 flex items-start justify-center pb-10 sm:top-28" style={{ paddingTop: index * 16 }}>
      <motion.article
        style={reduce ? undefined : { scale }}
        initial={reduce ? false : { opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE }}
        className={`group grid w-full origin-top overflow-hidden rounded-[28px] border border-triage-navy/[0.08] shadow-[0_30px_70px_-40px_rgba(2,56,90,0.35)] sm:rounded-[36px] md:grid-cols-2 ${offer.bg}`}
      >
        <div className={`relative h-64 overflow-hidden sm:h-80 md:h-auto md:min-h-[460px] ${flip ? "md:order-2" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={offer.image}
            alt={offer.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
          <span className={`font-raleway text-sm font-bold tracking-[0.2em] ${offer.accent}`}>
            0{index + 1} / 0{total}
          </span>
          <h3 className="mt-4 font-raleway text-3xl font-bold tracking-tight text-triage-navy sm:text-4xl lg:text-5xl">
            {offer.title}
          </h3>
          <p className="mt-5 max-w-md font-nunito text-base leading-relaxed text-slate-600 sm:text-lg">{offer.desc}</p>

          <Link
            href={offer.href}
            className="group/link mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-triage-navy py-2 pl-6 pr-2 font-nunito text-sm font-semibold text-white transition hover:bg-[#03466f]"
          >
            {offer.cta}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-triage-navy transition-transform duration-300 group-hover/link:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

export function OfferStack() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="relative bg-[#F9FFFE] px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-nunito text-xs font-semibold uppercase tracking-[0.25em] text-triage-orange sm:text-sm"
          >
            What we offer
          </motion.p>
          <h2 className="mt-4 font-raleway text-4xl font-bold tracking-tight text-triage-navy sm:text-5xl lg:text-6xl">
            <SplitWords text="Care that meets you wherever you are." inView />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            className="mt-5 font-nunito text-base text-slate-600 sm:text-lg"
          >
            From everyday care to elite support, choose how TriageHome shows up for you.
          </motion.p>
        </div>

        <div ref={ref} className="relative">
          {OFFERS.map((offer, i) => (
            <OfferCard key={offer.title} offer={offer} index={i} total={OFFERS.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              GET CARE IN MINUTES                           */
/* -------------------------------------------------------------------------- */

const SERVICES = [
  "Elderly Care",
  "Post-Surgery Care",
  "Chronic Disease Management",
  "IV Therapy",
  "Wellness Check",
  "Health Screenings",
  "Wound Care",
];

const STEPS = [
  { icon: Stethoscope, title: "Tell us what you need", text: "Pick a service and share your location." },
  { icon: ShieldCheck, title: "We match a verified nurse", text: "Our team assigns the right professional." },
  { icon: MapPin, title: "Care comes to your door", text: "Now or at a time that suits you." },
];

const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxiVVOZY8pAxFFN26xcAQ8n5LgJjnBeELYvvWmr7SZPHPVUCDECUk6kFfJ9GLqJL0r3/exec";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-nunito !text-triage-navy placeholder-slate-400 transition focus:border-triage-orange focus:bg-white focus:outline-none focus:ring-4 focus:ring-triage-orange/15";

export function BookCare() {
  const reduce = useReducedMotion();
  const [service, setService] = useState("Elderly Care");
  const [time, setTime] = useState("Now");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const location = (form.elements.namedItem("Location") as HTMLInputElement).value;
    const name = (form.elements.namedItem("Name") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("Phone") as HTMLInputElement).value;

    fetch(SHEET_URL, {
      method: "POST",
      body: JSON.stringify({ service, time, location, name, phone }),
    }).catch((err) => console.log("Sheet error:", err));

    const message = `Hello, I’d like to request care service.

*New Booking Request*

*Service:* ${service}
*Time:* ${time}
*Location:* ${location}

*Name:* ${name}
*Phone:* ${phone}`;

    window.open(`https://wa.me/2349134664547?text=${encodeURIComponent(message)}`, "_blank");
  };

  const field = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Left: heading + steps */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full bg-triage-teal/10 px-4 py-1.5 font-nunito text-xs font-semibold uppercase tracking-[0.2em] text-triage-teal"
          >
            <Clock className="h-3.5 w-3.5" /> Book a visit
          </motion.p>
          <h2 className="mt-5 font-raleway text-4xl font-bold tracking-tight text-triage-navy sm:text-5xl lg:text-6xl">
            <SplitWords text="Get care in minutes." inView />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="mt-5 max-w-md font-nunito text-base text-slate-600 sm:text-lg"
          >
            Tell us what you need, we’ll handle the rest.
          </motion.p>

          <ol className="relative mt-10 space-y-7">
            {/* connecting line draws down */}
            <motion.span
              aria-hidden="true"
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
              className="absolute bottom-6 left-6 top-6 w-px origin-top bg-gradient-to-b from-triage-orange via-triage-teal to-triage-lime"
            />
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={reduce ? false : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.35 + i * 0.15 }}
                className="relative flex items-start gap-5"
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-triage-navy shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="pt-1">
                  <p className="font-raleway text-lg font-bold text-triage-navy">{title}</p>
                  <p className="font-nunito text-sm text-slate-500">{text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Right: form */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 50, rotate: 1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative"
        >
          {/* soft colour wash behind the card */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-0 rounded-[44px] bg-gradient-to-br from-triage-teal/15 via-transparent to-triage-orange/15 blur-2xl"
          />
          <form
            onSubmit={handleSubmit}
            className="relative space-y-6 rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-[0_40px_80px_-40px_rgba(2,56,90,0.35)] sm:p-9"
          >
            <motion.div {...field(0.15)}>
              <label className="mb-3 block font-nunito text-sm font-semibold text-triage-navy">What do you need?</label>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((item) => {
                  const active = service === item;
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setService(item)}
                      className={`relative rounded-full border px-4 py-2 font-nunito text-sm transition-colors ${
                        active
                          ? "border-transparent text-white"
                          : "border-slate-200 text-slate-600 hover:border-triage-orange hover:text-triage-navy"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="service-pill"
                          className="absolute inset-0 rounded-full bg-triage-orange"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative flex items-center gap-1.5">
                        {active && <Check className="h-3.5 w-3.5" />}
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div {...field(0.25)}>
              <label htmlFor="bc-location" className="mb-2 block font-nunito text-sm font-semibold text-triage-navy">
                Your location
              </label>
              <input id="bc-location" type="text" name="Location" required placeholder="Enter your address" className={inputClass} />
            </motion.div>

            <motion.div {...field(0.32)}>
              <span className="mb-2 block font-nunito text-sm font-semibold text-triage-navy">When do you need care?</span>
              <div className="inline-flex rounded-full bg-slate-100 p-1">
                {["Now", "Schedule"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setTime(item)}
                    className={`relative rounded-full px-6 py-2 font-nunito text-sm font-semibold transition-colors ${
                      time === item ? "text-white" : "text-slate-500 hover:text-triage-navy"
                    }`}
                  >
                    {time === item && (
                      <motion.span
                        layoutId="time-pill"
                        className="absolute inset-0 rounded-full bg-triage-navy"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2">
              <motion.div {...field(0.4)}>
                <label htmlFor="bc-name" className="mb-2 block font-nunito text-sm font-semibold text-triage-navy">
                  Your name
                </label>
                <input id="bc-name" type="text" name="Name" required placeholder="Full name" className={inputClass} />
              </motion.div>
              <motion.div {...field(0.46)}>
                <label htmlFor="bc-phone" className="mb-2 block font-nunito text-sm font-semibold text-triage-navy">
                  Phone number
                </label>
                <input id="bc-phone" type="tel" name="Phone" required placeholder="080..." className={inputClass} />
              </motion.div>
            </div>

            <motion.button
              {...field(0.54)}
              type="submit"
              whileTap={{ scale: 0.98 }}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-triage-orange py-4 font-raleway font-semibold text-white transition-colors hover:bg-[#8c5c27]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
              />
              <span className="relative">Find a Provider</span>
              <Send className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
