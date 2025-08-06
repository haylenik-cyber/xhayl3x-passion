
import { CoPilotMode, Tone } from '../types.ts';

export const generateAiResponse = async (
  mode: CoPilotMode,
  tone: Tone,
  userInput: string,
  userGoal: string = ''
): Promise<string[]> => {
  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mode, tone, userInput, userGoal }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ error: 'An unknown API error occurred.' }));
      throw new Error(errorData.error || `Request failed with status ${res.status}`);
    }

    const data = await res.json();
    if (data.suggestions) {
        return data.suggestions;
    } else {
        throw new Error("Invalid response structure from API.");
    }
  } catch (error: any) {
    console.error('Frontend API call failed:', error);
    // Propagate a user-friendly message
    throw new Error(error.message || 'An error occurred while communicating with the AI. Please try again later.');
  }
};