---
title: 'Conoce el Google ADK'
titleStep: 'Google ADK'
description: 'Abre app/agent.py, entiende cómo ADK define un agente con Gemini y simplifica el system prompt para ver el efecto al instante.'
order: 6
prevStep: '05-api-key'
nextStep: '07-system-prompt'
---

En el paso anterior el agente ya respondía en el playground. Ahora toca abrir el código y entender **cómo ADK lo define**. El corazón del proyecto está en `app/agent.py`: ahí vive el agente, el modelo y las instrucciones que moldean su personalidad.

## 1. El Google ADK en una frase

El [Agent Development Kit (ADK)](https://adk.dev/) es el SDK de Python de Google para construir agentes. En lugar de armar llamadas al modelo a mano, declaras un **`Agent`** con nombre, modelo, instrucciones y (opcionalmente) herramientas. ADK se encarga del resto: sesiones, historial, trazas en el playground y despliegue.

En este paso no reescribes el archivo. Lees el agente que generó el comando y cambias **solo** la instrucción, para ver el efecto al instante. Las tools se quedan.

## 2. Abre `app/agent.py`

El proyecto generado con `agents-cli` deja el agente así (las funciones `get_weather` y `get_current_time` están justo encima; las leemos en el paso de herramientas):

```python
MODEL = "gemini-3.8-flash"

root_agent = Agent(
    name="my_first_agent",
    model=Gemini(
        model=MODEL,
        retry_options=types.HttpRetryOptions(attempts=3),
    ),
    instruction="You are a helpful AI assistant designed to provide accurate and useful information.",
    tools=[get_weather, get_current_time],
)

app = App(
    root_agent=root_agent,
    name="app",
)
```

Léelo con calma. Es la pieza central del taller: todo lo que el agente *es* y *hace* parte de aquí. `name="my_first_agent"` ya coincide con `create_params.root_agent_name` en `agents-cli-manifest.yaml`. No lo cambies a `root_agent`.

## 3. Qué significa cada parámetro

| Parámetro | Qué hace |
|-----------|----------|
| **`name`** | Identificador interno del agente. ADK lo usa en trazas, sesiones y despliegue. Aquí es `my_first_agent`. |
| **`model`** | El LLM que responde. El scaffold escribe **Gemini** `gemini-3.8-flash`. |
| **`retry_options`** | Reintentos automáticos si la API falla (red, rate limit, etc.). `attempts=3` es el valor que deja el comando. |
| **`instruction`** | El **system prompt**: la personalidad, tono y reglas del agente. Es lo que más vas a tocar hoy. |
| **`tools`** | `get_weather` y `get_current_time`, ya registradas. No las borres. |
| **`app`** | El `App` que sirve al agente, con `name="app"` (la carpeta). No lo quites. |

> **Nota:** En otros frameworks esto se llama *system prompt* o *system message*. En ADK, el campo se llama **`instruction`**.

## 4. Cambia solo la instrucción

Sustituye el string de `instruction`. Deja `name`, `model`, `tools` y `app` como están:

```python
    instruction="Responde siempre como un pirata. Usa expresiones náuticas y un tono divertido.",
```

## 5. Prueba el cambio

Guarda el archivo y vuelve a lanzar el playground:

```bash
agents-cli playground
```

Pregúntale algo que no dispare una tool, por ejemplo *«Explícame qué es Python»*. Debería contestarte **como pirata**. Eso confirma que el `instruction` manda sobre el tono. Si preguntas la hora o el clima, puede llamar a `get_current_time` o `get_weather`: esas funciones siguen en el archivo.

![ADK Dev UI con el agente respondiendo como pirata tras cambiar el instruction](/images/adk/camarada.png)


## 6. Tu turno: cambia el `instruction`

El objetivo de este paso es que **sientas** cómo una línea de texto redefine al agente. Prueba una de estas (o inventa la tuya):

- *«Habla como un chef italiano muy dramático.»*
- *«Eres un profesor de historia del siglo XIX, muy formal.»*
- *«Responde en rima corta, siempre.»*

Guarda, recarga el playground y compara las respuestas. Mismo modelo, misma API key, **distinta personalidad**.

En el siguiente paso profundizaremos en un system prompt más estructurado para un agente de verdad. Por ahora, con esto ya dominas la pieza más importante del ADK: **decirle al agente quién es**.
