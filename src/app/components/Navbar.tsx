"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";

const PHONE_DISPLAY = "+977 9815143272"; // shown to visitors
const PHONE_DIGITS = "9779815143272"; // digits only, used in the link
const CHAT = `phone=${PHONE_DIGITS}&text=${encodeURIComponent("Hello MGTC, I would like to know about Mighty Gurkha.")}`;
const WHATSAPP_URL = `https://web.whatsapp.com/send?${CHAT}`;

// phones open the WhatsApp app, computers open WhatsApp Web
const openWhatsApp = (e: MouseEvent) => {
  e.preventDefault();
  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    window.location.href = `whatsapp://send?${CHAT}`;
  } else {
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  }
};

const navItems = [
  { href: "#home", label: "Home", external: false },
  { href: "#services", label: "Services", external: false },
  { href: "#about", label: "About Us", external: false },
  { href: "/our-team", label: "Our Team", external: true },
  { href: "/gallery", label: "Gallery", external: true },
  { href: "#reviews", label: "Reviews", external: false },
  { href: "#contact", label: "Contact", external: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // smooth-scroll on the home page, otherwise go to the home page section
  const handleNav = (e: MouseEvent, href: string, external = false) => {
    setOpen(false);
    if (external) return;
    e.preventDefault();
    if (window.location.pathname === "/") {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur bg-white/70 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/mgtc.png" alt="Mighty Gurkha Logo" width={36} height={36} className="inline-flex rounded-md object-cover" />
            <span className="whitespace-nowrap text-lg font-bold tracking-tight">
              Mighty <span className="text-green-700">Gurkha</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.external ? item.href : `/${item.href}`}
                onClick={(e) => handleNav(e, item.href, item.external)}
                className="whitespace-nowrap text-slate-700 hover:text-emerald-700 font-medium"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              onClick={openWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp: ${PHONE_DISPLAY}`}
              className="flex items-center gap-2 whitespace-nowrap rounded-full bg-green-700 p-2.5 font-semibold text-white hover:bg-green-800 xl:px-4 xl:py-2"
            >
              <FaWhatsapp className="text-xl" aria-hidden="true" />
              <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
            </a>
            <Link href="/#contact" onClick={(e) => handleNav(e, "#contact")} className="btn-primary whitespace-nowrap">
              Apply Now
            </Link>
          </nav>

          {/* Mobile: WhatsApp + menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={WHATSAPP_URL}
              onClick={openWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp: ${PHONE_DISPLAY}`}
              className="rounded-full bg-green-700 p-2.5 text-white"
            >
              <FaWhatsapp className="text-xl" aria-hidden="true" />
            </a>
            <button
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center p-2 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" d={open ? "M6 6l12 12M6 18L18 6" : "M3 6h18M3 12h18M3 18h18"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.external ? item.href : `/${item.href}`}
                onClick={(e) => handleNav(e, item.href, item.external)}
                className="block rounded-md px-3 py-2 text-slate-800 hover:bg-emerald-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              onClick={openWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-green-700 px-3 py-3 font-semibold text-white"
            >
              <FaWhatsapp className="text-xl" aria-hidden="true" />
              WhatsApp {PHONE_DISPLAY}
            </a>
            <Link href="/#contact" onClick={(e) => handleNav(e, "#contact")} className="btn-primary block w-full text-center">
              Apply Now
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}