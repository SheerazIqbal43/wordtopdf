import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please provide a valid API Key.");
  }
  return new GoogleGenAI({ apiKey });
};

export const enhanceDocumentContent = async (rawText: string): Promise<string> => {
  const ai = getAiClient();
  
  // Truncate if too long to avoid token limits in this demo (approx 30k chars safely)
  const truncatedText = rawText.length > 50000 ? rawText.substring(0, 50000) + "\n...[Content Truncated]..." : rawText;

  const prompt = `
    You are a professional document formatter and editor. 
    I will provide you with the raw text content of a document.
    
    Your task is to:
    1. Reconstruct the document into semantic HTML5.
    2. Use Tailwind CSS classes to style the document professionally (e.g., prose, font-serif for headings, clean spacing).
    3. Fix any obvious typo or formatting errors found in the OCR/extraction process.
    4. Ensure headings, lists, and paragraphs are correctly structured.
    5. Do NOT summarize. Keep the content as close to the original length and detail as possible.
    6. Return ONLY the raw HTML string inside a <div> wrapper. Do not include \`\`\`html blocks.
    
    Input Text:
    ${truncatedText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    let html = response.text || "<p>Error generating content.</p>";
    
    // Cleanup markdown code blocks if present
    html = html.replace(/```html/g, '').replace(/```/g, '');
    
    return html;
  } catch (error) {
    console.error("Gemini Enhancement Error:", error);
    throw error;
  }
};
