import type { Metadata } from "next";
import ToolSuite from "../components/ToolSuite";
import { PortalPage } from "../components/PortalChrome";
import Link from "next/link";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Ferramentas",
  description: "Estimativas de combustível, clima, autonomia de água e energia, checklist de saída e apoio à avaliação do pernoite.",
  alternates: { canonical: absoluteUrl("/ferramentas") },
};

export default function FerramentasPage() {
  return <PortalPage><section className="portal-page-hero tools-hero"><div><p className="eyebrow">FERRAMENTAS ROTA PLENA</p><h1>Organização prática para viajar com mais autonomia.</h1><p>Consulte o clima, converta moedas, calcule recursos, acompanhe manutenção, avalie pernoites e leve um checklist que não depende da memória.</p></div></section><nav className="regional-tools-callout" aria-label="Ferramentas territoriais"><div><small>INTELIGÊNCIA TERRITORIAL</small><b>Clima, câmeras e rotas do Vale, Serra e Litoral.</b><span>Confira estradas ao vivo antes de sair e abra trajetos sugeridos diretamente no planejador.</span></div><Link href="/cameras/">Câmeras ao vivo →</Link><Link href="/fim-de-semana/">Clima e caderno →</Link><Link href="/destinos/sul-de-minas/">Sul de Minas →</Link><Link href="/planejar/?origem=Taubat%C3%A9%2C%20SP&destino=Itajub%C3%A1%2C%20MG">Planejar Taubaté–Itajubá →</Link></nav><section className="portal-inner"><ToolSuite /><p className="tools-disclaimer"><b>Atenção:</b> previsões, cotações e cálculos são referências para planejamento. Condições reais, taxas contratadas, manual do veículo, orientações do fabricante, normas locais e avaliação profissional prevalecem.</p></section></PortalPage>;
}
