// Pricing per token (adjust as needed)
// In practice, prices are often per 1M tokens; adjust divisor accordingly.
export interface Model {
  id: string;
  name: string;
  inputPricePerToken: number; // price per token in KRW
  outputPricePerToken: number;
  cachePricePerToken: number;
}

export const models: Model[] = [
  {
    id: "nemotron-3-super:cloud",
    name: "Nemotron 3 Super",
    inputPricePerToken: 0.0002,   // $0.015
    outputPricePerToken: 0.0006,  // $0.60
    cachePricePerToken: 0.0001,   // $0.015
  },
  {
    id: "gpt-oss:20b-cloud",
    name: "GPT-OSS 20B",
    inputPricePerToken: 0.00015,  // $0.07
    outputPricePerToken: 0.00045, // $0.30
    cachePricePerToken: 0.00008,  // $0.035
  },
  {
    id: "gemma4:cloud",
    name: "Gemma 4",
    inputPricePerToken: 0.0001,   // $0.14
    outputPricePerToken: 0.0003,  // $0.40
    cachePricePerToken: 0.00005,  // $0.05
  },
];