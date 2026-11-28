---
title: 'Arquitectura del despliegue'
titleStep: 'Arquitectura'
description: 'Mapa de la plataforma de agentes de Google y el camino de este taller: del agente local a Agent Runtime y a quien lo consume.'
order: 2
prevStep: '01-welcome'
nextStep: '03-setup'
---

Antes de crear el proyecto en Google Cloud, mira el mismo mapa del taller anterior. Allí construías el agente. Aquí el recorrido es el de **publicarlo** y **llamarlo** desde otro proceso.

![Arquitectura de la plataforma de agentes de Google](/images/adk/platform.png)

## Las piezas del diagrama

- **Usuario y Client** — quien pregunta y la interfaz. En local es el playground (`adk web` o `agents-cli playground`). En producción es tu app, un `curl` o un microservicio.
- **Deployment** — donde corre el agente. En este taller es **Agent Runtime** (el recurso que la consola y la API siguen llamando Reasoning Engine). Cloud Run y GKE son otras opciones del diagrama; no las usamos hoy.
- **Agent Orchestration** — la lógica con [ADK](https://adk.dev/): el `Agent`, una instrucción corta (responde en español y usa las tools) y las tools del scaffold (`get_weather`, `get_current_time`). Ese código sale de tu máquina dentro del despliegue.
- **LLMs** — **Gemini**. En local puedes llamarlo con una API key de AI Studio. Para el deploy, el agente lo llama por **Gemini Enterprise Agent Platform** (antes Vertex AI), con el endpoint `global`. En el resto del taller, ese sitio de los modelos se llama **Agent Platform**.
- **Evaluation, IaC, CI/CD, observabilidad y data** — calidad, Terraform, pipelines, trazas y RAG. El diagrama los incluye. El `create` de este taller lleva `--prototype` (sin CI/CD) y `-d agent_runtime`: eso deja archivos de Terraform en `deployment/`, pero no los aplicas a mano. El deploy lo hace `agents-cli deploy`.

## El camino de este taller

Son tres sitios distintos. Conviene no mezclarlos:

| Dónde | Qué corre | Cómo lo pruebas |
| --- | --- | --- |
| **Tu máquina** | El proceso de ADK lee `app/agent.py` y llama a Gemini | `agents-cli playground` (también `uv run adk run` y `uv run adk web`) |
| **Agent Platform** | Solo el modelo. No es el sitio donde vive tu app | `GOOGLE_CLOUD_LOCATION=global` en `.env` |
| **Agent Runtime** | Tu agente ya empaquetado, en una región concreta (por ejemplo `us-east1`) | Consola, y luego la REST API |

La región del modelo y la región del servicio no tienen por qué coincidir. El contenedor puede estar en `us-east1` y, desde ahí, llamar a Gemini por el endpoint global.

## Cómo se consume en producción

Cuando el deploy termina, Google te da un **Reasoning Engine ID** y la región. Tu código de producto **no** importa `app/agent.py`. Hace HTTP al endpoint de esa región:

1. **Crear sesión** con `async_create_session`.
2. **Enviar el mensaje** con `async_stream_query`. La respuesta llega en eventos SSE.

Para probar a mano, el token sale de `gcloud auth print-access-token`. Caduca en cerca de una hora: sirve para el taller, no para un servicio que corre todo el día.

En producción el cliente es otro. Un microservicio en Cloud Run, GKE o tu propio servidor usa una **cuenta de servicio** (o Application Default Credentials si ya corre en Google Cloud). La librería `google-auth` renueva el token. El agente remoto sigue siendo el mismo: mismas tools, mismo prompt.

Eso es el final del recorrido. El arranque es más chico: en los próximos pasos instalas el entorno, sacas una API key de AI Studio y corres el agente en tu máquina. El proyecto de GCP y `gcloud` entran cuando esa respuesta local ya funciona.
