"use client";

export type AuthUser = {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    name?: string;
    avatar_url?: string;
  };
};

export type AuthSession = {
  access_token: string;
  refresh_token: string;
  expires_at: number; // unix seconds
  user: AuthUser;
};

export type Profile = {
  id: string;
  display_name: string;
  city: string;
  vehicle: string;
  role: "member" | "admin";
  created_at?: string;
};

export type DiaryEntry = {
  id: string;
  user_id: string;
  title: string;
  location: string;
  trip_date: string | null;
  km: number | null;
  cost_brl: number | null;
  rating: number | null;
  body: string;
  photo_url: string | null;
  created_at: string;
  updated_at: string;
};

export type TestimonialStatus = "pendente" | "aprovado" | "recusado";

export type Testimonial = {
  id: string;
  user_id: string;
  author_name: string;
  city: string;
  vehicle: string;
  destination: string;
  quote: string;
  body: string;
  rating: number | null;
  photo_url: string | null;
  consent_public: boolean;
  status: TestimonialStatus;
  created_at: string;
  updated_at: string;
};

const RAW_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SUPABASE_URL = RAW_URL.trim().replace(/\/+$/, "");
const SUPABASE_ANON_KEY = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();
const SESSION_KEY = "rota-plena-supabase-session-v1";

export const isSupabaseConfigured = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function friendlyError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (lower.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar (verifique caixa de entrada e spam).";
  if (lower.includes("user already registered") || lower.includes("already been registered")) {
    return "Este e-mail já está cadastrado. Tente entrar ou recuperar a senha.";
  }
  if (lower.includes("password should be at least")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (lower.includes("rate limit") || lower.includes("too many requests")) return "Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.";
  if (lower.includes("provider is not enabled")) return "O login com Google ainda não foi ativado neste projeto Supabase.";
  return message || "Não foi possível concluir a operação. Tente novamente.";
}

function readStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (!parsed.access_token || !parsed.refresh_token || !parsed.user?.id) return null;
    return {
      access_token: parsed.access_token,
      refresh_token: parsed.refresh_token,
      expires_at: typeof parsed.expires_at === "number" ? parsed.expires_at : 0,
      user: parsed.user,
    };
  } catch {
    return null;
  }
}

function writeStoredSession(session: AuthSession | null) {
  if (typeof window === "undefined") return;
  try {
    if (!session) window.localStorage.removeItem(SESSION_KEY);
    else window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignora erro de quota
  }
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { msg?: string; error_description?: string; message?: string; error?: string };
    return friendlyError(data.error_description || data.msg || data.message || data.error || `Erro ${response.status}`);
  } catch {
    return friendlyError(`Erro HTTP ${response.status}`);
  }
}

function baseHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_ANON_KEY,
    "Content-Type": "application/json",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function fetchAuthUser(accessToken: string): Promise<AuthUser> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: baseHeaders(accessToken),
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  return (await res.json()) as AuthUser;
}

export function getStoredSession(): AuthSession | null {
  return readStoredSession();
}

export async function consumeOAuthCallback(): Promise<{ session: AuthSession | null; error: string | null }> {
  if (typeof window === "undefined" || !isSupabaseConfigured()) return { session: null, error: null };

  const search = new URLSearchParams(window.location.search);
  const urlErr = search.get("error_description") || search.get("error");
  if (urlErr) {
    window.history.replaceState(null, "", window.location.pathname);
    return { session: null, error: friendlyError(decodeURIComponent(urlErr)) };
  }

  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || !hash.includes("access_token=")) {
    return { session: null, error: null };
  }

  const params = new URLSearchParams(hash);
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");
  const expiresIn = Number(params.get("expires_in") ?? "3600");
  window.history.replaceState(null, "", window.location.pathname);

  if (!accessToken || !refreshToken) {
    return { session: null, error: "Não foi possível validar o retorno do login." };
  }

  try {
    const user = await fetchAuthUser(accessToken);
    const session: AuthSession = {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_at: Math.floor(Date.now() / 1000) + (Number.isFinite(expiresIn) ? expiresIn : 3600),
      user,
    };
    writeStoredSession(session);
    return { session, error: null };
  } catch (err) {
    return { session: null, error: err instanceof Error ? err.message : "Falha ao entrar com Google." };
  }
}

export async function ensureValidSession(): Promise<AuthSession | null> {
  const current = readStoredSession();
  if (!current || !isSupabaseConfigured()) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  if (current.expires_at > nowSec + 60) return current;

  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: baseHeaders(),
      body: JSON.stringify({ refresh_token: current.refresh_token }),
    });
    if (!res.ok) {
      writeStoredSession(null);
      return null;
    }
    const data = (await res.json()) as {
      access_token: string;
      refresh_token: string;
      expires_in: number;
      user?: AuthUser;
    };
    const next: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: nowSec + (data.expires_in || 3600),
      user: data.user ?? current.user,
    };
    writeStoredSession(next);
    return next;
  } catch {
    return current;
  }
}

export async function signInWithPassword(email: string, password: string): Promise<AuthSession> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify({ email: email.trim(), password }),
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  const data = (await res.json()) as {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    user: AuthUser;
  };
  const session: AuthSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
    user: data.user,
  };
  writeStoredSession(session);
  return session;
}

