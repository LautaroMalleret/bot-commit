import { GoogleGenerativeAI } from "@google/generative-ai";
import { getApiKey } from "./src/config.js";

async function listModels() {
    const apiKey = getApiKey();
    const genAI = new GoogleGenerativeAI(apiKey);
    
    try {
        // Esto le pide a Google la lista de modelos que TU clave puede usar
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();
        
        console.log("--- MODELOS DISPONIBLES PARA TU CLAVE ---");
        data.models.forEach(m => {
            if (m.supportedGenerationMethods.includes('generateContent')) {
                console.log(`✅ ID: ${m.name.replace('models/', '')}`);
            }
        });
    } catch (e) {
        console.error("Error al listar modelos:", e);
    }
}

listModels();