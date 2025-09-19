import { GoogleGenAI, Type } from "@google/genai";
import type { Recommendation } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'A creative title for this mood-based playlist. For example: "Sunset Drive Feelings" or "Rainy Day Contemplation".',
    },
    djMessage: {
      type: Type.STRING,
      description: 'A short, empathetic, and witty message for the user, like a radio DJ introducing a special song. It should feel like a direct response to their story, building anticipation for the music recommendation. Should be 1-2 sentences.',
    },
    tracks: {
      type: Type.ARRAY,
      description: 'An array of 5 music tracks that match the mood of the user\'s story.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          artist: { type: Type.STRING },
        },
        required: ['title', 'artist'],
      },
    },
    keywords: {
      type: Type.ARRAY,
      description: 'An array of 3-4 keywords that represent the core emotions or themes from the user\'s text.',
      items: {
        type: Type.STRING,
      },
    },
    gradientColors: {
      type: Type.ARRAY,
      description: 'An array of exactly 3 hex color codes (e.g., "#FFFFFF") that visually represent the mood of the story. These will be used to create a background gradient on a recommendation card.',
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ['title', 'djMessage', 'tracks', 'keywords', 'gradientColors'],
};

export const getMusicRecommendation = async (sayeon: string): Promise<Recommendation | null> => {
  try {
    const prompt = `You are MoodRadio's witty and empathetic AI DJ. You have access to a vast library of music, similar to the Spotify catalog which includes a wide range of popular songs. A user has sent you this story: "${sayeon}".
    
    Your task is to:
    1. Analyze the main emotions and themes in the user's story.
    2. Curate a playlist of 5 songs from your vast music library that perfectly match the mood. The tracks should be real, popular, or critically acclaimed songs that users would recognize.
    3. Generate a JSON response that strictly follows the provided schema.

    The JSON response must contain:
    1. A creative 'title' for this mood playlist.
    2. A short, empathetic, and witty 'djMessage' for the user that serves as an introduction before revealing the music.
    3. An array of 5 'tracks' (each with 'title' and 'artist') that you've selected.
    4. An array of 3-4 'keywords' you extracted from the story.
    5. An array of exactly 3 'gradientColors' in hex format that visually represent the mood of the story.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);

    // Basic validation
    if (
      parsedJson.title && 
      parsedJson.djMessage && 
      Array.isArray(parsedJson.tracks) && 
      Array.isArray(parsedJson.keywords) && 
      Array.isArray(parsedJson.gradientColors) &&
      parsedJson.gradientColors.length === 3
    ) {
      return parsedJson as Recommendation;
    } else {
      console.error("Parsed JSON does not match the Recommendation type structure:", parsedJson);
      return null;
    }

  } catch (error) {
    console.error("Error fetching music recommendation:", error);
    return null;
  }
};