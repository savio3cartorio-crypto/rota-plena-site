import type { Metadata } from "next";
import Link from "next/link";
import { PortalFooter, PortalHeader } from "./components/PortalChrome";
import WeekendWeatherTeaser from "./components/WeekendWeatherTeaser";
import NewsletterForm from "./components/NewsletterForm";
import { getPublishedArticles } from "../db/cms";
import { getPublicDiaryEntries } from "../db/diaries";
import { cronicaSlugs, primeirosPassosSlugs } from "./data/editorial";
import { absoluteUrl } from "./site-config";

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl("/") },
};

const startPaths = [
  {
    num: "01",
    tag: "Estreia simples",
    title: "Comece com o carro que você já tem",
    text: "Plano em 7 passos, noite-teste, segurança e o mínimo necessário para sair sem dívida.",
    href: "/comecar/",
    cta: "Ver plano de estreia →",
    tone: "forest",
  },
  {
    num: "02",
    tag: "Clima + caderno",
    title: "Painel de Acampamento",
    text: "Previsão ao vivo de 4 regiões, lista Quero ir, diário pessoal e checklist com backup.",
    href: "/fim-de-semana/",
    cta: "Abrir painel →",
    tone: "amber",
  },
  {
    num: "03",
    tag: "Mapa e exportação",
    title: "Planejador de rotas",
    text: "Monte paradas do Vale à Mantiqueira ou ao litoral e exporte em PDF, GPX, KML e CSV.",
    href: "/planejar/",
    cta: "Traçar minha rota →",
    tone: "teal",
  },
  {
    num: "04",
    tag: "Autonomia real",
    title: "Ferramentas de viagem",
    text: "Combustível, energia solar, consumo de água, clima por cidade e checklist de saída.",
    href: "/ferramentas/",
    cta: "Abrir ferramentas →",
    tone: "earth",
  },
];

