// src/contexts/AuthContext.tsx
"use client";

import {
  createContext, useContext, useState,
  useEffect, useCallback, type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────

interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo: string;
  plano: string;
}

interface AuthContextValue {
  usuario:          Usuario | null;
  token:            string | null;
  carregando:       boolean;
  logado:           boolean;
  login:            (email: string, senha: string) => Promise<void>;
  cadastrar:        (nome: string, email: string, senha: string, cargo?: string) => Promise<void>;
  logout:           () => void;
  atualizarUsuario: (dados: Partial<Pick<Usuario, "nome" | "cargo">>) => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

const API       = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
const TOKEN_KEY = "@fichachef:token";
const USER_KEY  = "@fichachef:usuario";

// ─── Provider ─────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [usuario,    setUsuario]    = useState<Usuario | null>(null);
  const [token,      setToken]      = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  // Restaura sessão do localStorage ao montar
  useEffect(() => {
    try {
      const t = localStorage.getItem(TOKEN_KEY);
      const u = localStorage.getItem(USER_KEY);
      if (t && u) {
        setToken(t);
        setUsuario(JSON.parse(u));
      }
    } catch {
      // ignorar erros de parse
    } finally {
      setCarregando(false);
    }
  }, []);

  // ─── Login ──────────────────────────────────────────────────

  const login = useCallback(async (email: string, senha: string) => {
    const res = await fetch(`${API}/auth/login`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ email, senha }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message ?? "E-mail ou senha incorretos.");
    }

    const data = await res.json();
    salvarSessao(data.token, data.usuario);
    router.push("/dashboard");
  }, [router]);

  // ─── Cadastro ───────────────────────────────────────────────

  const cadastrar = useCallback(async (
    nome: string, email: string, senha: string, cargo?: string,
  ) => {
    const res = await fetch(`${API}/auth/register`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ nome, email, senha, cargo }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message ?? "Erro ao criar conta.");
    }

    const data = await res.json();
    salvarSessao(data.token, data.usuario);
    router.push("/dashboard");
  }, [router]);

  // ─── Logout ─────────────────────────────────────────────────

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUsuario(null);
    router.push("/login");
  }, [router]);

  // ─── Atualizar perfil ────────────────────────────────────────

  const atualizarUsuario = useCallback(async (
    dados: Partial<Pick<Usuario, "nome" | "cargo">>,
  ) => {
    const t = localStorage.getItem(TOKEN_KEY);
    const res = await fetch(`${API}/auth/me`, {
      method:  "PATCH",
      headers: {
        "Content-Type":  "application/json",
        Authorization:   `Bearer ${t}`,
      },
      body: JSON.stringify(dados),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message ?? "Erro ao atualizar perfil.");
    }

    const data = await res.json();
    const u: Usuario = data.usuario;
    localStorage.setItem(USER_KEY, JSON.stringify(u));
    setUsuario(u);
  }, []);

  // ─── Helper ─────────────────────────────────────────────────

  const salvarSessao = (t: string, u: Usuario) => {
    localStorage.setItem(TOKEN_KEY, t);
    localStorage.setItem(USER_KEY, JSON.stringify(u));
    setToken(t);
    setUsuario(u);
  };

  return (
    <AuthContext.Provider value={{
      usuario, token, carregando,
      logado: !!usuario,
      login, cadastrar, logout, atualizarUsuario,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}
