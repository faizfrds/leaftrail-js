import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export const LEAFTRAIL_CONSTANTS = {
  MODEL_INTENSITY_WH_PER_1K: 0.24,
  PUE: 1.1,
  GRID_INTENSITY_G_PER_KWH: 400,
  WATER_ML_PER_WH: 0.26,
  REGION_CFE_DATA: {
    "us-central1": 0.87,
    "europe-north2": 1.00,
    "us-east1": 0.52,
  } as Record<string, number>,
};

export class Leaftrail {
  private ai: GoogleGenAI;
  private region: string;

  constructor(config: { apiKey: string; region?: string }) {
    this.ai = new GoogleGenAI({ apiKey: config.apiKey });
    this.region = config.region || "us-central1";
  }

  async generateContent(prompt: string) {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const tokens = response.usageMetadata?.totalTokenCount || 0;
    const energyWh = (LEAFTRAIL_CONSTANTS.MODEL_INTENSITY_WH_PER_1K * (tokens / 1000)) * LEAFTRAIL_CONSTANTS.PUE;
    const cfeFactor = LEAFTRAIL_CONSTANTS.REGION_CFE_DATA[this.region] || 0.5;
    
    return {
      response,
      trace: {
        tokens,
        region: this.region,
        carbonKg: (energyWh * (LEAFTRAIL_CONSTANTS.GRID_INTENSITY_G_PER_KWH / 1000) * (1 - cfeFactor)) / 1000,
        waterLiters: (energyWh * LEAFTRAIL_CONSTANTS.WATER_ML_PER_WH) / 1000,
        energyKWh: energyWh / 1000
      }
    };
  }
}