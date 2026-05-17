"use client";

import { useState } from "react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li
            key={it.q}
            style={{
              borderTop: i === 0 ? "1px solid var(--border)" : "none",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                background: "transparent",
                border: 0,
                padding: "1.5rem 0",
                display: "flex",
                gap: "1.5rem",
                alignItems: "baseline",
                justifyContent: "space-between",
                cursor: "pointer",
                textAlign: "left",
                color: "var(--ink)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)",
                  letterSpacing: "-0.012em",
                  lineHeight: 1.3,
                }}
              >
                {it.q}
              </span>
              <span
                aria-hidden
                style={{
                  flexShrink: 0,
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  border: "1px solid var(--border)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--terracotta)",
                  fontSize: "1.1rem",
                  lineHeight: 1,
                  transition: "transform 240ms ease, background 240ms ease",
                  transform: isOpen ? "rotate(45deg)" : "none",
                  background: isOpen ? "var(--ivory-soft)" : "transparent",
                }}
              >
                +
              </span>
            </button>
            <div
              style={{
                maxHeight: isOpen ? 600 : 0,
                overflow: "hidden",
                transition: "max-height 360ms cubic-bezier(0.2,0.8,0.2,1)",
              }}
            >
              <p
                style={{
                  paddingBottom: "1.5rem",
                  color: "var(--ink-soft)",
                  lineHeight: 1.7,
                  maxWidth: "60ch",
                }}
              >
                {it.a}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
