---
title: 'Instala y configura gcloud CLI'
titleStep: 'gcloud CLI'
description: 'Instala el Google Cloud CLI en macOS, Linux y Windows, inicia sesión, elige el proyecto y habilita las APIs del despliegue.'
order: 4
prevStep: '03-google-project'
nextStep: '05-local-agent'
---

En el paso anterior creaste tu **proyecto de GCP**. Ahora dejas la terminal lista: el **Google Cloud CLI** (`gcloud`) es lo que usan el resto de comandos de este taller (`gcloud config set project`, las credenciales ADC, `agents-cli deploy` y `gcloud auth print-access-token`).

La guía oficial de instalación está en [Instalar Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install-sdk). Ahí están los paquetes, los checksums y las variantes (apt, dnf, archivos versionados). Los comandos de abajo siguen esa página.

## 1. Comprueba si ya tienes gcloud

En tu terminal:

```bash
gcloud --version
```

Si ves la versión del CLI (y de componentes como `bq` o `gsutil`), salta al apartado 3. Si el comando no existe, instálalo.

## 2. Instala el CLI

Elige el sistema donde vas a trabajar. Al terminar, **cierra y vuelve a abrir la terminal** (o ejecuta `exec -l $SHELL`) para que `gcloud` quede en el `PATH`. Luego repite `gcloud --version`.

### macOS

Si usas [Homebrew](https://docs.cloud.google.com/sdk/docs/downloads-homebrew):

```bash
brew update && brew install --cask gcloud-cli
```

Sin Homebrew, usa el archivo de la [guía de instalación](https://docs.cloud.google.com/sdk/docs/install-sdk). En Apple Silicon (`uname -m` muestra `arm64`):

```bash
curl -O https://dl.google.com/dl/cloudsdk/channels/rapid/downloads/google-cloud-cli-darwin-arm.tar.gz
tar -xf google-cloud-cli-darwin-arm.tar.gz
./google-cloud-sdk/install.sh
```

En Mac con Intel, el paquete es `google-cloud-cli-darwin-x86_64.tar.gz`. El resto (`tar` y `install.sh`) es igual. Responde `Y` cuando el script pregunte si debe añadir `gcloud` al `PATH`.

### Linux

El archivo funciona en cualquier distribución. En x86_64:

```bash
curl -O https://dl.google.com/dl/cloudsdk/channels/rapid/downloads/google-cloud-cli-linux-x86_64.tar.gz
tar -xf google-cloud-cli-linux-x86_64.tar.gz
./google-cloud-sdk/install.sh
```

En Linux Arm, cambia el nombre del archivo por `google-cloud-cli-linux-arm.tar.gz`. Responde `Y` para añadir `gcloud` al `PATH` y activar el autocompletado.

En **Debian o Ubuntu** también puedes instalar el paquete `google-cloud-cli`. En una distribución reciente (Debian 9+ o Ubuntu 18.04+):

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates gnupg curl
curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo gpg --dearmor -o /usr/share/keyrings/cloud.google.gpg
echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | sudo tee -a /etc/apt/sources.list.d/google-cloud-sdk.list
sudo apt-get update && sudo apt-get install -y google-cloud-cli
```

No vuelvas a ejecutar el `echo` si el archivo de la lista ya existe: la fuente quedaría duplicada. Otras familias (Red Hat, Fedora) están en la misma [guía de instalación](https://docs.cloud.google.com/sdk/docs/install-sdk).

### Windows

En PowerShell, descarga el instalador oficial y ábrelo:

```powershell
(New-Object Net.WebClient).DownloadFile(
  "https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe",
  "$env:Temp\GoogleCloudSDKInstaller.exe"
)
& $env:Temp\GoogleCloudSDKInstaller.exe
```

El instalador está firmado por Google LLC e incluye Python. Sigue las pantallas. Cuando termine, **desmarca** la opción de abrir la shell de Google Cloud: la inicialización la harás tú en el apartado siguiente. Cierra y vuelve a abrir PowerShell o CMD, y comprueba con `gcloud --version`.

## 3. Inicializa gcloud e inicia sesión

La inicialización, en la misma [guía de instalación](https://docs.cloud.google.com/sdk/docs/install-sdk), autoriza el CLI y deja una configuración por defecto:

```bash
gcloud init
```

El asistente abre el navegador para que inicies sesión con la **misma cuenta** con la que creaste el proyecto y te pide elegir ese proyecto. Si tienes muchos proyectos, escribe el **Project ID** (no el nombre visible).

Si ya habías corrido `gcloud init` y solo necesitas volver a entrar:

```bash
gcloud auth login
```

Comprueba la cuenta activa:

```bash
gcloud auth list
```

La fila con `*` es la cuenta que usa `gcloud`. Si no es la tuya:

```bash
gcloud config set account tu-correo@gmail.com
```

## 4. Elige el proyecto

Aunque `gcloud init` ya haya preguntado el proyecto, fíjalo de forma explícita con el **Project ID** del paso anterior:

```bash
gcloud config set project TU_PROJECT_ID
gcloud config list
```

En `gcloud config list` deben aparecer tu cuenta y `project = TU_PROJECT_ID`.

## 5. Credenciales de aplicación (ADC)

`gcloud auth login` autentica el CLI. ADK, `agents-cli` y las librerías de Google usan otra credencial: **Application Default Credentials**. La [guía de ADC en local](https://docs.cloud.google.com/docs/authentication/set-up-adc-local-dev-environment) y la de [ADK en Google Cloud](https://adk.dev/get-started/google-cloud/) piden este comando:

```bash
gcloud auth application-default login
```

Inicia sesión con la misma cuenta. Si prefieres un solo paso para el CLI y para ADC, `gcloud auth login --update-adc` hace las dos cosas; de todos modos deja ADC creada antes de seguir.

Alinea el proyecto de cuota de ADC con el mismo Project ID (así evitas el aviso de quota project más adelante):

```bash
gcloud auth application-default set-quota-project TU_PROJECT_ID
```

## 6. Habilita las APIs del despliegue

En el paso anterior pudiste pulsar **Enable** en la consola. Desde la terminal haces lo mismo. El taller despliega en **Agent Runtime** y después llama a la API de Agent Platform, así que necesitas:

| API en la consola | Servicio |
| --- | --- |
| Agent Platform API | `aiplatform.googleapis.com` |
| Agent Registry API | `agentregistry.googleapis.com` |
| Compute Engine API | `compute.googleapis.com` |
| Identity and Access Management (IAM) API | `iam.googleapis.com` |
| Cloud Resource Manager API | `cloudresourcemanager.googleapis.com` |

La de Resource Manager la pide la [guía de despliegue en Agent Runtime](https://adk.dev/deploy/agent-runtime/deploy/). Sustituye el Project ID y ejecuta:

```bash
gcloud services enable \
  aiplatform.googleapis.com \
  agentregistry.googleapis.com \
  compute.googleapis.com \
  iam.googleapis.com \
  cloudresourcemanager.googleapis.com \
  --project=TU_PROJECT_ID
```

Si ya las activaste en la consola, el comando no falla: solo confirma que están habilitadas. Para habilitar APIs hace falta el permiso `serviceusage.services.enable` (lo tienes si creaste el proyecto). La operación puede tardar un minuto.

Comprueba:

```bash
gcloud services list --enabled --project=TU_PROJECT_ID
```

Con `gcloud` instalado, la sesión iniciada, el proyecto seleccionado, ADC listas y las APIs habilitadas, el siguiente paso arma el agente en local — el mismo de [Tu primer Agent con Google ADK](/agent-adk/01-welcome) — para poder desplegarlo sin depender de ese taller.
