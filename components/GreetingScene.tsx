"use client";

import { useMemo } from "react";

const phrases = [
  "سلام",
  "درود",
  "خوش آمدید",
  "وقت بخیر",
  "حال شما چطور است؟"
];

const explanations = [
  "A concise Persian hello.",
  "A formal salute conveying respect.",
  "A heartfelt welcome for guests.",
  "A polite greeting suited for any time.",
  "An invitation to share how you are feeling."
];

export default function GreetingScene() {
  const selectedPhrase = useMemo(
    () => phrases[Math.floor(Math.random() * phrases.length)],
    []
  );

  const explanation = useMemo(
    () => explanations[Math.floor(Math.random() * explanations.length)],
    []
  );

  return (
    <section className="scene">
      <div className="scene__card">
        <p className="scene__heading">{selectedPhrase}</p>
        <p className="scene__subheading">Salaam!</p>
        <p className="scene__body">{explanation}</p>
      </div>
      <div className="scene__footer">
        <span className="scene__badge">Persian Greetings</span>
      </div>
    </section>
  );
}
