// src/components/AppLayout.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Header  from "./Header";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./AppLayout.module.css";
import type { ReactNode } from "react";

export default function AppLayout({ titulo, children }: { titulo: string; children: ReactNode }) {
  const { usuario, carregando, logado, logout } = useAuth();
  const router   = useRouter();
  const pathname = usePathname();

  // No mobile o sidebar começa fechado (recolhido = true significa hidden no mobile)
  const [col, setCol] = useState(true);

  // Fecha sidebar ao navegar (útil no mobile)
  useEffect(() => {
    setCol(true);
  }, [pathname]);

  // Abre sidebar no desktop automaticamente
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 769px)");
    const handle = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) setCol(false);
      else setCol(true);
    };
    handle(mql);
    mql.addEventListener("change", handle);
    return () => mql.removeEventListener("change", handle);
  }, []);

  // Redireciona para login se não estiver autenticado
  useEffect(() => {
    if (!carregando && !logado) {
      router.replace("/login");
    }
  }, [carregando, logado, router]);

  if (carregando) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingOrb} />
        <span>Carregando…</span>
      </div>
    );
  }

  if (!logado || !usuario) return null;

  const usuarioFormatado = {
    nome:     usuario.nome,
    email:    usuario.email,
    iniciais: usuario.nome.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase(),
    cargo:    usuario.cargo,
    plano:    usuario.plano,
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
