export interface DefenseOption {
  title: string;
  strategy: string;
  text: string;
  risk: "Baixo" | "Médio" | "Alto";
  charCount: number;
  explanation: string;
}

export interface SavedDispute {
  id: string;
  date: string;
  logisticsType: "COLETA" | "FULL";
  sku: string;
  productName: string;
  refundValue: string;
  mlClaim: string;
  sellerDefenses: string;
  status: "Aguardando" | "Ganho" | "Perdido";
  options?: DefenseOption[];
}

export interface ReadyText {
  id: string;
  title: string;
  category: string;
  text: string;
  charCount: number;
}
