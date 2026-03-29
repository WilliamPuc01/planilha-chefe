// src/components/PageHeader.tsx
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

interface Props { titulo: string; sub?: string; acoes?: ReactNode; voltar?: string; }

export default function PageHeader({ titulo, sub, acoes, voltar }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.left}>
        {voltar && <Link href={voltar} className={styles.voltar}>← Voltar</Link>}
        <h2 className={styles.titulo}>{titulo}</h2>
        {sub && <p className={styles.sub}>{sub}</p>}
      </div>
      {acoes && <div className={styles.acoes}>{acoes}</div>}
    </div>
  );
}
