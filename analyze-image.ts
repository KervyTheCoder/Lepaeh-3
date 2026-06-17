import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

async function run() {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Download image
    const response = await fetch('https://i.postimg.cc/q72DHffc/road-map.jpg');
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    const result = await ai.models.generateContent({
      model: "gemini-1.5-pro",
      contents: [
        {
          role: "user",
          parts: [
            { inlineData: { data: buffer.toString("base64"), mimeType: "image/jpeg" } },
            { text: "Describe EXACTLY how the map pins look in this image. Detailed CSS shape, colors, what is inside them, shadow, stick, everything. Be extremely precise." }
          ]
        }
      ]
    });
    console.log(result.text);
  } catch(e) {
    console.error(e);
  }
}
run();
