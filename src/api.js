const prompt = `
Actúa como un experto en Git. Analiza el siguiente "git diff" y genera un mensaje de commit siguiendo el estándar de "Conventional Commits".
- Formato: <tipo>(<alcance opcional>): <descripción corta en minúsculas>
- Tipos permitidos: feat, fix, docs, style, refactor, perf, test, chore.
- No incluyas explicaciones, solo el texto del commit.
- El idioma del mensaje debe ser español.

Diff:
${diff}
`;