"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { waLink } from "@/lib/data";
import Button from "./Button";

const inputCls = "w-full rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 outline-none transition placeholder:text-white/30 focus:border-ib-red";

export default function BookingForm({ defaultService = "Réparation en atelier", title = "Prendre rendez-vous" }: { defaultService?: string; title?: string }) {
  const [f, setF] = useState({ name: "", phone: "", service: defaultService, moto: "", date: "", place: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour Ivoire Bike 👋\n*${title}*\n\nNom : ${f.name}\nTéléphone : ${f.phone}\nService : ${f.service}\nMoto : ${f.moto || "-"}\nDate souhaitée : ${f.date || "-"}\nLieu : ${f.place || "-"}\n\n${f.message}`;
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      <input required placeholder="Nom complet" className={inputCls} value={f.name} onChange={set("name")} />
      <input required placeholder="Téléphone" type="tel" className={inputCls} value={f.phone} onChange={set("phone")} />
      <select className={inputCls + " bg-ib-ink"} value={f.service} onChange={set("service")}>
        {["Réparation en atelier", "Réparation à domicile", "Entretien / révision", "Essai d'une moto", "Achat / devis", "Autre demande"].map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <input placeholder="Marque / modèle de la moto" className={inputCls} value={f.moto} onChange={set("moto")} />
      <input type="date" className={inputCls} value={f.date} onChange={set("date")} />
      <input placeholder="Quartier / adresse (si à domicile)" className={inputCls} value={f.place} onChange={set("place")} />
      <textarea placeholder="Décrivez votre besoin..." rows={4} className={inputCls + " md:col-span-2"} value={f.message} onChange={set("message")} />
      <div className="md:col-span-2">
        <Button type="submit" className="w-full md:w-auto">
          <Send size={15} /> Envoyer via WhatsApp
        </Button>
      </div>
    </form>
  );
}
