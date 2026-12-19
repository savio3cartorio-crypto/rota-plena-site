"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isSupabaseConfigured, listPublicTestimonials, type Testimonial } from "../lib/supabase";
import { mailto } from "../site-config";

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("pt-BR", { month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

export default function TestimonialsWall() {
  const configured = isSupabaseConfigured();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(configured);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!configured) return;
    let active = true;
    listPublicTestimonials()
      .then((rows) => { if (active) setItems(rows); })
      .catch(() => { if (active) setError("Não foi possível carregar os depoimentos agora. Tente novamente em instantes."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [configured]);

  return (
    <div className="dep-shell">
      <div className="dep-cta-bar">
        <div>
          <p className="eyebrow dark">COMUNIDADE ROTA PLENA</p>
          <h2>Cada saída deixa uma lição que ajuda o próximo viajante.</h2>
          <p>Todos os relatos passam por revisão antes de entrar aqui, com consentimento expresso de quem escreveu.</p>
        </div>
        <div className="dep-cta-actions">
          <Link className="button button-primary" href="/minha-conta/">Entrar e escrever relato →</Link>
          <a className="dep-link-secondary" href={mailto("Depoimento para o Rota Plena")}>Prefere enviar por e-mail?</a>
        </div>
      </div>

      {!configured && (
        <div className="dep-empty">
          <strong>Mural em preparação.</strong>
          <p>A área de membros está pronta no código e será aberta para novos relatos assim que o banco Supabase for conectado. Enquanto isso, você pode enviar sua história por e-mail ou guardar suas saídas no Painel de Acampamento.</p>
          <div className="dep-empty-actions">
            <a className="wk-btn" href={mailto("Minha história na estrada")}>Enviar meu relato por e-mail</a>
            <Link className="wk-btn-outline" href="/fim-de-semana/">Abrir caderno pessoal →</Link>
          </div>
        </div>
      )}

      {configured && loading && (
        <div className="dep-empty">Carregando depoimentos da comunidade…</div>
      )}

      {configured && !loading && error && (
        <div className="dep-empty">{error}</div>
      )}

      {configured && !loading && !error && items.length === 0 && (
        <div className="dep-empty">
          <strong>Seja o primeiro a deixar um relato por aqui.</strong>
          <p>Crie sua conta gratuita em poucos segundos, registre suas viagens no diário privado e compartilhe um depoimento quando quiser inspirar outros viajantes.</p>
          <Link className="wk-btn" href="/minha-conta/">Criar conta e compartilhar →</Link>
        </div>
      )}

      {items.length > 0 && (
        <section className="dep-grid" aria-label="Depoimentos aprovados">
          {items.map((item) => (
            <article className="dep-card" key={item.id}>
              <header>
                <span className="dep-destination">{item.destination || "Na estrada"}</span>
                {item.rating && (
                  <span className="wk-stars" aria-label={`${item.rating} de 5 estrelas`}>
                    {"★★★★★".slice(0, item.rating)}
                  </span>
                )}
              </header>
              {item.photo_url && (
                <img
                  className="dep-photo"
                  src={item.photo_url}
                  alt={`Foto enviada por ${item.author_name}${item.destination ? ` em ${item.destination}` : ""}`}
                  loading="lazy"
                />
              )}
              <blockquote>“{item.quote}”</blockquote>
              {item.body && <p className="dep-body">{item.body}</p>}
              <footer>
                <div>
                  <b>{item.author_name}</b>
                  <small>{[item.city, item.vehicle].filter(Boolean).join(" · ") || "Viajante Rota Plena"}</small>
                </div>
                <time dateTime={item.created_at}>{formatDate(item.created_at)}</time>
              </footer>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
