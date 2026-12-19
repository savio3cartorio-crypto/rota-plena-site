#!/usr/bin/env python3
"""Verifica mensalmente os links da Central de Câmeras (app/data/cameras.ts)."""

from __future__ import annotations

import argparse
import datetime as dt
import os
import pathlib
import re
import ssl
import sys
import time
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CAMERAS_FILE = ROOT / "app" / "data" / "cameras.ts"
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def parse_cameras(ts_text: str) -> list[dict[str, str]]:
    """Extrai id, name e url de PUBLIC_CAMERAS sem dependências externas."""
    match = re.search(r"export const PUBLIC_CAMERAS[^=]*=\s*\[(.*?)\n\];", ts_text, re.S)
    if not match:
        raise RuntimeError("Bloco PUBLIC_CAMERAS não encontrado em app/data/cameras.ts")
    block = match.group(1)
    entries: list[dict[str, str]] = []
    for obj in re.findall(r"\{([^{}]+)\}", block):
        id_m = re.search(r'\bid:\s*"([^"]+)"', obj)
        name_m = re.search(r'\bname:\s*"([^"]+)"', obj)
        url_m = re.search(r'\burl:\s*"([^"]+)"', obj)
        if id_m and name_m and url_m:
            entries.append({"id": id_m.group(1), "name": name_m.group(1), "url": url_m.group(1)})
    if not entries:
        raise RuntimeError("Nenhuma câmera encontrada em PUBLIC_CAMERAS")
    return entries


def probe_url(url: str, timeout: int = 12) -> tuple[str, str, str]:
    """Retorna (status_group, code_label, final_url)."""
    ctx = ssl.create_default_context()
    last_err = ""
    for attempt in range(2):
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": USER_AGENT,
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.5",
            },
            method="GET",
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
                resp.read(2048)
                code = resp.getcode()
                final_url = resp.geturl()
                if 200 <= code < 400:
                    return ("OK", str(code), final_url)
                return ("BROKEN", str(code), final_url)
        except urllib.error.HTTPError as err:
            code = err.code
            final_url = err.geturl() or url
            if code in (403, 406, 429):
                return ("WARN", str(code), final_url)
            if code >= 500 and attempt == 0:
                last_err = str(code)
                time.sleep(2)
                continue
            return ("BROKEN", str(code), final_url)
        except (urllib.error.URLError, TimeoutError, ssl.SSLError, OSError) as err:
            last_err = f"{type(err).__name__}: {getattr(err, 'reason', err)}"
            if attempt == 0:
                time.sleep(2)
                continue
            return ("BROKEN", "ERR", last_err)
    return ("BROKEN", "ERR", last_err)


def build_report(results: list[tuple[dict[str, str], str, str, str]]) -> tuple[str, int, int]:
    now_str = dt.datetime.now(dt.timezone.utc).strftime("%d/%m/%Y %H:%M UTC")
    ok_count = sum(1 for _, st, _, _ in results if st == "OK")
    warn_count = sum(1 for _, st, _, _ in results if st == "WARN")
    broken_count = sum(1 for _, st, _, _ in results if st == "BROKEN")

    lines = [
        f"## Relatório de checagem das câmeras ({now_str})",
        "",
        f"- **OK:** {ok_count}",
        f"- **Aviso (bloqueio de robô 403/406/429 — conferir no navegador):** {warn_count}",
        f"- **Com falha (404/5xx/erro de rede):** {broken_count}",
        "",
        "| Status | Câmera | Código | URL / Detalhe |",
        "| --- | --- | --- | --- |",
    ]
    icon_map = {"OK": "✅ OK", "WARN": "⚠️ Aviso", "BROKEN": "❌ Falha"}
    for cam, st, code, detail in results:
        safe_detail = detail.replace("|", "\\|")
        lines.append(f"| {icon_map[st]} | **{cam['name']}** | `{code}` | {safe_detail} |")

    lines.append("")
    if broken_count or warn_count:
        lines.append(
            "Edite `app/data/cameras.ts` para atualizar ou remover endereços que mudaram, "
            "e atualize `CAMERAS_CHECKED_AT` após conferir."
        )
    else:
        lines.append("Todas as câmeras responderam normalmente neste ciclo.")
    return "\n".join(lines) + "\n", broken_count, warn_count


def main() -> int:
    parser = argparse.ArgumentParser(description="Verifica os links de câmeras públicas do Rota Plena.")
    parser.add_argument("--report", help="Caminho para salvar o relatório em Markdown.")
    parser.add_argument("--fail-on-broken", action="store_true", help="Retorna código 1 se houver falha real.")
    args = parser.parse_args()

    cameras = parse_cameras(CAMERAS_FILE.read_text(encoding="utf-8"))
    results = [(cam, *probe_url(cam["url"])) for cam in cameras]
    report, broken_count, warn_count = build_report(results)

    print(report)
    if args.report:
        pathlib.Path(args.report).write_text(report, encoding="utf-8")

    gh_summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if gh_summary:
        with open(gh_summary, "a", encoding="utf-8") as handle:
            handle.write(report)

    gh_output = os.environ.get("GITHUB_OUTPUT")
    if gh_output:
        with open(gh_output, "a", encoding="utf-8") as handle:
            handle.write(f"broken_count={broken_count}\n")
            handle.write(f"warn_count={warn_count}\n")
            handle.write(f"needs_review={'true' if (broken_count or warn_count) else 'false'}\n")

    if args.fail_on_broken and broken_count > 0:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
