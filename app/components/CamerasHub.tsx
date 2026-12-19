"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CAMERAS_CHECKED_AT,
  CORRIDOR_META,
  EMERGENCY_LINES,
  KIND_META,
  PUBLIC_CAMERAS,
  telHref,
  type CameraCorridor,
  type CameraKind,
} from "../data/cameras";
import {
  fetchWeekendWeather,
  getWeekendRainForSpot,
  weatherLabel,
  type SpotWeather,
} from "../lib/weekend-weather";
import { mailto } from "../site-config";

const corridorOptions: Array<{ id: "todos" | CameraCorridor; label: string }> = [
  { id: "todos", label: "Todos os corredores" },
  { id: "serra", label: "Subir a Serra" },
  { id: "mar", label: "Descer para o Mar" },
  { id: "vale", label: "Eixo do Vale" },
];

const kindOptions: Array<{ id: "todos" | CameraKind; label: string }> = [
  { id: "todos", label: "Tudo" },
  { id: "rodovia", label: "Estradas" },
  { id: "praia", label: "Praias e mar" },
  { id: "turistica", label: "Pontos turísticos" },
];

function getWeatherAlert(sw: SpotWeather): string | null {
  if (sw.code === 45 || sw.code === 48) return "Neblina registrada agora";
  if (sw.code >= 95) return "Alerta de trovoadas";
  if (sw.code >= 61 && sw.code <= 82) return "Chuva na região agora";
  const wk = getWeekendRainForSpot(sw);
  if (wk.avg >= 65) return `Risco alto de chuva no fim de semana (${Math.round(wk.avg)}%)`;
  return null;
}

