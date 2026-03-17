import { GenerateContentResponse } from "@google/genai";
export declare const LEAFTRAIL_CONSTANTS: {
    MODEL_INTENSITY_WH_PER_1K: number;
    PUE: number;
    GRID_INTENSITY_G_PER_KWH: number;
    WATER_ML_PER_WH: number;
    REGION_CFE_DATA: Record<string, number>;
};
export declare class Leaftrail {
    private ai;
    private region;
    constructor(config: {
        apiKey: string;
        region?: string;
    });
    generateContent(prompt: string): Promise<{
        response: GenerateContentResponse;
        trace: {
            tokens: number;
            region: string;
            carbonKg: number;
            waterLiters: number;
            energyKWh: number;
        };
    }>;
}
