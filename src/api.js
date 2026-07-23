import { GoogleGenerativeAI } from "@google/generative-ai";

export const generateCommitMessage = async (diff, apiKey) => {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Probamos con "gemini-1.5-flash". 
    // Si sigue fallando, podés cambiarlo a "gemini-pro"
    // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });


    const prompt = `
    Actúa como un experto en Git. 
    Analiza este 'git diff' y genera un mensaje de commit siguiendo 'Conventional Commits'.
    Idioma: Español.
    Respuesta: Solo el mensaje, sin formato markdown ni explicaciones.
    
    Diff:
    ${diff}
    `;

    try {
        const result = await model.generateContent(prompt);
        const response = result.response;
        return response.text().trim().replace(/['"`]/g, ''); 
    } catch (error) {
        // Si el error es un 404, probamos con el modelo alternativo automáticamente
        if (error.message.includes('404') || error.message.includes('not found')) {
            throw new Error('MODEL_NOT_FOUND');
        }
        if (error.message.includes('401')) {
            throw new Error('API_KEY_INVALID');
        }
        throw error;
    }
};