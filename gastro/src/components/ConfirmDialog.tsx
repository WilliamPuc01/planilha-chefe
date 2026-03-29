// src/components/ConfirmDialog.tsx
"use client";
import styles from "./ConfirmDialog.module.css";

interface Props {
  titulo: string; msg: string;
  confirmar?: string; cancelar?: string;
  onOk: () => void; onCancel: () => void;
}

export default function ConfirmDialog({ titulo, msg, confirmar = "Confirmar", cancelar = "Cancelar", onOk, onCancel }: Props) {
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className={styles.head}>
          <span className={styles.ico}>⚠️</span>
          <div>
            <h3 className={styles.titulo}>{titulo}</h3>
            <p className={styles.msg}>{msg}</p>
          </div>
        </div>
        <div className={styles.acoes}>
          <button className="btn btn-ghost" onClick={onCancel}>{cancelar}</button>
          <button className="btn btn-danger" onClick={onOk}>{confirmar}</button>
        </div>
      </div>
    </div>
  );
}
