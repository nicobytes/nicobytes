---
title: '¡Gracias por completar el taller!'
titleStep: 'Gracias'
description: 'Resumen del recorrido: de la arquitectura del deploy a Agent Runtime y al consumo en producción con REST y microservicios.'
order: 12
prevStep: '11-consume-prod'
---

> ¡Felicitaciones! Has completado **Despliega tu agente usando Agent runtime**. Llevaste el agente — el mismo de [Tu primer Agent con Google ADK](/agent-adk/01-welcome), armado también en este taller — desde tu máquina local hasta **Agent Runtime** en la nube, con consumo REST e integración lista para microservicios.

## Lo que lograste

En este taller desplegaste e integraste tu agente con:

- El **agente en local** (prompt de pirata, `get_weather` y `get_current_time` del scaffold) probado con API key y `agents-cli playground`, antes de tocar Google Cloud
- Un **proyecto de Google Cloud** con facturación y APIs de Agent Runtime habilitadas
- **gcloud CLI** instalado, autenticado, con el proyecto seleccionado y las APIs activas
- **Agent Platform** configurada en `.env` para probar el agente en local antes del deploy
- Un **despliegue en Agent Runtime** con `agents-cli deploy`
- **Consumo del agente** vía REST API: primero con token de usuario, después con **Service Account / ADC** desde Python

## Recorrido del taller

| Paso | Qué hiciste |
|------|-------------|
| **Bienvenida** | Viste el objetivo: publicar el agente y llamarlo desde otro servicio |
| **Arquitectura** | Ubicaste el agente local, Agent Platform y Agent Runtime en el mapa |
| **Entorno** | Instalaste Python, uv y agents-cli, sin gcloud |
| **API key** | Sacaste una clave de AI Studio para Gemini en local |
| **Agente local** | Creaste el scaffold con `agents-cli`, ajustaste la instrucción y lo corriste con `agents-cli playground` |
| **Proyecto GCP** | Creaste el proyecto, activaste facturación y las APIs de Agent Runtime |
| **gcloud CLI** | Instalaste el CLI, iniciaste sesión, elegiste el proyecto y habilitaste las APIs |
| **Vertex AI** | Alineaste `agents-cli`, `gcloud` y `.env` para Agent Platform en local |
| **Despliegue** | Publicaste el agente en Agent Runtime y guardaste el Reasoning Engine ID |
| **Prueba REST** | Probaste `async_create_session` y `async_stream_query` con `curl` |
| **Microservicios** | Integraste el agente con SA/ADC desde Python |

## ¿Qué sigue?

El viaje no termina aquí. Algunas ideas para seguir:

1. **Documentación de ADK** — Profundiza en orquestación, callbacks, evaluación y más tools en [adk.dev](https://adk.dev/).
2. **Agent Engine** — Gestiona acceso, sesiones y observabilidad en la [consola de Vertex AI](https://console.cloud.google.com/vertex-ai/agents/agent-engines).
3. **Evaluación** — Antes de escalar tráfico, define evalsets y métricas con `agents-cli eval`.
4. **Observabilidad** — Trazas, logs y analytics para entender qué hace tu agente en producción.
5. **Skills dinámicas** — Cuando tu agente crezca en capacidades, explora cargar skills en runtime.

¿Quieres ir más lejos con el mismo proyecto? Prueba añadir una tool que escriba en una base de datos, conectar RAG con tus propios documentos, o publicar el agente en Gemini Enterprise.

---

**¡Gracias de nuevo y mucho éxito con tus agentes!**
