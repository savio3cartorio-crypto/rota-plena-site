import type { Metadata } from "next";
import MemberArea from "../components/MemberArea";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Minha conta: diário de bordo e depoimentos",
  description: "Área de usuário do Rota Plena para guardar seu diário de bordo privado na nuvem e enviar depoimentos moderados.",
  alternates: { canonical: absoluteUrl("/minha-conta") },
  robots: { index: false, follow: true },
};

export default function MinhaContaPage() {
  return (
    <PortalPage className="member-area-page">
      <section className="ma-hero">
        <div>
          <p className="eyebrow">ROTA PLENA · ÁREA DE MEMBROS</p>
          <h1>Seu diário de bordo<br /><em>e suas histórias na estrada.</em></h1>
          <p>Entre com seu e-mail e senha para manter um diário privado sincronizado entre celular e computador — e enviar relatos quando quiser inspirar outros viajantes.</p>
        </div>
      </section>
      <MemberArea />
    </PortalPage>
  );
}
