import type { Metadata } from "next";
import CamerasHub from "../components/CamerasHub";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Câmeras ao vivo: estradas, serra e litoral",
  description: "Links diretos e oficiais para verificar câmeras públicas da Tamoios, Oswaldo Cruz, Floriano, Dutra, Campos do Jordão, Ubatuba e Paraty — com clima ao vivo e telefones 0800.",
  alternates: { canonical: absoluteUrl("/cameras") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/cameras"),
    title: "Câmeras ao vivo: estradas, serra e litoral | Rota Plena",
    description: "Confira o céu e as rodovias antes de pegar a estrada: fontes oficiais, clima em tempo real, dicas para RV e telefones 0800.",
    images: [{ url: "/assets/visual/litoral-norte-estrada.webp", width: 1344, height: 756, alt: "Estrada costeira do Litoral Norte vista do alto em dia claro" }],
  },
};

export default function CamerasPage() {
  return (
    <PortalPage className="cameras-page">
      <section className="cam-hero">
        <div>
          <p className="eyebrow">ROTA PLENA · ESTRADAS E PONTOS TURÍSTICOS</p>
          <h1>Olhe a serra e o mar<br /><em>antes de girar a chave.</em></h1>
          <p>Central curada de câmeras públicas e canais oficiais do Vale do Paraíba, Mantiqueira, Litoral Norte e Paraty — cruzados com o clima ao vivo, dicas para motorhome e telefones 0800 em um toque.</p>
        </div>
      </section>
      <CamerasHub />
    </PortalPage>
  );
}
