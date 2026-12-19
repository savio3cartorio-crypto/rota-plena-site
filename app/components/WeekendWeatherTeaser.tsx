"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  computeWeekendVerdict,
  fetchWeekendWeather,
  getWeekendRainForSpot,
  weatherLabel,
  type WeekendWeatherResult,
} from "../lib/weekend-weather";

export default function WeekendWeatherTeaser() {
  const [data, setData] = useState<WeekendWeatherResult | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchWeekendWeather()
      .then((res) => { if (active) setData(res); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const verdict = data ? computeWeekendVerdict(data.spots) : null;

  return (
    <section className="rp-section rp-weekend-teaser">
      <div className="portal-section-head">
        <div>
          <p className="eyebrow dark">PAINEL DE ACAMPAMENTO · CLIMA AO VIVO</p>
          <h2>O céu do próximo fim de semana.</h2>
          <p>Vale, serra ou litoral? Compare Taubaté, Campos do Jordão, São Luiz do Paraitinga e Ubatuba e abra seu caderno de lista, diário e checklist.</p>
        </div>
        <Link className="rp-wt-cta" href="/fim-de-semana/">Abrir Painel de Acampamento →</Link>
      </div>

      {verdict ? (
        <div className="rp-wt-box">
          <div className="rp-wt-verdict">
            <small>{verdict.label}</small>
            <h3>{verdict.headline}</h3>
            <p>{verdict.detail}</p>
          </div>
          <div className="rp-wt-grid">
            {data?.spots.map((sw) => {
              const info = weatherLabel(sw.code);
              const wk = getWeekendRainForSpot(sw);
              const isBest = sw.spot.id === verdict.bestSpot.spot.id;
              return (
                <Link
                  href="/fim-de-semana/#clima"
                  key={sw.spot.id}
                  className={isBest ? "rp-wt-card best" : "rp-wt-card"}
                >
                  <div className="rp-wt-card-top">
                    <span>{sw.spot.region}</span>
                    <b>{info.icon} {sw.temperature}°</b>
                  </div>
                  <strong>{sw.spot.name}</strong>
                  <small>
                    Hoje {sw.todayLow}°/{sw.todayHigh}° · Fim de semana: {wk.sab !== null && wk.dom !== null ? `${wk.sab}% / ${wk.dom}% chuva` : `${Math.round(wk.avg)}% chuva`}
                  </small>
                </Link>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rp-wt-fallback">
          <p>
            {failed
              ? "A previsão ao vivo está indisponível agora, mas você já pode acessar a lista de destinos, o diário pessoal e o checklist de acampamento."
              : "Consultando o céu de Taubaté, Campos do Jordão, São Luiz do Paraitinga e Ubatuba…"}
          </p>
          <Link className="text-link" href="/fim-de-semana/">Abrir Painel de Acampamento →</Link>
        </div>
      )}

      <p className="rp-wt-source">
        Dados meteorológicos ao vivo via <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>. Previsão é referência, não garantia.
      </p>
    </section>
  );
}