export default async function Home() {
  const [articles, diaries] = await Promise.all([getPublishedArticles(), getPublicDiaryEntries()]);
  const guias = primeirosPassosSlugs
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article !== undefined);
  const cronicas = cronicaSlugs
    .slice(0, 3)
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article !== undefined);
  const firstDiary = [...diaries].sort((a, b) => (a.tripDate ?? "").localeCompare(b.tripDate ?? ""))[0];

  return (
    <main className="portal-page rp-home">
      <PortalHeader />

      {/* HERO MAGNÉTICO: CARAVANISMO & VIDA LIVRE */}
      <section className="rp-hero rp-hero-v2">
        <div className="rp-hero-content">
          <p className="eyebrow">ROTA PLENA · CARAVANISMO &amp; VIDA LIVRE</p>
          <h1>
            A estrada começa perto.<br />
            <em>A liberdade começa agora.</em>
          </h1>
          <p>
            O portal brasileiro para sair da rotina com o carro que já está na sua garagem:
            clima ao vivo para o fim de semana, destinos entre serra e mar, ferramentas práticas
            e relatos reais de estrada.
          </p>
          <div className="rp-hero-actions">
            <Link className="button button-primary" href="/comecar/">
              Começar com meu carro <span>→</span>
            </Link>
            <Link className="button button-hero-amber" href="/fim-de-semana/">
              ☀ Painel de Acampamento
            </Link>
            <Link className="button button-ghost" href="/mapa/">
              Explorar mapa
            </Link>
          </div>
          <ul className="rp-hero-chips" aria-label="Destaques do Rota Plena">
            <li>Guia para iniciantes</li>
            <li>Clima ao vivo em 4 regiões</li>
            <li>Checklist e diário offline</li>
            <li>Sem anúncios</li>
          </ul>
        </div>
      </section>

      {/* 4 PORTAS DE ENTRADA ESTRATÉGICAS */}
      <section className="rp-paths-wrap" aria-label="Por onde começar">
        <div className="rp-paths-grid">
          {startPaths.map((item) => (
            <Link key={item.href} href={item.href} className={`rp-path-card tone-${item.tone}`}>
              <div className="rp-path-top">
                <span>{item.num}</span>
                <small>{item.tag}</small>
              </div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <b>{item.cta}</b>
            </Link>
          ))}
        </div>
      </section>

      {/* DESTINOS VIVOS (SERRA, VALE E MAR) */}
      <section className="rp-section rp-destinations-v2">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow dark">DO VALE À SERRA E AO MAR</p>
            <h2>Três cenários incríveis perto de casa.</h2>
            <p>
              Mantiqueira, Vale do Paraíba e Litoral Norte: perto o bastante para um fim de semana inteiro
              ou até para voltar no mesmo dia.
            </p>
          </div>
          <Link href="/destinos/">Ver todos os destinos →</Link>
        </div>
        <div className="rp-tiles rp-tiles-v2">
          <Link className="rp-tile photo mantiqueira" href="/destinos/sul-de-minas/">
            <small>Serra e altitude</small>
            <h3>Mantiqueira e Sul de Minas</h3>
            <p>Estradas cênicas, frio bom, araucárias e cidades acolhedoras.</p>
            <span>Abrir guia da serra →</span>
          </Link>
          <Link className="rp-tile photo vale" href="/destinos/vale-do-paraiba/">
            <small>Base do Rota Plena</small>
            <h3>Vale do Paraíba</h3>
            <p>Cultura caipira, cachoeiras, apoio e as portas da serra e da costa.</p>
            <span>Abrir guia do Vale →</span>
          </Link>
          <Link className="rp-tile photo litoral" href="/fim-de-semana/#sugestoes">
            <small>Clima ao vivo · guia em campo</small>
            <h3>Litoral Norte</h3>
            <p>Mata Atlântica encontrando o mar azul entre Ubatuba e Paraty.</p>
            <span>Ver clima e paradas →</span>
          </Link>
        </div>
      </section>

      {/* CLIMA AO VIVO DO FIM DE SEMANA */}
      <WeekendWeatherTeaser />

      {/* DIÁRIO REAL · SELO "EU FUI" (FOTOS AUTORAIS DE CARAÍVA) */}
      {firstDiary && (
        <section className="rp-feature rp-feature-v2">
          <div className="rp-feature-photo" role="img" aria-label="Fim de tarde no rio Caraíva, com barcos sobre a água" />
          <div className="rp-feature-copy">
            <p className="eyebrow dark">DO DIÁRIO DE ESTRADA · HISTÓRIA REAL</p>
            <span className="rp-selo">Eu fui <small>janeiro de 2024</small></span>
            <h2>Dois dias de estrada até onde o rio encontra o mar.</h2>
            <p>
              De Taubaté a Caraíva, na Bahia, em família: 679 km no primeiro dia, a parada em Vitória
              e a chegada à vila — com fotos reais e escrito como cartas às filhas.
            </p>
            <div className="rp-feature-actions">
              <Link className="button button-primary" href={`/diarios/${firstDiary.id}/`}>
                Ler o primeiro capítulo →
              </Link>
              <Link className="text-link" href="/diario/">
                Ver todas as crônicas →
              </Link>
            </div>
            <ul className="rp-mini-list">
              {cronicas.map((article) => (
                <li key={article.slug}>
                  <Link href={`/blog/${article.slug}/`}>{article.title}</Link>
                  <small>Crônica · {article.reading}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* GUIAS PRÁTICOS COM CAPAS VIVAS */}
      <section className="rp-section alt">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow dark">GUIAS PARA A PRIMEIRA VIAGEM</p>
            <h2>Leia antes de girar a chave.</h2>
            <p>Conteúdo direto ao ponto sobre car camping, pernoite seguro, energia solar, pets e documentos.</p>
          </div>
          <Link href="/comecar/#guias">Todos os guias →</Link>
        </div>
        <div className="rp-guide-cards">
          {guias.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}/`} className="rp-guide-card">
              <div
                className="rp-guide-cover"
                style={{
                  backgroundImage: article.coverUrl
                    ? `url("${article.coverUrl}")`
                    : "url('/assets/visual/estrada-mantiqueira-viva.webp')",
                  backgroundPosition: article.imagePosition || "center 50%",
                }}
              >
                <span>{article.category}</span>
              </div>
              <div className="rp-guide-body">
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <footer>
                  <small>{article.reading} de leitura</small>
                  <b>Ler guia →</b>
                </footer>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MANIFESTO E AUTOR COM O NOVO EMBLEMA */}
      <section className="rp-section rp-author rp-author-v2">
        <div className="rp-author-emblem">
          <img src="/rota-plena-logo-320.webp" alt="Emblema Rota Plena" width="132" height="132" loading="lazy" />
        </div>
        <div>
          <p className="eyebrow dark">QUEM ESCREVE · TAUBATÉ, SP</p>
          <p className="rp-author-text">
            Sou Sávio Antonio Americano. Criei o Rota Plena para provar que viver a estrada não depende
            de motorhome caro nem de esperar a aposentadoria: começa perto de casa, com curiosidade,
            preparo e vontade de estar inteiro em cada quilômetro.
          </p>
          <Link className="text-link" href="/sobre/">Conhecer a história do Rota Plena →</Link>
        </div>
      </section>

      {/* NEWSLETTER & COMUNIDADE INSTAGRAM */}
      <section id="newsletter" className="rp-section deep rp-cta-band">
        <div className="rp-newsletter rp-newsletter-v2">
          <div>
            <p className="eyebrow">JUNTE-SE À ESTRADA</p>
            <h2>Um relato, um lugar e uma dica a cada quinze dias.</h2>
            <p>
              Sem spam e sem pressa. Deixe seu e-mail para receber as novidades ou acompanhe o dia a dia
              das saídas no Instagram <strong>@rota_plena</strong>.
            </p>
            <div className="rp-nl-secondary">
              <a
                className="button button-ghost"
                href="https://www.instagram.com/rota_plena"
                target="_blank"
                rel="noopener noreferrer"
              >
                Seguir @rota_plena
              </a>
              <Link className="text-link" href="/minha-conta/">Criar meu diário de bordo →</Link>
            </div>
          </div>
          <NewsletterForm source="home" />
        </div>
      </section>

      <PortalFooter />
    </main>
  );
}
