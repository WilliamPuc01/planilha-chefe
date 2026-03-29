// src/app/technical-sheets/[id]/preview/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import { fichasApi, type FichaApi } from "@/services/api.service";
import styles from "./PreviewFicha.module.css";

export default function PreviewFichaPage() {
  const { id }   = useParams<{ id: string }>();
  const router   = useRouter();
  const [ficha,       setFicha]       = useState<FichaApi | null>(null);
  const [carregando,  setCarregando]  = useState(true);
  const [erro,        setErro]        = useState<string | null>(null);
  const [baixandoPdf, setBaixandoPdf] = useState(false);

  useEffect(() => {
    if (!id) return;
    fichasApi.buscar(id)
      .then(res => setFicha(res.data))
      .catch(err => setErro(err.message ?? "Erro ao carregar ficha."))
      .finally(() => setCarregando(false));
  }, [id]);

  const handlePrint = () => window.print();

  const gerarPdf = async () => {
    if (!ficha) return;
    setBaixandoPdf(true);
    try {
      const token = localStorage.getItem("@fichachef:token");
      const API   = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
      const res   = await fetch(`${API}/technical-sheets/${ficha._id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Erro ${res.status} ao gerar PDF.`);
      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = `${ficha.nomePreparacao.toLowerCase().replace(/\s+/g, "-").slice(0, 50)}.pdf`;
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
      <AppLayout titulo="Prévia da Ficha">
        <div className={styles.loadingWrap}>
          <div className={`skeleton ${styles.skHeader}`} />
          <div className={`skeleton ${styles.skBody}`} />
        </div>
      </AppLayout>
    );
  }

  if (erro || !ficha) {
    return (
      <AppLayout titulo="Prévia da Ficha">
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
  const dataFormatada = new Date(ficha.createdAt).toLocaleDateString("pt-BR", {
    day: "2-digit", month: "long", year: "numeric",
  });

  return (
    <AppLayout titulo="Prévia da Ficha">
      {/* Toolbar — oculto na impressão */}
      <div className={styles.toolbar}>
        <PageHeader
          titulo="Prévia da Ficha Técnica"
          sub="Visualização em formato de impressão e PDF"
          voltar={`/technical-sheets/${ficha._id}`}
          acoes={
            <>
              <Link href={`/technical-sheets/${ficha._id}/edit`} className="btn btn-ghost">✎ Editar</Link>
              <button className="btn btn-secondary" onClick={handlePrint}>🖨 Imprimir</button>
              <button
                className="btn btn-primary"
                onClick={gerarPdf}
                disabled={baixandoPdf}
              >
                {baixandoPdf ? "⏳ Gerando…" : "↓ Gerar PDF"}
              </button>
            </>
          }
        />
      </div>

      {/* Documento */}
      <div className={styles.docWrap}>
        <div className={styles.doc} id="ficha-pdf">

          {/* Cabeçalho */}
          <div className={styles.docHead}>
            <div className={styles.docHeadLeft}>
              <div className={styles.docLogo}>
                <span className={styles.docLogoMark}>✦</span>
                <span className={styles.docLogoText}>FichaChef</span>
              </div>
              <div className={styles.docMeta}>
                <span>Data: {dataFormatada}</span>
                <span>Código: {idCurto}</span>
              </div>
            </div>
            <div className={styles.docHeadRight}>
              <div className={styles.docTipoTag}>
                {ficha.tipo === "automatica" ? "✨ Gerada Automaticamente" : "✎ Criada Manualmente"}
              </div>
              <div className={`${styles.docStatus} ${styles[`status_${ficha.status}`]}`}>
                {ficha.status === "finalizada" ? "FINALIZADA"
                  : ficha.status === "rascunho" ? "RASCUNHO"
                  : "ARQUIVADA"}
              </div>
            </div>
          </div>

          {/* Título */}
          <div className={styles.docTitulo}>
            <h1 className={styles.docNome}>{ficha.nomePreparacao}</h1>
            <p className={styles.docSubtitulo}>Ficha Técnica de Preparação</p>
            {ficha.categoria && <span className={styles.docCategoria}>{ficha.categoria}</span>}
          </div>

          {/* Responsáveis */}
          <section className={styles.docSection}>
            <h2 className={styles.docSectionTitle}>Profissionais Responsáveis</h2>
            <p className={styles.docResp}>{responsaveis}</p>
          </section>

          {/* Rendimento */}
          <section className={styles.docSection}>
            <h2 className={styles.docSectionTitle}>Rendimento</h2>
            <div className={styles.rendGrid}>
              <div className={styles.rendBox}>
                <span className={styles.rendBoxLabel}>Rendimento Total</span>
                <span className={styles.rendBoxVal}>{ficha.rendimentoTotal || "—"}</span>
              </div>
              <div className={styles.rendBox}>
                <span className={styles.rendBoxLabel}>Rendimento por Porção</span>
                <span className={styles.rendBoxVal}>{ficha.rendimentoPorPorcao || "—"}</span>
              </div>
            </div>
          </section>

          {/* Insumos */}
          <section className={styles.docSection}>
            <h2 className={styles.docSectionTitle}>Insumos / Ingredientes</h2>
            {(ficha.insumos ?? []).length > 0 ? (
              <table className={styles.docTabela}>
                <thead>
                  <tr>
                    <th>Insumo</th>
                    <th>Quantidade</th>
                    <th>Unidade</th>
                    <th>Custo Unit.</th>
                    <th>Custo Total</th>
                  </tr>
                </thead>
                <tbody>
                  {ficha.insumos.map((ins, i) => (
                    <tr key={i} className={i % 2 === 0 ? styles.docRowPar : ""}>
                      <td className={styles.docCelNome}>{ins.nome}</td>
                      <td>{ins.quantidade}</td>
                      <td>{ins.unidade}</td>
                      <td>R${Number(ins.custoUnitario ?? 0).toFixed(2)}</td>
                      <td className={styles.docCelCusto}>R${Number(ins.custoTotal ?? 0).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className={styles.docVazio}>Nenhum insumo cadastrado.</p>
            )}
          </section>

          {/* Modo de preparo */}
          <section className={styles.docSection}>
            <h2 className={styles.docSectionTitle}>Modo de Preparo</h2>
            {(ficha.modoPreparo ?? []).length > 0 ? (
              <ol className={styles.docPassos}>
                {ficha.modoPreparo.map((p, i) => (
                  <li key={i} className={styles.docPasso}>
                    <span className={styles.docPassoNum}>{i + 1}</span>
                    <span className={styles.docPassoTxt}>{p}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={styles.docVazio}>Modo de preparo não cadastrado.</p>
            )}
          </section>

          {/* Observações */}
          {ficha.observacoes && (
            <section className={`${styles.docSection} ${styles.docObs}`}>
              <h2 className={styles.docSectionTitle}>Observações</h2>
              <p>{ficha.observacoes}</p>
            </section>
          )}

          {/* Rodapé */}
          <div className={styles.docFooter}>
            <span>FichaChef · Sistema de Fichas Técnicas para Gastronomia</span>
            <span>Gerado em {new Date().toLocaleDateString("pt-BR")}</span>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
