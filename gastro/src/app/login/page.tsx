// src/app/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./Login.module.css";

export default function LoginPage() {
  const { login } = useAuth();
  const [form,       setForm]       = useState({ email: "", senha: "" });
  const [erro,       setErro]       = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [verSenha,   setVerSenha]   = useState(false);

  const set = (k: string, v: string) => {
    setForm(p => ({ ...p, [k]: v }));
    setErro(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.senha) {
      setErro("Preencha e-mail e senha.");
      return;
    }
    setCarregando(true);
    setErro(null);
    try {
      await login(form.email, form.senha);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao fazer login.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.orb1} /><div className={styles.orb2} />

      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoBox}>✦</div>
          <span className={styles.logoNome}>Ficha<em>Chef</em></span>
        </div>

        <h1 className={styles.titulo}>Bem-vindo de volta</h1>
        <p className={styles.sub}>Entre na sua conta para continuar</p>

        {/* Erro */}
        {erro && (
          <div className={styles.erroBox}>
            <span>⚠️</span> {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="campo">
            <label className="rotulo">E-mail</label>
            <input
              className="input"
              type="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={e => set("email", e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="campo">
            <label className="rotulo">Senha</label>
            <div className={styles.senhaWrap}>
              <input
                className="input"
                type={verSenha ? "text" : "password"}
                placeholder="••••••••"
                value={form.senha}
                onChange={e => set("senha", e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.verSenhaBtn}
                onClick={() => setVerSenha(v => !v)}
                aria-label={verSenha ? "Ocultar senha" : "Ver senha"}
              >
                {verSenha ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`btn btn-primary btn-full btn-lg ${styles.btnEntrar}`}
            disabled={carregando}
          >
            {carregando ? (
              <><span className={styles.spinner} /> Entrando…</>
            ) : "Entrar"}
          </button>
        </form>

        <p className={styles.rodape}>
          Não tem conta?{" "}
          <Link href="/cadastro" className={styles.link}>Criar conta grátis</Link>
        </p>
      </div>
    </div>
  );
}
