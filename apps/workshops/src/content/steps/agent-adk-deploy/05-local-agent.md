---
title: 'Arma y ejecuta el agente en local'
titleStep: 'Agente local'
description: 'Crea el agente con agents-cli, cambia la instrucción para que responda en español y pruébalo en local, sin Google Cloud.'
order: 5
prevStep: '04-api-key'
nextStep: '06-google-project'
---

Con Python, uv, agents-cli y la API key del paso anterior ya puedes ver al agente responder. El comando genera `my-first-agent` con `get_weather` y `get_current_time`. No reescribes `agent.py`: solo cambias la instrucción para que responda en español y use esas tools.

Este paso no usa Google Cloud: ni consola, ni facturación, ni CLI de la nube. Solo la API key.

## 1. Crea la carpeta del agente

Desde la carpeta donde quieras trabajar. Esto crea el código en tu disco, no un proyecto de Google Cloud:

```bash
agents-cli create my-first-agent --prototype --yes -d agent_runtime
cd my-first-agent
agents-cli install
```

- **`--yes`**: no pregunta; usa la plantilla `adk_python`.
- **`-d agent_runtime`**: el manifiesto queda con `deployment_target: agent_runtime` y `region: us-east1`. Por eso, más adelante, `agents-cli deploy` publica en **Agent Runtime** sin volver a pasar `-d`. No apliques el Terraform de `deployment/` a mano.
- **`agents-cli install`**: instala lo de `pyproject.toml`, incluido `google-adk`.

El agente vive en `app/agent.py`. `name` es `my_first_agent`, el modelo es `gemini-3.8-flash` y las tools ya están registradas. No cambies eso.

## 2. Cambia solo la instrucción

En `app/agent.py`, sustituye el string de `instruction`. Hoy dice algo como *"You are a helpful AI assistant designed to provide accurate and useful information."* Déjalo así:

```python
    instruction="""Responde siempre en español, con frases cortas.

Usa get_weather cuando te pidan el clima de un lugar.
Usa get_current_time cuando te pidan la hora.
Si no hace falta una herramienta, responde directo.
""",
```

Deja `name`, `model`, `tools` y `app` como los escribió el comando.

## 3. Pega la API key en `.env`

`agents-cli` deja el `.env` en modo Google Cloud: tres líneas activas, el proyecto en el marcador `your-gcp-project-id` y `GEMINI_API_KEY` comentada. Para AI Studio haz lo contrario. Comenta esas tres líneas y descomenta la clave. No cambies los nombres.

En la raíz del proyecto (junto a `pyproject.toml`) debe quedar así. **No copies una clave real a este taller, a un commit ni a un chat.** Sustituye el marcador por la clave del paso anterior:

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

`your-api-key-here` no es una clave: es el hueco donde va la tuya. `your-gcp-project-id` es el marcador del propio scaffold; al estar comentado, no apunta a ningún proyecto.

Confirma que `.env` está en `.gitignore`.

## 4. Ejecútalo en local

Desde `my-first-agent`:

```bash
agents-cli playground
```

Abre la URL que imprima (por defecto `http://127.0.0.1:8080`) y prueba:

- *«¿Qué clima hace en Madrid?»* → llama a `get_weather` y responde en español (Madrid sale soleado).
- *«¿Qué hora es en San Francisco?»* → llama a `get_current_time` y responde en español.
- *«¿Qué es Python?»* → responde en español, sin llamar a una tool.

El mismo código también corre con el CLI de ADK. `app` es la carpeta del agente:

```bash
uv run adk run app
uv run adk web app --port 8000
```

`adk web` abre `http://127.0.0.1:8000`. Es solo para desarrollo: no lo publiques.

Si cambias la instrucción, reinicia el proceso.

Cuando el agente responda en español, el tramo local está listo. El siguiente paso crea el **proyecto de Google Cloud**: ahí empieza el despliegue.
