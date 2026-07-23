#!/usr/bin/env node
import { getApiKey, setApiKey } from '../src/config.js';
import { getStagedDiff, makeCommit } from '../src/git.js';
import { generateCommitMessage } from '../src/api.js';
import inquirer from 'inquirer';
import ora from 'ora';

async function main() {
  // 1. Validar API Key
  let apiKey = getApiKey();
  if (!apiKey) {
    const { key } = await inquirer.prompt([{ name: 'key', message: 'Ingresa tu Gemini API Key:' }]);
    setApiKey(key);
    apiKey = key;
  }

  // 2. Obtener cambios de Git
  const diff = await getStagedDiff();
  if (!diff) {
    console.log("❌ No hay cambios en el stage. Usa 'git add' primero.");
    return;
  }

  // 3. Generar mensaje con IA
  const spinner = ora('Analizando cambios...').start();
  const suggestion = await generateCommitMessage(diff, apiKey);
  spinner.stop();

  console.log(`\n💡 Propuesta: ${suggestion}\n`);

  // 4. Menú de decisión
  const { action } = await inquirer.prompt([{
    type: 'list',
    name: 'action',
    message: '¿Qué quieres hacer?',
    choices: [
      { name: '✅ Aceptar y guardar', value: 'accept' },
      { name: '✏️ Editar', value: 'edit' },
      { name: '🔄 Regenerar', value: 'retry' },
      { name: '❌ Cancelar', value: 'cancel' }
    ]
  }]);

  if (action === 'accept') {
    await makeCommit(suggestion);
    console.log("🚀 Commit realizado con éxito.");
  }
  // ... implementar los otros casos
}

main();