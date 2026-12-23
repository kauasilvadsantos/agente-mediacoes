import type { ReadyText } from "./tipos";

export const TEMPLATES = [
  {
    name: "Exemplo: objeto trocado na devolução",
    logisticsType: "COLETA" as const,
    sku: "EX-001",
    productName: "Grade Radiador Honda Civic G10 2017 2018 2019",
    refundValue: "R$ 500,00 + R$ 100,00",
    mlClaim: "O comprador disse que a embalagem chegou bem, mas faltam partes ou acessórios.",
    sellerDefenses: "informamos que ao inves de recebermos a grade, recebemos um pedaço de madeira dentro da embalagem, o cliente agiu de má fé e devolveu uma mandeira no lugar da grade, solicitamos o reembolso no valor de R$ 500,00 + R$ 100,00 da tarifa de devolução."
  },
  {
    name: "Caixa Vazia (Celular Roubado)",
    logisticsType: "FULL" as const,
    sku: "CEL-G30-01",
    productName: "Smartphone Moto G30 128GB XT2129",
    refundValue: "R$ 1.250,00",
    mlClaim: "O produto foi devolvido porque o comprador se arrependeu.",
    sellerDefenses: "Conferimos o pacote devolvido pela triagem do Full e a caixa do aparelho celular veio vazia, com o selo provetor de fábrica rompido. O peso registrado na devolução diverge severamente do peso de saída do item. Solicitamos indenização total por desvio operacional interna."
  },
  {
    name: "Eletrônico Quebrado (Outra Marca)",
    logisticsType: "COLETA" as const,
    sku: "TECL-RGB-X",
    productName: "Teclado Mecânico Gamer RGB Silent",
    refundValue: "R$ 319,90",
    mlClaim: "O comprador abriu reclamação alegando defeito de fabricação do produto.",
    sellerDefenses: "A devolução deste SKU chegou com um teclado totalmente diferente de outra marca (marca multilaser barata e suja), contendo um número de série que não pertence ao nosso lote. O produto enviado por nós era novo e lacrado. Fraude de devolução evidente."
  },
  {
    name: "Falta de Acessórios (Grade civ)",
    logisticsType: "COLETA" as const,
    sku: "EX-001-KIT",
    productName: "Grade Radiador Honda Civic G10 + Kit Presilhas",
    refundValue: "R$ 100,00",
    mlClaim: "Faltam partes essenciais para a instalação.",
    sellerDefenses: "O comprador alegou falta de partes, mas rege a política de Compra Garantida que o produto original devia ser recusado ou devolvido intacto. O cliente reteve o kit de presilhas físicas e enviou a grade quebrada de fabricação antiga alheia."
  }
];

export const DEFAULT_READY_TEXTS: ReadyText[] = [
  {
    id: "ready-1",
    title: "Fraude de Madeira na Devolução",
    category: "Fraude de Conteúdo",
    text: "Contestamos a devolução do SKU {SKU}. Embalagem oficial foi recebida com pedaço de madeira de peso totalmente incompatível com o produto real. Solicitamos abertura imediata de acareação de peso e reembolso de {VALOR} devido à Violação da Compra Garantida por má-fé constatada na entrega.",
    charCount: 285
  },
  {
    id: "ready-2",
    title: "Caixa Vazia / Roubo em CD FULL",
    category: "Logística FULL",
    text: "Sobre o SKU {SKU} (FULL, etiqueta amarela), a triagem recebeu embalagem violada/vazia no CD. Como a expedição e recebimento físico reversor são de total responsabilidade do estoque do FULL, solicitamos indenização do valor de {VALOR} conforme políticas de proteção contra desvio operacional.",
    charCount: 287
  },
  {
    id: "ready-3",
    title: "Item Devolvido com Marcas de Mau Uso",
    category: "Mau Uso",
    text: "Contestamos o reembolso do SKU {SKU}. O comprador devolveu o item com severas marcas de mau uso e imperícia de instalação física, quebrando travas de fixação. Item não devolvido nas condições originais, violando as regras da Compra Garantida. Solicitamos o estorno do valor integral.",
    charCount: 280
  },
  {
    id: "ready-4",
    title: "Produto Devolvido Trocado / Peça Antiga",
    category: "Fraude de Conteúdo",
    text: "Prezada mediação, o SKU {SKU} devolvido foi substituído por uma peça antiga, usada e suja de outra especificação. Trata-se de fraude física de conteúdo e enriquecimento ilícito do comprador. Solicitamos a retenção da devolução e estorno da peça no valor de {VALOR} + tarifa de frete.",
    charCount: 288
  },
  {
    id: "ready-5",
    title: "Dano ou Quebra no Trânsito (Coleta)",
    category: "Responsabilidade Logística",
    text: "O produto SKU {SKU} foi enviado conferido e em perfeitas condições. A avaria física apresentada no retorno decorre estritamente de manuseio inadequado da coleta oficial. Solicitamos que o Mercado Livre assuma a Responsabilidade do transportador/coleta e efetue a indenização tarifária.",
    charCount: 281
  }
];

export const READY_CATEGORIES = [
  "Todos",
  "Fraude de Conteúdo",
  "Logística FULL",
  "Responsabilidade Logística",
  "Mau Uso",
  "Outros"
];
