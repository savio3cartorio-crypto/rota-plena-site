"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  consumeOAuthCallback,
  createDiaryEntry,
  createSignedDiaryPhotoUrl,
  createTestimonial,
  deleteDiaryEntry,
  deleteMyAccount,
  deleteNewsletterSubscriberAdmin,
  deleteTestimonial,
  ensureValidSession,
  fetchProfile,
  isSupabaseConfigured,
  listAllTestimonialsAdmin,
  listMyDiary,
  listMyTestimonials,
  listNewsletterSubscribersAdmin,
  listPageViewsAdmin,
  moderateTestimonial,
  sendPasswordReset,
  signInWithPassword,
  signOut,
  signUpWithPassword,
  updateProfile,
  uploadDiaryPhoto,
  uploadTestimonialPhoto,
  type AuthSession,
  type DiaryEntry,
  type NewsletterSubscriber,
  type PageViewRow,
  type Profile,
  type Testimonial,
  type TestimonialStatus,
} from "../lib/supabase";
import { mailto } from "../site-config";

type AuthMode = "entrar" | "cadastrar" | "recuperar";
type MemberTab = "diario" | "depoimentos" | "perfil" | "moderacao";

const statusLabels: Record<TestimonialStatus, string> = {
  pendente: "Aguardando aprovação",
  aprovado: "Publicado",
  recusado: "Não publicado",
};

function formatDateBr(iso: string | null): string {
  if (!iso) return "";
  try {
    const fixed = iso.length === 10 ? `${iso}T12:00:00` : iso;
    return new Date(fixed).toLocaleDateString("pt-BR");
  } catch {
    return iso;
  }
}

