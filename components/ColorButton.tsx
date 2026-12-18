"use client";

import { useRef } from "react";

// Wechselt bei jedem Klick die Hintergrundfarbe der ganzen Seite.
// Der Klick wandert weiter nach oben, deshalb startet das Konfetti weiterhin.

const HINTERGRUENDE = ["#FFFFFF", "#FFF1E6", "#E6F4FF", "#EAF7EE", "#F3E8FF", "#FFE8EE"];

export default function ColorButton() {
  const index = useRef(0);

  const weiter = () => {
    index.current = (index.current + 1) % HINTERGRUENDE.length;
    document.body.style.backgroundColor = HINTERGRUENDE[index.current];
  };

  return (
    <button
      type="button"
      onClick={weiter}
      className="mt-10 rounded-full px-6 py-3 text-base font-semibold text-white bg-[var(--color-accent)] hover:opacity-90 transition-opacity"
    >
      Farbe wechseln
    </button>
  );
}
