---
titleStep: 'Bienvenida'
title: '¡Bienvenido a Despliega tu agente usando Agent runtime!'
description: 'Introducción al taller: publicarás un agente ADK en Agent Runtime y lo consumirás por REST desde curl y un microservicio Python.'
order: 1
nextStep: '02-arquitect'
---

En este codelab vas a **publicar** un agente hecho con el [Agent Development Kit (ADK)](https://adk.dev/). El personaje es el de [Tu primer Agent con Google ADK](/agent-adk/01-welcome): un pirata con el mismo workflow de preguntas. El código lo genera `agents-cli` y ya incluye `get_weather` y `get_current_time`; aquí solo cambias la instrucción. Lo dejas corriendo en tu máquina, lo subes a **Agent Runtime** en Google Cloud y lo llamas desde fuera, como lo haría otro servicio.

## Qué vas a hacer

- Dejar el entorno listo (Python, uv, agents-cli) y una **API key de AI Studio**
- Crear el agente con `agents-cli`, ajustar la instrucción y probarlo en local con `agents-cli playground`, sin Google Cloud
- Recién entonces: crear el proyecto, instalar **gcloud** y habilitar las APIs
- Desplegarlo con `agents-cli deploy`
- Consumirlo por **REST**: primero con un token de tu usuario y después desde un cliente Python con cuenta de servicio

## Qué vas a aprender

- Qué pieza del mapa de Google corre el agente en la nube y cuál solo llama al modelo
- La diferencia entre probar en local (API key o Agent Platform) y un Reasoning Engine ya desplegado
- Cómo una app o un microservicio habla con ese agente sin tener el código en su proceso

## Qué necesitas

- Un navegador web, como Chrome
- Una cuenta de Google, para la API key de AI Studio. La **facturación** de Google Cloud hace falta más adelante, solo cuando despliegues
- Conocimientos básicos de Python y de la terminal
- El agente del taller anterior, **o** ganas de generarlo en el paso de agente local. Este taller se sigue solo

Está pensado para desarrolladores de nivel intermedio que ya armaron (o van a armar) un agente con ADK y quieren verlo fuera de su laptop.

**Duración estimada:** 2 h

> **¿Aún no tienes el agente?** Puedes hacer antes [Tu primer Agent con Google ADK](/agent-adk/01-welcome), o generarlo en el paso de agente local: el comando deja las tools y tú pegas el prompt de pirata. El siguiente paso es el mapa: de tu máquina a Agent Runtime y, desde ahí, a quien lo consume en producción.
