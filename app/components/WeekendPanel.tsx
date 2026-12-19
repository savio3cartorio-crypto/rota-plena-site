"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  computeWeekendVerdict,
  fetchWeekendWeather,
  getWeekendRainForSpot,
  weatherLabel,
  type WeekendWeatherResult,
} from "../lib/weekend-weather";

type WishItem = {
  id: number;
  name: string;
  region: string;
  note: string;
  status: "quero_ir" | "planejado";
};

type TripItem = {
  id: number;
  place: string;
  tripDate: string;
  notes: string;
  rating: number | null;
};

type CheckItem = {
  id: number;
  label: string;
  category: string;
  done: boolean;
};

type NotebookState = {
  wishlist: WishItem[];
  trips: TripItem[];
  checklist: CheckItem[];
};

const STORAGE_KEY = "rota-plena-caderno-v1";
const EMPTY_STATE: NotebookState = { wishlist: [], trips: [], checklist: [] };

type RegionalSuggestion = {
  name: string;
  destinationQuery: string;
  region: string;
  tone: "mountain" | "forest" | "heritage" | "coast";
  tag: string;
  text: string;
};

const REGIONAL_SUGGESTIONS: RegionalSuggestion[] = [
  {
    name: "São Bento do Sapucaí · Pedra do Baú",
    destinationQuery: "São Bento do Sapucaí, SP",
    region: "Serra da Mantiqueira",
    tone: "mountain",
    tag: "Montanha e céu estrelado",
    text: "O monólito que domina o horizonte da Mantiqueira. Nascer do sol na crista, noite fria e céu limpo para quem dorme perto da montanha.",
  },
  {
    name: "Santo Antônio do Pinhal",
    destinationQuery: "Santo Antônio do Pinhal, SP",
    region: "Serra da Mantiqueira",
    tone: "mountain",
    tag: "Serra sem pressa",
    text: "Cidadezinha de serra no caminho de Campos, com mirante, araucárias e aquele ritmo lento que combina com rede e café passado na hora.",
  },
  {
    name: "Monteiro Lobato",
    destinationQuery: "Monteiro Lobato, SP",
    region: "Mantiqueira · Vale do Paraíba",
    tone: "forest",
    tag: "Cachoeira e estrada de terra",
    text: "Terra do Sítio do Picapau Amarelo, estradas de terra, cachoeiras e sítios que recebem barraca e carro-casa no quintal.",
  },
  {
    name: "São Luiz do Paraitinga",
    destinationQuery: "São Luiz do Paraitinga, SP",
    region: "Vale histórico",
    tone: "heritage",
    tag: "História e rio",
    text: "Centro histórico tombado, rio Paraitinga e festas populares. Base boa para explorar o vale e dormir ouvindo o rio.",
  },
  {
    name: "Cunha",
    destinationQuery: "Cunha, SP",
    region: "Serra do Mar · caminho do litoral",
    tone: "heritage",
    tag: "Lavanda e estrada-parque",
    text: "Lavandário, cerâmica e a estrada-parque que desce para Paraty. Ponto de parada clássico entre o vale e o mar.",
  },
  {
    name: "Ubatuba",
    destinationQuery: "Ubatuba, SP",
    region: "Litoral Norte",
    tone: "coast",
    tag: "Mar e mata atlântica",
    text: "Mata atlântica encostando na areia. Praias de todos os humores, trilhas costeiras e noites com som de onda.",
  },
];

const CHECKLIST_CATEGORIES = ["Dormir", "Cozinha", "Equipamento", "Cuidados", "Roupa", "Estrada", "Geral"];

