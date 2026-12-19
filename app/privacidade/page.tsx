import type { Metadata } from "next";
import Link from "next/link";
import { PortalPage } from "../components/PortalChrome";
import { absoluteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Rota Plena trata dados pessoais, conta de usuário, diário privado, depoimentos, newsletter, armazenamento local e serviços de mapas, conforme a LGPD.",
  alternates: { canonical: absoluteUrl("/privacidade") },
};

export default function PrivacyPage() {
  return (
    <PortalPage>
      <article className="legal-page">
        <header>
          <p className="eyebrow dark">PRIVACIDADE E LGPD</p>
          <h1>Política de Privacidade do Rota Plena</h1>
          <p>Última atualização: 19 de dezembro de 2026.</p>
        </header>

        <section>
          <h2>1. Quem trata os dados</h2>
          <p>O Rota Plena é um projeto conduzido por <b>Sávio Antonio Americano</b>, em Taubaté, São Paulo. Para assuntos de privacidade, solicitações ou dúvidas, escreva para <a href="mailto:savio@rotaplena.com.br">savio@rotaplena.com.br</a>.</p>
        </section>

        <section>
          <h2>2. Conta de usuário opcional e recursos abertos</h2>
          <p>Todo o conteúdo editorial, mapa, câmeras públicas, planejador de rotas, Painel de Acampamento e ferramentas funcionam sem cadastro. A criação de conta em <Link href="/minha-conta/">/minha-conta/</Link> é opcional e existe apenas para quem deseja manter um diário de bordo sincronizado entre dispositivos ou enviar depoimentos ao mural da comunidade.</p>
        </section>

        <section>
          <h2>3. Dados que podem ser tratados</h2>
          <ul>
            <li><b>Cadastro e perfil (Supabase Auth):</b> e-mail, senha (armazenada com hash criptográfico pelo Supabase, nunca visível ao administrador) e informações opcionais de perfil como nome de exibição, cidade base e tipo de veículo.</li>
            <li><b>Diário de bordo privado e fotos:</b> título, local, data, quilometragem, gasto estimado, avaliação, texto e foto opcional enviados por você. O banco e o armazenamento de fotos do diário (<code>diario-fotos</code>) têm controle estrito por usuário (RLS): apenas a sua conta autenticada acessa esses registros, e fotos privadas são exibidas por links temporários assinados.</li>
            <li><b>Depoimentos e relatos públicos:</b> enviados apenas mediante caixa de consentimento explícito. Todo relato entra como <em>pendente</em> e só fica visível em <Link href="/depoimentos/">/depoimentos/</Link> após revisão e aprovação editorial.</li>
            <li><b>Newsletter:</b> nome opcional e e-mail informados no formulário de novidades, com consentimento expresso para receber envios do Rota Plena.</li>
            <li><b>Mensagens enviadas por e-mail:</b> endereço e conteúdo da mensagem quando você escreve diretamente para o Rota Plena.</li>
            <li><b>Contagem anônima de visitas (sem cookies):</b> registramos apenas o total agregado por página e por dia (ex.: <code>/cameras/</code>, <code>19/12/2026</code>), sem cookies, sem endereço IP, sem identificador de usuário e sem rastreamento entre sites.</li>
            <li><b>Armazenamento no seu aparelho (<code>localStorage</code>):</b> preferência de aviso de cookies, checklists, lista pessoal “Quero ir”, diário local de saídas, simulações de energia/manutenção, cache temporário da previsão do tempo (20 minutos), pesquisas recentes do planejador e sessão opcional de login.</li>
          </ul>
          <p>Não solicitamos dados sensíveis. Evite inserir documentos pessoais, informações de saúde, endereço residencial exato ou dados de terceiros sem autorização.</p>
        </section>

        <section>
          <h2>4. Para que usamos</h2>
          <p>Os dados servem exclusivamente para operar a sua conta, manter seu diário privado sincronizado, moderar e publicar depoimentos autorizados, enviar a newsletter solicitada, responder mensagens e entender quais páginas são mais úteis para melhorar o portal. Não vendemos dados pessoais e não exibimos publicidade direcionada.</p>
        </section>

        <section>
          <h2>5. Bases legais (LGPD)</h2>
          <p>Conforme o caso, o tratamento baseia-se na execução de serviço solicitado pelo usuário (conta e diário), no consentimento expresso (depoimentos públicos e newsletter), no cumprimento de obrigação legal e no legítimo interesse de manter a segurança e o bom funcionamento do site, sempre com salvaguardas proporcionais. O consentimento pode ser revogado a qualquer momento.</p>
        </section>

        <section>
          <h2>6. Fornecedores e infraestrutura</h2>
          <ul>
            <li><b>Hostinger:</b> hospedagem estática do site <code>rotaplena.com.br</code> (logs técnicos padrão de segurança e entrega HTTP).</li>
            <li><b>Supabase (região São Paulo — <code>sa-east-1</code>):</b> autenticação, banco de dados PostgreSQL com Row Level Security (RLS), armazenamento de fotos e contagem anônima agregada de visitas.</li>
            <li><b>Serviços abertos de mapa e clima:</b> OpenStreetMap, Nominatim, OSRM, Open-Meteo e Frankfurter (quando você usa mapa, rotas, clima ou câmbio diretamente no navegador).</li>
          </ul>
          <p>As fontes tipográficas (<em>Fraunces</em> e <em>Plus Jakarta Sans</em>) são servidas diretamente pelo próprio domínio <code>rotaplena.com.br</code>, sem enviar seu endereço IP ao Google Fonts.</p>
        </section>

        <section>
          <h2>7. Retenção e exclusão definitiva</h2>
          <p>Você pode excluir qualquer entrada do diário ou depoimento a qualquer momento. Além disso, em <Link href="/minha-conta/">/minha-conta/</Link> → <b>Perfil e LGPD</b> existe o botão <b>Excluir minha conta e dados</b>, que remove permanentemente sua conta e seus registros do banco de dados. Para cancelar a newsletter ou solicitar exclusão de mensagens de e-mail, escreva para <a href="mailto:savio@rotaplena.com.br">savio@rotaplena.com.br</a>.</p>
        </section>

        <section>
          <h2>8. Direitos do titular</h2>
          <p>Nos termos da LGPD, você pode solicitar confirmação e acesso, correção, anonimização, bloqueio ou eliminação quando cabível, informação sobre compartilhamentos, portabilidade e revogação do consentimento pelo e-mail <a href="mailto:savio@rotaplena.com.br">savio@rotaplena.com.br</a>.</p>
        </section>

        <section>
          <h2>9. Crianças e adolescentes</h2>
          <p>O portal não é dirigido a crianças. Relatos ou imagens com menores identificáveis só são publicados com autorização expressa dos responsáveis e podem ser removidos preventivamente.</p>
        </section>

        <section>
          <h2>10. Cookies e referências oficiais</h2>
          <p>O Rota Plena não usa cookies de rastreamento nem publicidade. Consulte também a <Link href="/cookies/">Política de Cookies</Link>, a <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" target="_blank" rel="noreferrer">Lei Geral de Proteção de Dados (LGPD)</a> e os materiais da <a href="https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes" target="_blank" rel="noreferrer">Autoridade Nacional de Proteção de Dados (ANPD)</a>.</p>
        </section>
      </article>
    </PortalPage>
  );
}
