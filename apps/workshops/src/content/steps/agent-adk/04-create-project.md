---
title: 'Crea tu primer proyecto de agente'
titleStep: 'Crear proyecto'
description: 'Genera un proyecto ADK con agents-cli, instala dependencias y ejecuta el playground en local.'
order: 4
prevStep: '03-setup'
nextStep: '05-api-key'
---

Con el entorno listo, es momento de crear el proyecto del agente. En este paso usarás **agents-cli** para generar la estructura base, instalar dependencias y abrir el **playground** en tu máquina.

## 1. Crea el proyecto

Desde la carpeta donde quieras trabajar (por ejemplo, tu directorio de proyectos), ejecuta:

```bash
agents-cli create my-first-agent --prototype --yes -d agent_runtime
```

Ahora vamos a la carpeta del proyecto:

```bash
cd my-first-agent
```

Qué hace cada flag:

- **`--prototype` (`-p`)**: sin pipeline de CI/CD (`cicd_runner: skip`). Si omites `-d`, el destino queda en `none` y no aparece la carpeta `deployment/`.
- **`--yes` (`-y`)**: modo no interactivo; omite prompts y usa los valores por defecto (plantilla `adk_python`).
- **`-d agent_runtime`**: el manifiesto queda con `deployment_target: agent_runtime` y `region: us-east1`. El scaffold **sí** incluye `deployment/terraform`, `deployment_metadata.json` y `app/app_utils/reasoning_engine_adapter.py`. No hace falta aplicar ese Terraform en este taller: aquí solo corremos el agente en local.

El CLI crea la carpeta `my-first-agent` por ti. No la crees manualmente antes de ejecutar el comando.

> **Nota:** El atajo `agents-cli create my-first-agent --adk` junta la plantilla ADK, `agent_runtime` y `prototype`, y también omite prompts. En este taller usamos el comando de arriba, que es el que deja el mismo árbol.

## 2. Conoce la estructura del proyecto

Al terminar, la carpeta se parece a esto (se omiten archivos sueltos de Terraform y de tests):

```text
my-first-agent/
├── app
│   ├── __init__.py
│   ├── agent.py
│   ├── fast_api_app.py
│   └── app_utils
│       ├── a2a.py
│       ├── reasoning_engine_adapter.py
│       └── services.py
├── deployment
├── deployment_metadata.json
├── agents-cli-manifest.yaml
├── pyproject.toml
├── uv.lock
├── Dockerfile
├── .env
├── .env.example
├── GEMINI.md
├── README.md
└── tests
```

No hay `prompt.md` ni `Makefile`. La instrucción y las tools viven en `app/agent.py`.

Los archivos más importantes para empezar:

- **`app/agent.py`**: el agente (modelo `gemini-3.8-flash`, instrucción y las tools `get_weather` y `get_current_time`) y el `App` que lo sirve.
- **`app/__init__.py`**: exporta `app`. `adk run` y `adk web` descubren el paquete por aquí.
- **`agents-cli-manifest.yaml`**: carpeta `app`, nombre `my_first_agent` y destino Agent Runtime.
- **`pyproject.toml`** y **`uv.lock`**: dependencias del proyecto gestionadas con uv.
- **`.env`**: variables locales. En el paso siguiente lo dejas en modo API key.

## 3. Instala las dependencias

Dentro del directorio del proyecto:

```bash
agents-cli install
```

Este comando crea el entorno virtual con uv e instala las dependencias declaradas en `pyproject.toml`.

## 4. Ejecuta el playground

Con las dependencias instaladas, lanza la interfaz de prueba:

```bash
agents-cli playground
```

Se abrirá una sesión interactiva en el navegador para chatear con tu agente en local. La URL la imprime el comando; por defecto es `http://127.0.0.1:8080`.

El mismo proyecto también se corre con el CLI de ADK, que el README del scaffold menciona como `uv run adk`. Esos dos comandos van a fallar igual que el playground hasta que pongas la API key en el paso siguiente:

```bash
uv run adk run app
uv run adk web app --port 8000
```

`app` es la carpeta del agente. `adk web` usa el puerto **8000**, distinto del **8080** del playground. No hay `make`.

### Error esperado al primer arranque

Es normal que la primera ejecución falle con un error de autenticación similar a este:

![Terminal mostrando un RefreshError de Google Auth al ejecutar agents-cli playground](/images/adk/gcloud-auth.png)

Por defecto, ADK intenta usar **Gemini Enterprise Agent Platform** (antes Vertex AI) y espera credenciales de Google Cloud Application Default Credentials (ADC). Si aún no las tienes configuradas, verás un mensaje como:

```text
google.auth.exceptions.RefreshError: Reauthentication is needed.
Please run 'gcloud auth application-default login' to reauthenticate.
```

Para resolverlo con Agent Platform, autentícate con:

```bash
gcloud auth application-default login
```

En este taller **vamos a omitir ese flujo por ahora**. En el siguiente paso configurarás una **API key de Google AI Studio** para que el agente funcione en local sin depender de Agent Platform.
