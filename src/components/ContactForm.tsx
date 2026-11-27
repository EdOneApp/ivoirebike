"use client";
import { useState } from "react";
export default function ContactForm({
  initial = "Choisir une moto",
}: {
  initial?: string;
}) {
  const [subject, setSubject] = useState(initial),
    [mode, setMode] = useState("En atelier");
  return (
    <form
      className="contact-form"
      action="https://wa.me/2250160700000"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = `Bonjour Ivoire Bike, je m’appelle ${data.get("nom")}.\nMa demande : ${subject}.\n${subject === "Atelier / entretien" ? `Lieu souhaité : ${mode}.\n` : ""}Quartier : ${data.get("quartier") || "Non précisé"}.\n${data.get("message")}\nMerci de me confirmer les disponibilités, le devis et les conditions.`;
        window.location.href =
          "https://wa.me/2250160700000?text=" + encodeURIComponent(text);
      }}
    >
      <label>
        Votre nom
        <input
          name="nom"
          required
          maxLength={90}
          autoComplete="name"
          placeholder="Comment vous appelez-vous ?"
        />
      </label>
      <label>
        Votre projet
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          {[
            "Choisir une moto",
            "Un équipement",
            "Atelier / entretien",
            "Demander une intervention à domicile",
            "Autre demande",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {subject === "Atelier / entretien" && (
        <label>
          Votre préférence
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option>En atelier</option>
            <option>À domicile, sous réserve de faisabilité</option>
          </select>
        </label>
      )}
      <label>
        Votre quartier
        <input name="quartier" maxLength={140} placeholder="Cocody, Riviera…" />
      </label>
      <label>
        Parlez-nous de votre besoin
        <textarea
          required
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="Modèle recherché, usage, symptômes, kilométrage…"
        />
      </label>
      <p className="form-note">
        Ce formulaire prépare un message WhatsApp. Aucune réservation ni
        réparation n’est confirmée avant la réponse de l’équipe. Les services
        présentés sont à valider avec Ivoire Bike.
      </p>
      <button className="button" type="submit">
        Continuer sur WhatsApp
      </button>
    </form>
  );
}
