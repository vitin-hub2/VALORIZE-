export interface BaseArticle {
  title: string;
  metaDescription: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  outline: {
    heading: string;
    content: string;
  }[];
  adsensePlacements: {
    position: string;
    type: string;
    cpcEstimate: string;
    tip: string;
  }[];
  eeatSignals: string[];
}

export interface IndexRates {
  selic: number;
  cdi: number;
  poupanca: number;
  ibovespa: number;
  ifix: number;
  ipca: number;
}

export interface SimulationResult {
  month: number;
  redesFinais: number;
  rendimentoMensal: number;
  capitalAcumulado: number;
  totalGanhos: number;
}
