import { GoogleGenerativeAI } from "@google/generative-ai";

export const generateCommitMessage = async (diff, apiKey) => {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const prompt = `
    Eres un bot que SOLO genera mensajes de commit.
    Analiza este diff y responde ÚNICAMENTE con el mensaje de commit, sin introducciones, sin explicaciones y sin bloques de código.
    Usa el estándar Conventional Commits.
    Idioma: Español.

    Diff:
    ${diff}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text().trim();

        // --- LOGICA DE LIMPIEZA EXTRA ---
        // 1. Quitar bloques de markdown si la IA los pone (```text ... ```)
        text = text.replace(/```[a-z]*\n([\s\S]*?)\n```/g, '$1');
        
        // 2. Si la IA devuelve varias líneas, nos quedamos con la primera 
        // (así evitamos las "opciones" o explicaciones de abajo)
        const lines = text.split('\n').filter(line => line.trim() !== '');
        
        // Buscamos la línea que parezca un commit (tipo: descripción)
        const commitLine = lines.find(l => l.includes(':')) || lines[0];

        return commitLine.trim().replace(/['"`]/g, ''); 

    } catch (error) {
        if (error.message.includes('401')) throw new Error('API_KEY_INVALID');
        throw error;
    }
};