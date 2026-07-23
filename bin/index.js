#!/usr/bin/env node

import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { getApiKey, saveApiKey, deleteApiKey } from '../src/config.js';
import { getStagedDiff, commitChanges } from '../src/git.js';
import { generateCommitMessage } from '../src/api.js';

async function main() {
    console.log(chalk.magenta.bold('\n🤖 BOT COMMIT CLI\n'));

    // 1. Gestión de API Key
                deleteApiKey();

    let apiKey = getApiKey();
    if (!apiKey) {
        const response = await inquirer.prompt([{
            type: 'input',
            name: 'key',
            message: 'No se encontró API Key. Pegala aquí (de Google AI Studio):',
            validate: input => input.length > 10 || 'Clave inválida'
        }]);
        apiKey = response.key;
        saveApiKey(apiKey);
    }

    try {
        // 2. Obtener cambios de Git
        const diff = await getStagedDiff();
        if (!diff) {
            console.log(chalk.yellow('⚠️  No hay cambios preparados. Usá "git add ." primero.'));
            return;
        }

        // 3. Generar mensaje con IA
        const spinner = ora('Analizando tus cambios con Gemini...').start();
        let suggestion = await generateCommitMessage(diff, apiKey);
        spinner.succeed('¡Mensaje generado!');

        console.log(chalk.gray('\n----------------------------------------'));
        console.log(chalk.white.bold(suggestion));
        console.log(chalk.gray('----------------------------------------\n'));

        // 4. Menú de decisión
        const { action } = await inquirer.prompt([{
            type: 'list',
            name: 'action',
            message: '¿Qué quieres hacer?',
            choices: [
                { name: '✅ Aceptar y guardar commit', value: 'accept' },
                { name: '✏️  Editar mensaje', value: 'edit' },
                { name: '🔄 Regenerar', value: 'retry' },
                { name: '❌ Cancelar', value: 'cancel' }
            ]
        }]);

        if (action === 'cancel') return console.log(chalk.red('Operación cancelada.'));

        let finalMessage = suggestion;

        if (action === 'edit') {
            const edit = await inquirer.prompt([{
                type: 'input',
                name: 'msg',
                message: 'Edita el mensaje:',
                default: suggestion
            }]);
            finalMessage = edit.msg;
        }

        if (action === 'retry') {
            return main(); // Reinicia el proceso
        }

        // 5. Ejecutar Commit
        await commitChanges(finalMessage);
        console.log(chalk.green('\n🚀 Commit realizado con éxito.\n'));

    } catch (error) {
        if (error.message === 'MODEL_NOT_FOUND') {
        console.log(chalk.red('❌ El modelo Gemini 1.5 Flash no está disponible en tu región o la API cambió.'));
        console.log(chalk.yellow('💡 Intentá cambiando el modelo a "gemini-pro" en src/api.js'));
        }
        if (error.message === 'NOT_A_GIT_REPO') {
            console.log(chalk.red('❌ Error: No estás en una carpeta con Git.'));
        } else if (error.message === 'API_KEY_INVALID') {
            console.log(chalk.red('❌ La API Key es inválida.'));
            deleteApiKey();
        } else {
            console.log(chalk.red('❌ Ocurrió un error:'), error.message);
        }
    }
}

main();