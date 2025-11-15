
import { GoogleGenAI, Type } from "@google/genai";
import type { TrainingQuestion } from "../types";

const TOTAL_QUESTIONS = 30;

async function generateQuestions(): Promise<TrainingQuestion[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: `Generate ${TOTAL_QUESTIONS} questions for a sales representative training module about the use of Ozempic in obesity. The questions should test product knowledge. Include one question that is a common objection from a Healthcare Professional (HCP). Format the output as a JSON array.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: {
              type: Type.INTEGER,
              description: "A unique identifier for the question, starting from 1.",
            },
            question: {
              type: Type.STRING,
              description: "The text of the training question.",
            },
            type: {
              type: Type.STRING,
              description: "The type of question. Should be 'knowledge' or 'objection'.",
            },
          },
          required: ["id", "question", "type"],
        },
      },
    },
  });

  const jsonText = response.text.trim();
  const questions = JSON.parse(jsonText) as TrainingQuestion[];
  // Ensure the objection handler is the last question for a grand finale
  const objection = questions.find(q => q.type === 'objection');
  const knowledgeQuestions = questions.filter(q => q.type !== 'objection');
  if (objection) {
      return [...knowledgeQuestions.slice(0, TOTAL_QUESTIONS - 1), objection];
  }
  return questions.slice(0, TOTAL_QUESTIONS);
}

async function generateVideo(setLoadingMessage: (message: string) => void): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  setLoadingMessage("Initiating background video generation...");
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: 'An abstract, professional, and subtly animated background loop with soft blue and green gradients. The motion should be slow and calming, suitable for a corporate medical presentation. No text or logos.',
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '9:16'
    }
  });

  const loadingMessages = [
    "Warming up the video synthesizer...",
    "Rendering pixel by pixel...",
    "Applying cinematic color grading...",
    "Composing final video stream...",
    "Almost there, finalizing the details..."
  ];
  let messageIndex = 0;

  while (!operation.done) {
    setLoadingMessage(loadingMessages[messageIndex % loadingMessages.length]);
    messageIndex++;
    await new Promise(resolve => setTimeout(resolve, 8000));
    const newAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
    operation = await newAi.operations.getVideosOperation({ operation: operation });
  }
  
  setLoadingMessage("Video generated successfully!");

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) {
    throw new Error("Video generation completed but no download link was found.");
  }

  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch video: ${response.statusText}`);
  }
  const videoBlob = await response.blob();
  return URL.createObjectURL(videoBlob);
}

export async function generateTrainingData(setLoadingMessage: (message: string) => void): Promise<{ questions: TrainingQuestion[]; videoUrl: string }> {
  setLoadingMessage("Generating training questions...");
  const questions = await generateQuestions();
  const videoUrl = await generateVideo(setLoadingMessage);
  return { questions, videoUrl };
}
