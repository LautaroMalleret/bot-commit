# 🤖 bot-commit

> Transforma tus cambios de código en mensajes de commit profesionales siguiendo el estándar de **Conventional Commits**, impulsado por la IA de Google Gemini.

[![npm version](https://img.shields.io/npm/v/bot-commit.svg)](https://www.npmjs.com/package/bot-commit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

¿Cansado de escribir mensajes como `fix`, `cambios` o `listo`? `bot-commit` analiza tus archivos preparados (*staged*), entiende el contexto de tus modificaciones y te sugiere un mensaje claro, estandarizado y profesional.

---

## ✨ Características

- 🧠 **IA Inteligente:** Utiliza el modelo Gemini de Google para analizar el `git diff`.
- 📝 **Estandarización:** Sigue la norma de **Conventional Commits** (`feat:`, `fix:`, `docs:`, etc.).
- 🛠 **Interactivo:** Edita, regenera o acepta la sugerencia directamente desde la terminal.
- 🔒 **Seguro:** Tu API Key se guarda localmente en tu máquina, nunca se sube a la nube.
- ⚡ **Productividad:** Ahorra tiempo y mantiene un historial de Git impecable.

---

## 🚀 Instalación

Instala la herramienta de forma global usando `npm`:

```bash
npm install -g bot-commit