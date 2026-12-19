import type { Metadata } from "next";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Créditos visuais",
  description: "Origem, autoria e condições de uso das imagens do Rota Plena.",
  alternates: { canonical: absoluteUrl("/creditos-visuais") },
};

const realImages = [
  {
    use: "Diário de estrada · Caraíva 2024",
    description: "Nascer do sol na estrada e fim de tarde no rio Caraíva (BA)",
    author: "Sávio Antonio Americano",
    license: "Acervo pessoal autoral do Rota Plena",
    source: "/diario/",
    internal: true,
  },
  {
    use: "Acervo histórico (domínio público / CC0)",
    description: "Rodovia BR-267 em Aiuruoca (MG) e vista de Tabuleiro (MG) — Py4nf",
    author: "Py4nf (Wikimedia Commons)",
    license: "Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Rodovia_br267_aiuruoca.jpg",
    internal: false,
  },
  {
    use: "Acervo histórico (CC0)",
    description: "Camping com veículos, barracas e montanha",
    author: "Lex Sirikiat (Wikimedia Commons / Unsplash)",
    license: "CC0 1.0 — dedicação ao domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Campground_with_cars_and_tents_(Unsplash).jpg",
    internal: false,
  },
];

const createdImages = [
  ["Emblema Rota Plena", "Logotipo circular com serra, araucárias, estrada, mar e motorhome"],
  ["Hero Vida Livre", "Abertura da página inicial e imagem de compartilhamento (OG)"],
  ["Serra da Mantiqueira", "Estrada cênica e motorhome ao nascer do sol"],
  ["Painel de Acampamento", "Barraca iluminada e SUV ao entardecer na serra"],
  ["Vale do Paraíba", "Estrada rural ao amanhecer e car camping no mirante"],
  ["Litoral Norte", "Estrada costeira e Mata Atlântica encontrando o mar"],
  ["Car camping", "Capa do guia e destaques editoriais"],
  ["Preparação", "Aprenda, ferramentas e documentos offline"],
  ["Comunidade e diário", "Convivência, memória e vida sobre rodas"],
  ["Viagem com pets", "Transporte responsável e bem-estar animal"],
];

export default function VisualCreditsPage() {
  return <PortalPage>
    <article className="legal-page visual-credits-page">
      <header><p className="eyebrow dark">TRANSPARÊNCIA EDITORIAL</p><h1>Créditos visuais</h1><p>Origem, licença e finalidade das imagens utilizadas pelo Rota Plena.</p></header>
      <section>
        <h2>Nossa política de imagens</h2>
        <p>Fotografias reais de lugares são utilizadas quando próprias (selo “Eu fui”) ou quando a origem e a licença podem ser registradas. Cenas editoriais de capa, identidade visual e ambientação podem ser criadas com inteligência artificial sob direção do Rota Plena — sempre com transparência.</p>
      </section>
      <section>
        <h2>Fotografias reais</h2>
        <div className="visual-credit-grid">{realImages.map((image) => <article key={image.use}><small>{image.use}</small><h3>{image.description}</h3><p>Autor: {image.author}<br />Licença: {image.license}</p>{image.internal ? <a href={image.source}>Ver no Diário de estrada →</a> : <a href={image.source} target="_blank" rel="noreferrer">Consultar arquivo e licença →</a>}</article>)}</div>
      </section>
      <section>
        <h2>Identidade visual e imagens criadas para o Rota Plena</h2>
        <p>As cenas abaixo foram geradas com inteligência artificial sob direção editorial do Rota Plena. Não representam uma pessoa, empresa, placa ou registro geográfico específico — têm caráter ilustrativo e inspiracional.</p>
        <div className="visual-credit-grid generated">{createdImages.map(([title, use]) => <article key={title}><small>IMAGEM AUTORAL ASSISTIDA POR IA</small><h3>{title}</h3><p>{use}</p></article>)}</div>
      </section>
      <section>
        <h2>Imagens da comunidade</h2>
        <p>Fotos enviadas por leitores só são publicadas com autorização expressa do autor. O Rota Plena não reutiliza uma imagem fora da finalidade autorizada e pode solicitar comprovação de autoria ou consentimento.</p>
      </section>
    </article>
  </PortalPage>;
}
