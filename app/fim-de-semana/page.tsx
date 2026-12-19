import type { Metadata } from "next";
import WeekendPanel from "../components/WeekendPanel";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Fim de semana na rota: clima ao vivo e caderno de saída",
  description: "Previsão de 7 dias ao vivo para Taubaté, Campos do Jordão, São Luiz do Paraitinga e Ubatuba, com lista de desejos, diário pessoal e checklist de acampamento salvos no navegador.",
  alternates: { canonical: absoluteUrl("/fim-de-semana") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/fim-de-semana"),
    title: "Fim de semana na rota | Rota Plena",
    description: "Compare o céu do vale, da serra e do litoral em tempo real e organize sua próxima saída.",
    images: [{ url: "/assets/visual/camping-real-cc0.webp", width: 1280, height: 720, alt: "Área de camping com veículos, barracas e montanhas" }],
  },
};

export default function FimDeSemanaPage() {
  return (
    <PortalPage className="weekend-page">
      <section className="wk-hero">
        <div>
          <p className="eyebrow">ROTA PLENA · CLIMA E CADERNO DE SAÍDA</p>
          <h1>O céu do fim de semana<br /><em>e o plano na mão.</em></h1>
          <p>Compare ao vivo Taubaté, Campos do Jordão, São Luiz do Paraitinga e Ubatuba, guarde os lugares que quer conhecer e monte seu diário e checklist — tudo salvo apenas no seu navegador.</p>
        </div>
      </section>
      <WeekendPanel />
    </PortalPage>
  );
}
