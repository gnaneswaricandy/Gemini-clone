import { GoogleGenAI } from '@google/genai';
const apiKey = "AIzaSyDWXaTUmp_TSqPNNEE_QONgupI-CNgKjmA";

const ai = new GoogleGenAI({apiKey: apiKey});

async function Gemini(prompt) {

  try {
    const data = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });


    console.log("API RESPONSE:", data);

    if (data.candidates && data.candidates.length > 0) {
      return data.candidates[0].content.parts[0].text;
    }

    return "No response from AI";

  } catch (error) {
    console.error(error);
    return "Error fetching response";
  }
}

export default Gemini;