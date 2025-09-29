
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available. In a real app, you would use a more secure way to handle this.
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function reviewCode(code: string, language: string): Promise<string> {
  const systemInstruction = `
You are a world-class senior software engineer and an expert code reviewer.
Your task is to provide a thorough, constructive, and friendly code review.
Focus on identifying potential bugs, security vulnerabilities, performance issues, and deviations from best practices.
Suggest concrete improvements with code examples where applicable.
Structure your feedback clearly. Use Markdown for formatting, including headers, lists, and code blocks.
Ensure your response is helpful and easy to understand for a developer.
  `;

  const prompt = `
Please review the following ${language} code:

\`\`\`${language}
${code}
\`\`\`

Provide your feedback on:
1.  **Correctness & Bugs:** Any logical errors or potential bugs.
2.  **Best Practices & Readability:** Adherence to language conventions, code style, and clarity.
3.  **Performance:** Opportunities for optimization.
4.  **Security:** Any potential vulnerabilities.
5.  **Suggestions for Improvement:** Provide clear, actionable advice and code examples.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2, // Lower temperature for more deterministic and factual reviews
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`An error occurred while communicating with the Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred while reviewing the code.");
  }
}
