"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface EntryScreenProps {
  onStart: () => void;
}

export default function EntryScreen({ onStart }: EntryScreenProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none"
      onClick={onStart}
    >
      {/* Fondo */}
      <Image
        src="/images/Fondo.jpeg"
        alt=""
        fill
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority
      />
      {/* Overlay oscuro */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />

      {/* Texto */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1.2s ease, transform 1.2s ease",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "clamp(0.85rem, 4vw, 1rem)",
            fontWeight: 500,
            letterSpacing: "0.18em",
            color: "#e0e0e0",
            textTransform: "uppercase",
          }}
        >
          TOCÁ PARA VER TU SORPRESA
        </p>
      </div>
    </div>
  );
}
