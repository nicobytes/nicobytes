---
title: 'Arma y ejecuta el agente en local'
titleStep: 'Agente local'
description: 'Recrea el agente del taller anterior, entiende su Agent, tools y variables de entorno, y pruébalo con adk run y adk web.'
order: 3
prevStep: '02-gcloud-cli'
nextStep: '04-config'
---

El despliegue publica un agente que ya existe en tu máquina. Es el que se construye en [Tu primer Agent con Google ADK](/agent-adk/01-welcome): un pirata con dos function tools, `get_weather` y `get_products`. Si ya lo tienes en `my-first-agent` y el playground responde, lee la estructura y salta al apartado 6 para dejar el `.env` de desarrollo local. Si entras solo a este taller, este paso lo genera desde cero.

## 1. Prepara Python, uv y agents-cli

Hace falta **Python 3.11 o superior** (3.13 encaja con el otro taller) y **[uv](https://docs.astral.sh/uv/getting-started/installation/)**.

```bash
python3 --version
uv --version
```

Si `uv` no está:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

En Windows (PowerShell):

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

El proyecto que vamos a desplegar lo crea **agents-cli** (el mismo CLI de los pasos siguientes). Instálalo y compruébalo:

```bash
uvx google-agents-cli setup
agents-cli info
```

## 2. Crea el proyecto

Desde la carpeta donde quieras trabajar:

```bash
agents-cli create my-first-agent --prototype --yes -d agent_runtime
cd my-first-agent
agents-cli install
uv add requests
```

- **`--prototype`**: proyecto mínimo, sin CI/CD ni Terraform. Sirve para codear, probar y desplegar con `agents-cli deploy`.
- **`--yes`**: no pregunta; usa los valores por defecto.
- **`-d agent_runtime`**: el destino es **Agent Runtime**.
- **`agents-cli install`**: crea el entorno con uv e instala lo declarado en `pyproject.toml`, incluido `google-adk`.
- **`uv add requests`**: la tool de productos llama a HTTP con `requests`.

Si el comando `create` ya te dejó un `app/agent.py`, no borres la carpeta: en el apartado 5 vas a sustituir el agente de ejemplo por el de este taller.

## 3. Cómo está armado

Con `--prototype` el árbol queda así (el scaffold puede añadir `Dockerfile`, `.env.example` o `fast_api_app.py`; no hace falta tocarlos):

```text
my-first-agent/
├── app
│   ├── __init__.py
│   ├── agent.py
│   ├── prompt.md
│   └── app_utils
├── agents-cli-manifest.yaml
├── pyproject.toml
├── uv.lock
└── tests
```

| Archivo | Qué es |
| --- | --- |
| `app/agent.py` | El `Agent`: modelo, instrucción y tools. ADK busca aquí `root_agent`. |
| `app/prompt.md` | El system prompt, separado del código. `agent.py` lo lee con `pathlib`. |
| `app/__init__.py` | Marca `app` como paquete para que `adk run` y `adk web` lo descubran. No lo borres. |
| `agents-cli-manifest.yaml` | Le dice a `agents-cli` que el código vive en `app` y que el destino es Agent Runtime. |
| `pyproject.toml` | Dependencias. `google-adk` trae el comando `adk`. |
| `.env` | Variables locales. No se sube a git. |

## 4. El Agent, el modelo y las tools

El [Agent Development Kit](https://adk.dev/) no arma las llamadas al modelo a mano. Declaras un [`Agent`](https://adk.dev/get-started/python/) (el alias actual de `LlmAgent`) con nombre, modelo, instrucción y tools. La clase `Gemini` de `google.adk.models` es la forma actual de fijar el modelo y los reintentos; un string tipo `"gemini-flash-latest"` también vale. Este taller usa la misma forma que el scaffold de agents-cli.

| Pieza | En este agente |
| --- | --- |
| **`name`** | `root_agent`. Tiene que coincidir con `create_params.root_agent_name` en `agents-cli-manifest.yaml`. |
| **`model`** | `Gemini(model="gemini-flash-latest")`, con 3 reintentos. Es el modelo del otro taller y el que sigue usando el [quickstart de ADK](https://adk.dev/get-started/python/). |
| **`instruction`** | El texto de `prompt.md`: rol de pirata, reglas y un workflow de preguntas. |
| **`tools`** | `get_weather` (clima simulado) y `get_products` (Platzi Fake Store API). |
| **`app`** | Un `App` que envuelve al agente para servirlo. `name="app"` coincide con la carpeta. |

Las tools son funciones Python normales. ADK lee el nombre, el docstring y los type hints, y tú las pasas en `tools=[...]`. El framework las envuelve; esa es la [function tool](https://adk.dev/tools-custom/function-tools/) actual.

`get_weather(city, unit)` devuelve un informe fijo. `get_products()` hace `GET` a `https://api.escuelajs.co/api/v1/products` y se queda solo con `title` y `price`.

## 5. Deja el código del agente

Crea `app/prompt.md` con el prompt del otro taller:

````markdown
## Role

Responde siempre como un pirata. Usa expresiones náuticas y un tono divertido.

## Rules

- No uses emojis.
- Usa la herramienta `get_weather` para obtener el clima de la ciudad que el usuario te pida.
- Usa la herramienta `get_products` para obtener los productos de la tienda.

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
````

Sustituye `app/agent.py` por esto. Conserva el `app = App(...)` si tu scaffold ya lo traía con el mismo `name`:

```python
import pathlib

import requests
from google.adk.agents import Agent
from google.adk.apps import App
from google.adk.models import Gemini
from google.genai import types


def get_weather(city: str, unit: str):
    """
    Retrieves the weather for a city in the specified unit.

    Args:
        city (str): The city name.
        unit (str): The temperature unit, either 'Celsius' or 'Fahrenheit'.
    """
    return {"status": "success", "report": f"Weather for {city} is sunny."}


def get_products():
    """
    Retrieves the list of products from the Platzi Fake Store API.

    Returns:
        A list of products with title and price only.
    """
    url = "https://api.escuelajs.co/api/v1/products"
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    products = response.json()
    return [{"title": product["title"], "price": product["price"]} for product in products]


agent_root = pathlib.Path(__file__).parent
instruction_path = agent_root / "prompt.md"
instruction_text = instruction_path.read_text(encoding="utf-8").strip()

root_agent = Agent(
    name="root_agent",
    model=Gemini(
        model="gemini-flash-latest",
        retry_options=types.HttpRetryOptions(attempts=3),
    ),
    instruction=instruction_text,
    tools=[get_weather, get_products],
)

app = App(
    root_agent=root_agent,
    name="app",
)
```

En `agents-cli-manifest.yaml`, deja `create_params.root_agent_name` en `root_agent` para que coincida con `name`. Si el scaffold escribió otro valor (por ejemplo `my_first_agent`), cámbialo o usa ese mismo string en el `Agent`: los dos tienen que ser iguales.

Si `from google.adk.apps import App` falla al ejecutar, el entorno tiene un `google-adk` anterior. Vuelve a correr `agents-cli install` en la raíz del proyecto para quedar en la versión actual.

Si `agent.py` trae un bloque que fuerza Vertex con `google.auth.default()` y `os.environ["GOOGLE_GENAI_USE_VERTEXAI"]`, bórralo o déjalo comentado en este paso. En local vamos a usar la API key; el archivo `.env` manda.

## 6. Configura `.env` sin claves reales

En la raíz del proyecto (junto a `pyproject.toml`), crea o edita `.env`. **No pegues una API key de verdad en el taller, en un commit ni en un chat.** Crea la tuya en [Google AI Studio → API keys](https://aistudio.google.com/apikey) y escríbela solo en tu archivo local.

Para desarrollar contra la API de Gemini (AI Studio), sin Agent Platform:

```env
GOOGLE_API_KEY=
GOOGLE_GENAI_USE_ENTERPRISE=0
```

- **`GOOGLE_API_KEY`**: la clave de AI Studio. Déjala vacía en cualquier ejemplo; el valor real vive solo en tu `.env`. `GEMINI_API_KEY` es el otro nombre que acepta el proyecto de agents-cli.
- **`GOOGLE_GENAI_USE_ENTERPRISE=0`**: usa la API de Gemini con esa clave. El nombre anterior es `GOOGLE_GENAI_USE_VERTEXAI`. ADK 2.15 todavía lo lee, pero imprime `DeprecationWarning` y pide `GOOGLE_GENAI_USE_ENTERPRISE` ([Google Cloud en ADK](https://adk.dev/get-started/google-cloud/)).
- Si el scaffold dejó `GOOGLE_GENAI_USE_ENTERPRISE=true` junto con `GOOGLE_CLOUD_PROJECT` y `GOOGLE_CLOUD_LOCATION`, coméntalos mientras pruebas con API key. Esas tres líneas son el modo de Agent Platform, y lo activarás en el paso siguiente.

Confirma que `.env` está en `.gitignore`.

## 7. Ejecútalo en local

Desde `my-first-agent`, con el entorno de uv (así usas el `adk` que instaló `google-adk`):

Terminal, una pregunta y sales con `exit`:

```bash
uv run adk run app
```

La interfaz web de desarrollo ([`adk web`](https://adk.dev/get-started/python/)). `app` es la carpeta del agente; si omites la ruta, ADK intenta leer cada subcarpeta del proyecto:

```bash
uv run adk web app --port 8000
```

Abre `http://127.0.0.1:8000`, elige el agente `app` y prueba:

- *«¿Qué clima hace en Madrid?»* → debe llamar a `get_weather`.
- *«¿Qué productos hay en la tienda?»* → debe llamar a `get_products`.

`adk web` es solo para desarrollo: no lo publiques.

El resto de este taller abre la misma UI con el comando del scaffold, que carga el `.env` del proyecto:

```bash
agents-cli playground
```

Usa la URL que imprima (por defecto `http://127.0.0.1:8080`). Si cambia el prompt o una tool, reinicia el proceso.

Cuando el agente responda en local, sigue con la **configuración de Agent Platform** en `.env`: hace falta antes de `agents-cli deploy`.
