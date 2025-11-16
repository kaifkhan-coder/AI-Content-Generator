
import { GoogleGenAI } from "@google/genai";
import { ContentType, ToneOfVoice } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a placeholder. Please set your API key for the app to function.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'YOUR_API_KEY_HERE' });

function constructPrompt(topic: string, contentType: ContentType, tone: ToneOfVoice): string {
  let promptDetails = '';
  switch (contentType) {
    case ContentType.SOCIAL_MEDIA_POST:
      promptDetails = 'Keep it concise and engaging. Include 2-3 relevant hashtags at the end.';
      break;
    case ContentType.PHOTO_CAPTION:
      promptDetails = 'Make it engaging and relevant to a potential image. It should be short and catchy.';
      break;
    case ContentType.AD_COPY:
      promptDetails = 'Focus on being compelling and persuasive. Include a clear call-to-action (CTA).';
      break;
    case ContentType.BLOG_POST:
      promptDetails = 'Provide a compelling title, an introduction, at least 3 distinct paragraphs for the body, and a concluding paragraph. Use markdown for formatting headings and lists if appropriate.';
      break;
  }

  return `
    You are an expert content creator and marketing strategist for small businesses.
    Your task is to generate a "${contentType}" about the following topic: "${topic}".
    The tone of voice must be "${tone}".
    
    Instructions:
    - Adhere strictly to the requested content type and tone.
    - ${promptDetails}
    - Ensure the output is high-quality, professional, and ready to be published.
  `;
}

export const generateContent = async (
  topic: string,
  contentType: ContentType,
  tone: ToneOfVoice
): Promise<string> => {
  try {
    const prompt = constructPrompt(topic, contentType, tone);
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    if (error instanceof Error) {
        return `An error occurred while generating content: ${error.message}. Please check your API key and network connection.`;
    }
    return "An unknown error occurred while generating content.";
  }
};
