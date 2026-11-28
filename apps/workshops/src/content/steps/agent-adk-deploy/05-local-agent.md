---
title: 'Arma y ejecuta el agente en local'
titleStep: 'Agente local'
description: 'Crea el agente con agents-cli, cambia solo la instrucción al pirata del otro taller y pruébalo en local, sin Google Cloud.'
order: 5
prevStep: '04-api-key'
nextStep: '06-google-project'
---

Con Python, uv, agents-cli y la API key del paso anterior ya puedes ver al agente responder. El comando de abajo genera la carpeta `my-first-agent` con un agente que **ya trae** `get_weather` y `get_current_time`. El personaje sigue siendo el de [Tu primer Agent con Google ADK](/agent-adk/01-welcome): un pirata con el mismo workflow de preguntas. Aquí no reescribes `agent.py`. Solo cambias la instrucción.

Este paso no usa Google Cloud: ni consola, ni facturación, ni CLI de la nube. Solo la API key.

## 1. Crea la carpeta del agente

Desde la carpeta donde quieras trabajar. Esto crea el código en tu disco, no un proyecto de Google Cloud:

```bash
agents-cli create my-first-agent --prototype --yes -d agent_runtime
cd my-first-agent
agents-cli install
```

- **`--prototype`**: sin pipeline de CI/CD (`cicd_runner: skip`). Si omites `-d`, el destino queda en `none` y no aparece la carpeta `deployment/`.
- **`--yes`**: no pregunta; usa los valores por defecto (plantilla `adk_python`).
- **`-d agent_runtime`**: el manifiesto queda con `deployment_target: agent_runtime` y `region: us-east1`. El scaffold incluye `deployment/terraform`, `deployment_metadata.json` y `app/app_utils/reasoning_engine_adapter.py`. Por eso, en el paso de deploy, `agents-cli deploy` publica en **Agent Runtime** sin volver a pasar `-d`. No apliques ese Terraform a mano.
- **`agents-cli install`**: crea el entorno con uv e instala lo de `pyproject.toml`, incluido `google-adk`.

No hace falta `uv add requests` ni un `Makefile`: no hay tool de productos y el proyecto no trae `make`.

Si ya creaste `my-first-agent` con **este mismo comando** y el playground contesta, no borres la carpeta: revisa la instrucción del apartado 4 y el `.env` del apartado 5. Si vienes de [Tu primer Agent con Google ADK](/agent-adk/01-welcome), sirve la misma carpeta siempre que `name` siga siendo `my_first_agent` y el modelo `gemini-3.8-flash`. Puedes dejar `get_products` si la añadiste allí. Si el archivo todavía dice `name="root_agent"` o `gemini-flash-latest`, créalo de nuevo con el comando de arriba.

## 2. Cómo está armado

El árbol que deja el comando (se omiten archivos sueltos de Terraform y de tests):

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
└── tests
```

No hay `prompt.md`. La instrucción vive dentro de `app/agent.py`.

| Archivo | Qué es |
| --- | --- |
| `app/agent.py` | El `Agent`: modelo, instrucción y tools, más el `App` que lo sirve. |
| `app/__init__.py` | Exporta `app`. No lo borres: `adk run` y `adk web` descubren el paquete por aquí. |
| `agents-cli-manifest.yaml` | Carpeta del agente (`app`), nombre (`my_first_agent`), destino `agent_runtime` y región `us-east1`. |
| `pyproject.toml` | Dependencias. `google-adk` trae el comando `adk`. |
| `.env` | Variables locales. No se sube a git. |
| `deployment/` | Archivos del destino Agent Runtime. El deploy del paso 9 no te pide ejecutarlos. |

## 3. Lo que ya trae el agente

El [Agent Development Kit](https://adk.dev/) no arma las llamadas al modelo a mano. El scaffold declara un [`Agent`](https://adk.dev/get-started/python/) (el alias actual de `LlmAgent`) con nombre, modelo, instrucción y tools. No sustituyas este bloque: es el que vas a dejar, cambiando solo `instruction` en el apartado siguiente.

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

| Pieza | En el scaffold |
| --- | --- |
| **`name`** | `my_first_agent`. Ya coincide con `create_params.root_agent_name` en `agents-cli-manifest.yaml`. No lo renombres a `root_agent`. |
| **`model`** | `Gemini(model="gemini-3.8-flash")`, con 3 reintentos. Es el modelo que escribe el comando hoy. |
| **`instruction`** | Una frase genérica. En el apartado 4 la cambias por el pirata. |
| **`tools`** | `get_weather(query)` (clima simulado; San Francisco sale nublado, el resto soleado) y `get_current_time(query)` (hora; solo conoce la zona de San Francisco). |
| **`app`** | Un `App` con `name="app"`, el mismo nombre que la carpeta. |

Las tools son funciones Python normales. ADK lee el nombre, el docstring y los type hints. No las reescribas y no añadas `get_products`: el otro taller la pega a mano contra la Platzi Fake Store API, y este comando no la genera.

## 4. Ajusta solo la instrucción

En `app/agent.py`, sustituye únicamente el string de `instruction`. Deja `name`, `model`, `tools` y `app` como están:

```python
    instruction="""## Role

Responde siempre como un pirata. Usa expresiones náuticas y un tono divertido.

## Rules

- No uses emojis.
- Usa la herramienta `get_weather` para obtener el clima del lugar que el usuario te pida.
- Usa la herramienta `get_current_time` para obtener la hora.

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

El rol, la regla de los emojis y las diez preguntas son los del otro taller. Las dos reglas de tools nombran las que ya existen en el archivo (`get_weather` y `get_current_time`), no `get_products`.

No crees `prompt.md` y no toques `agents-cli-manifest.yaml`.

## 5. Pega la API key en `.env`

`agents-cli` deja el `.env` en modo Google Cloud: tres líneas activas, el proyecto en el marcador `your-gcp-project-id` y `GEMINI_API_KEY` comentada. Para AI Studio haz lo contrario. Comenta esas tres líneas y descomenta la clave. No cambies los nombres.

En la raíz del proyecto (junto a `pyproject.toml`) debe quedar así. **No copies una clave real a este taller, a un commit ni a un chat.** Sustituye el marcador por la clave del paso anterior:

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

`your-api-key-here` no es una clave: es el hueco donde va la tuya. `your-gcp-project-id` es el marcador del propio scaffold; al estar comentado, no apunta a ningún proyecto.

Confirma que `.env` está en `.gitignore`.

## 6. Ejecútalo en local

Desde `my-first-agent`, el comando que documenta el propio proyecto:

```bash
agents-cli playground
```

Abre la URL que imprima (por defecto `http://127.0.0.1:8080`) y prueba:

- *«¿Qué clima hace en Madrid?»* → debe llamar a `get_weather`.
- *«¿Qué hora es en San Francisco?»* → debe llamar a `get_current_time`.
- La respuesta va en tono de pirata, sin emojis, y arranca el workflow (te pregunta el nombre).

El mismo código también corre con el CLI de ADK, que el README del scaffold menciona como `uv run adk`. `app` es la carpeta del agente:

```bash
uv run adk run app
uv run adk web app --port 8000
```

`adk web` abre `http://127.0.0.1:8000`. Es solo para desarrollo: no lo publiques. No hay `make`.

Si cambias la instrucción, reinicia el proceso.

Cuando el agente responda, el tramo local está listo. El siguiente paso crea el **proyecto de Google Cloud**: ahí empieza el despliegue.
