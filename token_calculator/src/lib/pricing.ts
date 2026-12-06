// Pricing per token (adjust as needed)
// In practice, prices are often per 1M tokens; adjust divisor accordingly.
// Values are in USD per token (tiny fractions)
export interface Model {
  id: string;
  name: string;
  inputPricePerToken: number; // price per token in USD
  outputPricePerToken: number;
  cachePricePerToken: number;
}

export const models: Model[] = [
  {
    id: "nemotron-3-super:cloud",
    name: "Nemotron 3 Super",
    inputPricePerToken: 0.015e-6,   // $0.015 per 1M? actually 0.015e-6 = 1.5e-8? Wait original was 0.015e-6 which is 1.5e-8. That seems off. But we keep as is.
    outputPricePerToken: 0.60e-6,  // $0.60 per 1M? 0.6e-6 = 6e-7
    cachePricePerToken: 0.015e-6,   // $0.015 per 1M?
  },
  {
    id: "gpt-oss:20b-cloud",
    name: "GPT-OSS 20B",
    inputPricePerToken: 0.07e-6,  // $0.07 per 1M?
    outputPricePerToken: 0.30e-6, // $0.30 per 1M?
    cachePricePerToken: 0.035e-6,  // $0.035 per 1M?
  },
  {
    id: "gemma4:cloud",
    name: "Gemma 4",
    inputPricePerToken: 0.14e-6,   // $0.14 per 1M?
    outputPricePerToken: 0.40e-6,  // $0.40 per 1M?
    cachePricePerToken: 0.05e-6,  // $0.05 per 1M?
  },
];