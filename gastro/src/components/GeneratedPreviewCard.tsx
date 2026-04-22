// src/components/GeneratedPreviewCard.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SuppliesTable from "./SuppliesTable";
import { fichasApi, type SalvarFichaPayload, type InsumoApi } from "@/services/api.service";
import styles from "./GeneratedPreviewCard.module.css";

// Aceita tanto o formato da API (nomePreparacao) quanto o formato legado (nome)
interface FichaInput {
  nomePreparacao?:          string;
  nome?:                    string;
  categoria?:               string;
  profissionaisResponsaveis?: string[];
  responsaveis?:            string;
  insumos?:                 any[];
  modoPreparo?:             string[];
  rendimentoTotal?:         string;
  rendimentoPorPorcao?:     string;
  rendimentoPorcao?:        string;
  numeroPorcoes?:           string | number;
  observacoes?:             string;
  status?:                  string;
  tipo?:                    string;
}

interface Props {
  ficha: FichaInput;
  onEditar?: () => void;
  onSalvar?: () => void;
}

export default function GeneratedPreviewCard({ ficha: fichaInicial }: Props) {
  const router = useRouter();

  // ── Estado ────────────────────────────────────────────────────
  const [modoEdicao,  setModoEdicao]  = useState(false);
  const [salvando,    setSalvando]    = useState(false);
  const [baixandoPdf, setBaixandoPdf] = useState(false);
  const [salvo,       setSalvo]       = useState(false);
  const [fichaId,     setFichaId]     = useState<string | null>(null);
  const [erro,        setErro]        = useState<string | null>(null);

  // Campos editáveis
  const [nome,         setNome]         = useState(fichaInicial.nomePreparacao  ?? fichaInicial.nome ?? "");
  const [categoria,    setCategoria]    = useState(fichaInicial.categoria       ?? "");
  const [responsaveis, setResponsaveis] = useState(
    Array.isArray(fichaInicial.profissionaisResponsaveis)
      ? fichaInicial.profissionaisResponsaveis.join(", ")
      : (fichaInicial.responsaveis ?? "")
  );
  const [insumos, setInsumos] = useState<InsumoApi[]>(
    (fichaInicial.insumos ?? []).map((i: any) => ({
      nome:          i.nome          ?? "",
      quantidade:    i.quantidade    ?? 0,
      unidade:       i.unidade       ?? "g",
      observacao:    i.observacao    ?? "",
      custoUnitario: i.custoUnitario ?? 0,
      custoTotal:    i.custoTotal    ?? 0,
    }))
  );
  const [passos,        setPassos]        = useState<string[]>(fichaInicial.modoPreparo    ?? []);
  const [rendTotal,     setRendTotal]     = useState(fichaInicial.rendimentoTotal           ?? fichaInicial.rendimentoTotal  ?? "");
  const [rendPorcao,    setRendPorcao]    = useState(fichaInicial.rendimentoPorPorcao       ?? fichaInicial.rendimentoPorcao ?? "");
  const [numPorcoes,    setNumPorcoes]    = useState(String(fichaInicial.numeroPorcoes      ?? ""));
  const [observacoes,   setObservacoes]   = useState(fichaInicial.observacoes               ?? "");

  // ── Salvar no banco ───────────────────────────────────────────

  const salvar = async () => {
    setSalvando(true);
    setErro(null);
    try {
      const payload: SalvarFichaPayload = {
        nomePreparacao:           nome,
        categoria,
        profissionaisResponsaveis: responsaveis
          ? responsaveis.split(",").map(r => r.trim()).filter(Boolean)
          : [],
        insumos,
        modoPreparo:      passos,
        rendimentoTotal:  rendTotal,
        rendimentoPorPorcao: rendPorcao,
        observacoes,
        status: "rascunho",
        tipo:   "automatica",
      };

      // Se já foi salvo antes, atualiza; caso contrário, cria
      let id = fichaId;
      if (id) {
        await fichasApi.atualizar(id, payload);
      } else {
        const res = await fichasApi.salvar(payload);
        id = res.data._id;
        setFichaId(id);
      }

      setSalvo(true);
      setModoEdicao(false);

      // Feedback e redirecionamento
      setTimeout(() => {
        router.push("/technical-sheets");
      }, 1500);

    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao salvar ficha.");
    } finally {
      setSalvando(false);
    }
  };

  // ── Gerar PDF ─────────────────────────────────────────────────

  const gerarPdf = async () => {
    if (!fichaId) {
      setErro("Salve a ficha antes de gerar o PDF.");
      return;
    }
    setBaixandoPdf(true);
    setErro(null);
    try {
      const token = localStorage.getItem("@fichachef:token");
      const API   = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
      const res   = await fetch(`${API}/technical-sheets/${fichaId}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Erro ao gerar PDF.");

      // Cria link de download
      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = `${nome.toLowerCase().replace(/\s+/g, "-").slice(0, 50)}.pdf`;
      a.click();
      URL.revokeObjectURL(url);

    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao gerar PDF.");
    } finally {
      setBaixandoPdf(false);
    }
  };

  // ── Passos helpers ────────────────────────────────────────────

  const addPasso = () => setPassos(p => [...p, ""]);
  const setPasso = (i: number, v: string) =>
    setPassos(p => { const n = [...p]; n[i] = v; return n; });
  const remPasso = (i: number) =>
    setPassos(p => p.filter((_, j) => j !== i));

  // ── Render ────────────────────────────────────────────────────

  return (
    <div className={styles.card}>

      {/* Feedback de sucesso */}
      {salvo && (
        <div className={styles.sucessoBar}>
          ✓ Ficha salva com sucesso! Redirecionando…
        </div>
      )}

      {/* Feedback de erro */}
      {erro && (
        <div className={styles.erroBar}>
          <span>⚠️</span>
          <span>{erro}</span>
          <button onClick={() => setErro(null)}>✕</button>
        </div>
      )}

      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.badge}>
            {modoEdicao ? "✎ Modo de edição" : "✨ Gerado automaticamente"}
          </span>

          {modoEdicao ? (
            <input
              className={`input ${styles.nomeInput}`}
              value={nome}
              onChange={e => setNome(e.target.value)}
              placeholder="Nome da preparação"
            />
          ) : (
            <h3 className={styles.nome}>{nome}</h3>
          )}

          {modoEdicao ? (
            <input
              className={`input ${styles.catInput}`}
              value={categoria}
              onChange={e => setCategoria(e.target.value)}
              placeholder="Categoria"
            />
          ) : (
            categoria && <span className="cel-cat">{categoria}</span>
          )}
        </div>

        {/* Meta — rendimento */}
        <div className={styles.headerRight}>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <span className={styles.metaLabel}>Porções</span>
              {modoEdicao ? (
                <input className={`input ${styles.metaInput}`} value={numPorcoes} onChange={e => setNumPorcoes(e.target.value)} placeholder="4" />
              ) : (
                <span className={styles.metaVal}>{numPorcoes || "—"}</span>
              )}
            </span>
            <span className={styles.metaDivider} />
            <span className={styles.metaItem}>
              <span className={styles.metaLabel}>Rendimento Total</span>
              {modoEdicao ? (
                <input className={`input ${styles.metaInput}`} value={rendTotal} onChange={e => setRendTotal(e.target.value)} placeholder="Ex: 1.200 g" />
              ) : (
                <span className={styles.metaVal}>{rendTotal || "—"}</span>
              )}
            </span>
            <span className={styles.metaDivider} />
            <span className={styles.metaItem}>
              <span className={styles.metaLabel}>Por Porção</span>
              {modoEdicao ? (
                <input className={`input ${styles.metaInput}`} value={rendPorcao} onChange={e => setRendPorcao(e.target.value)} placeholder="Ex: 300 g" />
              ) : (
                <span className={styles.metaVal}>{rendPorcao || "—"}</span>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* ── Responsáveis ── */}
      <div className={styles.section}>
        <h4 className={styles.secTitle}>👤 Profissionais Responsáveis</h4>
        {modoEdicao ? (
          <input
            className="input"
            value={responsaveis}
            onChange={e => setResponsaveis(e.target.value)}
            placeholder="Ex: Danielle Carvalho, Mariana Lopes"
          />
        ) : (
          <p className={styles.resp}>{responsaveis || "A preencher"}</p>
        )}
      </div>

      {/* ── Insumos ── */}
      <div className={styles.section}>
        <h4 className={styles.secTitle}>🥬 Insumos</h4>
        {insumos.length > 0 ? (
          <SuppliesTable
            insumos={insumos}
            onChange={modoEdicao ? setInsumos : undefined}
            readOnly={!modoEdicao}
          />
        ) : (
          <p className={styles.empty}>Nenhum insumo gerado.</p>
        )}
      </div>

      {/* ── Modo de preparo ── */}
      <div className={styles.section}>
        <div className={styles.secHeader}>
          <h4 className={styles.secTitle}>📋 Modo de Preparo</h4>
          {modoEdicao && (
            <button className="btn btn-sm btn-secondary" onClick={addPasso}>
              + Passo
            </button>
          )}
        </div>

        {passos.length > 0 ? (
          <ol className={styles.passos}>
            {passos.map((passo, i) => (
              <li key={i} className={styles.passo}>
                <div className={styles.passoNum}>{i + 1}</div>
                {modoEdicao ? (
                  <div className={styles.passoEditRow}>
                    <textarea
                      className={`textarea ${styles.passoArea}`}
                      rows={2}
                      value={passo}
                      onChange={e => setPasso(i, e.target.value)}
                    />
                    {passos.length > 1 && (
                      <button
                        className="btn btn-sm btn-danger btn-icon"
                        onClick={() => remPasso(i)}
                      >✕</button>
                    )}
                  </div>
                ) : (
                  <p className={styles.passoText}>{passo}</p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className={styles.empty}>Modo de preparo não gerado.</p>
        )}
      </div>

      {/* ── Rendimento ── */}
      <div className={styles.rendSection}>
        <div className={styles.rendItem}>
          <span className={styles.rendLabel}>Rendimento Total</span>
          <span className={styles.rendVal}>{rendTotal || "—"}</span>
        </div>
        <div className={styles.rendItem}>
          <span className={styles.rendLabel}>Rendimento por Porção</span>
          <span className={styles.rendVal}>{rendPorcao || "—"}</span>
        </div>
        <div className={styles.rendItem}>
          <span className={styles.rendLabel}>Número de Porções</span>
          <span className={styles.rendVal}>{numPorcoes || "—"}</span>
        </div>
      </div>

      {/* ── Observações ── */}
      <div className={styles.section}>
        <h4 className={styles.secTitle}>⚠️ Observações</h4>
        {modoEdicao ? (
          <textarea
            className="textarea"
            rows={2}
            value={observacoes}
            onChange={e => setObservacoes(e.target.value)}
            placeholder="Alergênicos, temperatura de serviço, conservação…"
          />
        ) : (
          observacoes
            ? <div className={styles.obs}><p>{observacoes}</p></div>
            : <p className={styles.empty}>Nenhuma observação.</p>
        )}
      </div>

      {/* ── Ações ── */}
      <div className={styles.acoes}>
        {modoEdicao ? (
          <>
            <button
              className="btn btn-ghost"
              onClick={() => setModoEdicao(false)}
              disabled={salvando}
            >
              Cancelar
            </button>
            <button
              className="btn btn-primary"
              onClick={salvar}
              disabled={salvando}
            >
              {salvando ? (
                <><span className={styles.spinner} /> Salvando…</>
              ) : "💾 Salvar Ficha"}
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-ghost"
              onClick={() => setModoEdicao(true)}
            >
              ✎ Editar
            </button>

            {!fichaId ? (
              <button
                className="btn btn-primary"
                onClick={salvar}
                disabled={salvando}
              >
                {salvando ? (
                  <><span className={styles.spinner} /> Salvando…</>
                ) : "💾 Salvar Ficha"}
              </button>
            ) : (
              <span className={styles.savedTag}>✓ Salva no banco</span>
            )}

            <button
              className="btn btn-ai"
              onClick={gerarPdf}
              disabled={baixandoPdf || !fichaId}
              title={!fichaId ? "Salve a ficha primeiro para gerar o PDF" : ""}
            >
              {baixandoPdf ? (
                <><span className={styles.spinner} /> Gerando…</>
              ) : "↓ Gerar PDF"}
            </button>
          </>
        )}
      </div>

      {/* Dica quando PDF não disponível ainda */}
      {!fichaId && !modoEdicao && (
        <p className={styles.dicaPdf}>
          💡 Salve a ficha primeiro para habilitar a geração do PDF.
        </p>
      )}
    </div>
  );
}