export async function signUpWithPassword(
  email: string,
  password: string,
  fullName: string,
): Promise<{ session: AuthSession | null; needsConfirmation: boolean }> {
  const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/minha-conta/` : "";
  const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify({
      email: email.trim(),
      password,
      data: { full_name: fullName.trim() },
      options: redirectTo ? { emailRedirectTo: redirectTo } : undefined,
    }),
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  const data = (await res.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    user?: AuthUser;
  };
  if (data.access_token && data.refresh_token && data.user) {
    const session: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
      user: data.user,
    };
    writeStoredSession(session);
    return { session, needsConfirmation: false };
  }
  return { session: null, needsConfirmation: true };
}

export async function sendPasswordReset(email: string): Promise<void> {
  const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/minha-conta/` : "";
  const res = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify({ email: email.trim(), ...(redirectTo ? { redirect_to: redirectTo } : {}) }),
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
}

export function startGoogleOAuth(): void {
  if (typeof window === "undefined" || !isSupabaseConfigured()) return;
  const redirectTo = `${window.location.origin}/minha-conta/`;
  const url = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
  window.location.href = url;
}

export async function signOut(): Promise<void> {
  const session = readStoredSession();
  writeStoredSession(null);
  if (session && isSupabaseConfigured()) {
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: "POST",
        headers: baseHeaders(session.access_token),
      });
    } catch {
      // sessão já foi removida localmente
    }
  }
}

async function restRequest<T>(
  path: string,
  options: { method?: string; body?: unknown; token?: string; prefer?: string } = {},
): Promise<T> {
  const headers = baseHeaders(options.token);
  if (options.prefer) headers.Prefer = options.prefer;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

// Profiles
export async function fetchProfile(token: string, userId: string): Promise<Profile | null> {
  const rows = await restRequest<Profile[]>(
    `profiles?id=eq.${encodeURIComponent(userId)}&select=*&limit=1`,
    { token },
  );
  return rows[0] ?? null;
}

export async function updateProfile(
  token: string,
  userId: string,
  patch: Pick<Profile, "display_name" | "city" | "vehicle">,
): Promise<Profile> {
  const rows = await restRequest<Profile[]>(
    `profiles?id=eq.${encodeURIComponent(userId)}`,
    { method: "PATCH", body: patch, token, prefer: "return=representation" },
  );
  return rows[0];
}

// Diary entries (private)
export async function listMyDiary(token: string): Promise<DiaryEntry[]> {
  return restRequest<DiaryEntry[]>(
    "diary_entries?select=*&order=trip_date.desc.nullslast,created_at.desc",
    { token },
  );
}

export async function createDiaryEntry(
  token: string,
  payload: Omit<DiaryEntry, "id" | "created_at" | "updated_at">,
): Promise<DiaryEntry> {
  const rows = await restRequest<DiaryEntry[]>("diary_entries", {
    method: "POST",
    body: payload,
    token,
    prefer: "return=representation",
  });
  return rows[0];
}

export async function deleteDiaryEntry(token: string, id: string): Promise<void> {
  await restRequest<void>(`diary_entries?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

// Testimonials
export async function listPublicTestimonials(): Promise<Testimonial[]> {
  if (!isSupabaseConfigured()) return [];
  return restRequest<Testimonial[]>(
    "testimonials?status=eq.aprovado&consent_public=eq.true&select=id,author_name,city,vehicle,destination,quote,body,rating,photo_url,created_at&order=created_at.desc&limit=50",
  );
}

export async function listMyTestimonials(token: string, userId: string): Promise<Testimonial[]> {
  return restRequest<Testimonial[]>(
    `testimonials?user_id=eq.${encodeURIComponent(userId)}&select=*&order=created_at.desc`,
    { token },
  );
}

export async function createTestimonial(
  token: string,
  payload: Pick<
    Testimonial,
    "user_id" | "author_name" | "city" | "vehicle" | "destination" | "quote" | "body" | "rating" | "consent_public"
  >,
): Promise<Testimonial> {
  const rows = await restRequest<Testimonial[]>("testimonials", {
    method: "POST",
    body: { ...payload, status: "pendente" },
    token,
    prefer: "return=representation",
  });
  return rows[0];
}

export async function deleteTestimonial(token: string, id: string): Promise<void> {
  await restRequest<void>(`testimonials?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

// Admin moderation
export async function listAllTestimonialsAdmin(token: string): Promise<Testimonial[]> {
  return restRequest<Testimonial[]>(
    "testimonials?select=*&order=created_at.desc&limit=100",
    { token },
  );
}

export async function moderateTestimonial(
  token: string,
  id: string,
  status: TestimonialStatus,
): Promise<Testimonial> {
  const rows = await restRequest<Testimonial[]>(
    `testimonials?id=eq.${encodeURIComponent(id)}`,
    { method: "PATCH", body: { status }, token, prefer: "return=representation" },
  );
  return rows[0];
}

// LGPD self-deletion
export async function deleteMyAccount(token: string): Promise<void> {
  await restRequest<void>("rpc/delete_my_account", {
    method: "POST",
    body: {},
    token,
  });
  writeStoredSession(null);
}