export default function CamerasHub() {
  const [corridor, setCorridor] = useState<"todos" | CameraCorridor>("todos");
  const [kind, setKind] = useState<"todos" | CameraKind>("todos");
  const [spotsById, setSpotsById] = useState<Record<string, SpotWeather>>({});
  const [weatherLoaded, setWeatherLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("corredor");
    if (initial === "serra" || initial === "mar" || initial === "vale") {
      window.setTimeout(() => setCorridor(initial), 0);
    }

    let active = true;
    fetchWeekendWeather()
      .then((res) => {
        if (!active) return;
        const next: Record<string, SpotWeather> = {};
        for (const sw of res.spots) next[sw.spot.id] = sw;
        setSpotsById(next);
        setWeatherLoaded(true);
      })
      .catch(() => {
        if (active) setWeatherLoaded(false);
      });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    return PUBLIC_CAMERAS.filter((cam) => {
      if (corridor !== "todos" && cam.corridor !== corridor) return false;
      if (kind !== "todos" && cam.kind !== kind) return false;
      return true;
    });
  }, [corridor, kind]);

  const corridorSummary = corridor === "todos"
    ? "Estradas, praias e serra do Vale do Paraíba, Mantiqueira, Litoral Norte e Paraty."
    : CORRIDOR_META[corridor].description;

  return (
    <div className="cam-shell">
      <section className="cam-controls" aria-label="Filtros de câmeras públicas">
        <div className="cam-filter-row" role="group" aria-label="Filtrar por corredor">
          {corridorOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={corridor === opt.id ? "active" : ""}
              aria-pressed={corridor === opt.id}
              onClick={() => setCorridor(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="cam-subfilters">
          <div className="cam-kind-pills" role="group" aria-label="Filtrar por tipo">
            {kindOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={kind === opt.id ? "active" : ""}
                aria-pressed={kind === opt.id}
                onClick={() => setKind(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="cam-summary">
            <b>{filtered.length}</b> {filtered.length === 1 ? "fonte" : "fontes"} · {corridorSummary}
          </p>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="cam-empty">
          <strong>Nenhuma câmera nessa combinação de filtros.</strong>
          <p>Limpe o filtro de tipo ou escolha todos os corredores para ver a lista completa.</p>
          <button type="button" className="wk-btn-outline" onClick={() => { setCorridor("todos"); setKind("todos"); }}>
            Mostrar todas as câmeras
          </button>
        </div>
      ) : (
        <section className="cam-grid" aria-label="Lista de câmeras públicas e oficiais">
          {filtered.map((cam) => {
            const sw = spotsById[cam.weatherSpotId];
            const wInfo = sw ? weatherLabel(sw.code) : null;
            const alert = sw ? getWeatherAlert(sw) : null;
            return (
              <article className={`cam-card corridor-${cam.corridor}`} key={cam.id}>
                <header className="cam-card-head">
                  <div className="cam-badges">
                    <span className={`cam-origin ${cam.origin}`}>
                      {cam.origin === "oficial" ? "Fonte oficial" : "Webcam pública"}
                    </span>
                    <span className="cam-kind">{KIND_META[cam.kind]}</span>
                  </div>
                  <small className="cam-corridor-tag">{CORRIDOR_META[cam.corridor].short}</small>
                </header>

                <div className="cam-card-body">
                  <h2>{cam.name}</h2>
                  <p className="cam-area">{cam.area}</p>
                  <p className="cam-desc">{cam.description}</p>

                  {sw && wInfo && (
                    <div className={alert ? "cam-weather alert" : "cam-weather"}>
                      <strong>{wInfo.icon} {sw.temperature}°</strong>
                      <span>
                        {sw.spot.name}: {wInfo.label} · vento {sw.windKmh} km/h
                        {alert && <em> — {alert}</em>}
                      </span>
                    </div>
                  )}

                  {cam.rvTip && (
                    <p className="cam-rv-tip">
                      <b>Dica RV / trailer:</b> {cam.rvTip}
                    </p>
                  )}
                </div>

                <footer className="cam-card-foot">
                  <div className="cam-actions">
                    <a
                      className="cam-btn-primary"
                      href={cam.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir câmera ao vivo ↗
                    </a>
                    {cam.emergencyPhone && (
                      <a className="cam-btn-phone" href={telHref(cam.emergencyPhone)}>
                        Ligar {cam.emergencyPhone}
                      </a>
                    )}
                  </div>
                  <div className="cam-meta-row">
                    <span>{cam.sourceLabel} · conferido em {CAMERAS_CHECKED_AT}</span>
                    <a href={mailto(`Câmera fora do ar: ${cam.name}`)}>Avisar problema</a>
                  </div>
                </footer>
              </article>
            );
          })}
        </section>
      )}

      <section className="cam-emergency" id="emergencia" aria-label="Telefones úteis na estrada">
        <div>
          <p className="eyebrow">EMERGÊNCIA E APOIO NA ESTRADA</p>
          <h2>Telefones para tocar e ligar rápido.</h2>
          <p>Salve ou deixe esta página acessível antes de descer a serra ou viajar de noite. Sem sinal de internet, as chamadas gratuitas 0800 e 191/199 costumam ter prioridade.</p>
        </div>
        <div className="cam-emergency-grid">
          {EMERGENCY_LINES.map((line) => (
            <a key={line.name} href={telHref(line.phone)}>
              <b>{line.phone}</b>
              <span>{line.name}</span>
              <small>{line.scope}</small>
            </a>
          ))}
        </div>
      </section>

      <section className="cam-transparency">
        <div>
          <h3>Por que abrimos direto na fonte oficial?</h3>
          <p>
            A maioria das concessionárias e o DER-SP bloqueiam reprodução embutida e mudam o link interno das câmeras com frequência.
            Abrir direto na página oficial evita telas pretas, respeita os direitos de imagem e deixa o Rota Plena leve no 4G da estrada — sem rastreadores de terceiros.
          </p>
        </div>
        <nav className="cam-next-links" aria-label="Próximos passos">
          <Link href="/fim-de-semana/">Ver clima de 7 dias e caderno →</Link>
          <Link href="/planejar/">Traçar rota com paradas →</Link>
          <Link href="/mapa/">Lugares por onde passei →</Link>
        </nav>
      </section>

      {weatherLoaded && (
        <p className="cam-source-note">
          Clima cruzado em tempo real via <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>. Câmeras e avisos viários podem sofrer instabilidade; confirme sempre pelas placas e canais oficiais antes de dirigir.
        </p>
      )}
    </div>
  );
}
