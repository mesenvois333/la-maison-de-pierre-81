"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact & accès" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  // On the home page the hero is dark and full-bleed, so the header floats
  // transparently with light text. Everywhere else it stays cream from the start.
  const onDarkHero = isHome && !scrolled;

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        background: onDarkHero
          ? "linear-gradient(180deg, rgba(20,15,10,0.38) 0%, rgba(20,15,10,0) 100%)"
          : scrolled
            ? "rgba(251,247,241,0.94)"
            : "rgba(251,247,241,0.85)",
        backdropFilter: onDarkHero ? "none" : "blur(14px) saturate(120%)",
        WebkitBackdropFilter: onDarkHero ? "none" : "blur(14px) saturate(120%)",
        borderBottom:
          scrolled && !onDarkHero ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <div
        className="container-page flex items-center justify-between"
        style={{
          height: scrolled ? 88 : 132,
          transition: "height 320ms cubic-bezier(0.2,0.8,0.2,1)",
        }}
      >
        <Link
          href="/"
          aria-label="La Maison de Pierre — accueil"
          className="group inline-flex items-center"
          style={{ height: "100%" }}
        >
          <Image
            src="/logo/logo-dore.png"
            alt="La Maison de Pierre"
            width={4167}
            height={4167}
            priority
            sizes="280px"
            style={{
              height: scrolled ? 76 : 156,
              width: "auto",
              display: "block",
              objectFit: "contain",
              transition: "height 320ms cubic-bezier(0.2,0.8,0.2,1), filter 320ms ease",
              filter: scrolled
                ? "drop-shadow(0 1px 2px rgba(0,0,0,0.04))"
                : "drop-shadow(0 6px 18px rgba(142,59,38,0.18))",
            }}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                fontWeight: 500,
                letterSpacing: "-0.005em",
                color: onDarkHero ? "rgba(255,255,255,0.95)" : "var(--ink-soft)",
                textShadow: onDarkHero ? "0 1px 8px rgba(0,0,0,0.35)" : "none",
                transition: "color 240ms ease, text-shadow 240ms ease",
              }}
              className="hover:text-[var(--terracotta)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${SITE.phones[0].replace(/\s/g, "")}`}
            className="btn"
            style={{
              padding: "0.7rem 1.2rem",
              background: onDarkHero ? "var(--ochre)" : "var(--ink)",
              borderColor: onDarkHero ? "var(--ochre)" : "var(--ink)",
              color: onDarkHero ? "var(--ink)" : "var(--ivory)",
              transition: "background 240ms ease, border-color 240ms ease, color 240ms ease",
            }}
          >
            {SITE.phones[0]}
          </a>
        </nav>

        <button
          aria-label="Menu"
          aria-expanded={open}
          className="md:hidden inline-flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((s) => !s)}
        >
          <span
            style={{
              width: 26,
              height: 1.5,
              background: onDarkHero && !open ? "var(--ivory)" : "var(--ink)",
              transition: "transform 220ms, background 240ms ease",
              transform: open ? "translateY(6px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              width: 26,
              height: 1.5,
              background: onDarkHero && !open ? "var(--ivory)" : "var(--ink)",
              opacity: open ? 0 : 1,
              transition: "opacity 220ms, background 240ms ease",
            }}
          />
          <span
            style={{
              width: 26,
              height: 1.5,
              background: onDarkHero && !open ? "var(--ivory)" : "var(--ink)",
              transition: "transform 220ms, background 240ms ease",
              transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t"
          style={{ borderColor: "var(--border)", background: "var(--ivory)" }}
        >
          <div className="container-page py-6 flex flex-col gap-5">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "1.05rem",
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                  color: "var(--ink-soft)",
                }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`tel:${SITE.phones[0].replace(/\s/g, "")}`}
              className="btn"
              style={{ alignSelf: "flex-start" }}
              onClick={() => setOpen(false)}
            >
              {SITE.phones[0]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
