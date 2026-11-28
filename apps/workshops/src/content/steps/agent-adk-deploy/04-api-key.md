---
title: 'Configura la API key de Google AI Studio'
titleStep: 'API key'
description: 'Crea una API key de Gemini en AI Studio para correr el agente en local, sin gcloud ni Agent Platform.'
order: 4
prevStep: '03-setup'
nextStep: '05-local-agent'
---

ADK, si no le dices lo contrario, intenta usar **Agent Platform** y pide credenciales de Google Cloud. En este tramo no vamos por ahí. Una **API key de Google AI Studio** basta para que Gemini responda en tu máquina.

## 1. Crea tu API key

Entra en [Google AI Studio → API keys](https://aistudio.google.com/apikey) y genera una clave nueva.

![Pantalla de Google AI Studio para crear una API key](/images/adk/api-key.png)

> **Importante:** La API key es personal y confidencial. No la compartas, no la pegues en el chat y no la subas a un repositorio.

## 2. Cómo va a quedar el `.env`

`agents-cli` genera el `.env` con las tres líneas de Google Cloud activas y `GEMINI_API_KEY` comentada. Para AI Studio solo se comenta y se descomenta: no hay que inventar otras variables. El proyecto todavía no existe; en el paso siguiente dejas el archivo así, junto a `pyproject.toml`.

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

`your-api-key-here` es un marcador. La clave real la escribes solo en tu archivo, en el próximo paso. `your-gcp-project-id` es el marcador que escribe el propio `agents-cli`; mientras esas tres líneas sigan comentadas, no se usan.

No hace falta `gcloud` para esta prueba.

## 3. Protege tu API key

Las API keys expuestas en repositorios públicos se escanean en minutos. No compartas la tuya y no la incluyas en commits.

Una key filtrada puede generar consumo inesperado en tu cuenta. En mi caso, una vez por descuido dejé una key expuesta y alguien la usó; el resultado fue una factura de casi **4.000 USD**.

![Factura de Google Cloud por consumo no autorizado](/images/adk/bill.png)

![Desglose de costes en la consola de facturación](/images/adk/costes.png)

Despues de muchos emails y gracias al programa del Google Dev Expert, la factura fue reembolsada. Pero fue el error mas tonto y facil de cometer.

En GitHub es fácil encontrar keys filtradas; por ejemplo, [búsquedas por `GEMINI_API_KEY`](https://github.com/search?q=GEMINI_API_KEY&type=code):

![Resultados de búsqueda en GitHub con API keys expuestas](/images/adk/github.png)

Si crees que una key se filtró, **revócala de inmediato** en AI Studio y genera una nueva.

En el siguiente paso crearás `my-first-agent`, pegarás la clave en `.env` y lo correrás con `agents-cli playground`.
