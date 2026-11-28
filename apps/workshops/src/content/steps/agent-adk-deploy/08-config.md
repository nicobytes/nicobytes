---
title: 'Configura Gemini Enterprise Agent Platform'
titleStep: 'Agent Platform'
description: 'Autentica con agents-cli, alinea gcloud y prepara .env para usar Agent Platform en local antes del despliegue.'
order: 8
prevStep: '07-gcloud-cli'
nextStep: '09-deploy'
---

El agente ya respondió en local con la **API key de AI Studio**, y en el paso anterior dejaste **`gcloud`** autenticado. Ahora lo pasas a **Gemini Enterprise Agent Platform** (antes Vertex AI). En este taller la llamamos **Agent Platform**: mismas credenciales, variables de entorno actuales y una prueba en el playground antes de desplegar.

## 1. Verifica la autenticación

Para que ADK y `agents-cli` puedan hablar con Google Cloud, comprueba que las credenciales por defecto de la aplicación (ADC) están activas:

```bash
cd my-first-agent
agents-cli login -i
```

Deberías ver algo parecido a esto:

```text
Authentication

  Authenticated as tu-correo@gmail.com for project tu-project-id (Application Default Credentials)
```

Sustituye `tu-correo@gmail.com` y `tu-project-id` por tu cuenta y el **Project ID** que anotaste en el paso 6.

> **Nota:** Con `GEMINI_API_KEY` activa, el agente sigue pudiendo hablar con AI Studio. Para Agent Platform se invierte el `.env` del paso 5: vuelven las tres líneas de Google Cloud y la clave queda comentada. A partir de ahí el agente usa las credenciales de `gcloud`.

## 2. Confirma el proyecto en gcloud

Asegúrate de que el CLI apunta al mismo proyecto que usarás con Agent Platform:

```bash
gcloud config set project TU_PROJECT_ID
```

Es habitual que `gcloud` muestre un **WARNING** indicando que el proyecto activo no coincide con el **quota project** de tus Application Default Credentials (ADC). Si lo ves, alinea también el proyecto de cuota con el mismo Project ID:

```text
WARNING: Your active project does not match the quota project in your local Application Default Credentials file. This might result in unexpected quota issues.

To update your Application Default Credentials quota project, use the `gcloud auth application-default set-quota-project` command.
Updated property [core/project].
```

Ejecuta el comando que sugiere el aviso (sustituye por tu Project ID):

```bash
gcloud auth application-default set-quota-project TU_PROJECT_ID
```

Puede aparecer además un mensaje sobre etiquetar el entorno (`[environment: untagged]`); no bloquea el taller.

Comprueba la configuración con `gcloud config list` si hace falta.

## 3. Actualiza el archivo `.env`

En local comentaste las tres líneas de Google Cloud y dejaste `GEMINI_API_KEY` activa. Para desplegar es al revés: descomenta esas tres líneas y comenta la clave. El archivo vuelve a la forma que generó `agents-cli`.

```env
# Local development configuration
# For deployment, these are set via Terraform / the deploy command.

# Gemini platform configuration (default)
GOOGLE_GENAI_USE_ENTERPRISE=true
GOOGLE_CLOUD_PROJECT=your-gcp-project-id
GOOGLE_CLOUD_LOCATION=global

# Alternatively, for Gemini API via Google AI Studio,
# comment out the three lines above and uncomment:
# GEMINI_API_KEY=your-api-key-here
```

Sustituye `your-gcp-project-id` (el marcador que dejó `agents-cli`) por el **Project ID** del paso 6. La clave queda comentada: no hace falta pegarla y no debe viajar al deploy.

- **`GOOGLE_GENAI_USE_ENTERPRISE=true`**: el agente usa Agent Platform con las credenciales de GCP.
- **`GOOGLE_CLOUD_PROJECT`**: el mismo Project ID del paso 6.
- **`GOOGLE_CLOUD_LOCATION`**: indica **dónde se invocan los modelos Gemini** en Agent Platform, no dónde se despliega tu app Python.

### Modelos vs región de despliegue

Son dos cosas distintas:

| Concepto | Qué configura | Ejemplo |
| --- | --- | --- |
| **Ubicación del modelo** (`GOOGLE_CLOUD_LOCATION`) | El endpoint de Agent Platform desde el que el agente **llama al LLM** | `global` |
| **Región del servicio** | Dónde corre tu **app Python** en GCP (Cloud Run, Agent Runtime, etc.) | `us-central1`, `us-east1`, … |

Usa **`GOOGLE_CLOUD_LOCATION=global`** porque los modelos más recientes de Gemini (previews y versiones nuevas) solo están disponibles en el endpoint **global**. Si pones una región concreta como `us-east1`, el agente puede fallar al invocar un modelo que no existe en esa ubicación.

La región del servicio ya quedó en el manifiesto (`region: us-east1`, el default de `agents-cli create`) y **no tiene por qué coincidir** con `global`. El agente puede desplegarse en `us-east1` y, a la vez, llamar a Gemini por el endpoint global.

Consulta la [matriz de disponibilidad de modelos por región](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/locations?hl=es-419#united-states) en la documentación de Google Cloud. Verás que los modelos preview (por ejemplo Gemini 3.x) no tienen checkmarks en regiones como `us-central1` o `us-east1`, mientras que los modelos estables de la serie 2.5 sí aparecen en varias regiones de Estados Unidos:

![Disponibilidad de modelos Gemini por región en Estados Unidos](/images/adk/locations.jpeg)

Lo importante para Agent Platform son el proyecto, `GOOGLE_CLOUD_LOCATION=global` y `GOOGLE_GENAI_USE_ENTERPRISE=true`, con `GEMINI_API_KEY` comentada.

El `app/agent.py` que generó el comando no asigna estas variables en código. No lo toques en este paso: con el `.env` y las credenciales de `gcloud` basta.

## 4. Prueba en local con Agent Platform

Antes de subir a la nube, valida que el agente arranca con la nueva configuración:

```bash
agents-cli playground
```

Abre el **ADK Dev UI** en el navegador y envía un mensaje de prueba. Si aparece un error de autenticación o de proyecto, revisa el apartado 1 y que `.env` coincida con tu Project ID y `GOOGLE_CLOUD_LOCATION=global`.

Cuando el playground responda bien, continúa con el **despliegue en Google Cloud** en el siguiente paso.
