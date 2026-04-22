// src/services/automation.service.ts

export interface AutoGenerateRequest {
  nomePreparacao: string;
  categoria?: string;
  numeroPorcoes?: number;
  observacoes?: string;
}

export async function gerarFichaAutomaticaApi(input: AutoGenerateRequest) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

  const token = typeof window !== "undefined"
    ? localStorage.getItem("@fichachef:token")
    : null;

  const response = await fetch(`${apiUrl}/technical-sheets/auto-generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message ?? `Erro ${response.status} ao gerar ficha.`);
  }

  const json = await response.json();
  return json.data;
}
