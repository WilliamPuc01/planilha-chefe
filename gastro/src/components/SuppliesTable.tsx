// src/components/SuppliesTable.tsx
"use client";
import styles from "./SuppliesTable.module.css";

// Tipo unificado — compatível com o backend (número) e com criação local
export interface InsumoItem {
  nome:          string;
  quantidade:    number | string;  // número do banco ou string durante edição
  unidade:       string;
  observacao?:   string;
  custoUnitario?: number | string;
  custoTotal?:   number | string;
}

interface Props {
  insumos:   InsumoItem[];
  onChange?: (insumos: InsumoItem[]) => void;
  readOnly?: boolean;
}

const UNIDADES = ["g", "kg", "mL", "L", "un", "cx", "maço", "colher", "xícara", "fatia", "dente"];

function novoInsumo(): InsumoItem {
  return { nome: "", quantidade: "", unidade: "g", custoUnitario: "", custoTotal: "" };
}

function calcTotal(qtd: number | string, custo: number | string): string {
  const q = parseFloat(String(qtd).replace(",", "."))   || 0;
  const c = parseFloat(String(custo).replace(",", ".")) || 0;
  return (q * c).toFixed(2);
}

export default function SuppliesTable({ insumos, onChange, readOnly = false }: Props) {

  const update = (idx: number, campo: keyof InsumoItem, val: string) => {
    if (!onChange) return;
    const next = insumos.map((ins, i) => {
      if (i !== idx) return ins;
      const updated = { ...ins, [campo]: val };
      if (campo === "quantidade" || campo === "custoUnitario") {
        updated.custoTotal = calcTotal(
          campo === "quantidade" ? val : ins.quantidade,
          campo === "custoUnitario" ? val : ins.custoUnitario ?? 0,
        );
      }
      return updated;
    });
    onChange(next);
  };

  const add    = () => onChange?.([...insumos, novoInsumo()]);
  const remove = (idx: number) => onChange?.(insumos.filter((_, i) => i !== idx));

  // ── Read-only (visualização) ─────────────────────────────────
  if (readOnly) {
    return (
      <div className="tw">
        <table className="tabela">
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
            {insumos.map((ins, i) => (
              <tr key={i}>
                <td><span className="cel-nome">{ins.nome}</span></td>
                <td>{ins.quantidade}</td>
                <td><span className="cel-cat">{ins.unidade}</span></td>
                <td>R${Number(ins.custoUnitario ?? 0).toFixed(2)}</td>
                <td><span className="cel-num">R${Number(ins.custoTotal ?? 0).toFixed(2)}</span></td>
              </tr>
            ))}
            {insumos.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: 24, color: "var(--text-muted)" }}>
                  Nenhum insumo cadastrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  // ── Modo edição ──────────────────────────────────────────────
  return (
    <div className={styles.wrap}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome do Insumo</th>
              <th>Qtd</th>
              <th>Unidade</th>
              <th>Custo Unit. (R$)</th>
              <th>Custo Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {insumos.map((ins, idx) => (
              <tr key={idx} className={styles.row}>
                <td>
                  <input
                    className="input"
                    placeholder="Ex: Arroz Arbóreo"
                    value={ins.nome}
                    onChange={e => update(idx, "nome", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    className="input"
                    placeholder="0"
                    style={{ width: 80 }}
                    value={String(ins.quantidade)}
                    onChange={e => update(idx, "quantidade", e.target.value)}
                  />
                </td>
                <td>
                  <select
                    className="select"
                    style={{ width: 90 }}
                    value={ins.unidade}
                    onChange={e => update(idx, "unidade", e.target.value)}
                  >
                    {UNIDADES.map(u => <option key={u}>{u}</option>)}
                  </select>
                </td>
                <td>
                  <input
                    className="input"
                    placeholder="0,00"
                    style={{ width: 100 }}
                    value={String(ins.custoUnitario ?? "")}
                    onChange={e => update(idx, "custoUnitario", e.target.value)}
                  />
                </td>
                <td>
                  <span className={styles.custoTotal}>
                    {ins.custoTotal ? `R$${Number(ins.custoTotal).toFixed(2)}` : "—"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-danger btn-icon"
                    onClick={() => remove(idx)}
                    title="Remover insumo"
                  >✕</button>
                </td>
              </tr>
            ))}
            {insumos.length === 0 && (
              <tr>
                <td colSpan={6}>
                  <div className={styles.vazio}>
                    <span>🥬</span>
                    <p>Nenhum insumo adicionado ainda.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <button className={`btn btn-secondary btn-sm ${styles.addBtn}`} onClick={add}>
        + Adicionar Insumo
      </button>
    </div>
  );
}