---
title: 'Configura la API key de Google AI Studio'
titleStep: 'API key'
description: 'Obtén una API key en AI Studio, configúrala en .env y prepara el agente para ejecutarse en local sin Gemini Enterprise Agent Platform.'
order: 5
prevStep: '04-create-project'
nextStep: '06-google-adk'
---

En el paso anterior viste un error de autenticación al ejecutar `agents-cli playground`: por defecto, ADK intenta usar **Gemini Enterprise Agent Platform** (antes Vertex AI). En este paso configurarás una **API key de Google AI Studio** para que el agente funcione en local sin credenciales de `gcloud`.

## 1. Crea tu API key

Entra en [Google AI Studio → API keys](https://aistudio.google.com/apikey) y genera una clave nueva.

![Pantalla de Google AI Studio para crear una API key](/images/adk/api-key.png)

> **Importante:** La API key es personal y confidencial. No la compartas ni la subas a repositorios públicos.

## 2. Configura el archivo `.env`

`agents-cli` ya dejó un `.env` en la raíz (junto a `pyproject.toml`), en modo Google Cloud: tres líneas activas, el proyecto en el marcador `your-gcp-project-id` y `GEMINI_API_KEY` comentada. No inventes otras variables. Comenta esas tres líneas y descomenta la clave. Debe quedar así. **No copies una clave real a este taller, a un commit ni a un chat.**

```env
# Local development configuration
# For deployment, these are set via Terraform / the deploy command.

# Gemini platform configuration (default)
#GOOGLE_GENAI_USE_ENTERPRISE=true
#GOOGLE_CLOUD_PROJECT=your-gcp-project-id
#GOOGLE_CLOUD_LOCATION=global

# Alternatively, for Gemini API via Google AI Studio,
# comment out the three lines above and uncomment:
GEMINI_API_KEY=your-api-key-here
```

- **`GEMINI_API_KEY`**: la clave que acabas de generar en AI Studio. `your-api-key-here` es solo el hueco.
- Las tres líneas de arriba, comentadas, son el modo Agent Platform. Mientras lleven `#`, el agente no las usa. `your-gcp-project-id` es el marcador del propio scaffold, no un proyecto real.

Comprueba que `.env` esté listado en `.gitignore` para que no se suba a GitHub por accidente.

## 3. Protege tu API key

Las API keys expuestas en repositorios públicos se escanean en minutos. No compartas la tuya y no la incluyas en commits.

Una key filtrada puede generar consumo inesperado en tu cuenta. En mi caso, una vez por descuido dejé una key expuesta y alguien la usó; el resultado fue una factura de casi **4.000 USD**.

![Factura de Google Cloud por consumo no autorizado](/images/adk/bill.png)

![Desglose de costes en la consola de facturación](/images/adk/costes.png)

Despues de muchos emails y gracias al programa del Google Dev Expert, la factura fue reembolsada. Pero fue el error mas tonto y facil de cometer.

En GitHub es fácil encontrar keys filtradas; por ejemplo, [búsquedas por `GEMINI_API_KEY`](https://github.com/search?q=GEMINI_API_KEY&type=code):

![Resultados de búsqueda en GitHub con API keys expuestas](/images/adk/github.png)

Si crees que una key se filtró, **revócala de inmediato** en AI Studio y genera una nueva.

## 4. Ejecuta el playground

Con la API key en `.env` y las tres líneas de Google Cloud comentadas, vuelve a lanzar el agente. El comando del propio proyecto:

```bash
agents-cli playground
```

Abre la URL que imprima (por defecto `http://127.0.0.1:8080`). No debería aparecer el `RefreshError` de Google Auth.

Lo mismo con el CLI de ADK:

```bash
uv run adk run app
uv run adk web app --port 8000
```

`adk run` es una pregunta en la terminal (sales con `exit`). `adk web` abre `http://127.0.0.1:8000`. Los dos leen la carpeta `app`.

## 5. Envía tu primer mensaje

En la interfaz del playground verás el panel de depuración del ADK: historial de la conversación, trazas de herramientas y la respuesta del modelo. Escribe un saludo en el cuadro de chat y confirma que el agente responde.

![ADK Dev UI con el playground abierto y el primer mensaje enviado al agente](/images/adk/hello.png)

Con esto el agente ya corre en local con tu API key. En el siguiente paso abrirás `app/agent.py` y explorarás cómo ADK define un agente con el campo `instruction`.