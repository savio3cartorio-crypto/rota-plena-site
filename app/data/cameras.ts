export type CameraCorridor = "serra" | "mar" | "vale";
export type CameraKind = "rodovia" | "praia" | "turistica";
export type CameraOrigin = "oficial" | "publica";

export type PublicCamera = {
  id: string;
  name: string;
  area: string;
  corridor: CameraCorridor;
  kind: CameraKind;
  origin: CameraOrigin;
  sourceLabel: string;
  url: string;
  description: string;
  weatherSpotId: "taubate" | "campos" | "sao-luiz" | "ubatuba";
  emergencyPhone?: string;
  rvTip?: string;
  routeKeywords: string[];
};

export const CAMERAS_CHECKED_AT = "19/12/2026";

export const CORRIDOR_META: Record<CameraCorridor, { label: string; short: string; description: string }> = {
  serra: {
    label: "Subir a Serra",
    short: "Serra",
    description: "Mantiqueira, Campos do Jordão e acessos pela SP-123.",
  },
  mar: {
    label: "Descer para o Mar",
    short: "Mar",
    description: "Tamoios, Oswaldo Cruz, Ubatuba e Paraty antes de pegar a serra.",
  },
  vale: {
    label: "Eixo do Vale",
    short: "Vale",
    description: "Dutra (BR-116), Rio-Santos (BR-101) e rodovias paulistas.",
  },
};

export const KIND_META: Record<CameraKind, string> = {
  rodovia: "Estrada",
  praia: "Praia e mar",
  turistica: "Ponto turístico",
};

