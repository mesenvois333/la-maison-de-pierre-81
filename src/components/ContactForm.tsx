"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const EVENT_TYPES = [
  "Mariage",
  "Anniversaire",
  "Baptême · Communion",
  "Séminaire",
  "Réception entreprise",
  "Autre",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nom = form.get("nom") || "";
    const email = form.get("email") || "";
    const tel = form.get("tel") || "";
    const type = form.get("type") || "";
    const date = form.get("date") || "";
    const personnes = form.get("personnes") || "";
    const message = form.get("message") || "";

    const body = `Bonjour,%0D%0A%0D%0AJe souhaite organiser un événement à La Maison de Pierre.%0D%0A%0D%0ANom : ${nom}%0D%0AEmail : ${email}%0D%0ATéléphone : ${tel}%0D%0ANature : ${type}%0D%0ADate envisagée : ${date}%0D%0ANombre d'invités : ${personnes}%0D%0A%0D%0AMessage :%0D%0A${message}%0D%0A%0D%0AMerci de me recontacter.`;
    window.location.href = `mailto:${SITE.email}?subject=Demande de renseignements - ${type || "Événement"}&body=${body}`;
    setSubmitted(true);
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "1rem 0",
    background: "transparent",
    border: 0,
    borderBottom: "1px solid var(--border)",
    fontFamily: "var(--font-body)",
    fontSize: "1rem",
    color: "var(--ink)",
    outline: "none",
  };
  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-body)",
    fontSize: "0.82rem",
    fontWeight: 500,
    letterSpacing: "-0.005em",
    color: "var(--ink-soft)",
    marginTop: "1.5rem",
  };

  if (submitted) {
    return (
      <div style={{ padding: "2rem", background: "var(--ivory-soft)" }}>
        <p
          className="display-md"
          style={{ color: "var(--terracotta-deep)" }}
        >
          Votre message est prêt.
        </p>
        <p style={{ marginTop: "0.8rem", color: "var(--ink-soft)", lineHeight: 1.6 }}>
          Une fenêtre de votre messagerie vient de s&apos;ouvrir avec
          votre demande pré-remplie. Il ne vous reste qu&apos;à l&apos;envoyer&nbsp;!
          Sinon, vous pouvez nous appeler directement.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid md:grid-cols-2 gap-x-8">
        <div>
          <label style={labelStyle} htmlFor="nom">Nom & prénom</label>
          <input id="nom" name="nom" required style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="email">Email</label>
          <input id="email" type="email" name="email" required style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="tel">Téléphone</label>
          <input id="tel" type="tel" name="tel" style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="type">Nature de l&apos;événement</label>
          <select id="type" name="type" style={inputStyle} required>
            <option value="">— Choisir —</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle} htmlFor="date">Date envisagée</label>
          <input id="date" type="date" name="date" style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="personnes">Nombre d&apos;invités</label>
          <input id="personnes" type="number" min={1} max={300} name="personnes" style={inputStyle} />
        </div>
      </div>
      <div>
        <label style={labelStyle} htmlFor="message">Votre projet en quelques mots</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          style={{ ...inputStyle, padding: "1rem 0", resize: "vertical" }}
        />
      </div>
      <div style={{ marginTop: "2.5rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
        <button type="submit" className="btn">
          Envoyer ma demande →
        </button>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            letterSpacing: "0.02em",
            color: "var(--muted)",
          }}
        >
          Réponse sous 48 h
        </p>
      </div>
    </form>
  );
}
