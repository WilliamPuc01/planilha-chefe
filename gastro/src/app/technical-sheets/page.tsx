// src/app/technical-sheets/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import ConfirmDialog from "@/components/ConfirmDialog";
import { fichasApi, type FichaApi } from "@/services/api.service";
import styles from "./TechnicalSheets.module.css";

const STATUS_OPTS = [
  { val: "todos",      label: "Todos os status" },
  { val: "finalizada", label: "Finalizadas" },
  { val: "rascunho",   label: "Rascunhos" },
  { val: "arquivada",  label: "Arquivadas" },
];

const TIPO_OPTS = [
  { val: "todos",      label: "Todos os tipos" },
  { val: "automatica", label: "Automáticas (IA)" },
  { val: "manual",     label: "Manuais" },
];

const STATUS_LABEL: Record<string, string> = {
  finalizada: "Finalizada",
  rascunho:   "Rascunho",
  arquivada:  "Arquivada",
};

const TIPO_LABEL: Record<string, string> = {
  automatica: "✨ Automática",
  manual:     "✎ Manual",
};

export default function TechnicalSheetsPage() {
  const [fichas,      setFichas]      = useState<FichaApi[]>([]);
  const [carregando,  setCarregando]  = useState(true);
  const [erro,        setErro]        = useState<string | null>(null);
  const [busca,       setBusca]       = useState("");
  const [status,      setStatus]      = useState("todos");
  const [tipo,        setTipo]        = useState("todos");
  const [excluindo,   setExcluindo]   = useState<string | null>(null);
  const [excluindoOk, setExcluindoOk] = useState(false);

  useEffect(() => {
    carregarFichas();
  }, []);

  const carregarFichas = async () => {
    setCarregando(true);
    setErro(null);
    try {
      const res = await fichasApi.listar();
      setFichas(res.data);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao carregar fichas.");
    } finally {
      setCarregando(false);
    }
  };

  const filtradas = useMemo(() => fichas.filter(f => {
    const q    = busca.toLowerCase();
    const resp = (f.profissionaisResponsaveis ?? []).join(", ").toLowerCase();
    const ok1  = f.nomePreparacao.toLowerCase().includes(q)
              || (f.categoria ?? "").toLowerCase().includes(q)
              || resp.includes(q);
    const ok2  = status === "todos" || f.status === status;
    const ok3  = tipo   === "todos" || f.tipo   === tipo;
    return ok1 && ok2 && ok3;
  }), [fichas, busca, status, tipo]);

  const confirmarExclusao = async () => {
    if (!excluindo) return;
    setExcluindoOk(true);
    try {
      await fichasApi.excluir(excluindo);
      setFichas(p => p.filter(f => f._id !== excluindo));
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao excluir.");
    } finally {
      setExcluindo(null);
      setExcluindoOk(false);
    }
  };

  return (
    <AppLayout titulo="Fichas Técnicas">
      <PageHeader
        titulo="Fichas Técnicas"
        sub={
          carregando
            ? "Carregando…"
            : `${fichas.length} ficha${fichas.length !== 1 ? "s" : ""} cadastrada${fichas.length !== 1 ? "s" : ""} — ${fichas.filter(f => f.tipo === "automatica").length} automáticas`
        }
        acoes={
          <>
            <Link href="/technical-sheets/auto" className="btn btn-ai">✨ Gerar Automática</Link>
            <Link href="/technical-sheets/new"  className="btn btn-primary">+ Nova Manual</Link>
          </>
        }
      />

      {erro && (
        <div className={styles.erroBar}>
          <span>⚠️ {erro}</span>
          <button onClick={carregarFichas}>↺ Tentar novamente</button>
        </div>
      )}

      <div className={styles.toolbar}>
        <div className={styles.buscaWrap}>
          <span className={styles.buscaIcon}>⌕</span>
          <input
            className={styles.buscaInput}
            placeholder="Buscar por nome, categoria ou responsável…"
            value={busca}
            onChange={e => setBusca(e.target.value)}
          />
          {busca && <button className={styles.buscaLimpar} onClick={() => setBusca("")}>✕</button>}
        </div>
        <select className={styles.sel} value={status} onChange={e => setStatus(e.target.value)}>
          {STATUS_OPTS.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}
        </select>
        <select className={styles.sel} value={tipo} onChange={e => setTipo(e.target.value)}>
          {TIPO_OPTS.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}
        </select>
      </div>

      <div className={styles.tabelaCard}>
        {carregando ? (
          <div className={styles.loadingRows}>
            {[1,2,3,4].map(i => (
              <div key={i} className={`skeleton ${styles.skRow}`} style={{ animationDelay: `${i * 80}ms` }} />
            ))}
          </div>
        ) : filtradas.length === 0 ? (
          <EmptyState
            icone="📄"
            titulo={fichas.length === 0 ? "Nenhuma ficha técnica ainda." : "Nenhum resultado encontrado."}
            desc={fichas.length === 0
              ? "Comece gerando sua primeira ficha técnica com a IA."
              : `Nenhum resultado para "${busca}".`}
            acao={
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
                <Link href="/technical-sheets/auto" className="btn btn-ai">✨ Gerar Automática</Link>
                <Link href="/technical-sheets/new"  className="btn btn-secondary">+ Nova Manual</Link>
              </div>
            }
          />
        ) : (
          <>
            {/* Tabela — visível em telas maiores */}
            <div className="tw">
              <table className="tabela">
                <thead>
                  <tr>
                    <th>Nome da Preparação</th>
                    <th>Categoria</th>
                    <th>Responsáveis</th>
                    <th>Data</th>
                    <th>Tipo</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtradas.map(f => (
                    <tr key={f._id}>
                      <td><span className="cel-nome">{f.nomePreparacao}</span></td>
                      <td><span className="cel-cat">{f.categoria || "—"}</span></td>
                      <td className={styles.celResp}>
                        {(f.profissionaisResponsaveis ?? []).join(", ") || "—"}
                      </td>
                      <td className={styles.celData}>
                        {new Date(f.createdAt).toLocaleDateString("pt-BR", {
                          day: "2-digit", month: "short", year: "numeric",
                        })}
                      </td>
                      <td>
                        <span className={`badge badge-${f.tipo}`}>
                          {TIPO_LABEL[f.tipo] ?? f.tipo}
                        </span>
                      </td>
                      <td>
                        <span className={`badge badge-${f.status}`}>
                          {STATUS_LABEL[f.status] ?? f.status}
                        </span>
                      </td>
                      <td>
                        <div className="acoes-cel">
                          <Link href={`/technical-sheets/${f._id}`}         className="btn btn-sm btn-secondary">Ver</Link>
                          <Link href={`/technical-sheets/${f._id}/edit`}    className="btn btn-sm btn-ghost">Editar</Link>
                          <Link href={`/technical-sheets/${f._id}/preview`} className="btn btn-sm btn-ghost">PDF</Link>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => setExcluindo(f._id)}
                          >✕</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cards — visível no mobile */}
            <div className={styles.cardList}>
              {filtradas.map(f => (
                <div key={f._id} className={styles.fichaCard}>
                  <div className={styles.fichaCardTop}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className={styles.fichaCardNome}>{f.nomePreparacao}</div>
                      <div className={styles.fichaCardMeta}>
                        {f.categoria && <span className="cel-cat">{f.categoria}</span>}
                        <span className={`badge badge-${f.status}`}>
                          {STATUS_LABEL[f.status] ?? f.status}
                        </span>
                        <span className={`badge badge-${f.tipo}`}>
                          {TIPO_LABEL[f.tipo] ?? f.tipo}
                        </span>
                      </div>
                      <div className={styles.fichaCardData}>
                        {new Date(f.createdAt).toLocaleDateString("pt-BR", {
                          day: "2-digit", month: "short", year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                  <div className={styles.fichaCardAcoes}>
                    <Link href={`/technical-sheets/${f._id}`}         className="btn btn-sm btn-secondary">Ver</Link>
                    <Link href={`/technical-sheets/${f._id}/edit`}    className="btn btn-sm btn-ghost">Editar</Link>
                    <Link href={`/technical-sheets/${f._id}/preview`} className="btn btn-sm btn-ghost">PDF</Link>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => setExcluindo(f._id)}
                    >✕ Excluir</button>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.rodape}>
              <span>
                {filtradas.length} ficha{filtradas.length !== 1 ? "s" : ""}
                {busca ? ` para "${busca}"` : ""}
              </span>
              <button className="lbtn" onClick={carregarFichas}>↺ Atualizar</button>
            </div>
          </>
        )}
      </div>

      {excluindo && (
        <ConfirmDialog
          titulo="Excluir ficha técnica?"
          msg="Esta ação não pode ser desfeita. A ficha e todos os seus dados serão removidos permanentemente."
          confirmar={excluindoOk ? "Excluindo…" : "Sim, excluir"}
          onOk={confirmarExclusao}
          onCancel={() => setExcluindo(null)}
        />
      )}
    </AppLayout>
  );
}
