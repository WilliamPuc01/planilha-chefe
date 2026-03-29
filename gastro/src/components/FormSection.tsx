// src/components/FormSection.tsx
import type { ReactNode } from "react";
import styles from "./FormSection.module.css";

interface Props { titulo: string; desc?: string; children: ReactNode; acoes?: ReactNode; }

export default function FormSection({ titulo, desc, children, acoes }: Props) {
  return (
    <div className={styles.section}>
      <div className={styles.head}>
        <div>
          <h3 className={styles.titulo}>{titulo}</h3>
          {desc && <p className={styles.desc}>{desc}</p>}
        </div>
        {acoes && <div className={styles.acoes}>{acoes}</div>}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
