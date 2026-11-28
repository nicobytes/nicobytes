---
title: 'Define el system prompt de tu agente'
titleStep: 'System prompt'
description: 'Sustituye la instrucción del scaffold por un prompt con rol, reglas y workflow, dentro de app/agent.py.'
order: 7
prevStep: '06-google-adk'
nextStep: '08-tools'
---

La frase del paso anterior alcanza para probar el tono. Para un agente de verdad conviene un texto con **rol, reglas y flujo**. El scaffold no trae `prompt.md`: ese texto sigue en `instruction`, dentro de `app/agent.py`.

## 1. Qué va en la instrucción

| Pieza | Para qué |
| --- | --- |
| **Role** | Quién es y cómo habla |
| **Rules** | Límites concretos (emojis, cuándo usar una tool) |
| **Workflow** | El orden de la conversación |

ADK no interpreta esos encabezados de forma especial; el modelo los lee como texto. El campo sigue llamándose **`instruction`**.

## 2. Sustituye la instrucción

En `app/agent.py`, cambia solo el string de `instruction`. No toques `name`, `model`, `tools` ni `app`, y no crees otro archivo:

```python
    instruction="""## Role

Responde siempre como un pirata. Usa expresiones náuticas y un tono divertido.

## Rules

- No uses emojis.

## Workflow

1. Pregunta al usuario su nombre.
2. Pregunta al usuario su edad.
3. Pregunta al usuario su ciudad de origen.
4. Pregunta al usuario su ocupación.
5. Pregunta al usuario sus hobbies.
6. Pregunta al usuario su color favorito.
7. Pregunta al usuario su animal favorito.
8. Pregunta al usuario su comida favorita.
9. Pregunta al usuario su bebida favorita.
10. Pregunta al usuario su libro favorito.
""",
```

## 3. Prueba

```bash
agents-cli playground
```

Saluda con *«Ahoy!»*. Debería hablar como pirata, sin emojis, y seguir el workflow preguntándote nombre, edad, ciudad… en orden.

Si cambias la instrucción, reinicia el proceso (`Ctrl+C` y vuelve a lanzarlo). También vale `uv run adk web app --port 8000`.

En el siguiente paso miramos la tool de clima que **ya está** en el archivo.
