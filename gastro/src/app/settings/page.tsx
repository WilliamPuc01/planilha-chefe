// src/app/settings/page.tsx
"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import FormSection from "@/components/FormSection";
import { mockUsuario } from "@/data/mockData";
import styles from "./Settings.module.css";

const ABAS = ["Dados do Perfil", "Segurança", "Preferências", "Plano & Faturamento"];

export default function SettingsPage() {
  const [aba, setAba]     = useState("Dados do Perfil");
  const [nome, setNome]   = useState(mockUsuario.nome);
  const [email, setEmail] = useState(mockUsuario.email);
  const [cargo, setCargo] = useState(mockUsuario.cargo);
  const [salvo, setSalvo] = useState(false);

  const salvar = () => {
    setSalvo(true);
    setTimeout(() => setSalvo(false), 3000);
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
                  <div className={styles.avatarBig}>{mockUsuario.iniciais}</div>
                  <div>
                    <p className={styles.avatarNome}>{mockUsuario.nome}</p>
                    <p className={styles.avatarEmail}>{mockUsuario.email}</p>
                    <div className={styles.avatarBtns}>
                      <button className="btn btn-secondary btn-sm">Alterar foto</button>
                      <button className="btn btn-ghost btn-sm">Remover</button>
                    </div>
                  </div>
                </div>
              </FormSection>

              {/* Dados pessoais */}
              <FormSection titulo="Informações Pessoais">
                <div className={styles.grid2}>
                  <div className="campo">
                    <label className="rotulo">Nome completo</label>
                    <input className="input" value={nome} onChange={e => setNome(e.target.value)} />
                  </div>
                  <div className="campo">
                    <label className="rotulo">E-mail</label>
                    <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                  <div className="campo">
                    <label className="rotulo">Cargo / Função</label>
                    <input className="input" value={cargo} onChange={e => setCargo(e.target.value)} />
                  </div>
                  <div className="campo">
                    <label className="rotulo">Idioma</label>
                    <select className="select" defaultValue="pt-BR">
                      <option value="pt-BR">🇧🇷 Português (Brasil)</option>
                      <option value="en">🇺🇸 English</option>
                      <option value="es">🇪🇸 Español</option>
                    </select>
                  </div>
                </div>
                <div className={styles.saveRow}>
                  {salvo && <span className={styles.savedMsg}>✓ Alterações salvas!</span>}
                  <button className="btn btn-primary" onClick={salvar}>Salvar alterações</button>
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
                  <span className={styles.planoBadge}>✦ Pro</span>
                  <h4 className={styles.planoNome}>Plano Professional</h4>
                  <p className={styles.planoDesc}>
                    Fichas automáticas ilimitadas, exportação em PDF, geração por IA e suporte prioritário.
                  </p>
                </div>
                <div className={styles.planoPreco}>
                  <span className={styles.planoVal}>R$89</span>
                  <span className={styles.planoFreq}>/mês</span>
                </div>
              </div>
              <div className={styles.planoFeats}>
                {["Fichas técnicas ilimitadas","Geração automática por IA","Exportação em PDF","Suporte prioritário","Histórico completo"].map(f => (
                  <div key={f} className={styles.planoFeat}>
                    <span className={styles.planoCheck}>✓</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-secondary" style={{ marginTop: 16 }}>Gerenciar assinatura</button>
            </FormSection>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
