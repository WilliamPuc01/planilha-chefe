// src/app/dashboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { fichasApi, type FichaApi } from "@/services/api.service";
import styles from "./Dashboard.module.css";

const STATUS_LABEL: Record<string, string> = {
  finalizada: "Finalizada", rascunho: "Rascunho", arquivada: "Arquivada",
};

export default function DashboardPage() {
  const { usuario } = useAuth();
  const [fichas,     setFichas]     = useState<FichaApi[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fichasApi.listar()
      .then(res => setFichas(res.data))
      .catch(() => setFichas([]))
      .finally(() => setCarregando(false));
  }, []);

  const primeiroNome = usuario?.nome?.split(" ")[0] ?? "Chef";

  // Stats calculados com dados reais
  const totalFichas    = fichas.length;
  const automaticas    = fichas.filter(f => f.tipo === "automatica");
  const manuais        = fichas.filter(f => f.tipo === "manual");
  const recentes       = [...fichas].slice(0, 5);
  const ultimasAuto    = automaticas.slice(0, 3);

  const STATS = [
    { label: "Total de Fichas",    val: carregando ? "…" : totalFichas,       icon: "📄", sub: "cadastradas" },
    { label: "Fichas Automáticas", val: carregando ? "…" : automaticas.length, icon: "✨", sub: "geradas por IA" },
    { label: "Fichas Manuais",     val: carregando ? "…" : manuais.length,     icon: "✎",  sub: "criadas manualmente" },
    { label: "Rascunhos",          val: carregando ? "…" : fichas.filter(f => f.status === "rascunho").length, icon: "📝", sub: "aguardando revisão" },
  ];

  return (
    <AppLayout titulo="Painel">
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h2 className={styles.heroTitle}>
            Bem-vindo de volta, {primeiroNome}! 🌸
          </h2>
          <p className={styles.heroSub}>
            Crie fichas técnicas completas em segundos com geração automática.
            Economize tempo e mantenha o padrão da sua cozinha.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/technical-sheets/auto" className="btn btn-ai btn-lg">
              ✨ Gerar Ficha Automática
            </Link>
            <Link href="/technical-sheets/new" className="btn btn-secondary btn-lg">
              ✎ Nova Ficha Manual
            </Link>
          </div>
        </div>
        <div className={styles.heroDeco} aria-hidden>
          <div className={styles.decoOrb1} />
          <div className={styles.decoOrb2} />
          <span className={styles.decoIcon}>🍽️</span>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {STATS.map((s, i) => (
          <div key={s.label} className={styles.statCard} style={{ animationDelay: `${i * 60}ms` }}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={styles.statBody}>
              <span className={styles.statVal}>{s.val}</span>
              <span className={styles.statLabel}>{s.label}</span>
              <span className={styles.statSub}>{s.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Fichas recentes + Automáticas */}
      <div className={styles.grid2}>
        {/* Recentes */}
        <div className="card">
          <div className="card-head">
            <div>
              <h3 className="card-title">Fichas Técnicas Recentes</h3>
              <p className="card-sub">
                {carregando ? "Carregando…" : `${recentes.length} mais recentes`}
              </p>
            </div>
            <Link href="/technical-sheets" className="lbtn">Ver todas →</Link>
          </div>
          <div className={styles.fichasList}>
            {carregando ? (
              <div className={styles.loadingList}>
                {[1,2,3].map(i => <div key={i} className={`skeleton ${styles.skItem}`} />)}
              </div>
            ) : recentes.length === 0 ? (
              <div className={styles.emptyList}>
                <span>📄</span>
                <p>Nenhuma ficha ainda.</p>
                <Link href="/technical-sheets/auto" className="btn btn-ai btn-sm">
                  ✨ Gerar primeira ficha
                </Link>
              </div>
            ) : (
              recentes.map(f => (
                <Link key={f._id} href={`/technical-sheets/${f._id}`} className={styles.fichaItem}>
                  <div className={styles.fichaItemLeft}>
                    <span className={styles.fichaItemIcon}>
                      {f.tipo === "automatica" ? "✨" : "✎"}
                    </span>
                    <div>
                      <span className={styles.fichaItemNome}>{f.nomePreparacao}</span>
                      <span className={styles.fichaItemMeta}>
                        {f.categoria || "Sem categoria"} · {new Date(f.createdAt).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  </div>
                  <div className={styles.fichaItemRight}>
                    <span className={`badge badge-${f.status}`}>
                      {STATUS_LABEL[f.status] ?? f.status}
                    </span>
                    <span className={styles.fichaItemArrow}>→</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Automáticas */}
        <div className={styles.autoCol}>
          {/* Banner IA */}
          <div className={styles.iaBanner}>
            <div className={styles.iaIcon}>✨</div>
            <div className={styles.iaBody}>
              <h4 className={styles.iaTitulo}>Geração Automática</h4>
              <p className={styles.iaDesc}>
                Informe o nome da preparação e a IA gera insumos,
                modo de preparo e rendimento automaticamente.
              </p>
            </div>
            <Link href="/technical-sheets/auto" className={`btn btn-ai ${styles.iaBtnGerar}`}>
              Gerar agora
            </Link>
          </div>

          {/* Últimas automáticas */}
          <div className="card">
            <div className="card-head">
              <div>
                <h3 className="card-title">Últimas Geradas por IA</h3>
                <p className="card-sub">
                  {carregando ? "Carregando…" : `${automaticas.length} fichas automáticas`}
                </p>
              </div>
            </div>
            <div className={styles.autoList}>
              {carregando ? (
                <div className={styles.loadingList}>
                  {[1,2].map(i => <div key={i} className={`skeleton ${styles.skItem}`} />)}
                </div>
              ) : ultimasAuto.length === 0 ? (
                <div className={styles.emptyList}>
                  <span>✨</span>
                  <p>Nenhuma ficha automática ainda.</p>
                </div>
              ) : (
                ultimasAuto.map((f, i) => (
                  <Link key={f._id} href={`/technical-sheets/${f._id}`} className={styles.autoItem}>
                    <span className={styles.autoRank}>{String(i + 1).padStart(2, "0")}</span>
                    <div className={styles.autoInfo}>
                      <span className={styles.autoNome}>{f.nomePreparacao}</span>
                      <span className={styles.autoCat}>{f.categoria || "Sem categoria"}</span>
                    </div>
                    <span className={`badge badge-${f.status}`}>
                      {STATUS_LABEL[f.status] ?? f.status}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ações rápidas */}
      <div className="card">
        <div className="card-head">
          <h3 className="card-title">Ações Rápidas</h3>
        </div>
        <div className={styles.quickActions}>
          <Link href="/technical-sheets/auto" className={styles.qaCard}>
            <span className={styles.qaIcon}>✨</span>
            <span className={styles.qaLabel}>Gerar Ficha Automática</span>
            <span className={styles.qaDesc}>IA gera a ficha completa</span>
          </Link>
          <Link href="/technical-sheets/new" className={styles.qaCard}>
            <span className={styles.qaIcon}>📝</span>
            <span className={styles.qaLabel}>Nova Ficha Manual</span>
            <span className={styles.qaDesc}>Preencha todos os campos</span>
          </Link>
          <Link href="/technical-sheets" className={styles.qaCard}>
            <span className={styles.qaIcon}>📚</span>
            <span className={styles.qaLabel}>Ver Todas as Fichas</span>
            <span className={styles.qaDesc}>Gerencie seu acervo</span>
          </Link>
          <Link href="/settings" className={styles.qaCard}>
            <span className={styles.qaIcon}>⚙️</span>
            <span className={styles.qaLabel}>Configurações</span>
            <span className={styles.qaDesc}>Perfil e preferências</span>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
