// src/components/Sidebar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import type { Usuario } from "@/types";
import styles from "./Sidebar.module.css";

const NAV = [
  { href: "/dashboard",               label: "Painel",                  icon: "▦"  },
  { href: "/technical-sheets",        label: "Fichas Técnicas",          icon: "📄" },
  { href: "/technical-sheets/new",    label: "Nova Ficha Manual",        icon: "✎"  },
  { href: "/technical-sheets/auto",   label: "Gerar Ficha Automática",   icon: "✨", destaque: true },
  { href: "/settings",                label: "Configurações",            icon: "⚙️" },
];

interface Props { usuario: Usuario; recolhido: boolean; onToggle: () => void; }

export default function Sidebar({ usuario, recolhido, onToggle }: Props) {
  const path = usePathname();
  const { logout } = useAuth();

  const ativo = (href: string) => {
    if (href === "/dashboard") return path === "/dashboard";
    return path === href || path.startsWith(href + "/");
  };

  return (
    <>
      {!recolhido && <div className={styles.overlay} onClick={onToggle} />}
      <aside className={`${styles.aside} ${recolhido ? styles.col : ""}`}>
        {/* Marca */}
        <div className={styles.marca}>
          <div className={styles.logoBox}><span>✦</span></div>
          {!recolhido && <span className={styles.logoText}>Ficha<em>Chef</em></span>}
        </div>

        {/* Nav */}
        <nav className={styles.nav}>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              title={recolhido ? item.label : undefined}
              className={[
                styles.item,
                ativo(item.href) ? styles.ativo : "",
                item.destaque && !recolhido ? styles.destaque : "",
              ].join(" ")}
            >
              <span className={styles.icon}>{item.icon}</span>
              {!recolhido && <span className={styles.label}>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className={styles.footer}>
          <div className={styles.userRow}>
            <div className={styles.avatar}>{usuario.iniciais}</div>
            {!recolhido && (
              <div className={styles.userInfo}>
                <span className={styles.userName}>{usuario.nome.split(" ")[0]}</span>
                <span className={styles.userPlan}>Plano {usuario.plano}</span>
              </div>
            )}
          </div>
          {/* Botão de logout real */}
          <button
            className={styles.sair}
            title="Sair"
            onClick={logout}
          >
            <span>↩</span>
            {!recolhido && <span>Sair</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
