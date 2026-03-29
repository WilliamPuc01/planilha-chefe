// src/components/Header.tsx
"use client";
import type { Usuario } from "@/types";
import styles from "./Header.module.css";

interface Props { usuario: Usuario; titulo: string; onToggle: () => void; }

export default function Header({ usuario, titulo, onToggle }: Props) {
  const h = new Date().getHours();
  const saudacao = h < 12 ? "Bom dia" : h < 17 ? "Boa tarde" : "Boa noite";

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menu} onClick={onToggle} aria-label="Menu">
          <span /><span /><span />
        </button>
        <div>
          <h1 className={styles.titulo}>{titulo}</h1>
          <p className={styles.sub}>{saudacao}, <strong>{usuario.nome.split(" ")[0]}</strong> ✦</p>
        </div>
      </div>
      <div className={styles.right}>
        <button className={styles.iconeBtn} aria-label="Notificações">
          🔔<span className={styles.dot} />
        </button>
        <div className={styles.perfil}>
          <div className={styles.avatar}>{usuario.iniciais}</div>
          <div className={styles.perfilInfo}>
            <span className={styles.nome}>{usuario.nome}</span>
            <span className={styles.cargo}>{usuario.cargo}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
