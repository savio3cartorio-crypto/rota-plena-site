import type { Metadata } from "next";
import TestimonialsWall from "../components/TestimonialsWall";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Depoimentos e relatos de viajantes",
  description: "Histórias reais e aprendizados de quem já colocou o carro na estrada com o apoio do Rota Plena.",
  alternates: { canonical: absoluteUrl("/depoimentos") },
};

export default function DepoimentosPage() {
  return (
    <PortalPage className="testimonials-public-page">
      <section className="dep-hero">
        <div>
          <p className="eyebrow">VOZES DA ESTRADA</p>
          <h1>Histórias reais de quem<br /><em>decidiu sair perto de casa.</em></h1>
          <p>Depoimentos enviados pela comunidade Rota Plena — sempre com autorização expressa e moderação antes de publicar.</p>
        </div>
      </section>
      <TestimonialsWall />
    </PortalPage>
  );
}
