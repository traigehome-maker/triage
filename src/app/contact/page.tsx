"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { preconnect } from "react-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import {
  EASE,
  GridBackdrop,
  Magnetic,
  Reveal,
  ScrollProgress,
  SplitWords,
  TiltCard,
} from "../components/partnerships/motion-kit";

// Note: globals.css gives every h1/h2 a dark "midnight" colour, so headings on dark
// backgrounds here always set text-white explicitly.

const WHATSAPP_NUMBER = "2349134664547";
const WHATSAPP_GREEN = "#25D366";
const ADDRESS = "No 14, Chief Yesufu Abiodun Oniru Rd. V.I, Lagos";
const MAP_QUERY = encodeURIComponent("14 Chief Yesufu Abiodun Oniru Road, Victoria Island, Lagos");
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

type IconType = React.ComponentType<{ className?: string }>;

const CONTACT_ITEMS: {
  icon: IconType;
  title: string;
  value: string;
  action: string;
  href: string;
  tile: string;
  external?: boolean;
}[] = [
  {
    icon: Phone,
    title: "Phone Number",
    value: "+234 913 466 4547",
    action: "Call us",
    href: "tel:+2349134664547",
    tile: "bg-triage-navy",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "support@triage-home.com",
    action: "Send an email",
    href: "mailto:support@triage-home.com",
    tile: "bg-triage-orange",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+234 913 466 4547",
    action: "Start a chat",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Triage, I need assistance")}`,
    tile: "bg-[#25D366]",
    external: true,
  },
  {
    icon: MapPin,
    title: "Our Office",
    value: ADDRESS,
    action: "Get directions",
    href: DIRECTIONS_URL,
    tile: "bg-triage-teal",
    external: true,
  },
];

const inputClass =
  "peer w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-all duration-300 hover:border-white/25 focus:border-triage-teal focus:bg-white/[0.1] focus:shadow-[0_0_0_4px_rgba(0,185,157,0.18)] focus:outline-none";
const labelClass = "mb-1.5 block font-raleway text-xs font-bold uppercase tracking-wider text-white/60";

