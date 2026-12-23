// O que fica salvo no navegador de quem usa.
export const CHAVE_HISTORICO = "ml_mediation_history";
export const CHAVE_TEXTOS = "ml_ready_texts";

export function lerGuardado<T>(chave: string, padrao: T): T {
  try {
    return JSON.parse(localStorage.getItem(chave) ?? "") as T;
  } catch {
    return padrao;
  }
}

export function guardar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    console.error("Não consegui salvar no navegador:", erro);
  }
}
