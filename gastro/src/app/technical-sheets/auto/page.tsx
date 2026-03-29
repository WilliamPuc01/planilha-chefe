// src/app/technical-sheets/auto/page.tsx
"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import FormSection from "@/components/FormSection";
import GeneratedPreviewCard from "@/components/GeneratedPreviewCard";
import { gerarFichaAutomaticaApi } from "@/services/automation.service";
import styles from "./AutoFicha.module.css";

const CATEGORIAS = [
  "", "Prato Principal", "Sobremesa", "Entrada",
  "Acompanhamento", "Bebida", "Lanche", "Café da Manhã",
];

export default function AutoFichaPage() {
  const [form,       setForm]       = useState({ nome: "", categoria: "", porcoes: "", obs: "" });
  const [erros,      setErros]      = useState<Record<string, string>>({});
  const [gerando,    setGerando]    = useState(false);
  const [erroGeral,  setErroGeral]  = useState<string | null>(null);
  const [ficha,      setFicha]      = useState<any | null>(null);

  const set = (campo: string, val: string) => {
    setForm(p => ({ ...p, [campo]: val }));
    if (erros[campo]) setErros(p => ({ ...p, [campo]: "" }));
  };

  const validar = () => {
    const e: Record<string, string> = {};
    if (!form.nome.trim()) e.nome = "O nome da preparação é obrigatório.";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const gerar = async () => {
    if (!validar()) return;
    setGerando(true);
    setFicha(null);
    setErroGeral(null);
    try {
      const resultado = await gerarFichaAutomaticaApi({
        nomePreparacao: form.nome,
        categoria:      form.categoria  || undefined,
        numeroPorcoes:  form.porcoes ? Number(form.porcoes) : undefined,
        observacoes:    form.obs        || undefined,
      });
      setFicha(resultado);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro desconhecido.";
      setErroGeral(`Não foi possível gerar a ficha: ${msg}`);
    } finally {
      setGerando(false);
    }
  };

  const limpar = () => {
    setForm({ nome: "", categoria: "", porcoes: "", obs: "" });
    setFicha(null);
    setErros({});
    setErroGeral(null);
  };

  return (
    <AppLayout titulo="Gerar Ficha Automática">
      <PageHeader
        titulo="Gerar Ficha Técnica Automática"
        sub="Informe o nome da preparação e deixe a IA completar a ficha técnica"
        voltar="/dashboard"
        acoes={
          <div className={styles.headerBadge}>
            <span className={styles.iaBadge}>✨ Powered by IA</span>
          </div>
        }
      />

      {/* Como funciona */}
      <div className={styles.howto}>
        {[
          { num: "1", txt: "Informe o nome da preparação" },
          { num: "2", txt: "A IA gera insumos, preparo e rendimento" },
          { num: "3", txt: "Revise e edite a ficha gerada" },
          { num: "4", txt: "Salve e exporte em PDF" },
        ].map(s => (
          <div key={s.num} className={styles.step}>
            <div className={styles.stepNum}>{s.num}</div>
            <span className={styles.stepTxt}>{s.txt}</span>
          </div>
        ))}
      </div>

      {/* Formulário */}
      <FormSection
        titulo="Dados da Preparação"
        desc="Preencha as informações básicas — apenas o nome é obrigatório"
      >
        <div className={styles.formGrid}>
          <div className={`campo ${styles.colFull}`}>
            <label className="rotulo rotulo-req">Nome da Preparação</label>
            <div className={styles.nomeWrap}>
              <input
                className={`input ${erros.nome ? "err" : ""} ${styles.nomeInput}`}
                placeholder="Ex: Risoto de Cogumelos com Trufas, Strogonoff de Frango…"
                value={form.nome}
                onChange={e => set("nome", e.target.value)}
                onKeyDown={e => e.key === "Enter" && gerar()}
              />
              {form.nome && !gerando && <span className={styles.nomeOk}>✓</span>}
            </div>
            {erros.nome && <span className="erro-campo">{erros.nome}</span>}
            <span className={styles.nomeDica}>
              💡 Quanto mais específico o nome, melhor o resultado da IA.
            </span>
          </div>

          <div className="campo">
            <label className="rotulo">Categoria <span className={styles.opcional}>(opcional)</span></label>
            <select className="select" value={form.categoria} onChange={e => set("categoria", e.target.value)}>
              {CATEGORIAS.map(c => (
                <option key={c} value={c}>{c || "— Selecione ou deixe em branco —"}</option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label className="rotulo">Número de Porções <span className={styles.opcional}>(opcional)</span></label>
            <input
              className="input" type="number" min="1" placeholder="Ex: 4"
              value={form.porcoes} onChange={e => set("porcoes", e.target.value)}
            />
          </div>

          <div className={`campo ${styles.colFull}`}>
            <label className="rotulo">Observações <span className={styles.opcional}>(opcional)</span></label>
            <textarea
              className="textarea" rows={3}
              placeholder="Ex: versão vegana, sem glúten, para serviço buffet, alergênicos…"
              value={form.obs} onChange={e => set("obs", e.target.value)}
            />
          </div>
        </div>

        <div className={styles.formAcoes}>
          <button className="btn btn-ghost" onClick={limpar} disabled={gerando}>
            ↺ Limpar
          </button>
          <button
            className={`btn btn-ai btn-lg ${styles.btnGerar}`}
            onClick={gerar}
            disabled={gerando || !form.nome.trim()}
          >
            {gerando
              ? <><span className={styles.spinner} /> Gerando ficha…</>
              : <>✨ Gerar Ficha Técnica</>
            }
          </button>
        </div>
      </FormSection>

      {/* Erro */}
      {erroGeral && (
        <div className={styles.erroCard}>
          <span>⚠️</span>
          <div><strong>Erro ao gerar ficha</strong><p>{erroGeral}</p></div>
          <button onClick={() => setErroGeral(null)}>✕</button>
        </div>
      )}

      {/* Loading */}
      {gerando && (
        <div className={styles.loadingCard}>
          <div className={styles.loadingOrb} />
          <div className={styles.loadingBody}>
            <h4 className={styles.loadingTitulo}>Gerando ficha técnica…</h4>
            <p className={styles.loadingSub}>
              A IA está criando insumos, modo de preparo e rendimento para{" "}
              <strong>"{form.nome}"</strong>.
            </p>
            <div className={styles.loadingSteps}>
              {["Analisando o prato", "Selecionando insumos", "Criando modo de preparo", "Calculando rendimento"].map((s, i) => (
                <div key={s} className={styles.loadingStep} style={{ animationDelay: `${i * 350}ms` }}>
                  <div className={styles.loadingStepDot} />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Resultado — GeneratedPreviewCard cuida de editar, salvar e PDF */}
      {ficha && !gerando && (
        <div className={styles.resultSection}>
          <div className={styles.resultHeader}>
            <div className={styles.resultIcon}>🎉</div>
            <div>
              <h3 className={styles.resultTitulo}>Ficha gerada com sucesso!</h3>
              <p className={styles.resultSub}>
                Revise, edite se necessário, salve no banco e exporte em PDF.
              </p>
            </div>
          </div>
          <GeneratedPreviewCard ficha={ficha} />
        </div>
      )}
    </AppLayout>
  );
}
