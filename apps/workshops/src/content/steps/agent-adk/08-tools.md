---
title: 'La tool de clima del scaffold'
titleStep: 'Herramientas'
description: 'Lee get_weather, la tool de clima que ya genera agents-cli, y dile a la instrucción cuándo usarla.'
order: 8
prevStep: '07-system-prompt'
nextStep: '09-tool-api'
---

El agente ya puede **hacer cosas**: el comando dejó dos function tools en `app/agent.py`. Este paso se queda con la de clima. No pegues otra función encima.

## 1. Qué es una function tool

Una [function tool](https://adk.dev/tools-custom/function-tools/) es una función Python normal. ADK inspecciona su nombre, docstring, parámetros y type hints para generar un esquema que el LLM entiende: **qué hace la tool, cuándo usarla y qué argumentos necesita**.

Pasas la función directamente en `tools=[...]`; el framework la envuelve como `FunctionTool` automáticamente.

## 2. La función que ya está

`get_weather` recibe un solo argumento, `query`, y devuelve un texto simulado. San Francisco sale nublado; cualquier otro lugar, soleado:

```python
def get_weather(query: str) -> str:
    """Simulates a web search. Use it get information on weather.

    Args:
        query: A string containing the location to get weather information for.

    Returns:
        A string with the simulated weather information for the queried location.
    """
    if "sf" in query.lower() or "san francisco" in query.lower():
        return "It's 60 degrees and foggy."
    return "It's 90 degrees and sunny."
```

El docstring no es decoración: ADK lo usa para describir la tool al modelo. No la reescribas con `city` y `unit`: esa firma ya no es la del template.

> **Nota:** Los datos son simulados. En un agente real, esta función llamaría a una API de clima.

## 3. Ya está registrada

En el `Agent` la lista es esta. No la sustituyas por `tools=[get_weather]` solo: perderías `get_current_time`.

```python
    tools=[get_weather, get_current_time],
```

`name` sigue en `my_first_agent` y el modelo en `gemini-3.8-flash`.

## 4. Dile a la instrucción cuándo usarla

El modelo sabe que la tool existe, pero el **instruction** le dice cuándo usarla. En la sección `## Rules` del string que pegaste en el paso anterior, añade la regla del clima:

```text
## Rules

- No uses emojis.
- Usa la herramienta `get_weather` para obtener el clima del lugar que el usuario te pida.
```

Sin esta regla, el agente podría inventar el clima en lugar de llamar a la tool.

## 5. Prueba

```bash
agents-cli playground
```

Pregúntale *«¿Qué clima hace en Madrid?»*. En las trazas debería invocar `get_weather` con `query` (no con `city` ni `unit`) y responder como pirata. Madrid cae en el caso soleado. *«¿Qué clima hace en San Francisco?»* cae en el caso de niebla.

Si cambias la instrucción, reinicia el proceso (`Ctrl+C` y vuelve a lanzarlo). También vale `uv run adk web app --port 8000`.

![ADK Dev UI mostrando la traza de invocación de get_weather en el playground](/images/adk/tool.png)

