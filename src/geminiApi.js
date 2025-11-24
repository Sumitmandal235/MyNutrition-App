/**
 * A shared fetch function with exponential backoff retry logic.
 */
const fetchWithRetry = async (url, options, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        // FIX: proper template string
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.warn(`Attempt ${i + 1} failed: ${error.message}`);
      if (i < retries - 1) {
        await new Promise(res => setTimeout(res, delay));
        delay *= 2; // Exponential backoff
      } else {
        console.error("Final fetch attempt failed:", error);
        throw error; // Rethrow the last error
      }
    }
  }
};

// --- IMPORTANT ---
// This reads the key from the .env file you must create
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
// --- END ---

/**
 * Calls the Gemini API to get a JSON response (like a meal plan).
 */
export const callGeminiJsonApi = async (payload) => {
  if (!apiKey) {
    throw new Error("API key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }
  try {
    const result = await fetchWithRetry(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const candidate = result.candidates?.[0];
    if (candidate && candidate.content?.parts?.[0]?.text) {
      const jsonText = candidate.content.parts[0].text;
      // More robust: strip optional ```json ... ``` fences if present
      const cleanedJsonText = jsonText
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '');
      return JSON.parse(cleanedJsonText);
    } else {
      console.error("Invalid response structure from API:", result);
      if (result.error?.message?.includes("API key not valid")) {
        throw new Error("Your API key is not valid. Please check your .env file.");
      }
      throw new Error("Invalid response structure from API.");
    }
  } catch (err) {
    console.error("Error parsing AI response:", err);
    throw new Error(err.message || "AI failed to generate a valid plan. Please try again.");
  }
};

/**
 * Calls the Gemini API to get a text response (for the Q&A).
 */
export const callGeminiTextApi = async (payload) => {
  if (!apiKey) {
    throw new Error("API key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }
  try {
    const result = await fetchWithRetry(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const candidate = result.candidates?.[0];
    let text = "Sorry, I couldn't find an answer to that.";
    let sources = [];

    if (candidate?.content?.parts?.[0]?.text) {
      text = candidate.content.parts[0].text;
    }

    const groundingMetadata = candidate?.groundingMetadata;
    if (groundingMetadata?.groundingAttributions) {
      sources = groundingMetadata.groundingAttributions
        .map(attribution => ({
          uri: attribution.web?.uri,
          title: attribution.web?.title,
        }))
        .filter(source => source.uri && source.title);
    }

    return { text, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error.message.includes("API key not valid")) {
      throw new Error("Your API key is not valid. Please check your .env file.");
    }
    throw new Error("Sorry, an error occurred. Please try again.");
  }
};

// --- JSON Schemas for AI ---
export const mealSchema = {
  type: "OBJECT",
  properties: {
    name: { type: "STRING" },
    cals: { type: "NUMBER" },
    p: { type: "NUMBER" },
    c: { type: "NUMBER" },
    f: { type: "NUMBER" },
    micros: { type: "STRING", description: "e.g., Rich in Iron & Vitamin C" }
  },
  required: ["name", "cals", "p", "c", "f", "micros"]
};

export const fullPlanSchema = {
  type: "OBJECT",
  properties: {
    breakfast: mealSchema,
    lunch: mealSchema,
    dinner: mealSchema,
    snack: mealSchema
  },
  required: ["breakfast", "lunch", "dinner", "snack"] // FIX: normal quotes/spaces
};
