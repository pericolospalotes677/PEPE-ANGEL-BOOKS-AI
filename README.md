# PEPE ANGEL BOOKS AI — versión inicial 0.1.0

Proyecto inicial de lector Android basado en HTML/CSS/JavaScript y Capacitor.

## Funciones de esta versión
- Importación y lectura de archivos TXT.
- Apertura básica de EPUB con epub.js (requiere conexión para cargar la biblioteca CDN).
- Ajuste del tamaño de letra.
- Lectura en voz alta del texto TXT con la síntesis de voz disponible en Android.
- Flujo de GitHub Actions para compilar una APK de depuración.

## Limitaciones conocidas
- La lectura PDF todavía no está implementada dentro de la aplicación.
- La voz todavía no lee el contenido EPUB.
- No incluye catálogo online, descarga de libros, sincronización ni asistente IA.
- La APK de GitHub Actions es una APK de depuración, no una versión firmada para publicar.
- No se ha probado todavía en un dispositivo físico.

## Compilar en GitHub sin ordenador
1. Crea un repositorio nuevo en GitHub.
2. Sube el contenido completo de este ZIP a la rama `main`, conservando la carpeta `.github/workflows`.
3. Abre la pestaña **Actions** del repositorio.
4. Selecciona **Compilar APK Android** y pulsa **Run workflow** si no se inicia automáticamente.
5. Cuando termine correctamente, abre la ejecución y descarga el artefacto `PEPE-ANGEL-BOOKS-AI-debug`.

No compartas tu contraseña, códigos de verificación ni claves privadas.
