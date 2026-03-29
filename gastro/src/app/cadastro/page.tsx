// src/app/cadastro/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./Cadastro.module.css";

export default function CadastroPage() {
  const { cadastrar } = useAuth();
  const [form, setForm] = useState({ nome: "", email: "", senha: "", confirmar: "", cargo: "" });
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [verSenha, setVerSenha] = useState(false);

  const set = (k: string, v: string) => {
    setForm(p => ({ ...p, [k]: v }));
    if (erros[k]) setErros(p => ({ ...p, [k]: "" }));
    setErroGeral(null);
  };

  const validar = () => {
    const e: Record<string, string> = {};
    if (!form.nome.trim())           e.nome      = "Nome é obrigatório.";
    if (!form.email.includes("@"))   e.email     = "Informe um e-mail válido.";
    if (form.senha.length < 6)       e.senha     = "Senha deve ter no mínimo 6 caracteres.";
    if (form.senha !== form.confirmar) e.confirmar = "As senhas não coincidem.";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;
    setCarregando(true);
    setErroGeral(null);
    try {
      await cadastrar(form.nome, form.email, form.senha, form.cargo || undefined);
    } catch (err) {
      setErroGeral(err instanceof Error ? err.message : "Erro ao criar conta.");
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

        <h1 className={styles.titulo}>Criar sua conta</h1>
        <p className={styles.sub}>Comece a gerar fichas técnicas gratuitamente</p>

        {erroGeral && (
          <div className={styles.erroBox}><span>⚠️</span> {erroGeral}</div>
        )}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {/* Nome */}
          <div className="campo">
            <label className="rotulo">Nome completo</label>
            <input
              className={`input ${erros.nome ? "err" : ""}`}
              placeholder="Danielle Carvalho"
              value={form.nome}
              onChange={e => set("nome", e.target.value)}
              autoComplete="name"
            />
            {erros.nome && <span className="erro-campo">{erros.nome}</span>}
          </div>

          {/* Email */}
          <div className="campo">
            <label className="rotulo">E-mail</label>
            <input
              className={`input ${erros.email ? "err" : ""}`}
              type="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={e => set("email", e.target.value)}
              autoComplete="email"
            />
            {erros.email && <span className="erro-campo">{erros.email}</span>}
          </div>

          {/* Cargo (opcional) */}
          <div className="campo">
            <label className="rotulo">
              Cargo / Função <span className={styles.opcional}>(opcional)</span>
            </label>
            <input
              className="input"
              placeholder="Ex: Chef Executivo, Nutricionista, Confeiteiro…"
              value={form.cargo}
              onChange={e => set("cargo", e.target.value)}
            />
          </div>

          {/* Senha */}
          <div className="campo">
            <label className="rotulo">Senha</label>
            <div className={styles.senhaWrap}>
              <input
                className={`input ${erros.senha ? "err" : ""}`}
                type={verSenha ? "text" : "password"}
                placeholder="Mínimo 6 caracteres"
                value={form.senha}
                onChange={e => set("senha", e.target.value)}
                autoComplete="new-password"
              />
              <button
                type="button"
                className={styles.verSenhaBtn}
                onClick={() => setVerSenha(v => !v)}
              >
                {verSenha ? "🙈" : "👁"}
              </button>
            </div>
            {erros.senha && <span className="erro-campo">{erros.senha}</span>}
          </div>

          {/* Confirmar senha */}
          <div className="campo">
            <label className="rotulo">Confirmar senha</label>
            <input
              className={`input ${erros.confirmar ? "err" : ""}`}
              type={verSenha ? "text" : "password"}
              placeholder="Repita a senha"
              value={form.confirmar}
              onChange={e => set("confirmar", e.target.value)}
              autoComplete="new-password"
            />
            {erros.confirmar && <span className="erro-campo">{erros.confirmar}</span>}
          </div>

          <button
            type="submit"
            className={`btn btn-primary btn-full btn-lg ${styles.btnCriar}`}
            disabled={carregando}
          >
            {carregando ? (
              <><span className={styles.spinner} /> Criando conta…</>
            ) : "✦ Criar conta grátis"}
          </button>
        </form>

        <p className={styles.rodape}>
          Já tem conta?{" "}
          <Link href="/login" className={styles.link}>Entrar</Link>
        </p>
      </div>
    </div>
  );
}
