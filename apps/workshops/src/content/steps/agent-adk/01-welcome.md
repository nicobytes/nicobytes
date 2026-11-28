---
titleStep: 'Bienvenida'
title: '¡Bienvenido a Tu primer Agent con Google ADK!'
description: 'Introducción al taller: generarás el agente con agents-cli, ajustarás la instrucción y lo probarás en local con playground, adk run y adk web.'
order: 1
nextStep: '02-arquitect'
---

En este codelab vas a construir un agente con el [Agent Development Kit (ADK)](https://adk.dev/). Paso a paso explorarás sus capacidades: desde un system prompt estructurado hasta function tools que llaman APIs reales. Al final, probarás el agente en local con el playground de ADK.

## Qué vas a hacer

- Crear el proyecto `my-first-agent` con `agents-cli`
- Ajustar el system prompt dentro de `app/agent.py`
- Leer la tool de clima que ya trae el scaffold (`get_weather`) y sumar una tool que llama a una API (`get_products`)
- Probar el agente con `agents-cli playground`, `uv run adk run` y `uv run adk web`

## Qué necesitas

- Un navegador web, como Chrome
- Conocimientos básicos de Python
- Este codelab está pensado para desarrolladores de nivel intermedio que quieren crear agentes generativos especializados.

**Duración estimada:** 1 h

> **¿Quieres desplegarlo en la nube?** Después de este taller puedes continuar con [Despliega tu agente usando Agent runtime](/agent-adk-deploy/01-welcome).
