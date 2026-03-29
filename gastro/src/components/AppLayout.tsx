// src/components/AppLayout.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import Header  from "./Header";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./AppLayout.module.css";
import type { ReactNode } from "react";

export default function AppLayout({ titulo, children }: { titulo: string; children: ReactNode }) {
  const { usuario, carregando, logado, logout } = useAuth();
  const router = useRouter();
  const [col, setCol] = useState(false);

  // Redireciona para login se não estiver autenticado
  useEffect(() => {
    if (!carregando && !logado) {
      router.replace("/login");
    }
  }, [carregando, logado, router]);

  // Mostra loading enquanto verifica auth
  if (carregando) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingOrb} />
        <span>Carregando…</span>
      </div>
    );
  }

  // Não renderiza nada enquanto redireciona
  if (!logado || !usuario) return null;

  // Adapta o usuário do contexto para o formato esperado pelo Sidebar/Header
  const usuarioFormatado = {
    nome:      usuario.nome,
    email:     usuario.email,
    iniciais:  usuario.nome.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase(),
    cargo:     usuario.cargo,
    plano:     usuario.plano,
  };

  return (
    <div className={`${styles.root} ${col ? styles.col : ""}`}>
      <Sidebar
        usuario={usuarioFormatado}
        recolhido={col}
        onToggle={() => setCol(v => !v)}
      />
      <div className={styles.main}>
        <Header
          usuario={usuarioFormatado}
          titulo={titulo}
          onToggle={() => setCol(v => !v)}
        />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
