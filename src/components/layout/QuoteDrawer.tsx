"use client";
/* eslint-disable @next/next/no-img-element */
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useQuote } from "@/lib/store";
import { fcfa, waLink } from "@/lib/data";
import { photo } from "@/lib/media";
import Button from "@/components/ui/Button";

export default function QuoteDrawer() {
  const { items, open, setOpen, remove, setQty, clear } = useQuote();
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const message =
    "Bonjour Ivoire Bike 👋\nJe souhaite un devis pour :\n" +
    items.map((i) => `• ${i.qty} × ${i.name}${i.color ? ` (${i.color})` : ""} — ${fcfa(i.price * i.qty)}`).join("\n") +
    `\n\nTotal estimé : ${fcfa(total)}\nMerci !`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col border-l border-white/10 bg-ib-ink"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ib-red">Demande de devis</p>
                <h3 className="font-display text-2xl font-bold">Ma sélection</h3>
              </div>
              <button onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:border-ib-red" aria-label="Fermer">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {items.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center text-white/50">
                  <img src="/brand/logo-icon-white.svg" alt="" className="mb-6 w-32 opacity-30" />
                  <p>Votre sélection est vide.</p>
                  <p className="text-sm">Ajoutez des motos ou équipements pour recevoir un devis personnalisé.</p>
                </div>
              )}
              {items.map((i) => (
                <div key={i.slug + i.color} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <img src={photo(i.image, 300)} alt={i.name} className="h-20 w-24 rounded-xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold leading-tight">{i.name}</p>
                        {i.color && <p className="text-xs text-white/50">{i.color}</p>}
                      </div>
                      <button onClick={() => remove(i.slug, i.color)} className="text-white/40 hover:text-ib-red" aria-label="Retirer">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-white/10 px-2 py-1">
                        <button onClick={() => setQty(i.slug, i.color, i.qty - 1)} aria-label="Moins">
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button onClick={() => setQty(i.slug, i.color, i.qty + 1)} aria-label="Plus">
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-ib-red">{fcfa(i.price * i.qty)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="space-y-4 border-t border-white/10 p-6">
                <div className="flex items-end justify-between">
                  <span className="text-white/60">Total estimé</span>
                  <span className="font-display text-2xl font-bold">{fcfa(total)}</span>
                </div>
                <p className="text-xs text-white/40">Paiement comptant, Mobile Money ou en plusieurs fois. Un conseiller vous répond en moins de 15 min.</p>
                <Button href={waLink(message)} external className="w-full">
                  Envoyer ma demande sur WhatsApp
                </Button>
                <button onClick={clear} className="w-full text-xs uppercase tracking-widest text-white/40 hover:text-white">
                  Vider la sélection
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
