// src/app/technical-sheets/[id]/edit/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import FormSection from "@/components/FormSection";
import SuppliesTable from "@/components/SuppliesTable";
import EmptyState from "@/components/EmptyState";
import { fichasApi, type FichaApi, type InsumoApi } from "@/services/api.service";
import styles from "./EditarFicha.module.css";

export default function EditarFichaPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  // ── Estado de carregamento ────────────────────────────────────
  const [ficha,      setFicha]      = useState<FichaApi | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erroLoad,   setErroLoad]   = useState<string | null>(null);

  // ── Campos do formulário ──────────────────────────────────────
  const [nome,         setNome]         = useState("");
  const [categoria,    setCategoria]    = useState("");
  const [responsaveis, setResponsaveis] = useState("");
  const [insumos,      setInsumos]      = useState<InsumoApi[]>([]);
  const [passos,       setPassos]       = useState<string[]>([]);
  const [rendTotal,    setRendTotal]    = useState("");
  const [rendPorcao,   setRendPorcao]   = useState("");
  const [obs,          setObs]          = useState("");

  // ── Estado de salvamento ──────────────────────────────────────
  const [salvando, setSalvando] = useState(false);
  const [erro,     setErro]     = useState<string | null>(null);

  // ── Carrega dados reais do backend ────────────────────────────
  useEffect(() => {
    if (!id) return;

    fichasApi.buscar(id)
      .then(res => {
        const f = res.data;
        setFicha(f);

        // Preenche os campos com os dados reais
        setNome(f.nomePreparacao ?? "");
        setCategoria(f.categoria ?? "");
        setResponsaveis((f.profissionaisResponsaveis ?? []).join(", "));
        setInsumos(f.insumos ?? []);
        setPassos(f.modoPreparo ?? []);
        setRendTotal(f.rendimentoTotal ?? "");
        setRendPorcao(f.rendimentoPorPorcao ?? "");
        setObs(f.observacoes ?? "");
      })
      .catch(err => setErroLoad(err.message ?? "Erro ao carregar ficha."))
      .finally(() => setCarregando(false));
  }, [id]);

  // ── Passos helpers ────────────────────────────────────────────
  const addPasso = () => setPassos(p => [...p, ""]);
  const setPasso = (i: number, v: string) =>
    setPassos(p => { const n = [...p]; n[i] = v; return n; });
  const remPasso = (i: number) =>
    setPassos(p => p.filter((_, j) => j !== i));

  // ── Salvar no backend ─────────────────────────────────────────
  const salvar = async () => {
    if (!nome.trim()) { setErro("Nome da preparação é obrigatório."); return; }
    if (!id) return;

    setSalvando(true);
    setErro(null);

    try {
      await fichasApi.atualizar(id, {
        nomePreparacao:            nome.trim(),
        categoria:                 categoria.trim() || undefined,
        profissionaisResponsaveis: responsaveis
          ? responsaveis.split(",").map(r => r.trim()).filter(Boolean)
          : [],
        insumos,
        modoPreparo:               passos.filter(p => p.trim()),
        rendimentoTotal:           rendTotal.trim() || undefined,
        rendimentoPorPorcao:       rendPorcao.trim() || undefined,
        observacoes:               obs.trim() || undefined,
      });

      router.push(`/technical-sheets/${id}`);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao salvar alterações.");
    } finally {
      setSalvando(false);
    }
  };

  // ── Loading ───────────────────────────────────────────────────
  if (carregando) {
    return (
      <AppLayout titulo="Editar Ficha">
        <div className={styles.loadingWrap}>
          {[1, 2, 3].map(i => (
            <div key={i} className={`skeleton ${styles.skBlock}`}
              style={{ animationDelay: `${i * 80}ms` }} />
          ))}
        </div>
      </AppLayout>
    );
  }

  // ── Erro de carregamento ──────────────────────────────────────
  if (erroLoad || !ficha) {
    return (
      <AppLayout titulo="Editar Ficha">
        <EmptyState
          icone="⚠️"
          titulo="Ficha não encontrada"
          desc={erroLoad ?? "Esta ficha pode ter sido excluída."}
          acao={
            <button className="btn btn-primary"
              onClick={() => router.push("/technical-sheets")}>
              ← Voltar para fichas
            </button>
          }
        />
      </AppLayout>
    );
  }

  // ── Render ────────────────────────────────────────────────────
  return (
    <AppLayout titulo="Editar Ficha">
      <PageHeader
        titulo={`Editar: ${ficha.nomePreparacao}`}
        sub="Atualize as informações da ficha técnica"
        voltar={`/technical-sheets/${id}`}
        acoes={
          <>
            <button className="btn btn-ghost" onClick={() => router.back()} disabled={salvando}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={salvar} disabled={salvando}>
              {salvando
                ? <><span className={styles.spinner} /> Salvando…</>
                : "✓ Salvar Alterações"
              }
            </button>
          </>
        }
      />

      {/* Banner de erro */}
      {erro && (
        <div className={styles.erroBar}>
          <span>⚠️ {erro}</span>
          <button onClick={() => setErro(null)}>✕</button>
        </div>
      )}

      <div className={styles.stack}>

        {/* Informações básicas */}
        <FormSection titulo="Informações da Preparação">
          <div className={styles.grid2}>
            <div className={`campo ${styles.full}`}>
              <label className="rotulo rotulo-req">Nome da Preparação</label>
              <input
                className={`input ${!nome.trim() && erro ? "err" : ""}`}
                value={nome}
                onChange={e => setNome(e.target.value)}
                placeholder="Nome da preparação"
              />
            </div>
            <div className="campo">
              <label className="rotulo">Categoria</label>
              <input
                className="input"
                value={categoria}
                onChange={e => setCategoria(e.target.value)}
                placeholder="Ex: Prato Principal, Sobremesa…"
              />
            </div>
            <div className="campo">
              <label className="rotulo">Profissionais Responsáveis</label>
              <input
                className="input"
                value={responsaveis}
                onChange={e => setResponsaveis(e.target.value)}
                placeholder="Ex: Danielle Carvalho, Mariana Lopes"
              />
            </div>
            <div className={`campo ${styles.full}`}>
              <label className="rotulo">Observações</label>
              <textarea
                className="textarea"
                rows={3}
                value={obs}
                onChange={e => setObs(e.target.value)}
                placeholder="Alergênicos, temperatura de serviço, conservação…"
              />
            </div>
          </div>
        </FormSection>

        {/* Insumos */}
        <FormSection titulo="Insumos" desc="Edite os ingredientes e quantidades">
          <SuppliesTable insumos={insumos} onChange={setInsumos} />
        </FormSection>

        {/* Modo de preparo */}
        <FormSection
          titulo="Modo de Preparo"
          acoes={
            <button className="btn btn-secondary btn-sm" onClick={addPasso}>
              + Passo
            </button>
          }
        >
          <div className={styles.passos}>
            {passos.length === 0 ? (
              <div className={styles.passosVazio}>
                <span>📋</span>
                <p>Nenhum passo cadastrado.</p>
                <button className="btn btn-secondary btn-sm" onClick={addPasso}>
                  + Adicionar primeiro passo
                </button>
              </div>
            ) : (
              passos.map((p, i) => (
                <div key={i} className={styles.passoRow}>
                  <div className={styles.passoNum}>{i + 1}</div>
                  <textarea
                    className={`textarea ${styles.passoArea}`}
                    rows={2}
                    value={p}
                    onChange={e => setPasso(i, e.target.value)}
                    placeholder={`Descreva o passo ${i + 1}…`}
                  />
                  {passos.length > 1 && (
                    <button
                      className="btn btn-sm btn-danger btn-icon"
                      onClick={() => remPasso(i)}
                      title="Remover passo"
                    >✕</button>
                  )}
                </div>
              ))
            )}
          </div>
        </FormSection>

        {/* Rendimento */}
        <FormSection titulo="Rendimento">
          <div className={styles.grid3}>
            <div className="campo">
              <label className="rotulo">Rendimento Total</label>
              <input
                className="input"
                value={rendTotal}
                onChange={e => setRendTotal(e.target.value)}
                placeholder="Ex: 1.200 g"
              />
            </div>
            <div className="campo">
              <label className="rotulo">Rendimento por Porção</label>
              <input
                className="input"
                value={rendPorcao}
                onChange={e => setRendPorcao(e.target.value)}
                placeholder="Ex: 300 g"
              />
            </div>
          </div>
        </FormSection>

        {/* Ações finais */}
        <div className={styles.acoesFinal}>
          <button className="btn btn-ghost btn-lg"
            onClick={() => router.back()} disabled={salvando}>
            Cancelar
          </button>
          <button className="btn btn-primary btn-lg"
            onClick={salvar} disabled={salvando}>
            {salvando
              ? <><span className={styles.spinner} /> Salvando…</>
              : "✓ Salvar Alterações"
            }
          </button>
        </div>
      </div>
    </AppLayout>
  );
}