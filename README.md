# Laboratorio de patrones de prompt

Aplicación web sencilla para estudiar patrones de prompt en un flujo de tres pasos:

1. Elegir uno de los cuatro grupos y su patrón.
2. Leer la fórmula, un ejemplo real y una alerta de riesgo.
3. Cargar el ejemplo o escribir un prompt y evaluarlo.
4. Usar los controles de voz integrados. Los audios se reproducen desde `voices/` sin pedir clave.

Los archivos incluidos fueron generados con ElevenLabs usando la voz española natural `Cintia - Expresiva y natural`, modelo `eleven_multilingual_v2`. La clave utilizada quedó fuera del proyecto y no se incorporó al código. Las voces ya están integradas como archivos MP3.

## Abrir localmente

Abre `index.html` directamente en el navegador. No requiere servidor, paquetes ni instalación.

## Publicar en GitHub Pages

1. Sube esta carpeta a un repositorio de GitHub.
2. Abre **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama principal y la carpeta raíz `/`.

Los archivos deben quedarse en la raíz del repositorio: `index.html`, `styles.css`, `app.js`, `data/patterns.js` y `README.md`.

## Voz integrada

La voz incluida fue generada con ElevenLabs usando la voz española **Cintia - Expresiva y natural** y el modelo `eleven_multilingual_v2`. La clave utilizada no se incluye en el proyecto ni se solicita al usuario.

Las claves locales `api_voz.txt`, `api_voz_2.txt` y `api_ElevenLabs.txt` están excluidas por `.gitignore`.
