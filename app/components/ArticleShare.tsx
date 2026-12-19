"use client";

import { useState } from "react";

export default function ArticleShare({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div className="article-share" aria-label="Compartilhar este artigo">
      <span>Gostou do texto? Compartilhe com quem gosta da estrada.</span>
      <div className="article-share-actions">
        <a className="article-share-btn primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">
          Enviar no WhatsApp
        </a>
        <button type="button" className="article-share-btn" onClick={handleCopy}>
          {copied ? "Link copiado!" : "Copiar link"}
        </button>
      </div>
    </div>
  );
}
