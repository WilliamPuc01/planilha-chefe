// src/app/technical-sheets/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import SuppliesTable from "@/components/SuppliesTable";
import { fichasApi, type FichaApi } from "@/services/api.service";
import styles from "./DetalhesFicha.module.css";

const STATUS_LABEL: Record<string, string> = {
  finalizada: "Finalizada", rascunho: "Rascunho", arquivada: "Arquivada",
};
const TIPO_LABEL: Record<string, string> = {
  automatica: "✨ Automática (IA)", manual: "✎ Manual",
};

export default function DetalhesFichaPage() {
  const { id }   = useParams<{ id: string }>();
  const router   = useRouter();
  const [ficha,      setFicha]      = useState<FichaApi | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro,       setErro]       = useState<string | null>(null);
  const [baixandoPdf,setBaixandoPdf]= useState(false);

  useEffect(() => {
    if (!id) return;
    fichasApi.buscar(id)
      .then(res => setFicha(res.data))
      .catch(err => setErro(err.message ?? "Erro ao carregar ficha."))
      .finally(() => setCarregando(false));
  }, [id]);

  const gerarPdf = async () => {
    if (!ficha) return;
    setBaixandoPdf(true);
    try {
      const token = localStorage.getItem("@fichachef:token");
      const API   = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
      const res   = await fetch(`${API}/technical-sheets/${ficha._id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erro ao gerar PDF.");
      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = `${ficha.nomePreparacao.toLowerCase().replace(/\s+/g, "-").slice(0,50)}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erro ao gerar PDF.");
    } finally {
      setBaixandoPdf(false);
    }
  };

  if (carregando) {
    return (
      <AppLayout titulo="Ficha Técnica">
        <div className={styles.loadingWrap}>
          {[1,2,3].map(i => (
            <div key={i} className={`skeleton ${styles.skBlock}`} style={{ animationDelay: `${i*80}ms` }} />
          ))}
        </div>
      </AppLayout>
    );
  }

  if (erro || !ficha) {
    return (
      <AppLayout titulo="Ficha Técnica">
        <EmptyState
          icone="⚠️"
          titulo="Ficha não encontrada"
          desc={erro ?? "Esta ficha pode ter sido excluída."}
          acao={
            <button className="btn btn-primary" onClick={() => router.push("/technical-sheets")}>
              ← Voltar para fichas
            </button>
          }
        />
      </AppLayout>
    );
  }

  const responsaveis = (ficha.profissionaisResponsaveis ?? []).join(", ") || "A preencher";
  const idCurto      = ficha._id.slice(-8).toUpperCase();

  return (
    <AppLayout titulo="Ficha Técnica">
      <PageHeader
        titulo={ficha.nomePreparacao}
        voltar="/technical-sheets"
        acoes={
          <>
            <Link href={`/technical-sheets/${ficha._id}/edit`}    className="btn btn-secondary">✎ Editar</Link>
            <Link href={`/technical-sheets/${ficha._id}/preview`} className="btn btn-ghost">👁 Prévia</Link>
            <button className="btn btn-primary" onClick={gerarPdf} disabled={baixandoPdf}>
              {baixandoPdf ? "⏳ Gerando…" : "↓ Gerar PDF"}
            </button>
          </>
        }
      />

      <div className={styles.layout}>
        {/* Coluna principal */}
        <div className={styles.main}>
          {/* Cabeçalho */}
          <div className={styles.fichaHead}>
            <div className={styles.fichaHeadLeft}>
              <div className={styles.fichaEmoji}>🍽️</div>
              <div>
                <div className={styles.fichaTopRow}>
                  {ficha.categoria && <span className="cel-cat">{ficha.categoria}</span>}
                  <span className={`badge badge-${ficha.status}`}>{STATUS_LABEL[ficha.status] ?? ficha.status}</span>
                  <span className={`badge badge-${ficha.tipo}`}>{TIPO_LABEL[ficha.tipo] ?? ficha.tipo}</span>
                </div>
                <h2 className={styles.fichaNome}>{ficha.nomePreparacao}</h2>
                <div className={styles.fichaMeta}>
                  <span>👤 {responsaveis}</span>
                  <span>·</span>
                  <span>📅 {new Date(ficha.createdAt).toLocaleDateString("pt-BR")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Insumos */}
          <div className="card">
            <div className="card-head">
              <div>
                <h3 className="card-title">Insumos</h3>
                <p className="card-sub">{(ficha.insumos ?? []).length} ingredientes listados</p>
              </div>
            </div>
            {(ficha.insumos ?? []).length > 0 ? (
              <SuppliesTable insumos={ficha.insumos} readOnly />
            ) : (
              <EmptyState icone="🥬" titulo="Nenhum insumo cadastrado nesta ficha." />
            )}
          </div>

          {/* Modo de preparo */}
          <div className="card">
            <div className="card-head">
              <h3 className="card-title">Modo de Preparo</h3>
              <p className="card-sub">{(ficha.modoPreparo ?? []).length} etapas</p>
            </div>
            {(ficha.modoPreparo ?? []).length > 0 ? (
              <ol className={styles.passos}>
                {ficha.modoPreparo.map((p, i) => (
                  <li key={i} className={styles.passo}>
                    <div className={styles.passoNum}>{i + 1}</div>
                    <p className={styles.passoTxt}>{p}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <EmptyState icone="📋" titulo="Modo de preparo não cadastrado." />
            )}
          </div>

          {/* Observações */}
          {ficha.observacoes && (
            <div className={styles.obsCard}>
              <span className={styles.obsIcon}>⚠️</span>
              <div>
                <strong className={styles.obsTitle}>Observações</strong>
                <p className={styles.obsTxt}>{ficha.observacoes}</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className={styles.side}>
          <div className="card">
            <div className="card-head"><h3 className="card-title">Rendimento</h3></div>
            <div className="card-body">
              {[
                { l: "Rendimento Total",    v: ficha.rendimentoTotal    || "—" },
                { l: "Rendimento / Porção", v: ficha.rendimentoPorPorcao || "—" },
              ].map(r => (
                <div key={r.l} className={styles.rendRow}>
                  <span className={styles.rendLabel}>{r.l}</span>
                  <span className={styles.rendVal}>{r.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`card ${styles.acoesCard}`}>
            <div className="card-head"><h3 className="card-title">Ações</h3></div>
            <div className={styles.acoesList}>
              <Link href={`/technical-sheets/${ficha._id}/edit`}    className="btn btn-primary btn-full">✎ Editar Ficha</Link>
              <Link href={`/technical-sheets/${ficha._id}/preview`} className="btn btn-secondary btn-full">👁 Visualizar Prévia</Link>
              <button className="btn btn-ghost btn-full" onClick={gerarPdf} disabled={baixandoPdf}>
                {baixandoPdf ? "⏳ Gerando PDF…" : "↓ Gerar PDF"}
              </button>
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3 className="card-title">Informações</h3></div>
            <div className="card-body">
              {[
                { l: "ID",           v: idCurto },
                { l: "Tipo",         v: TIPO_LABEL[ficha.tipo]   ?? ficha.tipo },
                { l: "Status",       v: STATUS_LABEL[ficha.status] ?? ficha.status },
                { l: "Criado em",    v: new Date(ficha.createdAt).toLocaleDateString("pt-BR") },
                { l: "Atualizado em",v: new Date(ficha.updatedAt).toLocaleDateString("pt-BR") },
              ].map(r => (
                <div key={r.l} className={styles.rendRow}>
                  <span className={styles.rendLabel}>{r.l}</span>
                  <span className={styles.rendValSm}>{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
