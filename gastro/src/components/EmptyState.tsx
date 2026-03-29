// src/components/EmptyState.tsx
import type { ReactNode } from "react";
import styles from "./EmptyState.module.css";

interface Props { icone?: string; titulo: string; desc?: string; acao?: ReactNode; }

export default function EmptyState({ icone = "📭", titulo, desc, acao }: Props) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icone}>{icone}</span>
      <h4 className={styles.titulo}>{titulo}</h4>
      {desc && <p className={styles.desc}>{desc}</p>}
      {acao && <div className={styles.acao}>{acao}</div>}
    </div>
  );
}
