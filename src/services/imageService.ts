import openai from "./openai";
import brandGuide from "../brand/tipsyTide";

export async function buildPrompt(concept: string): Promise<string> {
  return `
${brandGuide}

CONCEPT

${concept}
`;
}