/** Small pulsing "live" dot. */
function LiveDot({ color = "bg-[#25D366]" }: { color?: string }) {
  return (
    <span className="relative flex h-2 w-2">
      <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${color}`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Hero: text on a solid navy fade at the left, photo clear on the right
// ---------------------------------------------------------------------------

function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#011f36] pb-20 pt-36 text-white lg:h-[78vh]"
    >
      <motion.div aria-hidden="true" style={reduce ? undefined : { y: imageY }} className="absolute inset-0 -z-10">
        <motion.img
          src="/images/hero/girl.webp"
          alt=""
          initial={reduce ? false : { scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="h-full w-full object-cover object-[70%_25%]"
        />
        {/* Solid navy behind the text, clear photo on the right */}
        <div className="absolute inset-0 bg-[#011f36]/70 md:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-[75%] bg-gradient-to-r from-[#011f36] via-[#011f36]/85 to-transparent md:block" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#011f36]/70 to-transparent" />
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/2">
        <GridBackdrop />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="max-w-xl">
          <h1 className="font-raleway text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <SplitWords text="Let’s talk about" delay={0.1} className="block" />
            <SplitWords text="your care." delay={0.3} className="block text-triage-lime" />
          </h1>

          <motion.p {...fadeUp(0.55)} className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
            Whether you need immediate care, ongoing support, or have a question, our team is ready to assist you.
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Triage, I need assistance")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full px-7 py-4 font-raleway text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(37,211,102,0.8)] transition-transform duration-300 hover:-translate-y-0.5"
                style={{ backgroundColor: WHATSAPP_GREEN }}
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#form"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 px-7 py-4 font-raleway text-sm font-bold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-triage-navy"
              >
                Send a Message
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.nav
            {...fadeUp(0.85)}
            aria-label="Breadcrumb"
            className="mt-10 flex items-center gap-2 text-sm"
          >
            <Link href="/" className="text-white/60 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/40" />
            <span aria-current="page" className="font-semibold text-triage-lime">
              Contact Us
            </span>
          </motion.nav>
        </motion.div>
      </div>

      <motion.a
        href="#form"
        aria-label="Scroll to the contact form"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-raleway text-[10px] font-bold uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-white sm:flex"
      >
        Get in touch
        <motion.span
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>

      {/* Availability badge over the photo */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1 }}
        className="absolute bottom-16 right-6 hidden md:block xl:right-[10%]"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 text-triage-navy shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-triage-teal/10 text-triage-teal">
            <Clock className="h-5 w-5" />
          </span>
          <span>
            <span className="flex items-center gap-2 font-raleway text-[10px] font-bold uppercase tracking-[0.18em] text-[#1fa855]">
              <LiveDot />
              Care team available
            </span>
            <span className="mt-0.5 block font-raleway text-sm font-bold">7 AM – 9 PM, every day</span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Form card
// ---------------------------------------------------------------------------

function ContactForm() {
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [sentCount, setSentCount] = useState(0);

  useEffect(() => {
    if (!sent) return;
    const t = window.setTimeout(() => setSent(false), 6000);
    return () => window.clearTimeout(t);
  }, [sent]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value;

    const text = `New Contact Message:
Name: ${field("name")}
Email: ${field("email")}
Subject: ${field("subject") || "Not provided"}
Message: ${field("message")}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    form.reset();
    setSent(true);
    setSentCount((n) => n + 1);
  };

  const fields = [
    { id: "name", label: "Name", type: "text", required: true, placeholder: "Your full name" },
    { id: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" },
    { id: "subject", label: "Subject", type: "text", required: false, placeholder: "What is this about?" },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-[28px] bg-triage-navy p-7 text-white shadow-[0_40px_80px_-30px_rgba(2,56,90,0.65)] sm:p-10">
      <GridBackdrop />
      {/* Soft glows in the corners */}
      <motion.span
        aria-hidden="true"
        animate={reduce ? undefined : { scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-triage-teal/30 blur-[80px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-triage-lime/10 blur-[80px]"
      />

      <div className="relative">
        <p className="inline-flex items-center gap-2 font-raleway text-xs font-bold uppercase tracking-[0.2em] text-triage-lime">
          <span className="h-[2px] w-6 bg-triage-lime" />
          Contact Us
        </p>
        <h2 className="mt-3 font-raleway text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Get In Touch</h2>
        <p className="mt-2 text-sm text-white/60">We’ll pick up your message on WhatsApp.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {fields.map((f, i) => (
            <motion.div
              key={f.id}
              initial={reduce ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.08 }}
            >
              <label htmlFor={f.id} className={labelClass}>
                {f.label}
                {f.required && <span className="text-triage-lime"> *</span>}
              </label>
              <input
                id={f.id}
                name={f.id}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                className={inputClass}
              />
            </motion.div>
          ))}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
          >
            <label htmlFor="message" className={labelClass}>
              Message<span className="text-triage-lime"> *</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Type your message here..."
              className={`${inputClass} resize-none`}
            />
          </motion.div>

          <button
            type="submit"
            className="group relative w-full overflow-hidden rounded-full bg-triage-orange py-4 font-raleway text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(170,113,48,0.9)] transition-colors duration-300 hover:bg-[#9a6428]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
            />
            <span className="relative inline-flex items-center gap-2">
              Send Now
              <motion.span
                key={sentCount}
                initial={false}
                animate={
                  sentCount > 0 && !reduce
                    ? { x: [0, 60, -40, 0], y: [0, -40, 30, 0], opacity: [1, 0, 0, 1], rotate: [0, -20, 0, 0] }
                    : undefined
                }
                transition={{ duration: 1.1, ease: "easeInOut", times: [0, 0.45, 0.46, 1] }}
                className="inline-flex"
              >
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.span>
            </span>
          </button>

          <AnimatePresence>
            {sent && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center text-sm font-semibold text-triage-lime"
              >
                Your message is ready in WhatsApp. Just press send.
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Contact details + map
// ---------------------------------------------------------------------------

function ContactDetails() {
  const reduce = useReducedMotion();
  const [mapLoaded, setMapLoaded] = useState(false);
  // Open connections to Google Maps early so the embed starts downloading sooner
  preconnect("https://www.google.com");
  preconnect("https://maps.googleapis.com");
  preconnect("https://maps.gstatic.com", { crossOrigin: "anonymous" });
  return (
    <div className="flex h-full flex-col">
      <Reveal>
        <p className="inline-flex items-center gap-2 font-raleway text-xs font-bold uppercase tracking-[0.2em] text-triage-orange">
          <span className="h-[2px] w-6 bg-triage-orange" />
          Reach us directly
        </p>
        <h2 className="mt-3 font-raleway text-3xl font-extrabold tracking-tight text-triage-navy sm:text-4xl">
          <SplitWords text="One care team, every channel." inView stagger={0.05} />
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Messages, calls, and WhatsApp chats all come to the same TriageHome care team.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CONTACT_ITEMS.map(({ icon: Icon, title, value, action, href, tile, external }, i) => (
          <motion.div
            key={title}
            initial={reduce ? false : { opacity: 0, y: 40, rotateX: -25 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 * i }}
            style={{ transformPerspective: 900 }}
          >
            <TiltCard max={8} glareColor="rgba(0, 185, 157, 0.12)" className="h-full rounded-2xl">
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_-20px_rgba(2,56,90,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-22px_rgba(2,56,90,0.4)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-triage-teal to-triage-lime transition-transform duration-500 group-hover:scale-x-100"
              />
              <motion.span
                initial={reduce ? false : { scale: 0, rotate: -45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.3 + 0.1 * i }}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md ${tile}`}
              >
                <Icon className="h-5 w-5 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
              </motion.span>
              <span className="min-w-0 flex-1">
                <span className="block font-raleway text-base font-bold text-triage-navy">{title}</span>
                <span className="mt-0.5 block break-words text-sm text-slate-600">{value}</span>
                <span className="mt-2 inline-flex items-center gap-1 font-raleway text-xs font-bold uppercase tracking-wider text-triage-teal">
                  {action}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </span>
            </a>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <motion.div
        // Plain fade/rise: the earlier clip-path wipe could stay stuck fully clipped, leaving a blank gap
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mt-6 flex-1"
      >
        <div className="relative h-full min-h-[280px] overflow-hidden rounded-[24px] border border-slate-200 bg-[#e8eef1] shadow-[0_20px_50px_-30px_rgba(2,56,90,0.4)]">
          {/* Placeholder shown until the map finishes loading */}
          {!mapLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute inset-0 animate-pulse bg-[linear-gradient(0deg,rgba(2,56,90,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(2,56,90,0.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <MapPin className="relative h-8 w-8 animate-bounce text-triage-teal" />
            </div>
          )}
          <iframe
            title="Map showing the TriageHome office in Victoria Island, Lagos"
            src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
            onLoad={() => setMapLoaded(true)}
            className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${mapLoaded ? "opacity-100" : "opacity-0"}`}
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <motion.a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
            className="group absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-triage-navy/95 p-3.5 pr-4 text-white shadow-xl backdrop-blur-sm transition-colors hover:bg-triage-navy sm:right-auto"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-triage-teal">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-raleway text-sm font-bold">TriageHome HQ</span>
              <span className="block truncate text-xs text-white/70">Victoria Island, Lagos</span>
            </span>
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-raleway text-[11px] font-bold text-triage-lime transition-colors group-hover:bg-triage-lime group-hover:text-triage-navy">
              <Navigation className="h-3 w-3" />
              Directions
            </span>
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Closing banner
// ---------------------------------------------------------------------------

function CareBanner() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [0.4, 1]);

  return (
    <section className="bg-white px-6 pb-24 pt-4 sm:pb-32">
      <motion.div style={reduce ? undefined : { scale, opacity }}>
        <div
          ref={ref}
          className="relative isolate mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[32px] px-7 py-14 text-white sm:px-12 sm:py-16 lg:grid-cols-12"
        >
          <motion.img
            aria-hidden="true"
            src="/images/hero/team4.webp"
            alt=""
            style={reduce ? undefined : { y: imageY }}
            className="absolute inset-x-0 top-[-12%] -z-10 h-[124%] w-full object-cover object-[70%_30%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#011f36] via-[#011f36]/90 to-[#011f36]/55" />
          <GridBackdrop className="-z-10" />

          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 font-raleway text-xs font-bold uppercase tracking-[0.2em] text-triage-lime">
              <LiveDot />
              Need care or health support?
            </p>
            <h2 className="mt-4 font-raleway text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              <SplitWords text="Our team is one message away." inView stagger={0.05} />
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              Our team is available on WhatsApp to help you access the right TriageHome service.
            </p>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-md sm:p-7">
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <Clock className="h-4 w-4 text-triage-lime" />
                Operating Hours: 7 AM – 9 PM daily
              </p>
              <Magnetic className="mt-5 w-full">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hello TriageHome, I need care or health support.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 font-raleway text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(37,211,102,0.8)]"
                  style={{ backgroundColor: WHATSAPP_GREEN }}
                >
                  {!reduce && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border-2 border-[#25D366]"
                      animate={{ scale: [1, 1.15], opacity: [0.7, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <MessageCircle className="h-4 w-4" />
                  Send A Message
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/65">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-triage-orange" />
                For medical emergencies, please proceed to your nearest hospital.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function ContactPage() {
  return (
    <main className="relative overflow-x-clip bg-white font-nunito text-slate-800">
      <ScrollProgress />
      <Hero />

      <section id="form" className="relative scroll-mt-20 bg-slate-50/70 px-6 py-24 sm:py-28">
        <GridBackdrop color="rgba(2, 56, 90, 0.05)" />
        <div className="relative mx-auto grid max-w-6xl items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <ContactForm />
          </Reveal>
          <div className="lg:col-span-7">
            <ContactDetails />
          </div>
        </div>
      </section>

      <CareBanner />
    </main>
  );
}
