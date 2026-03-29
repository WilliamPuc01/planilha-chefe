// src/app/technical-sheets/new/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import FormSection from "@/components/FormSection";
import SuppliesTable from "@/components/SuppliesTable";
import type { Insumo } from "@/types";
import styles from "./NovaFicha.module.css";

const CATEGORIAS = ["Prato Principal","Sobremesa","Entrada","Acompanhamento","Bebida","Lanche","Café da Manhã"];

function novoInsumo(): Insumo {
  return { id: `i-${Date.now()}`, nome:"", quantidade:"", unidade:"g", custoUnitario:"", custoTotal:"" };
}

export default function NovaFichaPage() {
  const router = useRouter();
  const [erros, setErros] = useState<Record<string,string>>({});
  const [form, setForm] = useState({
    nome: "", categoria: "", responsaveis: "", rendTotal: "", rendPorcao: "", numPorcoes: "", obs: "",
  });
  const [insumos, setInsumos] = useState<Insumo[]>([novoInsumo()]);
  const [passos, setPassos] = useState(["", ""]);

  const set = (k: string, v: string) => {
    setForm(p => ({ ...p, [k]: v }));
    if (erros[k]) setErros(p => ({ ...p, [k]: "" }));
  };

  const addPasso  = () => setPassos(p => [...p, ""]);
  const setPasso  = (i: number, v: string) => setPassos(p => { const n=[...p]; n[i]=v; return n; });
  const remPasso  = (i: number) => setPassos(p => p.filter((_,j) => j!==i));

  const validar = () => {
    const e: Record<string,string> = {};
    if (!form.nome.trim()) e.nome = "Nome da preparação é obrigatório.";
    if (!form.responsaveis.trim()) e.responsaveis = "Responsáveis são obrigatórios.";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const salvar = (publicar: boolean) => {
    if (!validar()) return;
    alert(publicar ? "Ficha salva e finalizada!" : "Rascunho salvo com sucesso!");
    router.push("/technical-sheets");
  };

  return (
    <AppLayout titulo="Nova Ficha Manual">
      <PageHeader
        titulo="Nova Ficha Técnica Manual"
        sub="Preencha todas as informações da ficha de preparação"
        voltar="/technical-sheets"
        acoes={
          <div className={styles.headerAcoes}>
            <button className="btn btn-ghost" onClick={() => router.back()}>Cancelar</button>
            <button className="btn btn-secondary" onClick={() => salvar(false)}>Salvar Rascunho</button>
            <button className="btn btn-primary"   onClick={() => salvar(true)}>✓ Finalizar Ficha</button>
          </div>
        }
      />

      <div className={styles.stack}>
        {/* Informações gerais */}
        <FormSection titulo="Informações da Preparação">
          <div className={styles.grid2}>
            <div className={`campo ${styles.full}`}>
              <label className="rotulo rotulo-req">Nome da Preparação</label>
              <input className={`input ${erros.nome ? "err" : ""}`}
                placeholder="Ex: Risoto de Cogumelos com Trufas"
                value={form.nome} onChange={e => set("nome", e.target.value)} />
              {erros.nome && <span className="erro-campo">{erros.nome}</span>}
            </div>
            <div className="campo">
              <label className="rotulo">Categoria</label>
              <select className="select" value={form.categoria} onChange={e => set("categoria", e.target.value)}>
                <option value="">— Selecione —</option>
                {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="campo">
              <label className="rotulo rotulo-req">Profissionais Responsáveis</label>
              <input className={`input ${erros.responsaveis ? "err" : ""}`}
                placeholder="Ex: Danielle Carvalho, Mariana Lopes"
                value={form.responsaveis} onChange={e => set("responsaveis", e.target.value)} />
              {erros.responsaveis && <span className="erro-campo">{erros.responsaveis}</span>}
            </div>
            <div className={`campo ${styles.full}`}>
              <label className="rotulo">Observações</label>
              <textarea className="textarea" rows={2} placeholder="Alergênicos, temperatura de serviço, conservação…"
                value={form.obs} onChange={e => set("obs", e.target.value)} />
            </div>
          </div>
        </FormSection>

        {/* Insumos */}
        <FormSection
          titulo="Insumos"
          desc="Liste todos os ingredientes e materiais utilizados na preparação"
        >
          <SuppliesTable insumos={insumos} onChange={setInsumos} />
        </FormSection>

        {/* Modo de preparo */}
        <FormSection
          titulo="Modo de Preparo"
          desc="Descreva cada etapa do preparo de forma clara e sequencial"
          acoes={
            <button className="btn btn-secondary btn-sm" onClick={addPasso}>+ Passo</button>
          }
        >
          <div className={styles.passos}>
            {passos.map((p, i) => (
              <div key={i} className={styles.passoRow}>
                <div className={styles.passoNum}>{i + 1}</div>
                <textarea
                  className={`textarea ${styles.passoArea}`}
                  rows={2}
                  placeholder={`Descreva o passo ${i + 1}…`}
                  value={p}
                  onChange={e => setPasso(i, e.target.value)}
                />
                {passos.length > 1 && (
                  <button className="btn btn-sm btn-danger btn-icon" onClick={() => remPasso(i)} title="Remover passo">✕</button>
                )}
              </div>
            ))}
          </div>
        </FormSection>

        {/* Rendimento */}
        <FormSection titulo="Rendimento">
          <div className={styles.grid3}>
            <div className="campo">
              <label className="rotulo">Rendimento Total</label>
              <input className="input" placeholder="Ex: 1.200 g" value={form.rendTotal} onChange={e => set("rendTotal", e.target.value)} />
            </div>
            <div className="campo">
              <label className="rotulo">Rendimento por Porção</label>
              <input className="input" placeholder="Ex: 300 g" value={form.rendPorcao} onChange={e => set("rendPorcao", e.target.value)} />
            </div>
            <div className="campo">
              <label className="rotulo">Número de Porções</label>
              <input className="input" type="number" min="1" placeholder="Ex: 4" value={form.numPorcoes} onChange={e => set("numPorcoes", e.target.value)} />
            </div>
          </div>
        </FormSection>

        {/* Ações finais */}
        <div className={styles.acoesFinal}>
          <button className="btn btn-ghost btn-lg" onClick={() => router.back()}>Cancelar</button>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn btn-secondary btn-lg" onClick={() => salvar(false)}>Salvar Rascunho</button>
            <button className="btn btn-primary btn-lg"   onClick={() => salvar(true)}>✓ Finalizar e Salvar</button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