export const PUBLIC_CAMERAS: PublicCamera[] = [
  {
    id: "tamoios-sp099",
    name: "Rodovia dos Tamoios (SP-099)",
    area: "São José dos Campos · Caraguatatuba · Serra",
    corridor: "mar",
    kind: "rodovia",
    origin: "oficial",
    sourceLabel: "Concessionária Tamoios",
    url: "https://www.concessionariatamoios.com.br/cameras",
    description: "Imagens oficiais da pista de serra e trechos de planalto para checar neblina, chuva, retenções e fluxo antes de descer para o Litoral Norte.",
    weatherSpotId: "ubatuba",
    emergencyPhone: "0800 545 0000",
    rvTip: "Acompanhe avisos de operação comboio e neblina intensa no trecho de serra antes de sair com trailer ou motorhome.",
    routeKeywords: ["caraguatatuba", "sao sebastiao", "ilhabela", "ubatuba", "sao jose dos campos", "jacarei", "tamoios", "litoral"],
  },
  {
    id: "oswaldo-cruz-sp125",
    name: "Rodovia Oswaldo Cruz (SP-125)",
    area: "Taubaté · São Luiz do Paraitinga · Ubatuba",
    corridor: "mar",
    kind: "rodovia",
    origin: "publica",
    sourceLabel: "Rodovia Oswaldo Cruz (DER-SP)",
    url: "https://www.rodoviaoswaldocruz.com.br/",
    description: "Pontos ao longo da ligação histórica entre Taubaté e Ubatuba, passando por São Luiz do Paraitinga e pelo alto da serra.",
    weatherSpotId: "sao-luiz",
    emergencyPhone: "0800 055 5510",
    rvTip: "Atenção: a descida da serra é muito sinuosa e estreita, com restrições para veículos longos/pesados. Confira sinalização e considere a Tamoios se estiver de motorhome grande ou trailer.",
    routeKeywords: ["ubatuba", "sao luiz do paraitinga", "sao luis do paraitinga", "redencao da serra", "natividade da serra", "oswaldo cruz"],
  },
  {
    id: "ubacam-praias",
    name: "Ubacam — Itamambuca e Praia Grande",
    area: "Ubatuba, SP · Litoral Norte",
    corridor: "mar",
    kind: "praia",
    origin: "publica",
    sourceLabel: "Ubacam",
    url: "https://ubacam.com.br/",
    description: "Transmissão voltada para o mar e a faixa de areia de praias clássicas de Ubatuba — ótimo para avaliar sol, ondulação e movimento antes de descer.",
    weatherSpotId: "ubatuba",
    routeKeywords: ["ubatuba", "itamambuca", "praia grande", "litoral"],
  },
  {
    id: "ubatuba-iate-clube",
    name: "Ubatuba Iate Clube — Baía",
    area: "Ubatuba, SP · Saco da Ribeira",
    corridor: "mar",
    kind: "praia",
    origin: "publica",
    sourceLabel: "Ubatuba Iate Clube",
    url: "https://ubatubaiateclube.com.br/",
    description: "Vista aberta para a baía e condições de vento e céu na região sul de Ubatuba.",
    weatherSpotId: "ubatuba",
    routeKeywords: ["ubatuba", "saco da ribeira", "maranduba", "lagoinha"],
  },
  {
    id: "cameras-tempo-paraty",
    name: "Câmeras do Tempo — Paraty e praias",
    area: "Paraty, RJ · Centro Histórico, Cais e Trindade",
    corridor: "mar",
    kind: "turistica",
    origin: "publica",
    sourceLabel: "Câmeras do Tempo",
    url: "https://www.camerasdotempo.com.br/",
    description: "Portal com webcams de cidades turísticas e litoral — ótimo ponto de partida para conferir tempo e movimento em Paraty e região antes de pegar a serra de Cunha.",
    weatherSpotId: "ubatuba",
    rvTip: "O Centro Histórico de Paraty tem restrição de tráfego e calçamento irregular; planeje estacionamento adequado nos arredores.",
    routeKeywords: ["paraty", "trindade", "cunha", "tarituba", "angra"],
  },
  {
    id: "der-sp-floriano",
    name: "DER-SP · Rodovias estaduais (SP-123 / SP-125)",
    area: "Taubaté · Campos do Jordão · Serra",
    corridor: "serra",
    kind: "rodovia",
    origin: "oficial",
    sourceLabel: "DER-SP Oficial",
    url: "https://www.der.sp.gov.br/der",
    description: "Portal oficial do Departamento de Estradas de Rodagem de São Paulo com acesso às condições de tráfego, câmeras e ocorrências nas estaduais não concedidas.",
    weatherSpotId: "campos",
    emergencyPhone: "0800 055 5510",
    rvTip: "A Floriano Rodrigues Pinheiro (SP-123) tem longas subidas e neblina frequente no fim da tarde. Suba de dia e mantenha freio motor revisado na volta.",
    routeKeywords: ["campos do jordao", "santo antonio do pinhal", "sao bento do sapucai", "monteiro lobato", "tremembe", "pindamonhangaba", "floriano"],
  },
  {
    id: "netcampos-jordao",
    name: "NetCampos — Capivari e pontos de Campos do Jordão",
    area: "Campos do Jordão, SP · Mantiqueira",
    corridor: "serra",
    kind: "turistica",
    origin: "publica",
    sourceLabel: "NetCampos",
    url: "https://www.netcampos.com/",
    description: "Câmeras tradicionais da cidade serrana cobrindo áreas movimentadas como Capivari, portal e vias principais — ideal para sentir movimento e nebulosidade.",
    weatherSpotId: "campos",
    routeKeywords: ["campos do jordao", "capivari", "santo antonio do pinhal", "sao bento do sapucai"],
  },
  {
    id: "windy-mantiqueira",
    name: "Windy Webcams — Campos e Mantiqueira",
    area: "Serra da Mantiqueira, SP / MG",
    corridor: "serra",
    kind: "turistica",
    origin: "publica",
    sourceLabel: "Windy Webcams",
    url: "https://www.windy.com/-Webcams/Brazil/Sao-Paulo/Campos-do-Jordao/",
    description: "Mapa público de webcams panorâmicas da região serrana, ótimo para comparar nuvens, neblina e abertura de céu em altitude.",
    weatherSpotId: "campos",
    routeKeywords: ["campos do jordao", "sao bento do sapucai", "goncalves", "itajuba", "passa quatro", "mantiqueira"],
  },
  {
    id: "clima-ao-vivo-serra",
    name: "Clima ao Vivo — Rede de monitoramento",
    area: "Mantiqueira · Sul de Minas · Vale",
    corridor: "serra",
    kind: "turistica",
    origin: "publica",
    sourceLabel: "Clima ao Vivo",
    url: "https://www.climaaovivo.com.br/",
    description: "Rede aberta de câmeras ao vivo voltadas para o céu e condições meteorológicas em cidades do interior, serra e litoral.",
    weatherSpotId: "campos",
    routeKeywords: ["itajuba", "goncalves", "passa quatro", "pouso alegre", "sao lourenco", "caxambu", "aiuruoca", "mantiqueira"],
  },
  {
    id: "motiva-riosp",
    name: "Motiva RioSP — Dutra (BR-116) e Rio-Santos (BR-101)",
    area: "Vale do Paraíba · SP ↔ RJ · Costa Verde",
    corridor: "vale",
    kind: "rodovia",
    origin: "oficial",
    sourceLabel: "Motiva RioSP (antiga CCR RioSP)",
    url: "https://rodovias.motiva.com.br/riosp/",
    description: "Canal oficial da concessionária que administra a Presidente Dutra e trechos da Rio-Santos, com boletins de tráfego, serviços de apoio e canais de emergência.",
    weatherSpotId: "taubate",
    emergencyPhone: "0800 017 3536",
    routeKeywords: ["taubate", "sao jose dos campos", "pindamonhangaba", "guaratingueta", "aparecida", "lorena", "cruzeiro", "cacapava", "jacarei", "resende", "penedo", "dutra", "paraty"],
  },
  {
    id: "artesp-concedidas",
    name: "ARTESP — Rodovias concedidas de SP",
    area: "Carvalho Pinto (SP-070) · Ayrton Senna · Malha SP",
    corridor: "vale",
    kind: "rodovia",
    origin: "oficial",
    sourceLabel: "ARTESP Oficial",
    url: "https://www.artesp.sp.gov.br/artesp",
    description: "Portal estadual que reúne informações operacionais e links para as concessionárias do corredor Ayrton Senna / Carvalho Pinto e demais estradas paulistas.",
    weatherSpotId: "taubate",
    routeKeywords: ["taubate", "cacapava", "sao jose dos campos", "jacarei", "carvalho pinto", "ayrton senna", "guararema", "sao paulo"],
  },
  {
    id: "rodovias-online-der",
    name: "Rodovias Online — Painel de câmeras DER-SP",
    area: "Câmeras espelhadas · SP-123, SP-125 e estaduais",
    corridor: "vale",
    kind: "rodovia",
    origin: "publica",
    sourceLabel: "Rodovias Online",
    url: "https://www.rodoviasonline.com.br/",
    description: "Alternativa prática de consulta rápida em lista para conferir os quadros de câmeras públicas do DER-SP quando o portal principal estiver lento.",
    weatherSpotId: "taubate",
    emergencyPhone: "0800 055 5510",
    routeKeywords: ["taubate", "sao luiz do paraitinga", "ubatuba", "campos do jordao", "cunha", "guaratingueta"],
  },
];

export const EMERGENCY_LINES: Array<{ name: string; scope: string; phone: string }> = [
  { name: "Concessionária Tamoios", scope: "Rodovia dos Tamoios (SP-099)", phone: "0800 545 0000" },
  { name: "Motiva RioSP", scope: "Dutra (BR-116) e Rio-Santos (BR-101)", phone: "0800 017 3536" },
  { name: "DER-SP", scope: "Oswaldo Cruz, Floriano e estaduais", phone: "0800 055 5510" },
  { name: "Polícia Rodoviária Federal", scope: "Emergência em rodovias federais", phone: "191" },
  { name: "Defesa Civil", scope: "Deslizamentos, chuvas e riscos", phone: "199" },
];

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");

export function findCamerasForRoute(labels: string[], max = 4): PublicCamera[] {
  const haystack = normalize(labels.join(" | "));
  if (!haystack.trim()) return [];
  const scored = PUBLIC_CAMERAS.map((cam) => {
    const score = cam.routeKeywords.reduce((acc, kw) => (haystack.includes(kw) ? acc + 1 : acc), 0);
    return { cam, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || (a.cam.kind === "rodovia" ? -1 : 1));
  return scored.slice(0, max).map((entry) => entry.cam);
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
