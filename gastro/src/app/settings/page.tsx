// src/app/settings/page.tsx
"use client";

import { useState, useEffect } from "react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import FormSection from "@/components/FormSection";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./Settings.module.css";

const ABAS = ["Dados do Perfil", "Segurança", "Preferências", "Plano & Faturamento"];

export default function SettingsPage() {
  const { usuario, atualizarUsuario } = useAuth();

  const [aba,     setAba]     = useState("Dados do Perfil");
  const [nome,    setNome]    = useState("");
  const [email,   setEmail]   = useState("");
  const [cargo,   setCargo]   = useState("");
  const [salvando, setSalvando] = useState(false);
  const [salvo,   setSalvo]   = useState(false);
  const [erro,    setErro]    = useState<string | null>(null);

  // Preenche campos quando o usuário carrega
  useEffect(() => {
    if (usuario) {
      setNome(usuario.nome ?? "");
      setEmail(usuario.email ?? "");
      setCargo(usuario.cargo ?? "");
    }
  }, [usuario]);

  const iniciais = usuario?.nome
    ? usuario.nome.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : "?";

  const salvar = async () => {
    setSalvando(true);
    setErro(null);
    try {
      await atualizarUsuario({ nome: nome.trim(), cargo: cargo.trim() });
      setSalvo(true);
      setTimeout(() => setSalvo(false), 3000);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao salvar alterações.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <AppLayout titulo="Configurações">
      <PageHeader
        titulo="Configurações"
        sub="Gerencie seu perfil e preferências da conta"
      />

      <div className={styles.layout}>
        {/* Abas laterais */}
        <nav className={styles.nav}>
          {ABAS.map(a => (
            <button
              key={a}
              className={`${styles.navItem} ${aba === a ? styles.navAtivo : ""}`}
              onClick={() => setAba(a)}
            >
              {a}
            </button>
          ))}
        </nav>

        {/* Conteúdo */}
        <div className={styles.painel}>
          {aba === "Dados do Perfil" && (
            <div className={styles.stack}>
              {/* Avatar */}
              <FormSection titulo="Foto de Perfil">
                <div className={styles.avatarRow}>
                  <div className={styles.avatarBig}>{iniciais}</div>
                  <div>
                    <p className={styles.avatarNome}>{usuario?.nome}</p>
                    <p className={styles.avatarEmail}>{usuario?.email}</p>
                    <div className={styles.avatarBtns}>
                      <button className="btn btn-secondary btn-sm">Alterar foto</button>
                      <button className="btn btn-ghost btn-sm">Remover</button>
                    </div>
                  </div>
                </div>
              </FormSection>

              {/* Dados pessoais */}
              <FormSection titulo="Informações Pessoais">
                {erro && (
                  <div className={styles.erroBar}>
                    <span>⚠️ {erro}</span>
                    <button onClick={() => setErro(null)}>✕</button>
                  </div>
                )}
                <div className={styles.grid2}>
                  <div className="campo">
                    <label className="rotulo">Nome completo</label>
                    <input
                      className="input"
                      value={nome}
                      onChange={e => setNome(e.target.value)}
                      disabled={salvando}
                    />
                  </div>
                  <div className="campo">
                    <label className="rotulo">E-mail</label>
                    <input
                      className="input"
                      type="email"
                      value={email}
                      disabled
                      title="O e-mail não pode ser alterado"
                      style={{ opacity: 0.6, cursor: "not-allowed" }}
                    />
                  </div>
                  <div className="campo">
                    <label className="rotulo">Cargo / Função</label>
                    <input
                      className="input"
                      value={cargo}
                      onChange={e => setCargo(e.target.value)}
                      disabled={salvando}
                    />
                  </div>
                  <div className="campo">
                    <label className="rotulo">Plano</label>
                    <input
                      className="input"
                      value={usuario?.plano ?? "—"}
                      disabled
                      style={{ opacity: 0.6, cursor: "not-allowed" }}
                    />
                  </div>
                </div>
                <div className={styles.saveRow}>
                  {salvo && <span className={styles.savedMsg}>✓ Alterações salvas!</span>}
                  <button
                    className="btn btn-primary"
                    onClick={salvar}
                    disabled={salvando}
                  >
                    {salvando ? "Salvando…" : "Salvar alterações"}
                  </button>
                </div>
              </FormSection>
            </div>
          )}

          {aba === "Segurança" && (
            <FormSection titulo="Alterar Senha">
              <div className={styles.stack}>
                <div className="campo">
                  <label className="rotulo">Senha atual</label>
                  <input className="input" type="password" placeholder="••••••••" />
                </div>
                <div className="campo">
                  <label className="rotulo">Nova senha</label>
                  <input className="input" type="password" placeholder="Mínimo 8 caracteres" />
                </div>
                <div className="campo">
                  <label className="rotulo">Confirmar nova senha</label>
                  <input className="input" type="password" placeholder="Repita a nova senha" />
                </div>
                <div className={styles.saveRow}>
                  <button className="btn btn-primary">Atualizar senha</button>
                </div>
              </div>
            </FormSection>
          )}

          {aba === "Preferências" && (
            <FormSection titulo="Preferências da Conta">
              <div className={styles.prefList}>
                {[
                  { label: "Notificações por e-mail", desc: "Receba atualizações sobre suas fichas técnicas" },
                  { label: "Modo automático como padrão", desc: "Ao criar nova ficha, abrir geração automática" },
                  { label: "Exportar com marca d'água", desc: "Incluir logo FichaChef nos PDFs exportados" },
                ].map(p => (
                  <div key={p.label} className={styles.prefItem}>
                    <div>
                      <p className={styles.prefLabel}>{p.label}</p>
                      <p className={styles.prefDesc}>{p.desc}</p>
                    </div>
                    <div className={styles.toggle} />
                  </div>
                ))}
              </div>
            </FormSection>
          )}

          {aba === "Plano & Faturamento" && (
            <FormSection titulo="Plano Atual">
              <div className={styles.planoBanner}>
                <div>
                  <span className={styles.planoBadge}>
                    {usuario?.plano === "pro" ? "✦ Pro" : "Gratuito"}
                  </span>
                  <h4 className={styles.planoNome}>
                    {usuario?.plano === "pro" ? "Plano Professional" : "Plano Gratuito"}
                  </h4>
                  <p className={styles.planoDesc}>
                    {usuario?.plano === "pro"
                      ? "Fichas automáticas ilimitadas, exportação em PDF, geração por IA e suporte prioritário."
                      : "Crie fichas técnicas manualmente. Faça upgrade para acessar geração automática por IA."}
                  </p>
                </div>
                {usuario?.plano === "pro" && (
                  <div className={styles.planoPreco}>
                    <span className={styles.planoVal}>R$89</span>
                    <span className={styles.planoFreq}>/mês</span>
                  </div>
                )}
              </div>
              <div className={styles.planoFeats}>
                {["Fichas técnicas ilimitadas","Geração automática por IA","Exportação em PDF","Suporte prioritário","Histórico completo"].map(f => (
                  <div key={f} className={styles.planoFeat}>
                    <span className={styles.planoCheck}>✓</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-secondary" style={{ marginTop: 16 }}>
                {usuario?.plano === "pro" ? "Gerenciar assinatura" : "Fazer upgrade para Pro"}
              </button>
            </FormSection>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