export default function MemberArea() {
  const configured = isSupabaseConfigured();
  const [booting, setBooting] = useState(configured);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tab, setTab] = useState<MemberTab>("diario");
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  // Auth form state
  const [authMode, setAuthMode] = useState<AuthMode>("entrar");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  // Data state
  const [diary, setDiary] = useState<DiaryEntry[]>([]);
  const [diaryPhotoUrls, setDiaryPhotoUrls] = useState<Record<string, string>>({});
  const [myTestimonials, setMyTestimonials] = useState<Testimonial[]>([]);
  const [adminTestimonials, setAdminTestimonials] = useState<Testimonial[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [pageViews, setPageViews] = useState<PageViewRow[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Diary form
  const [dTitle, setDTitle] = useState("");
  const [dLocation, setDLocation] = useState("");
  const [dDate, setDDate] = useState("");
  const [dKm, setDKm] = useState("");
  const [dCost, setDCost] = useState("");
  const [dRating, setDRating] = useState<number | null>(5);
  const [dBody, setDBody] = useState("");
  const [dPhotoFile, setDPhotoFile] = useState<File | null>(null);
  const [dBusy, setDBusy] = useState(false);

  // Testimonial form
  const [tName, setTName] = useState("");
  const [tCity, setTCity] = useState("");
  const [tVehicle, setTVehicle] = useState("");
  const [tDest, setTDest] = useState("");
  const [tQuote, setTQuote] = useState("");
  const [tBody, setTBody] = useState("");
  const [tRating, setTRating] = useState<number | null>(5);
  const [tConsent, setTConsent] = useState(false);
  const [tPhotoFile, setTPhotoFile] = useState<File | null>(null);
  const [tBusy, setTBusy] = useState(false);

  // Profile form
  const [pName, setPName] = useState("");
  const [pCity, setPCity] = useState("");
  const [pVehicle, setPVehicle] = useState("");
  const [pBusy, setPBusy] = useState(false);

  const loadMemberData = useCallback(async (activeSession: AuthSession) => {
    setLoadingData(true);
    try {
      const valid = (await ensureValidSession()) ?? activeSession;
      setSession(valid);
      const [prof, entries, mine] = await Promise.all([
        fetchProfile(valid.access_token, valid.user.id),
        listMyDiary(valid.access_token),
        listMyTestimonials(valid.access_token, valid.user.id),
      ]);
      setProfile(prof);
      setDiary(entries);
      setMyTestimonials(mine);
      const defaultName = prof?.display_name || valid.user.user_metadata?.full_name || valid.user.user_metadata?.name || "";
      setPName(defaultName);
      setPCity(prof?.city ?? "");
      setPVehicle(prof?.vehicle ?? "");
      setTName((curr) => curr || defaultName);
      setTCity((curr) => curr || prof?.city || "");
      setTVehicle((curr) => curr || prof?.vehicle || "");
      if (prof?.role === "admin") {
        const [all, subs, views] = await Promise.all([
          listAllTestimonialsAdmin(valid.access_token),
          listNewsletterSubscribersAdmin(valid.access_token).catch(() => []),
          listPageViewsAdmin(valid.access_token, 30).catch(() => []),
        ]);
        setAdminTestimonials(all);
        setSubscribers(subs);
        setPageViews(views);
      } else {
        setAdminTestimonials([]);
        setSubscribers([]);
        setPageViews([]);
      }
      const photoEntries = entries.filter((item) => item.photo_url);
      if (photoEntries.length > 0) {
        const signed = await Promise.all(
          photoEntries.map(async (item) => {
            const url = await createSignedDiaryPhotoUrl(valid.access_token, item.photo_url!);
            return [item.id, url] as const;
          }),
        );
        const urlMap: Record<string, string> = {};
        for (const [id, url] of signed) {
          if (url) urlMap[id] = url;
        }
        setDiaryPhotoUrls(urlMap);
      } else {
        setDiaryPhotoUrls({});
      }
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao carregar seus dados." });
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!configured) return;
    let active = true;
    (async () => {
      const callback = await consumeOAuthCallback();
      if (!active) return;
      if (callback.error) setNotice({ tone: "error", text: callback.error });
      const activeSession = callback.session ?? (await ensureValidSession());
      if (!active) return;
      if (activeSession) {
        setSession(activeSession);
        await loadMemberData(activeSession);
      }
      if (active) setBooting(false);
    })();
    return () => { active = false; };
  }, [configured, loadMemberData]);

  const totalKm = useMemo(
    () => diary.reduce((sum, entry) => sum + (Number(entry.km) || 0), 0),
    [diary],
  );
  const pendingCount = useMemo(
    () => adminTestimonials.filter((t) => t.status === "pendente").length,
    [adminTestimonials],
  );
  const analyticsSummary = useMemo(() => {
    const total = pageViews.reduce((sum, row) => sum + row.views, 0);
    const byPath = new Map<string, number>();
    for (const row of pageViews) {
      byPath.set(row.path, (byPath.get(row.path) ?? 0) + row.views);
    }
    const top = Array.from(byPath.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    return { total, top };
  }, [pageViews]);

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(null);
    setAuthBusy(true);
    try {
      if (authMode === "entrar") {
        const next = await signInWithPassword(authEmail, authPassword);
        setSession(next);
        await loadMemberData(next);
      } else if (authMode === "cadastrar") {
        if (authName.trim().length < 2) throw new Error("Informe como você gostaria de ser chamado.");
        const res = await signUpWithPassword(authEmail, authPassword, authName);
        if (res.session) {
          setSession(res.session);
          await loadMemberData(res.session);
          setNotice({ tone: "ok", text: "Conta criada! Seja bem-vindo ao Rota Plena." });
        } else {
          setNotice({ tone: "ok", text: "Cadastro iniciado! Confirme o link enviado ao seu e-mail para entrar." });
          setAuthMode("entrar");
        }
      } else {
        await sendPasswordReset(authEmail);
        setNotice({ tone: "ok", text: "Enviamos um link de recuperação para o seu e-mail (verifique também o spam)." });
      }
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Não foi possível entrar." });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    setSession(null);
    setProfile(null);
    setDiary([]);
    setDiaryPhotoUrls({});
    setMyTestimonials([]);
    setAdminTestimonials([]);
    setSubscribers([]);
    setPageViews([]);
    setTab("diario");
    setNotice({ tone: "ok", text: "Você saiu da sua conta com segurança." });
  };

  const handleDiarySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session) return;
    if (dTitle.trim().length < 2 || dBody.trim().length < 3) {
      setNotice({ tone: "error", text: "Preencha pelo menos o título e o relato da viagem." });
      return;
    }
    setDBusy(true);
    setNotice(null);
    try {
      const valid = (await ensureValidSession()) ?? session;
      let photoPath: string | null = null;
      if (dPhotoFile) {
        photoPath = await uploadDiaryPhoto(valid.access_token, valid.user.id, dPhotoFile);
      }
      const created = await createDiaryEntry(valid.access_token, {
        user_id: valid.user.id,
        title: dTitle.trim(),
        location: dLocation.trim(),
        trip_date: dDate || null,
        km: dKm ? Math.max(0, Number(dKm)) : null,
        cost_brl: dCost ? Math.max(0, Number(dCost)) : null,
        rating: dRating,
        body: dBody.trim(),
        photo_url: photoPath,
      });
      setDiary((prev) => [created, ...prev]);
      if (photoPath) {
        const signed = await createSignedDiaryPhotoUrl(valid.access_token, photoPath);
        if (signed) setDiaryPhotoUrls((prev) => ({ ...prev, [created.id]: signed }));
      }
      setDTitle("");
      setDLocation("");
      setDDate("");
      setDKm("");
      setDCost("");
      setDRating(5);
      setDBody("");
      setDPhotoFile(null);
      setNotice({ tone: "ok", text: "Entrada salva no seu diário de bordo privado." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao salvar no diário." });
    } finally {
      setDBusy(false);
    }
  };

  const handleDeleteDiary = async (id: string) => {
    if (!session || !window.confirm("Excluir esta entrada do seu diário permanentemente?")) return;
    try {
      const valid = (await ensureValidSession()) ?? session;
      await deleteDiaryEntry(valid.access_token, id);
      setDiary((prev) => prev.filter((item) => item.id !== id));
      setNotice({ tone: "ok", text: "Entrada excluída." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao excluir." });
    }
  };

  const promoteDiaryToTestimonial = (entry: DiaryEntry) => {
    setTDest(entry.location || entry.title);
    setTQuote(entry.title.slice(0, 140));
    setTBody(entry.body.slice(0, 1500));
    setTRating(entry.rating);
    setTab("depoimentos");
    setNotice({ tone: "ok", text: "Texto copiado para o formulário de depoimento. Revise, marque a autorização e envie." });
  };

  const handleTestimonialSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session) return;
    if (!tConsent) {
      setNotice({ tone: "error", text: "Marque a caixa de autorização para enviar seu depoimento." });
      return;
    }
    if (tQuote.trim().length < 10) {
      setNotice({ tone: "error", text: "Escreva uma frase em destaque com pelo menos 10 caracteres." });
      return;
    }
    setTBusy(true);
    setNotice(null);
    try {
      const valid = (await ensureValidSession()) ?? session;
      let photoUrl: string | null = null;
      if (tPhotoFile) {
        photoUrl = await uploadTestimonialPhoto(valid.access_token, valid.user.id, tPhotoFile);
      }
      const created = await createTestimonial(valid.access_token, {
        user_id: valid.user.id,
        author_name: tName.trim() || "Viajante Rota Plena",
        city: tCity.trim(),
        vehicle: tVehicle.trim(),
        destination: tDest.trim(),
        quote: tQuote.trim(),
        body: tBody.trim(),
        rating: tRating,
        consent_public: true,
        photo_url: photoUrl,
      });
      setMyTestimonials((prev) => [created, ...prev]);
      if (profile?.role === "admin") setAdminTestimonials((prev) => [created, ...prev]);
      setTDest("");
      setTQuote("");
      setTBody("");
      setTConsent(false);
      setTPhotoFile(null);
      setNotice({ tone: "ok", text: "Depoimento enviado! Ele fica aguardando aprovação antes de aparecer no mural público." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao enviar depoimento." });
    } finally {
      setTBusy(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!session || !window.confirm("Excluir este depoimento permanentemente?")) return;
    try {
      const valid = (await ensureValidSession()) ?? session;
      await deleteTestimonial(valid.access_token, id);
      setMyTestimonials((prev) => prev.filter((t) => t.id !== id));
      setAdminTestimonials((prev) => prev.filter((t) => t.id !== id));
      setNotice({ tone: "ok", text: "Depoimento removido." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao remover depoimento." });
    }
  };

  const handleModerate = async (id: string, status: TestimonialStatus) => {
    if (!session) return;
    try {
      const valid = (await ensureValidSession()) ?? session;
      const updated = await moderateTestimonial(valid.access_token, id, status);
      setAdminTestimonials((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setMyTestimonials((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setNotice({ tone: "ok", text: `Status atualizado para: ${statusLabels[status]}.` });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao moderar." });
    }
  };

  const handleDeleteSubscriber = async (id: string) => {
    if (!session || !window.confirm("Remover este e-mail da newsletter?")) return;
    try {
      const valid = (await ensureValidSession()) ?? session;
      await deleteNewsletterSubscriberAdmin(valid.access_token, id);
      setSubscribers((prev) => prev.filter((item) => item.id !== id));
      setNotice({ tone: "ok", text: "Inscrito removido." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao remover inscrito." });
    }
  };

  const exportSubscribersCsv = () => {
    const csvRows = [
      "email,nome,origem,data",
      ...subscribers.map((s) => `"${s.email.replaceAll('"', '""')}","${s.name.replaceAll('"', '""')}","${s.source}",${s.created_at}`),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csvRows], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `newsletter-rota-plena-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleProfileSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session) return;
    setPBusy(true);
    setNotice(null);
    try {
      const valid = (await ensureValidSession()) ?? session;
      const updated = await updateProfile(valid.access_token, valid.user.id, {
        display_name: pName.trim(),
        city: pCity.trim(),
        vehicle: pVehicle.trim(),
      });
      setProfile(updated);
      setNotice({ tone: "ok", text: "Perfil atualizado." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao atualizar perfil." });
    } finally {
      setPBusy(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!session) return;
    const confirmed = window.confirm(
      "Tem certeza? Isso apaga definitivamente a sua conta, TODO o seu diário de bordo e todos os seus depoimentos (LGPD).",
    );
    if (!confirmed) return;
    try {
      const valid = (await ensureValidSession()) ?? session;
      await deleteMyAccount(valid.access_token);
      setSession(null);
      setProfile(null);
      setDiary([]);
      setMyTestimonials([]);
      setAdminTestimonials([]);
      setNotice({ tone: "ok", text: "Sua conta e todos os dados foram excluídos permanentemente." });
    } catch (err) {
      setNotice({ tone: "error", text: err instanceof Error ? err.message : "Erro ao excluir conta." });
    }
  };

  if (!configured) {
    return (
      <section className="ma-shell">
        <div className="ma-setup-banner">
          <p className="eyebrow dark">ÁREA DE USUÁRIO PRONTA PARA ATIVAR</p>
          <h2>Diário de bordo na nuvem e mural de depoimentos.</h2>
          <p>A estrutura completa de login por e-mail e senha, diário privado, depoimentos com moderação e exclusão LGPD já está publicada. Para ligar o banco gratuito, basta conectar as 2 chaves públicas do Supabase no GitHub Actions.</p>
          <div className="ma-features-grid">
            <article>
              <span>01</span>
              <h3>Diário de bordo sincronizado</h3>
              <p>Guarde saídas, km, gastos e impressões em privado — acessível no celular e no computador.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Depoimentos com moderação</h3>
              <p>Relatos entram sempre como pendentes e só aparecem em /depoimentos/ após aprovação.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Privacidade e LGPD</h3>
              <p>Consentimento explícito, edição livre e exclusão definitiva da conta e dados em 1 clique.</p>
            </article>
          </div>
          <div className="ma-setup-actions">
            <Link className="wk-btn" href="/fim-de-semana/">Usar caderno local agora →</Link>
            <Link className="wk-btn-outline" href="/depoimentos/">Ver mural de depoimentos</Link>
            <a className="dep-link-secondary" href={mailto("Dúvida sobre a área de membros")}>Enviar relato por e-mail</a>
          </div>
        </div>
      </section>
    );
  }

  if (booting) {
    return (
      <section className="ma-shell">
        <div className="ma-loading">Verificando sua sessão…</div>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="ma-shell">
        {notice && (
          <div className={`ma-notice ${notice.tone}`} role="status">
            <span>{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} aria-label="Fechar aviso">×</button>
          </div>
        )}
        <div className="ma-auth-grid">
          <div className="ma-auth-copy">
            <p className="eyebrow dark">COMUNIDADE GRATUITA</p>
            <h2>Seu diário na estrada, em qualquer aparelho.</h2>
            <p>Entre com seu e-mail e senha para guardar suas viagens em privado e enviar depoimentos que inspiram quem está começando agora.</p>
            <ul>
              <li>✓ Diário de bordo 100% privado (só você lê)</li>
              <li>✓ Depoimentos revisados antes de ir ao ar</li>
              <li>✓ Estrutura preparada para fotos em uma próxima etapa</li>
              <li>✓ Você pode apagar sua conta e dados quando quiser</li>
            </ul>
          </div>
          <div className="ma-auth-card">
            <div className="ma-auth-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={authMode === "entrar"} className={authMode === "entrar" ? "active" : ""} onClick={() => setAuthMode("entrar")}>Entrar</button>
              <button type="button" role="tab" aria-selected={authMode === "cadastrar"} className={authMode === "cadastrar" ? "active" : ""} onClick={() => setAuthMode("cadastrar")}>Criar conta</button>
              <button type="button" role="tab" aria-selected={authMode === "recuperar"} className={authMode === "recuperar" ? "active" : ""} onClick={() => setAuthMode("recuperar")}>Senha</button>
            </div>

            <form className="ma-form" onSubmit={handleAuthSubmit}>
              {authMode === "cadastrar" && (
                <label>
                  <span>Como quer ser chamado</span>
                  <input type="text" required value={authName} onChange={(e) => setAuthName(e.target.value)} placeholder="Ex.: Carlos M." autoComplete="name" />
                </label>
              )}
              <label>
                <span>E-mail</span>
                <input type="email" required value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} placeholder="voce@exemplo.com" autoComplete="email" />
              </label>
              {authMode !== "recuperar" && (
                <label>
                  <span>Senha</span>
                  <input type="password" required minLength={6} value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} placeholder="Mínimo 6 caracteres" autoComplete={authMode === "entrar" ? "current-password" : "new-password"} />
                </label>
              )}
              <button type="submit" className="wk-btn" disabled={authBusy}>
                {authBusy ? "Aguarde…" : authMode === "entrar" ? "Entrar na minha conta" : authMode === "cadastrar" ? "Criar conta gratuita" : "Enviar link de recuperação"}
              </button>
            </form>
            <p className="ma-auth-legal">
              Ao criar conta, você concorda com os <Link href="/termos/">Termos</Link> e a <Link href="/privacidade/">Política de Privacidade (LGPD)</Link>.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ma-shell">
      <header className="ma-welcome">
        <div>
          <p className="eyebrow">MINHA CONTA ROTA PLENA</p>
          <h2>Olá, {profile?.display_name || session.user.email || "viajante"}.</h2>
          <p>
            {diary.length} {diary.length === 1 ? "registro no diário" : "registros no diário"}
            {totalKm > 0 ? ` · ${totalKm.toLocaleString("pt-BR")} km anotados` : ""}
            {profile?.role === "admin" ? " · Moderador ativo" : ""}
          </p>
        </div>
        <div className="ma-welcome-actions">
          <Link className="ma-btn-ghost-light" href="/depoimentos/">Ver mural</Link>
          <button type="button" className="ma-btn-ghost-light" onClick={handleLogout}>Sair</button>
        </div>
      </header>

      {notice && (
        <div className={`ma-notice ${notice.tone}`} role="status">
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Fechar aviso">×</button>
        </div>
      )}

      <div className="ma-tabs" role="tablist" aria-label="Seções da minha conta">
        <button type="button" role="tab" aria-selected={tab === "diario"} className={tab === "diario" ? "active" : ""} onClick={() => setTab("diario")}>
          Meu diário <span>{diary.length}</span>
        </button>
        <button type="button" role="tab" aria-selected={tab === "depoimentos"} className={tab === "depoimentos" ? "active" : ""} onClick={() => setTab("depoimentos")}>
          Depoimentos <span>{myTestimonials.length}</span>
        </button>
        <button type="button" role="tab" aria-selected={tab === "perfil"} className={tab === "perfil" ? "active" : ""} onClick={() => setTab("perfil")}>
          Perfil e LGPD
        </button>
        {profile?.role === "admin" && (
          <button type="button" role="tab" aria-selected={tab === "moderacao"} className={tab === "moderacao" ? "active" : ""} onClick={() => setTab("moderacao")}>
            Moderação <span>{pendingCount}</span>
          </button>
        )}
      </div>

      {loadingData ? (
        <div className="ma-loading">Carregando seus registros…</div>
      ) : (
        <>
          {tab === "diario" && (
            <div className="ma-panel" role="tabpanel">
              <form className="ma-form boxed" onSubmit={handleDiarySubmit}>
                <h3>Nova entrada no diário de bordo</h3>
                <p className="ma-hint">Estes registros e fotos são <strong>privados</strong> (só você enxerga). Imagens são reduzidas automaticamente no aparelho antes do envio.</p>
                <div className="ma-form-2">
                  <label>
                    <span>Título da saída</span>
                    <input type="text" required value={dTitle} onChange={(e) => setDTitle(e.target.value)} placeholder="Ex.: Fim de semana na Pedra do Baú" />
                  </label>
                  <label>
                    <span>Destino / lugar</span>
                    <input type="text" value={dLocation} onChange={(e) => setDLocation(e.target.value)} placeholder="Ex.: São Bento do Sapucaí, SP" />
                  </label>
                </div>
                <div className="ma-form-3">
                  <label>
                    <span>Data</span>
                    <input type="date" value={dDate} onChange={(e) => setDDate(e.target.value)} />
                  </label>
                  <label>
                    <span>Km rodados</span>
                    <input type="number" inputMode="decimal" min="0" step="0.1" value={dKm} onChange={(e) => setDKm(e.target.value)} placeholder="180" />
                  </label>
                  <label>
                    <span>Gasto estimado (R$)</span>
                    <input type="number" inputMode="decimal" min="0" step="0.01" value={dCost} onChange={(e) => setDCost(e.target.value)} placeholder="320" />
                  </label>
                </div>
                <label>
                  <span>Como foi a viagem</span>
                  <textarea rows={4} required value={dBody} onChange={(e) => setDBody(e.target.value)} placeholder="Estrada, clima, onde dormiu, o que faria diferente na próxima…" />
                </label>
                <label className="ma-file-label">
                  <span>Foto opcional (reduzida automaticamente)</span>
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setDPhotoFile(e.target.files?.[0] ?? null)} />
                  {dPhotoFile && <small className="ma-file-chosen">Selecionada: {dPhotoFile.name}</small>}
                </label>
                <div className="wk-rating-row">
                  <span className="wk-rating-label">Avaliação</span>
                  <div className="wk-star-picker" role="group" aria-label="Avaliação de 1 a 5 estrelas">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={dRating !== null && n <= dRating ? "wk-star-btn on" : "wk-star-btn"}
                        aria-label={`${n} de 5 estrelas`}
                        onClick={() => setDRating((curr) => (curr === n ? null : n))}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <button type="submit" className="wk-btn" disabled={dBusy}>
                    {dBusy ? "Salvando…" : "+ Salvar no diário"}
                  </button>
                </div>
              </form>

              {diary.length === 0 ? (
                <p className="wk-empty">Seu diário ainda está em branco. Registre sua primeira saída acima — tudo fica salvo com segurança na nuvem.</p>
              ) : (
                <ul className="ma-entries">
                  {diary.map((entry) => (
                    <li className="ma-entry" key={entry.id}>
                      <header>
                        <div>
                          <small>{[formatDateBr(entry.trip_date), entry.location].filter(Boolean).join(" · ") || "Registro pessoal"}</small>
                          <h4>{entry.title}</h4>
                        </div>
                        {entry.rating && <span className="wk-stars" aria-label={`${entry.rating} estrelas`}>{"★★★★★".slice(0, entry.rating)}</span>}
                      </header>
                      {diaryPhotoUrls[entry.id] && (
                        <img className="ma-entry-photo" src={diaryPhotoUrls[entry.id]} alt={`Foto de ${entry.title}`} loading="lazy" />
                      )}
                      <p>{entry.body}</p>
                      <footer>
                        <div className="ma-entry-stats">
                          {entry.km !== null && <span>{Number(entry.km).toLocaleString("pt-BR")} km</span>}
                          {entry.cost_brl !== null && <span>{Number(entry.cost_brl).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>}
                        </div>
                        <div className="ma-entry-actions">
                          <button type="button" className="ma-text-btn" onClick={() => promoteDiaryToTestimonial(entry)}>
                            Transformar em depoimento →
                          </button>
                          <button type="button" className="ma-danger-link" onClick={() => void handleDeleteDiary(entry.id)}>
                            Excluir
                          </button>
                        </div>
                      </footer>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === "depoimentos" && (
            <div className="ma-panel" role="tabpanel">
              <form className="ma-form boxed" onSubmit={handleTestimonialSubmit}>
                <h3>Enviar depoimento para o mural público</h3>
                <p className="ma-hint">Nada é publicado automaticamente: seu relato entra como <strong>aguardando aprovação</strong> antes de ir para <Link href="/depoimentos/">/depoimentos/</Link>.</p>
                <div className="ma-form-2">
                  <label>
                    <span>Nome público</span>
                    <input type="text" required value={tName} onChange={(e) => setTName(e.target.value)} placeholder="Ex.: Ana & João" />
                  </label>
                  <label>
                    <span>Cidade / UF</span>
                    <input type="text" value={tCity} onChange={(e) => setTCity(e.target.value)} placeholder="Ex.: Taubaté, SP" />
                  </label>
                </div>
                <div className="ma-form-2">
                  <label>
                    <span>Veículo</span>
                    <input type="text" value={tVehicle} onChange={(e) => setTVehicle(e.target.value)} placeholder="Ex.: SUV com barraca / Kombi / Carro" />
                  </label>
                  <label>
                    <span>Destino vivido</span>
                    <input type="text" value={tDest} onChange={(e) => setTDest(e.target.value)} placeholder="Ex.: Serra da Mantiqueira" />
                  </label>
                </div>
                <label>
                  <span>Frase em destaque (curta, até 280 caracteres)</span>
                  <input type="text" required maxLength={280} value={tQuote} onChange={(e) => setTQuote(e.target.value)} placeholder="Ex.: Achávamos que precisava de motorhome caro; dormimos no carro e foi inesquecível." />
                </label>
                <label>
                  <span>História completa (opcional)</span>
                  <textarea rows={3} maxLength={4000} value={tBody} onChange={(e) => setTBody(e.target.value)} placeholder="Conte o que deu certo e uma dica para quem quer tentar…" />
                </label>
                <label className="ma-file-label">
                  <span>Foto opcional da viagem (reduzida automaticamente)</span>
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setTPhotoFile(e.target.files?.[0] ?? null)} />
                  {tPhotoFile && <small className="ma-file-chosen">Selecionada: {tPhotoFile.name}</small>}
                </label>
                <label className="ma-consent">
                  <input type="checkbox" checked={tConsent} onChange={(e) => setTConsent(e.target.checked)} />
                  <span>Autorizo o Rota Plena a publicar este depoimento com o nome público, cidade e veículo informados acima após revisão editorial (LGPD).</span>
                </label>
                <div className="wk-rating-row">
                  <span className="wk-rating-label">Avaliação da experiência</span>
                  <div className="wk-star-picker" role="group" aria-label="Avaliação de 1 a 5 estrelas">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={tRating !== null && n <= tRating ? "wk-star-btn on" : "wk-star-btn"}
                        aria-label={`${n} de 5 estrelas`}
                        onClick={() => setTRating((curr) => (curr === n ? null : n))}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <button type="submit" className="wk-btn" disabled={tBusy}>
                    {tBusy ? "Enviando…" : "Enviar para aprovação"}
                  </button>
                </div>
              </form>

              {myTestimonials.length === 0 ? (
                <p className="wk-empty">Você ainda não enviou nenhum depoimento.</p>
              ) : (
                <ul className="ma-entries">
                  {myTestimonials.map((item) => (
                    <li className="ma-entry" key={item.id}>
                      <header>
                        <div>
                          <span className={`ma-status ${item.status}`}>{statusLabels[item.status]}</span>
                          <h4>“{item.quote}”</h4>
                        </div>
                        <small>{formatDateBr(item.created_at)}</small>
                      </header>
                      {item.body && <p>{item.body}</p>}
                      <footer>
                        <span className="ma-entry-stats">{[item.destination, item.vehicle].filter(Boolean).join(" · ")}</span>
                        <button type="button" className="ma-danger-link" onClick={() => void handleDeleteTestimonial(item.id)}>
                          Excluir
                        </button>
                      </footer>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === "perfil" && (
            <div className="ma-panel" role="tabpanel">
              <form className="ma-form boxed" onSubmit={handleProfileSave}>
                <h3>Seus dados de viajante</h3>
                <div className="ma-form-2">
                  <label>
                    <span>Nome de exibição</span>
                    <input type="text" value={pName} onChange={(e) => setPName(e.target.value)} />
                  </label>
                  <label>
                    <span>Cidade base</span>
                    <input type="text" value={pCity} onChange={(e) => setPCity(e.target.value)} placeholder="Ex.: Taubaté, SP" />
                  </label>
                </div>
                <label>
                  <span>Veículo principal</span>
                  <input type="text" value={pVehicle} onChange={(e) => setPVehicle(e.target.value)} placeholder="Ex.: Carro de passeio, van, camper, motorhome" />
                </label>
                <p className="ma-hint">E-mail da conta: <strong>{session.user.email}</strong></p>
                <button type="submit" className="wk-btn" disabled={pBusy}>
                  {pBusy ? "Salvando…" : "Salvar perfil"}
                </button>
              </form>

              <div className="ma-danger-zone">
                <h3>Privacidade e exclusão (LGPD)</h3>
                <p>Você pode excluir definitivamente sua conta, todas as entradas privadas do diário de bordo e todos os depoimentos enviados a qualquer momento.</p>
                <button type="button" className="ma-btn-danger" onClick={() => void handleDeleteAccount()}>
                  Excluir minha conta e dados
                </button>
              </div>
            </div>
          )}

          {tab === "moderacao" && profile?.role === "admin" && (
            <div className="ma-panel" role="tabpanel">
              <h3>Fila de moderação ({pendingCount} pendente{pendingCount === 1 ? "" : "s"})</h3>
              {adminTestimonials.length === 0 ? (
                <p className="wk-empty">Nenhum depoimento recebido até o momento.</p>
              ) : (
                <ul className="ma-entries">
                  {adminTestimonials.map((item) => (
                    <li className="ma-entry" key={item.id}>
                      <header>
                        <div>
                          <span className={`ma-status ${item.status}`}>{statusLabels[item.status]}</span>
                          <h4>“{item.quote}”</h4>
                          <small>{[item.author_name, item.city, item.vehicle, item.destination, formatDateBr(item.created_at)].filter(Boolean).join(" · ")}</small>
                        </div>
                      </header>
                      {item.photo_url && (
                        <img className="ma-entry-photo" src={item.photo_url} alt={`Foto enviada em ${item.destination || item.author_name}`} loading="lazy" />
                      )}
                      {item.body && <p>{item.body}</p>}
                      <footer>
                        <div className="ma-mod-actions">
                          {item.status !== "aprovado" && (
                            <button type="button" className="wk-btn" onClick={() => void handleModerate(item.id, "aprovado")}>
                              Aprovar
                            </button>
                          )}
                          {item.status !== "recusado" && (
                            <button type="button" className="wk-btn-outline" onClick={() => void handleModerate(item.id, "recusado")}>
                              Recusar
                            </button>
                          )}
                          <button type="button" className="ma-danger-link" onClick={() => void handleDeleteTestimonial(item.id)}>
                            Excluir
                          </button>
                        </div>
                      </footer>
                    </li>
                  ))}
                </ul>
              )}

              <div className="ma-admin-grid">
                <section className="ma-admin-card">
                  <header>
                    <h3>Visitas (últimos 30 dias)</h3>
                    <b>{analyticsSummary.total.toLocaleString("pt-BR")}</b>
                  </header>
                  <p className="ma-hint">Contagem 100% anônima e sem cookies.</p>
                  {analyticsSummary.top.length === 0 ? (
                    <p className="ma-hint">As primeiras visitas aparecerão aqui conforme o público navega.</p>
                  ) : (
                    <ul className="ma-stats-list">
                      {analyticsSummary.top.map(([path, views]) => (
                        <li key={path}>
                          <code>{path}</code>
                          <b>{views.toLocaleString("pt-BR")}</b>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="ma-admin-card">
                  <header>
                    <h3>Newsletter ({subscribers.length})</h3>
                    {subscribers.length > 0 && (
                      <button type="button" className="wk-btn-outline" onClick={exportSubscribersCsv}>
                        Baixar CSV
                      </button>
                    )}
                  </header>
                  {subscribers.length === 0 ? (
                    <p className="ma-hint">Nenhum inscrito ainda. Os cadastros da Home e de /sobre/ chegam aqui.</p>
                  ) : (
                    <ul className="ma-subs-list">
                      {subscribers.slice(0, 12).map((sub) => (
                        <li key={sub.id}>
                          <div>
                            <b>{sub.email}</b>
                            <small>{[sub.name, sub.source, formatDateBr(sub.created_at)].filter(Boolean).join(" · ")}</small>
                          </div>
                          <button type="button" className="ma-danger-link" onClick={() => void handleDeleteSubscriber(sub.id)}>
                            Remover
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
