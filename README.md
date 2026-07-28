# 🤖 bot-commit

> Genera mensajes de commit profesionales y estandarizados automáticamente usando Inteligencia Artificial (Google Gemini).

**bot-commit** es una herramienta de línea de comandos (CLI) que analiza tus cambios preparados en Git (*staged*) y sugiere mensajes claros siguiendo la convención internacional de **Conventional Commits**. Olvídate de escribir mensajes vagos como "fix" o "cambios varios".

---

## 🚀 Instalación

Instala el paquete de forma global en tu sistema utilizando **npm**:

```bash
npm install -g bot-commit
```

## 🔑 Configuración de la API Key
- Esta herramienta utiliza el modelo Gemini 1.5 Flash de Google. Para que funcione, necesitas una clave de API gratuita:
- Obtén tu clave: Entra en Google AI Studio e inicia sesión con tu cuenta de Google.
- Crea la clave: Haz clic en el botón "Get API key" y selecciona "Create API key in new project".
- Configuración inicial: La primera vez que ejecutes bot-commit, la herramienta te pedirá que pegues tu clave.
- `` 🔒 Privacidad y Seguridad: Tu clave se almacena de forma segura en tu máquina local. No se envía a ningún servidor externo (excepto a la API oficial de Google para procesar el commit) y nunca se sube a tus repositorios.
``

## 🛠 Modo de Uso
El bot está diseñado para integrarse de forma natural en tu flujo de trabajo diario de Git:
Prepara tus cambios: Agrega los archivos que quieras guardar al área de preparación:
```Bash
git add .
```
Ejecuta el bot:
```Bash
bot-commit
```
Elige una acción en el menú:
- ✅ Aceptar y guardar: Realiza el git commit automáticamente con el mensaje sugerido.
- ✏️ Editar mensaje: Te permite modificar la sugerencia manualmente antes de confirmar.
- 🔄 Regenerar: Solicita a la IA una nueva propuesta si la primera no te convence.
- ❌ Cancelar: Aborta el proceso sin realizar ningún cambio.
📝 Ejemplo de Salida
```Text
🔍 Detectando archivos modificados...
🤖 Analizando cambios con Gemini...

💡 Mensaje sugerido:
feat(auth): implementar validación de JWT y manejo de sesiones expiradas

? ¿Qué quieres hacer?
❯ ✅ Aceptar y guardar commit
  ✏️ Editar mensaje
  🔄 Regenerar
  ❌ Cancelar
```
## 📐 Estándares de Commit
El bot genera mensajes basados en Conventional Commits, lo que facilita la lectura del historial y la automatización de versiones:
- feat: Una nueva funcionalidad.
- fix: Solución de un error.
- docs: Cambios solo en la documentación.
- style: Cambios que no afectan el significado del código (espaciado, formato, etc.).
- refactor: Cambio en el código que no corrige un error ni añade una funcionalidad.
- perf: Cambio en el código que mejora el rendimiento.
- chore: Cambios en el sistema de construcción o herramientas auxiliares.

## 🛠 Tecnologías utilizadas
- Node.js - Entorno de ejecución.
- Google Gemini API - Inteligencia Artificial.
- Inquirer.js - Interfaz interactiva de consola.
- Simple-Git - Integración con comandos Git.
- Chalk & Ora - Estética y animaciones en terminal.

## 📄 Licencia
Este proyecto está bajo la Licencia MIT.

#Desarrollado con ❤️ por Lautaro Malleret (lautaromalleret@gmail.com)
