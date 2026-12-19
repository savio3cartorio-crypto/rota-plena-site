import type { Metadata } from "next";
import Link from "next/link";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "O que o Rota Plena guarda no seu navegador, métricas anônimas sem cookies e como apagar seus dados.",
  alternates: { canonical: absoluteUrl("/cookies") },
};

export default function CookiesPage() {
  return (
    <PortalPage>
      <article className="legal-page">
        <header>
          <p className="eyebrow dark">TRANSPARÊNCIA</p>
          <h1>Política de Cookies e Armazenamento Local</h1>
          <p>Última atualização: 19 de dezembro de 2026.</p>
        </header>
        <section>
          <h2>O que guardamos no seu navegador</h2>
          <p>O Rota Plena não usa cookies de rastreamento nem publicidade. O navegador armazena apenas, no seu próprio aparelho (<code>localStorage</code> / <code>sessionStorage</code>), a confirmação deste aviso, os checklists de saída e acampamento, a lista pessoal “Quero ir”, o diário local, simulações de energia e manutenção, um cache temporário da previsão do tempo (20 minutos), pesquisas recentes do planejador e — somente se você entrar em <Link href="/minha-conta/">/minha-conta/</Link> — o token da sua sessão autenticada.</p>
        </section>
        <section>
          <h2>Métricas sem cookies</h2>
          <p>Para saber quais guias, rotas e ferramentas ajudam mais os viajantes, registramos apenas uma contagem anônima e agregada por página e por dia (sem cookies, sem endereço IP e sem identificador pessoal).</p>
        </section>
        <section>
          <h2>Serviços de terceiros</h2>
          <p>Ao abrir o mapa, o planejador, a previsão do tempo, o câmbio ou sua conta de usuário, o navegador conecta-se aos serviços correspondentes (OpenStreetMap, Nominatim, OSRM, Open-Meteo, Frankfurter e Supabase em São Paulo). As fontes tipográficas são hospedadas diretamente em <code>rotaplena.com.br</code>, sem chamadas ao Google Fonts.</p>
        </section>
        <section>
          <h2>Como apagar</h2>
          <p>Você pode limpar todos os dados do site a qualquer momento nas configurações do navegador. Para remover definitivamente sua conta na nuvem, use o botão <b>Excluir minha conta e dados</b> em <Link href="/minha-conta/">/minha-conta/</Link> → <b>Perfil e LGPD</b>.</p>
        </section>
        <section>
          <h2>Referência</h2>
          <p>Consulte o <a href="https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais" target="_blank" rel="noreferrer">Guia Orientativo sobre Cookies da ANPD</a> e a nossa <Link href="/privacidade/">Política de Privacidade (LGPD)</Link>.</p>
        </section>
      </article>
    </PortalPage>
  );
}