const CHECKLIST_SUGGESTIONS: Array<{ label: string; category: string }> = [
  { label: "Barraca / arrumação de dormir no carro", category: "Dormir" },
  { label: "Colchonete e travesseiro", category: "Dormir" },
  { label: "Cobertor para noite de serra", category: "Dormir" },
  { label: "Fogareiro e gás", category: "Cozinha" },
  { label: "Panela, pratos e talheres", category: "Cozinha" },
  { label: "Café, açúcar e garrafa térmica", category: "Cozinha" },
  { label: "Galão de água cheio", category: "Cozinha" },
  { label: "Lanterna e pilhas / power bank", category: "Equipamento" },
  { label: "Cadeiras e mesinha", category: "Equipamento" },
  { label: "Rede de descanso", category: "Equipamento" },
  { label: "Repelente e protetor solar", category: "Cuidados" },
  { label: "Kit de primeiros socorros", category: "Cuidados" },
  { label: "Roupa de frio e capa de chuva", category: "Roupa" },
  { label: "Documentos e cartão", category: "Estrada" },
  { label: "Calibrar pneus e conferir o estepe", category: "Estrada" },
];

function computeNextId(s: NotebookState): number {
  let maxId = 0;
  for (const item of [...s.wishlist, ...s.trips, ...s.checklist]) {
    if (typeof item.id === "number" && item.id > maxId) maxId = item.id;
  }
  return maxId + 1;
}

function plannerUrl(destination: string): string {
  const params = new URLSearchParams({ origem: "Taubaté, SP", destino: destination });
  return `/planejar/?${params.toString()}`;
}

function formatDayShort(iso: string): { dow: string; date: string; isWeekend: boolean } {
  const d = new Date(`${iso}T12:00:00`);
  const day = d.getDay();
  return {
    dow: d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
    date: d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
    isWeekend: day === 0 || day === 6,
  };
}

function formatFetchedTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WeekendPanel() {
  // Weather state
  const [weather, setWeather] = useState<WeekendWeatherResult | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  // Notebook state (localStorage, hydration-safe)
  const [state, setState] = useState<NotebookState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<"lista" | "diario" | "checklist">("lista");
  const [notice, setNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Form states
  const [wishName, setWishName] = useState("");
  const [wishRegion, setWishRegion] = useState("");
  const [wishError, setWishError] = useState("");

  const [tripPlace, setTripPlace] = useState("");
  const [tripDate, setTripDate] = useState("");
  const [tripNotes, setTripNotes] = useState("");
  const [tripRating, setTripRating] = useState<number | null>(null);
  const [tripError, setTripError] = useState("");

  const [checkLabel, setCheckLabel] = useState("");
  const [checkCategory, setCheckCategory] = useState("Dormir");
  const [checkError, setCheckError] = useState("");

  const loadWeather = (force = false) => {
    setWeatherLoading(true);
    setWeatherError(null);
    fetchWeekendWeather(force)
      .then((res) => { setWeather(res); })
      .catch((err: unknown) => {
        setWeatherError(err instanceof Error ? err.message : "Não foi possível carregar a previsão.");
      })
      .finally(() => { setWeatherLoading(false); });
  };

  useEffect(() => {
    let active = true;
    const weatherTimer = window.setTimeout(() => {
      if (active) loadWeather(false);
    }, 0);
    const storageTimer = window.setTimeout(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<NotebookState>;
          setState({
            wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
            trips: Array.isArray(parsed.trips) ? parsed.trips : [],
            checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
          });
        }
      } catch {
        // mantém estado vazio
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => {
      active = false;
      window.clearTimeout(weatherTimer);
      window.clearTimeout(storageTimer);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignora erro de quota
    }
  }, [state, hydrated]);

  const showNotice = (msg: string) => {
    setNotice(msg);
  };

  const verdict = useMemo(() => (weather ? computeWeekendVerdict(weather.spots) : null), [weather]);
  const doneCount = useMemo(() => state.checklist.filter((c) => c.done).length, [state.checklist]);

  const checklistByCategory = useMemo(() => {
    const groups: Array<{ category: string; items: CheckItem[] }> = [];
    for (const item of state.checklist) {
      let group = groups.find((g) => g.category === item.category);
      if (!group) {
        group = { category: item.category, items: [] };
        groups.push(group);
      }
      group.items.push(item);
    }
    return groups;
  }, [state.checklist]);

  const remainingSuggestions = useMemo(
    () => CHECKLIST_SUGGESTIONS.filter((s) => !state.checklist.some((c) => c.label === s.label)),
    [state.checklist],
  );

  // Actions
  const addSuggestionToWishlist = (s: RegionalSuggestion) => {
    setState((prev) => {
      if (prev.wishlist.some((w) => w.name === s.name)) return prev;
      return {
        ...prev,
        wishlist: [
          ...prev.wishlist,
          { id: computeNextId(prev), name: s.name, region: s.region, note: s.tag, status: "quero_ir" },
        ],
      };
    });
    showNotice(`${s.name} foi salvo em Minha lista (guardado neste navegador).`);
  };

  const handleWishSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = wishName.trim();
    if (!trimmed) {
      setWishError("Escreva o nome do destino para guardar.");
      return;
    }
    setWishError("");
    setState((prev) => ({
      ...prev,
      wishlist: [
        ...prev.wishlist,
        { id: computeNextId(prev), name: trimmed, region: wishRegion.trim(), note: "", status: "quero_ir" },
      ],
    }));
    setWishName("");
    setWishRegion("");
    showNotice("Destino guardado na sua lista.");
  };

  const toggleWishStatus = (id: number) => {
    setState((prev) => ({
      ...prev,
      wishlist: prev.wishlist.map((w) => (w.id === id ? { ...w, status: w.status === "quero_ir" ? "planejado" : "quero_ir" } : w)),
    }));
  };

  const removeWish = (id: number) => {
    setState((prev) => ({ ...prev, wishlist: prev.wishlist.filter((w) => w.id !== id) }));
  };

  const handleTripSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const place = tripPlace.trim();
    if (!place) {
      setTripError("Informe onde foi a saída para registrar.");
      return;
    }
    setTripError("");
    setState((prev) => ({
      ...prev,
      trips: [
        { id: computeNextId(prev), place, tripDate, notes: tripNotes.trim(), rating: tripRating },
        ...prev.trips,
      ],
    }));
    setTripPlace("");
    setTripDate("");
    setTripNotes("");
    setTripRating(null);
    showNotice("Saída registrada no seu diário pessoal.");
  };

  const removeTrip = (id: number) => {
    setState((prev) => ({ ...prev, trips: prev.trips.filter((t) => t.id !== id) }));
  };

  const addCheckItem = (label: string, category: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setState((prev) => {
      if (prev.checklist.some((c) => c.label.toLowerCase() === trimmed.toLowerCase())) return prev;
      return {
        ...prev,
        checklist: [...prev.checklist, { id: computeNextId(prev), label: trimmed, category, done: false }],
      };
    });
  };

  const handleCheckSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = checkLabel.trim();
    if (!trimmed) {
      setCheckError("Escreva o item para adicionar.");
      return;
    }
    setCheckError("");
    addCheckItem(trimmed, checkCategory);
    setCheckLabel("");
  };

  const addAllCheckSuggestions = () => {
    setState((prev) => {
      let id = computeNextId(prev);
      const next = [...prev.checklist];
      for (const s of CHECKLIST_SUGGESTIONS) {
        if (!next.some((c) => c.label === s.label)) {
          next.push({ id: id++, label: s.label, category: s.category, done: false });
        }
      }
      return { ...prev, checklist: next };
    });
    showNotice("Kit básico adicionado ao seu checklist.");
  };

  const toggleCheck = (id: number) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((c) => (c.id === id ? { ...c, done: !c.done } : c)),
    }));
  };

  const removeCheck = (id: number) => {
    setState((prev) => ({ ...prev, checklist: prev.checklist.filter((c) => c.id !== id) }));
  };

  const resetChecklist = () => {
    setState((prev) => ({ ...prev, checklist: prev.checklist.map((c) => ({ ...c, done: false })) }));
    showNotice("Checklist desmarcado, pronto para a próxima saída.");
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `caderno-rota-plena-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2500);
    showNotice("Backup baixado em JSON. Guarde o arquivo onde preferir.");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? "")) as Partial<NotebookState>;
        if (!parsed || typeof parsed !== "object") throw new Error("inválido");
        setState({
          wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
          trips: Array.isArray(parsed.trips) ? parsed.trips : [],
          checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
        });
        showNotice("Backup restaurado neste navegador.");
      } catch {
        showNotice("Não foi possível ler o arquivo de backup. Use um JSON exportado por esta página.");
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file, "utf-8");
  };

  return (
    <div className="wk-shell">
      <nav className="wk-jump print-hide" aria-label="Seções do painel">
        <a href="#clima">Clima ao vivo</a>
        <a href="#sugestoes">Destinos perto</a>
        <a href="#caderno">Caderno pessoal</a>
        <Link href="/cameras/">Câmeras ao vivo</Link>
        <Link href="/planejar/">Planejador de rotas →</Link>
      </nav>

      {notice && (
        <div className="wk-notice print-hide" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Fechar aviso">×</button>
        </div>
      )}

      {/* 1. CLIMA DA ROTA AO VIVO */}
      <section className="rp-section" id="clima">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow dark">CLIMA DA ROTA · TEMPO REAL</p>
            <h2>Vale, serra ou litoral?</h2>
            <p>
              Previsão de 7 dias em quatro microclimas do território do Rota Plena.
              {weather ? ` Atualizado em ${formatFetchedTime(weather.fetchedAt)}.` : ""}
            </p>
          </div>
          <button
            type="button"
            className="wk-btn-outline print-hide"
            onClick={() => loadWeather(true)}
            disabled={weatherLoading}
          >
            {weatherLoading ? "Atualizando…" : "Atualizar previsão"}
          </button>
        </div>

        {weatherError && (
          <div className="wk-empty">
            <strong>Previsão temporariamente indisponível.</strong> {weatherError} Tente atualizar em instantes.
          </div>
        )}

        {verdict && (
          <div className="wk-verdict">
            <small>{verdict.label}</small>
            <h3>{verdict.headline}</h3>
            <p>{verdict.detail}</p>
          </div>
        )}

        {weather && (
          <div className="wk-weather-grid">
            {weather.spots.map((sw) => {
              const info = weatherLabel(sw.code);
              const wk = getWeekendRainForSpot(sw);
              const isBest = verdict?.bestSpot.spot.id === sw.spot.id;
              return (
                <article className={isBest ? "wk-weather-card best" : "wk-weather-card"} key={sw.spot.id}>
                  <header>
                    <div>
                      <p className="wk-region">{sw.spot.region}{isBest ? " · mais firme" : ""}</p>
                      <h3>{sw.spot.name}</h3>
                    </div>
                    <div className="wk-temp">
                      <strong>{sw.temperature}°</strong>
                      <span>{info.icon} {info.label}</span>
                    </div>
                  </header>
                  <p className="wk-facts">
                    <span>Hoje {sw.todayLow}° – {sw.todayHigh}°</span>
                    <span>Umidade {sw.humidity}%</span>
                    <span>Vento {sw.windKmh} km/h</span>
                    <span>Sol {sw.sunrise} – {sw.sunset}</span>
                    <span>Fim de semana: {wk.sab !== null && wk.dom !== null ? `${wk.sab}% / ${wk.dom}%` : `${Math.round(wk.avg)}%`}</span>
                  </p>
                  <ol className="wk-days">
                    {sw.days.map((d) => {
                      const f = formatDayShort(d.date);
                      return (
                        <li key={d.date} className={f.isWeekend ? "is-weekend" : undefined}>
                          <span className="dow">{f.dow}</span>
                          <span className="date">{f.date}</span>
                          <span className="range">{d.min}°/{d.max}°</span>
                          <span className="rain">{d.rain}%</span>
                        </li>
                      );
                    })}
                  </ol>
                  <Link
                    className="wk-cam-link print-hide"
                    href={`/cameras/?corredor=${sw.spot.id === "campos" ? "serra" : sw.spot.id === "taubate" ? "vale" : "mar"}`}
                  >
                    Ver câmeras e estrada →
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        {!weather && !weatherError && (
          <div className="wk-empty">Consultando previsão ao vivo no Open-Meteo…</div>
        )}

        <p className="wk-source">
          Fonte: <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> (dados meteorológicos públicos). Sempre confirme o tempo e as condições da estrada antes de sair.
        </p>
      </section>

      {/* 2. SUGESTÕES REGIONAIS PARA EXPLORAR */}
      <section className="rp-section alt" id="sugestoes">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow dark">PARA EXPLORAR PERTO DE TAUBATÉ</p>
            <h2>Seis paradas para inspirar o próximo fim de semana.</h2>
            <p>Sugestões iniciais da região para você planejar — quando visitadas pelo Rota Plena, elas entram no mapa com data, foto própria e o selo “Eu fui”.</p>
          </div>
          <Link href="/mapa/">Ver lugares já visitados →</Link>
        </div>

        <div className="wk-dest-grid">
          {REGIONAL_SUGGESTIONS.map((d) => {
            const saved = state.wishlist.some((w) => w.name === d.name);
            return (
              <article className={`wk-dest-card tone-${d.tone}`} key={d.name}>
                <div className="wk-dest-banner">
                  <span className="wk-dest-region">{d.region}</span>
                  <span className="wk-dest-tag">{d.tag}</span>
                </div>
                <div className="wk-dest-body">
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                  <div className="wk-dest-actions">
                    <button
                      type="button"
                      className={saved ? "wk-btn-ghost" : "wk-btn"}
                      disabled={saved}
                      onClick={() => addSuggestionToWishlist(d)}
                    >
                      {saved ? "✓ Na sua lista" : "+ Quero ir"}
                    </button>
                    <Link className="wk-dest-route" href={plannerUrl(d.destinationQuery)}>
                      Traçar rota →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. CADERNO PESSOAL (LOCALSTORAGE) */}
      <section className="rp-section" id="caderno">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow dark">SEU CADERNO DE SAÍDA · PRIVADO NO NAVEGADOR</p>
            <h2>Organize lugares, registros e equipamento em um só lugar.</h2>
            <p>Tudo o que você anota aqui fica salvo apenas no seu aparelho — sem cadastro e sem enviar seus dados para servidores.</p>
          </div>
          <div className="wk-backup-actions print-hide">
            <button type="button" className="wk-btn-outline" onClick={exportBackup}>Exportar backup</button>
            <button type="button" className="wk-btn-outline" onClick={() => fileInputRef.current?.click()}>Importar</button>
            <input ref={fileInputRef} type="file" accept="application/json,.json" hidden onChange={handleImportFile} />
          </div>
        </div>

        <div className="wk-tabs print-hide" role="tablist" aria-label="Abas do caderno pessoal">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "lista"}
            className={activeTab === "lista" ? "active" : ""}
            onClick={() => setActiveTab("lista")}
          >
            <em className="wk-tab-full">Minha lista</em><em className="wk-tab-short">Lista</em> <span>{state.wishlist.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "diario"}
            className={activeTab === "diario" ? "active" : ""}
            onClick={() => setActiveTab("diario")}
          >
            <em className="wk-tab-full">Diário de saídas</em><em className="wk-tab-short">Diário</em> <span>{state.trips.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "checklist"}
            className={activeTab === "checklist" ? "active" : ""}
            onClick={() => setActiveTab("checklist")}
          >
            <em className="wk-tab-full">Checklist</em><em className="wk-tab-short">Checklist</em> <span>{doneCount}/{state.checklist.length}</span>
          </button>
        </div>

        {/* ABA: MINHA LISTA */}
        {activeTab === "lista" && (
          <div className="wk-panel" role="tabpanel">
            {state.wishlist.length === 0 ? (
              <p className="wk-empty">Sua lista ainda está vazia. Clique em <strong>“+ Quero ir”</strong> nos destinos acima ou adicione um lugar abaixo.</p>
            ) : (
              <ul className="wk-rows">
                {state.wishlist.map((w) => {
                  const meta = [w.region, w.note].filter(Boolean).join(" · ");
                  return (
                    <li className="wk-row" key={w.id}>
                      <div className="grow">
                        <p className="title">{w.name}</p>
                        {meta && <p className="meta">{meta}</p>}
                      </div>
                      <Link className="wk-row-link" href={plannerUrl(w.name)}>Rota →</Link>
                      <button
                        type="button"
                        className={w.status === "planejado" ? "wk-badge planned" : "wk-badge"}
                        onClick={() => toggleWishStatus(w.id)}
                        aria-label={`Alternar status de ${w.name}`}
                      >
                        {w.status === "planejado" ? "Planejado" : "Quero ir"}
                      </button>
                      <button
                        type="button"
                        className="wk-icon-btn"
                        onClick={() => removeWish(w.id)}
                        aria-label={`Remover ${w.name}`}
                      >
                        ✕
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <form className="wk-form cols" onSubmit={handleWishSubmit}>
              <label>
                <span>Novo destino</span>
                <input
                  type="text"
                  value={wishName}
                  onChange={(e) => setWishName(e.target.value)}
                  placeholder="Ex.: Pico dos Marins"
                  autoComplete="off"
                />
              </label>
              <label>
                <span>Região</span>
                <input
                  type="text"
                  value={wishRegion}
                  onChange={(e) => setWishRegion(e.target.value)}
                  placeholder="Ex.: Mantiqueira"
                  autoComplete="off"
                />
              </label>
              <button type="submit" className="wk-btn">+ Guardar</button>
            </form>
            {wishError && <p className="wk-error" role="alert">{wishError}</p>}
          </div>
        )}

        {/* ABA: DIÁRIO DE SAÍDAS */}
        {activeTab === "diario" && (
          <div className="wk-panel" role="tabpanel">
            {state.trips.length === 0 ? (
              <p className="wk-empty">Nenhuma saída registrada ainda. Depois do seu próximo fim de semana na estrada, anote como foi aqui.</p>
            ) : (
              <ul className="wk-rows">
                {state.trips.map((t) => (
                  <li className="wk-row" key={t.id}>
                    <div className="grow">
                      <p className="title">{t.place}</p>
                      {t.notes && <p className="meta">{t.notes}</p>}
                    </div>
                    {t.rating && (
                      <span className="wk-stars" aria-label={`Avaliação ${t.rating} de 5`}>
                        {"★★★★★".slice(0, t.rating)}
                      </span>
                    )}
                    {t.tripDate && (
                      <span className="wk-date">{new Date(`${t.tripDate}T12:00:00`).toLocaleDateString("pt-BR")}</span>
                    )}
                    <button
                      type="button"
                      className="wk-icon-btn"
                      onClick={() => removeTrip(t.id)}
                      aria-label={`Remover registro de ${t.place}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <form className="wk-form boxed" onSubmit={handleTripSubmit}>
              <div className="wk-form-2">
                <label>
                  <span>Onde foi</span>
                  <input
                    type="text"
                    value={tripPlace}
                    onChange={(e) => setTripPlace(e.target.value)}
                    placeholder="Ex.: Camping em Monteiro Lobato"
                    autoComplete="off"
                  />
                </label>
                <label>
                  <span>Data</span>
                  <input
                    type="date"
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                  />
                </label>
              </div>
              <label>
                <span>Como foi</span>
                <textarea
                  rows={2}
                  value={tripNotes}
                  onChange={(e) => setTripNotes(e.target.value)}
                  placeholder="Noite fria, céu limpo, café ao nascer do sol…"
                />
              </label>
              <div className="wk-rating-row">
                <span className="wk-rating-label">Avaliação</span>
                <div className="wk-star-picker" role="group" aria-label="Avaliação de 1 a 5 estrelas">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={tripRating !== null && n <= tripRating ? "wk-star-btn on" : "wk-star-btn"}
                      aria-label={`${n} de 5 estrelas`}
                      aria-pressed={tripRating === n}
                      onClick={() => setTripRating((curr) => (curr === n ? null : n))}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <button type="submit" className="wk-btn">+ Registrar saída</button>
              </div>
              {tripError && <p className="wk-error" role="alert">{tripError}</p>}
            </form>
          </div>
        )}

        {/* ABA: CHECKLIST DE ACAMPAMENTO */}
        {activeTab === "checklist" && (
          <div className="wk-panel" role="tabpanel">
            <div className="wk-check-toolbar print-hide">
              <div>
                <strong>
                  {state.checklist.length === 0
                    ? "Checklist pronto para montar"
                    : `${doneCount} de ${state.checklist.length} itens prontos${doneCount === state.checklist.length ? " — tudo pronto, boa estrada!" : ""}`}
                </strong>
              </div>
              <div className="wk-check-btns">
                {remainingSuggestions.length > 0 && (
                  <button type="button" className="wk-btn-outline" onClick={addAllCheckSuggestions}>
                    Adicionar kit básico ({remainingSuggestions.length})
                  </button>
                )}
                {state.checklist.length > 0 && (
                  <>
                    <button type="button" className="wk-btn-outline" onClick={() => window.print()}>Imprimir</button>
                    <button type="button" className="wk-btn-outline" onClick={resetChecklist}>Desmarcar tudo</button>
                  </>
                )}
              </div>
            </div>

            {state.checklist.length > 0 && (
              <div
                className="wk-progress"
                role="progressbar"
                aria-valuenow={doneCount}
                aria-valuemin={0}
                aria-valuemax={state.checklist.length}
                aria-label="Progresso do checklist de acampamento"
              >
                <div style={{ width: `${Math.round((doneCount / state.checklist.length) * 100)}%` }} />
              </div>
            )}

            {state.checklist.length === 0 ? (
              <p className="wk-empty">Checklist vazio. Use o botão <strong>“Adicionar kit básico”</strong> ou clique nas sugestões abaixo para começar em segundos.</p>
            ) : (
              checklistByCategory.map((group) => (
                <div className="wk-check-cat" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul className="wk-checks">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <label>
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => toggleCheck(item.id)}
                          />
                          <span className={item.done ? "done" : ""}>{item.label}</span>
                        </label>
                        <button
                          type="button"
                          className="wk-icon-btn print-hide"
                          onClick={() => removeCheck(item.id)}
                          aria-label={`Remover ${item.label}`}
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}

            {remainingSuggestions.length > 0 && (
              <div className="wk-suggestions print-hide">
                <p>Sugestões rápidas para adicionar:</p>
                <div className="wk-chips">
                  {remainingSuggestions.map((s) => (
                    <button
                      type="button"
                      className="wk-chip"
                      key={s.label}
                      onClick={() => addCheckItem(s.label, s.category)}
                    >
                      + {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form className="wk-form cols print-hide" onSubmit={handleCheckSubmit}>
              <label>
                <span>Novo item</span>
                <input
                  type="text"
                  value={checkLabel}
                  onChange={(e) => setCheckLabel(e.target.value)}
                  placeholder="Ex.: Corda para varal"
                  autoComplete="off"
                />
              </label>
              <label>
                <span>Categoria</span>
                <select value={checkCategory} onChange={(e) => setCheckCategory(e.target.value)}>
                  {CHECKLIST_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </label>
              <button type="submit" className="wk-btn">+ Adicionar</button>
            </form>
            {checkError && <p className="wk-error" role="alert">{checkError}</p>}
          </div>
        )}

        <p className="wk-privacy-note print-hide">
          Privacidade: seus dados ficam armazenados somente no navegador deste dispositivo. Use <strong>Exportar backup</strong> se quiser levar a lista ou o diário para outro aparelho.
        </p>
      </section>
    </div>
  );
}
