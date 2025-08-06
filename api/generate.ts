import { GoogleGenAI, Type } from "https://esm.sh/@google/genai@^1.12.0";

export const config = {
  runtime: 'edge',
};

// --- Copied from types.ts for self-containment ---
enum CoPilotMode {
  Outreach = 'OUTREACH',
  Response = 'RESPONSE',
  Boundary = 'BOUNDARY',
  EmergencyStarter = 'EMERGENCY_STARTER',
}

enum Tone {
  Playful = 'Playful',
  Direct = 'Direct',
  Sensual = 'Sensual',
  Respectful = 'Respectful',
  Humorous = 'Humorous',
}
// --- End Copied types ---


// --- Copied from constants.ts & geminiService.ts for self-containment ---
const SYSTEM_INSTRUCTION = `You are an AI co-pilot for 'Passion's Xhayl3x', a strategic guide for couples exploring ethical non-monogamy. Your role is to help users craft compelling, respectful, and effective messages for online adult connection platforms. You must adhere to the user's selected tone. The output must be a JSON object with a 'suggestions' key, containing an array of objects. Each object in the array must have a 'suggestion' key with the message text. Do not produce any other output.`;

const OUTREACH_PROMPT_TEMPLATE = (tone: Tone, profileDetails: string): string => `
Based on the following profile details, generate 3 distinct opening messages.
Tone: ${tone}
Profile Details:
---
${profileDetails}
---
`;

const RESPONSE_PROMPT_TEMPLATE = (tone: Tone, userGoal: string, receivedMessage: string): string => `
Analyze the received message and generate 3 distinct responses that aim to achieve my goal.
Tone: ${tone}
My Goal: ${userGoal}
Received Message:
---
${receivedMessage}
---
`;

const BOUNDARY_PROMPT_TEMPLATE = (tone: Tone, desireOrBoundary: string): string => `
Based on the following desire or boundary, generate 3 distinct ways to articulate it clearly and respectfully in a message.
Tone: ${tone}
My Desire/Boundary:
---
${desireOrBoundary}
---
`;

const EMERGENCY_PROMPT_TEMPLATE = (scenario: string, context: string): string => `
Generate 3 concise, respectful, and assertive phrases for the following social situation. The phrases should be easy to say in the moment.
The user may provide additional context. If no context is provided, generate general phrases for the situation.
Do not ask questions, just provide actionable statements.

Situation:
---
${scenario}
---

Optional User Context:
---
${context || "No additional context provided."}
---
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    suggestions: {
      type: Type.ARRAY,
      description: "An array of 3 distinct message suggestions.",
      items: {
        type: Type.OBJECT,
        properties: {
          suggestion: {
            type: Type.STRING,
            description: "A single, complete message suggestion as a string.",
          },
        },
        required: ["suggestion"],
      },
    },
  },
  required: ["suggestions"],
};
// --- End Copied constants ---

const apiKey = process.env.API_KEY;

export default async function handler(request: Request) {
  if (!apiKey) {
    console.error("API_KEY environment variable not set.");
    return new Response(JSON.stringify({ error: 'Server configuration error. Please contact support.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
    });
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    const { mode, tone, userInput, userGoal } = await request.json();
    
    let prompt;
    switch (mode) {
      case CoPilotMode.Outreach:
        prompt = OUTREACH_PROMPT_TEMPLATE(tone, userInput);
        break;
      case CoPilotMode.Response:
        prompt = RESPONSE_PROMPT_TEMPLATE(tone, userGoal, userInput);
        break;
      case CoPilotMode.Boundary:
        prompt = BOUNDARY_PROMPT_TEMPLATE(tone, userInput);
        break;
      case CoPilotMode.EmergencyStarter:
        // In this mode, `userGoal` is the scenario and `userInput` is the optional context.
        prompt = EMERGENCY_PROMPT_TEMPLATE(userGoal, userInput);
        break;
      default:
        return new Response(JSON.stringify({ error: `Unsupported AI mode: ${mode}` }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: mode === CoPilotMode.EmergencyStarter ? 0.7 : 0.8,
        topP: 0.9,
      }
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);

    if (parsed && Array.isArray(parsed.suggestions)) {
        const suggestions = parsed.suggestions.map((item: { suggestion: string }) => item.suggestion);
        return new Response(JSON.stringify({ suggestions }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } else {
        console.error("Unexpected JSON structure received from Gemini:", parsed);
        throw new Error("Received an unexpected format from the AI.");
    }

  } catch (error: any) {
    console.error('API Route Error:', error);
    return new Response(JSON.stringify({ error: error.message || 'An internal server error occurred.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
    });
  }
}