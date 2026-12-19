"use client";

import Link from "next/link";
import { useState } from "react";
import { subscribeNewsletter } from "../lib/supabase";

export default function NewsletterForm({ source = "home" }: { source?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) {
      setStatus({ tone: "error", text: "Marque a caixa de autorização para receber as novidades." });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const result = await subscribeNewsletter(email, name, source);
      if (result === "duplicate") {
        setStatus({ tone: "ok", text: "Este e-mail já está na lista! Obrigado por acompanhar o Rota Plena." });
      } else {
        setStatus({ tone: "ok", text: "Inscrição confirmada! Você vai receber só relatos reais e boas rotas, sem spam." });
      }
      setEmail("");
      setName("");
      setConsent(false);
    } catch (err) {
      setStatus({ tone: "error", text: err instanceof Error ? err.message : "Não foi possível salvar seu e-mail." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="rp-nl-form" onSubmit={handleSubmit}>
      <div className="rp-nl-fields">
        <label>
          <span>Seu nome (opcional)</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como podemos chamar você"
            autoComplete="name"
            maxLength={80}
          />
        </label>
        <label>
          <span>Seu e-mail</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@exemplo.com"
            autoComplete="email"
            maxLength={160}
          />
        </label>
      </div>
      <label className="rp-nl-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>
          Aceito receber novidades do Rota Plena por e-mail (pode cancelar quando quiser). Veja a{" "}
          <Link href="/privacidade/">Privacidade (LGPD)</Link>.
        </span>
      </label>
      <button type="submit" className="button button-primary rp-nl-btn" disabled={busy}>
        {busy ? "Inscrevendo…" : "Quero receber novidades →"}
      </button>
      {status && (
        <p className={`rp-nl-status ${status.tone}`} role="status">
          {status.text}
        </p>
      )}
    </form>
  );
}
