"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import EntryScreen from "@/components/EntryScreen";
import MusicPlayer from "@/components/MusicPlayer";
import ScrollSection from "@/components/ScrollSection";

const FONDO = "/images/Fondo.jpeg";

// Background config per section (index matches section order)
const SECTION_BGS: { src: string; overlay: number }[] = [
  { src: "/images/GuidoSardelliFelizCumple.png", overlay: 0.15 }, // 1 — hook
  { src: "/images/2.jpeg", overlay: 0.55 }, // 2 — emocional
  { src: "/images/3.jpeg", overlay: 0.55 }, // 3 — profundización
  { src: "/images/4.jpeg", overlay: 0.55 }, // 4 — poética
  { src: "/images/5.jpeg", overlay: 0.55 }, // 5 — transición
  { src: "/images/6.jpeg", overlay: 0.55 }, // 6 — refuerzo
  { src: "/images/7.jpeg", overlay: 0.55 }, // 7 — cierre
];

type LayerState = { src: string; overlay: number };

export default function Home() {
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);

  // A/B crossfade background
  const [bg, setBg] = useState<{
    a: LayerState;
    b: LayerState;
    active: "a" | "b";
  }>({
    a: { src: SECTION_BGS[0].src, overlay: SECTION_BGS[0].overlay },
    b: { src: FONDO, overlay: 0.65 },
    active: "a",
  });

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  function changeBg(src: string, overlay: number) {
    setBg((prev) => {
      if (prev[prev.active].src === src) return prev;
      const next = prev.active === "a" ? "b" : "a";
      return { ...prev, [next]: { src, overlay }, active: next };
    });
  }

  useEffect(() => {
    if (!started) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionRefs.current.indexOf(entry.target as HTMLElement);
            if (idx >= 0 && SECTION_BGS[idx]) {
              changeBg(SECTION_BGS[idx].src, SECTION_BGS[idx].overlay);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [started]); // eslint-disable-line react-hooks/exhaustive-deps

  const setRef = (i: number) => (el: HTMLElement | null) => {
    sectionRefs.current[i] = el;
  };

  return (
    <>
      {!started && <EntryScreen onStart={() => setStarted(true)} />}

      <MusicPlayer
        videoId="ue0RP3C1Brg"
        startSeconds={145}
        playing={started}
        paused={paused}
      />

      {started && (
        <div className="app-shell" style={{ position: "relative" }}>

          {/* ── Fondo A/B crossfade ── */}
          {(["a", "b"] as const).map((layer) => (
            <div
              key={layer}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 0,
                maxWidth: 430,
                margin: "0 auto",
                opacity: bg.active === layer ? 1 : 0,
                transition: "opacity 0.9s ease",
                pointerEvents: "none",
              }}
            >
              <Image
                src={bg[layer].src}
                alt=""
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                priority={layer === "a"}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `rgba(0,0,0,${bg[layer].overlay})`,
                  transition: "background 0.9s ease",
                }}
              />
            </div>
          ))}

          {/* ── Contenido scrolleable ── */}
          <div style={{ position: "relative", zIndex: 1 }}>

            {/* 1 — Hook: imagen como fondo completo */}
            <section ref={setRef(0)} style={sectionStyle} />

            {/* 2 — Introducción emocional */}
            <section ref={setRef(1)} style={sectionStyle}>
              <ScrollSection>
                <p style={bodyStyle}>
                  Nunca te olvides que te doy mi vida
                  <br />
                  Te extraño de noche, te quiero de día
                </p>
              </ScrollSection>
            </section>

            {/* 3 — Profundización */}
            <section ref={setRef(2)} style={sectionStyle}>
              <ScrollSection>
                <p style={bodyStyle}>
                  Desde que estás en mi vida,
                  <br />
                  todo tiene más sentido
                </p>
              </ScrollSection>
            </section>

            {/* 4 — Parte poética */}
            <section ref={setRef(3)} style={sectionStyle}>
              <ScrollSection>
                <p style={{ ...bodyStyle, color: "#b0b0b0", fontSize: "0.9rem", marginBottom: "1rem" }}>
                  Y como dice la canción:
                </p>
              </ScrollSection>
              <ScrollSection delay={200}>
                <p style={quoteStyle}>
                  "Quiero llevarte por siempre conmigo
                  <br />
                  Hacia ningún lado, hacia el infinito"
                </p>
              </ScrollSection>
            </section>

            {/* 5 — Transición */}
            <section ref={setRef(4)} style={sectionStyle}>
              <ScrollSection>
                <p style={bodyStyle}>
                  Por eso, quiero dedicártela
                </p>
              </ScrollSection>
            </section>

            {/* 6 — Refuerzo */}
            <section ref={setRef(5)} style={sectionStyle}>
              <ScrollSection>
                <p style={bodyStyle}>
                  Porque este regalo es igual
                  <br />
                  de especial como vos en mi vida
                </p>
              </ScrollSection>
            </section>

            {/* 7 — Cierre */}
            <section ref={setRef(6)} style={{ ...sectionStyle, paddingBottom: "6rem" }}>
              <ScrollSection>
                <p style={{ ...bodyStyle, color: "#e0e0e0", fontSize: "1.05rem", marginBottom: "0.8rem" }}>
                  de tu amorcito… el K
                </p>
                <p style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.6rem, 7vw, 2rem)", fontWeight: 700, color: "#f5f5f5", letterSpacing: "0.08em", textAlign: "center", marginBottom: "0.8rem" }}>
                  TE AMO
                </p>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.85rem", color: "#aaa", letterSpacing: "0.12em", textAlign: "center", marginBottom: "2.5rem" }}>
                  08/04/2026
                </p>
              </ScrollSection>

              <ScrollSection delay={400}>
                <button
                  onClick={() => setShowCoupon(true)}
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#0a0a0a",
                    background: "#f0f0f0",
                    border: "none",
                    borderRadius: "999px",
                    padding: "0.75rem 2rem",
                    cursor: "pointer",
                    boxShadow: "0 2px 16px rgba(255,255,255,0.12)",
                  }}
                >
                  Ver cupón
                </button>
              </ScrollSection>
            </section>

          </div>

          {/* ── Modal cupón ── */}
          {showCoupon && (
            <div
              onClick={() => setShowCoupon(false)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 100,
                background: "rgba(0,0,0,0.75)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "1.5rem",
              }}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: "#fff",
                  borderRadius: "12px",
                  overflow: "hidden",
                  position: "relative",
                  width: "min(88vw, 380px)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
                }}
              >
                {/* Botón cerrar */}
                <button
                  onClick={() => setShowCoupon(false)}
                  aria-label="Cerrar"
                  style={{
                    position: "absolute",
                    top: "0.5rem",
                    right: "0.6rem",
                    background: "rgba(0,0,0,0.15)",
                    border: "none",
                    borderRadius: "50%",
                    width: "1.6rem",
                    height: "1.6rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    zIndex: 1,
                    fontSize: "0.9rem",
                    color: "#333",
                  }}
                >
                  ✕
                </button>

                <Image
                  src="/images/IR AL PROXIMO RECITAL JUNTOS.png"
                  alt="Cupón: Ir al próximo recital juntos"
                  width={380}
                  height={380}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                  unoptimized
                />
              </div>
            </div>
          )}

          {/* ── Botón pause/play ── */}
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Reproducir música" : "Pausar música"}
            style={{
              position: "fixed",
              bottom: "1.25rem",
              left: "1.25rem",
              zIndex: 50,
              width: "2rem",
              height: "2rem",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.25)",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(6px)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
          >
            {paused ? (
              <svg width="10" height="11" viewBox="0 0 10 11" fill="none">
                <path d="M2 1.5L8.5 5.5L2 9.5V1.5Z" fill="white" />
              </svg>
            ) : (
              <svg width="10" height="11" viewBox="0 0 10 11" fill="none">
                <rect x="1.5" y="1.5" width="2.5" height="8" rx="1" fill="white" />
                <rect x="6" y="1.5" width="2.5" height="8" rx="1" fill="white" />
              </svg>
            )}
          </button>

        </div>
      )}
    </>
  );
}

/* ── Estilos compartidos ── */
const sectionStyle: React.CSSProperties = {
  minHeight: "100svh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "5rem 2.5rem",
  textAlign: "center",
};

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-playfair)",
  fontSize: "clamp(1.1rem, 5vw, 1.4rem)",
  fontWeight: 400,
  lineHeight: 1.65,
  color: "#e8e8e8",
  textAlign: "center",
};

const quoteStyle: React.CSSProperties = {
  fontFamily: "var(--font-playfair)",
  fontSize: "clamp(1.1rem, 5vw, 1.35rem)",
  fontStyle: "italic",
  fontWeight: 400,
  lineHeight: 1.7,
  color: "#d0d0d0",
  textAlign: "center",
};
