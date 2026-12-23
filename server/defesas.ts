import { Type } from "@google/genai";

export const LIMITE = 320; // caracteres que o campo da mediação aceita

export interface Caso {
  logisticsType: "COLETA" | "FULL";
  sku: string;
  refundValue?: string;
  sellerDefenses: string;
}

/** Corta na última palavra que cabe. Quem garante o limite é o código, não o modelo. */
export function limitar(texto: string, limite = LIMITE): string {
  const limpo = String(texto ?? "").replace(/\s+/g, " ").trim();
  if (limpo.length <= limite) return limpo;
  const corte = limpo.slice(0, limite - 1);
  return corte.slice(0, Math.max(corte.lastIndexOf(" "), limite / 2)).trimEnd() + "…";
}

/** Confere a resposta do modelo: 3 opções, dentro do limite, com a contagem real. */
export function conferir(resposta: any) {
  const opcoes = Array.isArray(resposta?.options) ? resposta.options : [];
  const boas = opcoes
    .filter((o: any) => typeof o?.text === "string" && o.text.trim())
    .slice(0, 3)
    .map((o: any) => {
      const text = limitar(o.text);
      return { ...o, text, charCount: text.length, risk: ["Baixo", "Médio", "Alto"].includes(o.risk) ? o.risk : "Médio" };
    });
  if (!boas.length) throw new Error("O modelo não devolveu nenhuma opção.");
  return { options: boas };
}

export const montarPedido = (c: Caso) => `
Você ajuda o pós-venda de uma loja a contestar devoluções em marketplaces.
Escreva 3 opções de texto com base SOMENTE no relato abaixo. Não invente fatos nem provas.

Relato do vendedor: """${c.sellerDefenses}"""
SKU: ${c.sku}
Envio: ${c.logisticsType === "FULL" ? "FULL (estoque do marketplace, etiqueta amarela)" : "COLETA (transporte oficial)"}
Valor pedido: ${c.refundValue || "não informado"}

Regras:
1. No máximo ${LIMITE} caracteres por texto, contando espaços.
2. Cite o SKU e o que chegou diferente, como está no relato.
3. Não escreva o nome do produto nem a alegação do comprador.
4. Tom formal, claro e respeitoso. Não acuse o comprador sem prova.

Opções:
- 1, Compra Garantida: o item não voltou nas condições originais.
- 2, Logística: o dano ou a troca aconteceu no transporte ou no estoque.
- 3, Evidências: pede a conferência de peso e de imagens da devolução.
`;

export const formatoDaResposta = {
  type: Type.OBJECT,
  required: ["options"],
  properties: {
    options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        required: ["title", "strategy", "text", "risk", "explanation"],
        properties: {
          title: { type: Type.STRING },
          strategy: { type: Type.STRING },
          text: { type: Type.STRING, description: `Texto da contestação, até ${LIMITE} caracteres.` },
          risk: { type: Type.STRING, description: "Chance de a contestação ser negada: Baixo, Médio ou Alto." },
          explanation: { type: Type.STRING, description: "Em uma frase, em que regra e em que fato o texto se apoia." },
        },
      },
    },
  },
};

/** Textos montados sem IA, para quando a chave falta ou a API falha. */
export const opcoesDeReserva = (
  logisticsType: string,
  sku: string,
  refundValue: string,
  sellerDefenses: string
) => {
  const isColeta = logisticsType === "COLETA";
  
  const cleanDefense = sellerDefenses.replace(/['"“”]/g, "").trim().replace(/[.\s]+$/, ""); // o texto já põe o ponto final
  const shortDefense = cleanDefense.length > 50 ? cleanDefense.slice(0, 47) + "..." : cleanDefense;

  // Option 1: Defesa Total - Negativa Firme Baseada na Defesa e SKU
  const baseText1 = `Contestamos a devolução do SKU ${sku}. O item retornou com sérios danos e desconformidades conforme relatado: ${cleanDefense}. Trata-se de clara Violação da Compra Garantida por item não devolvido nas condições originais. Solicitamos reembolso de ${refundValue || "valores"}.`;
  const text1 = limitar(baseText1);

  // Option 2: Proposta de Acordo / Responsabilidade de Transporte ou Estoque
  const baseText2 = `Sobre o SKU ${sku}, registramos divergência e danos físicos na devolução: ${cleanDefense}. Sendo envio via ${isColeta ? "COLETA (coleta oficial)" : "logística FULL (etiqueta amarela)"}, a responsabilidade por avarias/divergências no transporte é da plataforma. Solicitamos indenização de ${refundValue || "valores"}.`;
  const text2 = limitar(baseText2);

  // Option 3: Solicitação de Evidências / Neutro
  const baseText3 = `Contestamos a devolução do SKU ${sku} devido às avarias e danos constatados: ${cleanDefense}. Diante da divergência descrita, solicitamos auditoria oficial dos pesos registrados e imagens da triagem de retorno. Solicitamos estorno imediato de ${refundValue || "valores"} cobrados.`;
  const text3 = limitar(baseText3);

  return {
    options: [
      {
        title: "Opção 1 — Defesa Total",
        strategy: "Violação da Compra Garantida",
        text: text1,
        risk: "Médio" as const,
        charCount: text1.length,
        explanation: `Contesta a devolução com base no SKU e relata as avarias descritas pelo vendedor ("${shortDefense}"), aplicando a regra de item não devolvido nas condições originais.`
      },
      {
        title: "Opção 2 — Responsabilidade Logística",
        strategy: isColeta ? "Responsabilidade do Transporte" : "Responsabilidade do Estoque FULL",
        text: text2,
        risk: "Baixo" as const,
        charCount: text2.length,
        explanation: `Direciona a responsabilidade pela divergência e avaria relatadas ("${shortDefense}") para a logística oficial (${isColeta ? "Coleta" : "Full"}), solicitando o ressarcimento.`
      },
      {
        title: "Opção 3 — Solicitação de Evidências",
        strategy: "Laudo por Peso e Imagem",
        text: text3,
        risk: "Baixo" as const,
        charCount: text3.length,
        explanation: `Exige acareação, pesagem reversa e fotos da triagem de recebimento com base nas avarias físicas informadas pelo vendedor ("${shortDefense}").`
      }
    ]
  };
};
