// src/services/api.service.ts
import type { InsumoItem } from "@/components/SuppliesTable";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("@fichachef:token");
}

// ─── Fetch autenticado ─────────────────────────────────────────

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = Array.isArray(err.message)
      ? err.message.join(", ")
      : err.message ?? `Erro ${res.status}`;
    throw new Error(msg);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// ─── Tipos ─────────────────────────────────────────────────────

// Re-exporta InsumoItem como InsumoApi para compatibilidade
export type { InsumoItem };
export type InsumoApi = InsumoItem;

export interface FichaApi {
  _id:                      string;
  nomePreparacao:            string;
  categoria:                 string;
  profissionaisResponsaveis: string[];
  insumos:                   InsumoItem[];
  modoPreparo:               string[];
  rendimentoTotal:           string;
  rendimentoPorPorcao:       string;
  observacoes:               string;
  status:                    string;
  tipo:                      string;
  createdAt:                 string;
  updatedAt:                 string;
}

export interface SalvarFichaPayload {
  nomePreparacao?:            string;
  categoria?:                 string;
  profissionaisResponsaveis?: string[];
  insumos?:                   InsumoItem[];
  modoPreparo?:               string[];
  rendimentoTotal?:           string;
  rendimentoPorPorcao?:       string;
  observacoes?:               string;
  status?:                    string;
  tipo?:                      string;
}

// ─── API de fichas ─────────────────────────────────────────────

export const fichasApi = {
  listar: () =>
    apiFetch<{ data: FichaApi[] }>("/technical-sheets"),

  buscar: (id: string) =>
    apiFetch<{ data: FichaApi }>(`/technical-sheets/${id}`),

  salvar: (payload: SalvarFichaPayload) =>
    apiFetch<{ data: FichaApi }>("/technical-sheets", {
      method: "POST",
      body:   JSON.stringify(payload),
    }),

  atualizar: (id: string, payload: Partial<SalvarFichaPayload>) =>
    apiFetch<{ data: FichaApi }>(`/technical-sheets/${id}`, {
      method: "PATCH",
      body:   JSON.stringify(payload),
    }),

  excluir: (id: string) =>
    apiFetch<void>(`/technical-sheets/${id}`, { method: "DELETE" }),
};