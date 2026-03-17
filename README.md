# @faizfrds/leaftrail

Environmental impact observability for Google Gemini API calls.

`leaftrail` is a lightweight wrapper around the Google GenAI SDK that provides real-time estimates of the energy consumed, carbon emitted, and water used for every API call you make to Gemini models.

## Installation

```bash
npm install @faizfrds/leaftrail @google/genai
```
*(Note: `@google/genai` is a peer dependency and must be installed alongside this package).*

## Usage

Leaftrail provides a `Leaftrail` class that you can use to generate content. It returns both the standard Gemini response and a precise `trace` object containing the environmental impact of the request based on the data center region.

```typescript
import { Leaftrail } from '@faizfrds/leaftrail';

// Initialize with your Google Gemini API key
// Optionally provide the GCP region your model is running in (defaults to 'us-central1')
const leaftrail = new Leaftrail({
  apiKey: process.env.GEMINI_API_KEY,
  region: 'us-central1'
});

async function main() {
  const result = await leaftrail.generateContent("Write a short poem about sustainability.");
  
  // The standard Gemini response object
  console.log(result.response.text);

  // The environmental trace for this specific API call
  console.log("--- Environmental Impact ---");
  console.log(`Tokens Processed: ${result.trace.tokens}`);
  console.log(`Region: ${result.trace.region}`);
  console.log(`Energy Used: ${result.trace.energyKWh.toFixed(6)} kWh`);
  console.log(`Carbon Emitted: ${result.trace.carbonKg.toFixed(6)} kg`);
  console.log(`Water Consumed: ${result.trace.waterLiters.toFixed(6)} Liters`);
}

main();
```

## How it works
Leaftrail calculates impact based on several factors:
- **Token Count:** The number of tokens processed in the request.
- **Model Intensity:** Estimated energy required per 1k tokens (Wh).
- **PUE (Power Usage Effectiveness):** The efficiency of the data center.
- **Grid Intensity:** Average carbon intensity of the local energy grid (gCO2eq/kWh).
- **CFE (Carbon Free Energy) Data:** Real-world data center statistics used to discount carbon emissions for regions running heavily on renewable energy.

## Supported Regions for CFE Data
Currently, specific CFE discounts are applied for the following regions:
- `us-central1` (87% CFE)
- `us-east1` (52% CFE)
- `europe-north2` (100% CFE! 🍃)

*(Unlisted regions default to a generic 50% CFE assumption).*

## License
Apache-2.0
