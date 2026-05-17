"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; span?: "tall" | "wide" | "square" };

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const next = useCallback(
    () => setActiveIdx((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length],
  );
  const prev = useCallback(
    () => setActiveIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)),
    [photos.length],
  );
  const close = useCallback(() => setActiveIdx(null), []);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIdx, next, prev, close]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  };

  return (
    <>
      <div
        className="grid gap-3 md:gap-5"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gridAutoRows: "240px",
          gridAutoFlow: "dense",
        }}
      >
        {photos.map((p, i) => {
          const span = p.span ?? (i % 7 === 0 ? "tall" : i % 5 === 0 ? "wide" : "square");
          const style: React.CSSProperties = {
            gridRow: span === "tall" ? "span 2" : "span 1",
            gridColumn: span === "wide" ? "span 2" : "span 1",
          };
          return (
            <button
              key={p.src}
              onClick={() => setActiveIdx(i)}
              className="relative overflow-hidden group"
              style={{
                ...style,
                background: "var(--linen)",
                cursor: "pointer",
                padding: 0,
                border: 0,
              }}
              aria-label={`Agrandir : ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 600ms ease",
                }}
                className="group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: "linear-gradient(to top, rgba(40,30,20,0.65) 0%, rgba(0,0,0,0) 60%)",
                }}
              />
              <span
                className="absolute opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  bottom: "1rem",
                  left: "1rem",
                  color: "var(--ivory)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                }}
              >
                Agrandir
              </span>
            </button>
          );
        })}
      </div>

      {activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galerie photos"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(20, 15, 10, 0.96)",
            zIndex: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            userSelect: "none",
          }}
        >
          {/* Close */}
          <button
            aria-label="Fermer"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.25rem",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "999px",
              color: "var(--ivory)",
              width: 44,
              height: 44,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.1rem",
              cursor: "pointer",
              zIndex: 2,
              backdropFilter: "blur(6px)",
            }}
          >
            ✕
          </button>

          {/* Left chevron — also click-to-prev on the left edge */}
          <button
            aria-label="Photo précédente"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="lightbox-nav lightbox-nav-left"
          >
            <span aria-hidden style={{ fontSize: "1.6rem", lineHeight: 1 }}>‹</span>
          </button>

          {/* Right chevron — also click-to-next on the right edge */}
          <button
            aria-label="Photo suivante"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="lightbox-nav lightbox-nav-right"
          >
            <span aria-hidden style={{ fontSize: "1.6rem", lineHeight: 1 }}>›</span>
          </button>

          {/* Image — clicking left half goes prev, right half goes next */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(100%, 1400px)",
              height: "82vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image
                src={photos[activeIdx].src}
                alt={photos[activeIdx].alt}
                fill
                sizes="100vw"
                priority
                style={{ objectFit: "contain" }}
              />
            </div>

            {/* invisible click zones for direct tap-to-navigate on the image */}
            <button
              aria-label="Photo précédente"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                width: "30%",
                background: "transparent",
                border: 0,
                cursor: "w-resize",
              }}
            />
            <button
              aria-label="Photo suivante"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                right: 0,
                width: "30%",
                background: "transparent",
                border: 0,
                cursor: "e-resize",
              }}
            />
          </div>

          {/* Counter + caption */}
          <p
            style={{
              marginTop: "1.25rem",
              color: "var(--ivory)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              letterSpacing: "0.04em",
              padding: "0 1rem",
              textAlign: "center",
            }}
          >
            {activeIdx + 1} / {photos.length} — {photos[activeIdx].alt}
          </p>
        </div>
      )}

      <style jsx>{`
        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 56px;
          height: 56px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: var(--ivory);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 3;
          backdrop-filter: blur(6px);
          transition: background 200ms ease, transform 200ms ease;
        }
        .lightbox-nav:hover {
          background: var(--ochre);
          color: var(--ink);
          border-color: var(--ochre);
        }
        .lightbox-nav-left {
          left: 1.25rem;
        }
        .lightbox-nav-right {
          right: 1.25rem;
        }
        @media (max-width: 640px) {
          .lightbox-nav {
            width: 44px;
            height: 44px;
          }
          .lightbox-nav-left {
            left: 0.5rem;
          }
          .lightbox-nav-right {
            right: 0.5rem;
          }
        }
      `}</style>
    </>
  );
}
