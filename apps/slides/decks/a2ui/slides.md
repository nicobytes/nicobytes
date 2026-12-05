---
theme: default
title: A2UI
info: |
  El protocolo abierto de Google para que un agente diseñe la interfaz.
  El agente describe una pantalla. Angular la dibuja con componentes nativos.
canvasWidth: 1280
colorSchema: light
htmlAttrs:
  lang: es
fonts:
  sans: 'Google Sans Flex'
  mono: 'Google Sans Code'
  # Loaded in index.html
  provider: none
transition: none
layout: cover
---

<p class="kicker">Generative UI</p>
<h1><em>A2UI</em></h1>
<p class="sub">El protocolo para que tu agente diseñe la interfaz</p>
<p class="byline">Nicolas Molina · @nicobytes</p>

<!--
Una frase: un chatbot que solo responde con texto se queda corto. A2UI deja que el agente construya la pantalla que el usuario realmente necesita.
La UI se genera para este pedido y se dibuja con componentes nativos. Nada de código arbitrario.
-->

---
layout: content
kicker: Sobre mí
color: blue
---

<div class="g-profile">
  <img src="/profile.jpg" alt="Nicolas Molina" />
  <div>
    <h1>Nicolas Molina</h1>
    <p class="role">Senior Software Engineer · @nicobytes</p>
    <div class="g-badges">
      <div><i style="background: var(--blue)"></i>Google Developer Expert · Angular &amp; Web</div>
      <div><i style="background: var(--red)"></i>Microsoft MVP</div>
      <div><i style="background: var(--yellow)"></i>Instructor en Platzi</div>
      <div><i style="background: var(--green)"></i>13+ años construyendo para la web</div>
    </div>
  </div>
</div>

<!--
Veinte segundos. No recorras los badges. Sigue con Parlana.
-->

---
layout: parlana
---

<!--
Mi empresa, en una frase: Parlana convierte mensajes de WhatsApp en citas confirmadas.
Treinta segundos. Invita a escanear el QR; al final vuelve a aparecer. La charla empieza en el siguiente slide.
-->

---
layout: content
kicker: Agenda
color: blue
---

# Lo que veremos

<ul class="g-list">
  <li><b>El texto se queda corto</b><small>Una respuesta no es una interfaz</small></li>
  <li><b>Dónde encaja A2UI</b><small>El punto medio de la Generative UI</small></li>
  <li><b>El protocolo</b><small>Catálogo, mensajes y un data model</small></li>
  <li><b>Google ADK</b><small>Un agente que decide la pantalla</small></li>
  <li><b>Angular</b><small>Un surface renderizado con tus componentes</small></li>
</ul>

<!--
Promete el final: se llevan el camino desde un agente ADK hasta un componente Angular.
Ese camino es el foco, no un tour por todos los productos de Generative UI.
-->

---
layout: section
n: '01'
color: blue
---

# El texto se queda corto

<p>Una respuesta no es una interfaz</p>

<!--
El problema, en un ejemplo. Después, los tipos de UI que el agente debería poder pedir.
-->

---
layout: content
kicker: El texto se queda corto
color: blue
---

<p class="g-statement">Un párrafo <span class="hl">no es una interfaz</span>.</p>

<!--
El usuario pidió vuelos, una reserva, una confirmación. Un párrafo lo obliga a hacer el trabajo que la pantalla debió hacer.
-->

---
layout: content
stage: dark
---

<div class="g-stage">
  <img src="/examples/ad-spend.png" alt="Inversión en publicidad contra ventas como párrafo, y la misma respuesta como dashboard con totales y un gráfico" />
</div>

<p class="g-note">Thesys · thesys.dev. El mismo prompt. El lado derecho es la interfaz.</p>

<!--
Dilo, no lo pongas en el slide: texto a la izquierda, una pantalla a la derecha.
Esto es Thesys, no A2UI. Úsalo como la imagen del problema y déjalo.
Izquierda: el chatbot escribe el análisis. Derecha: totales, un gráfico, los países. La persona lo lee sin descifrar un párrafo.
No estamos construyendo su producto. El resto de la charla es cómo una app Angular dibuja ese tipo de pantalla con componentes propios.
-->

---
layout: content
stage: dark
---

<div class="g-stage">
  <img src="/examples/paris.png" alt="Un párrafo sobre París, y la misma respuesta como cards de cafés, monumentos y fotos" />
</div>

<p class="g-note">Misma idea. Cards, fotos, el siguiente lugar para abrir.</p>

<!--
Dilo: una guía de ciudad, o una ciudad que puedes tocar.
Segundo ejemplo de Thesys, todavía no es el protocolo. Señala una card: una foto, un título, una línea.
Esa card tiene la forma de un componente del catálogo. Forms, cards, tablas, botones. Luego ve al ejemplo del vuelo, que es el que seguimos en la charla.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/weather.png" alt="Una pregunta sobre el clima en Nueva York, respondida con una card que muestra 38 grados" />
</div>

<p class="g-note">CopilotKit. Una pregunta. Una card y la frase debajo.</p>

<!--
Dilo: la misma pregunta, dos respuestas.
Ejemplo real de copilotkit.ai/generative-ui. No leas un párrafo inventado.
Señala la card: ciudad, temperatura, algo que se ve. La frase de abajo es la respuesta de antes.
El ejemplo del vuelo tiene la misma forma. LH 454 BER a SFO, €455, un pasajero. UA 901 de vuelta el 19 de octubre, €970, dos pasajeros. Una card que puedes cambiar, y luego Confirm.
-->

---
layout: content
kicker: El texto se queda corto
color: blue
---

# Hecha para este pedido

<div class="g-cards" style="--cols: 4">
  <div v-click class="g-card blue">
    <carbon-list-checked class="ico" />
    <h3>Formulario</h3>
    <p>Los campos que esta tarea necesita</p>
  </div>
  <div v-click class="g-card red">
    <carbon-template class="ico" />
    <h3>Card</h3>
    <p>Una opción, lista para comparar</p>
  </div>
  <div v-click class="g-card yellow">
    <carbon-data-table class="ico" />
    <h3>Tabla</h3>
    <p>Las filas que importan</p>
  </div>
  <div v-click class="g-card green">
    <carbon-touch-1 class="ico" />
    <h3>Botón</h3>
    <p>El siguiente paso, en la app</p>
  </div>
</div>

<!--
No es una pantalla que publicaste el trimestre pasado para un flujo que adivinaste. El agente la arma para este prompt.
-->

---
layout: section
n: '02'
color: green
---

# Dónde encaja A2UI

<p>El punto medio de la Generative UI</p>

<!--
Ubica A2UI antes de abrir el protocolo. El camino declarativo es el que construye esta charla.
-->

---
layout: content
kicker: Dónde encaja A2UI
color: green
---

# Tres formas de generar UI

<div class="g-pillars">
  <figure v-click>
    <img src="/pillars/controlled.jpg" alt="Manos de un niño coloreando una mariposa dentro de las líneas" />
    <figcaption>
      <b>Controlada</b>
      <span>Las líneas ya están dibujadas. El agente no se sale.</span>
    </figcaption>
  </figure>
  <figure v-click class="is-pick">
    <img src="/pillars/declarative.jpg" alt="Un niño armando Lego con muchas piezas y el manual de instrucciones" />
    <figcaption>
      <b>Declarativa</b>
      <span>Piezas de un catálogo que tú permites. Esto es A2UI.</span>
    </figcaption>
  </figure>
  <figure v-click>
    <img src="/pillars/open.jpg" alt="Una galería amplia con ventanales, piso libre y paredes blancas" />
    <figcaption>
      <b>Abierta</b>
      <span>Un cuarto vacío. HTML y JS en un sandbox.</span>
    </figcaption>
  </figure>
</div>

<!--
Los tres pilares de CopilotKit. Las fotos son la metáfora de cada una: colorear dentro de las líneas, armar con bloques, una galería vacía.
Controlado funciona con vistas que ya publicaste. Abierto ejecuta código arbitrario. Declarativo es la apuesta para producción: el agente compone, el catálogo sigue siendo tuyo.
Quédate en la foto del medio. Las capturas de Thesys eran la imagen del problema. Este slide le pone nombre al camino.
Ahora uno por uno, en este orden. Cada enfoque tiene su título, sus demos y un cierre con la foto.
-->

---
layout: section
n: '1/3'
color: blue
---

# Controlada

<p>El agente elige entre vistas que ya publicaste</p>

<!--
Primer enfoque. Los componentes ya existen en la app; el agente solo decide cuál usar y con qué datos.
Vienen dos pasos: el diagrama y un gráfico en vivo.
-->

---
layout: content
stage: dark
---

<div class="g-stage">
  <img src="/examples/controlled.svg" alt="Un agente expone get_weather. El frontend ya tiene WeatherCard y la renderiza cuando esa tool responde." />
</div>

<p class="g-note">CopilotKit. La card ya está en la app. El agente solo la llena.</p>

<!--
Dilo: el componente ya estaba publicado.
CopilotKit, copilotkit.ai/generative-ui. Este es el pilar controlado.
Izquierda: el agente tiene una tool, get_weather. Derecha: la app ya tiene WeatherCard. AG-UI lleva la llamada de un lado al otro.
No leas el código. Señala WeatherCard y después la tool.
El agente no puede inventar un segundo componente. El siguiente slide es la misma idea, en vivo.
-->

---
layout: demo
color: blue
url: showcase-built-in-agent-production.up.railway.app/demos/gen-ui-tool-based
label: Controlada
---

<div class="g-demo-body">
  <h1>Un pie chart del tráfico web.</h1>
  <p class="g-demo-line">El gráfico ya estaba en la app.</p>
</div>

<!--
Dilo: la misma idea, en vivo. El gráfico ya estaba publicado.
Pausa. Cambia a la pestaña de controlado. Ya está abierta.
https://showcase-built-in-agent-production.up.railway.app/demos/gen-ui-tool-based
Built-in agent de CopilotKit. Sin API key.
Toca la sugerencia, o pega: Show me a pie chart of website traffic by source.
La app solo trae dos componentes, un bar chart y un pie chart. Señala el gráfico. El agente llenó los datos. No puede inventar un tercer componente.
Otros prompts si quieres un segundo intento: Show me a bar chart of quarterly sales for Q1, Q2, Q3, Q4. O: Show a pie chart of smartphone market share by brand.
Con un gráfico basta. Regresa.
-->

---
layout: photo
---

<img src="/pillars/controlled.jpg" alt="Manos de un niño coloreando una mariposa dentro de las líneas" />
<div class="g-photo-text">
  <b>Controlada</b>
  <p>Las líneas ya están dibujadas.</p>
</div>

<!--
Cierre de controlada. La foto es la idea: puedes elegir los colores, no el dibujo.
Ganas control y consistencia. Pierdes todo lo que no previste.
-->

---
layout: section
n: '2/3'
color: green
---

# Declarativa

<p>El agente compone con tu catálogo</p>

<!--
Segundo enfoque, y el de A2UI. Vienen dos pasos: un mensaje en muchas pantallas y el playground en vivo.
-->

---
layout: content
---

<div class="g-fit">
  <FormFactors />
</div>

<p class="g-note">a2ui.org. Un mensaje. Cada pantalla lo dibuja con su propio layout.</p>

<!--
Dilo: una descripción, todas las pantallas.
Esta es la imagen de lo declarativo. Un mensaje, dibujado con componentes de un catálogo.
Deja correr un ciclo. El mensaje de arriba llega en streaming y las cinco pantallas se repintan. Mismo payload, un layout distinto en cada dispositivo.
Rotan tres mensajes: un pedido, el gasto semanal, una hora de entrega.
Los mismos mensajes. Angular, React, Lit, Flutter, SwiftUI, Jetpack Compose.
Jetpack Compose todavía está pasando de 0.9.1 a 1.0. Dilo solo si preguntan.
El agente no sabe con qué renderer está hablando. El resto de la charla es el camino con Angular.
El siguiente slide es una pausa. Cambia al playground y genera uno de verdad.
-->

---
layout: demo
color: green
url: a2ui.open.bot
---

<div class="g-demo-body">
  <h1>De Berlín a San Francisco. Dos boletos de vuelta.</h1>
  <p class="g-demo-line">Escríbelo. Espera el surface.</p>
</div>

<!--
Dilo: declarativo. Piezas de un catálogo.
Pausa. Cambia a la pestaña del playground. Ya está abierta: a2ui.open.bot, también enlazada como go.copilotkit.ai/a2ui-playground. Sin API key.
Catálogo: CopilotKit Standard está bien. Pega: "Berlin to San Francisco today, and two tickets back on Oct 19."
No narres la espera. Cuando aparezca el surface, señala un control que sea un widget real.
Este es el pilar declarativo. Compáralo con el pie chart: allá el agente solo podía llenar un gráfico que la app ya traía. Aquí arma un surface desde el catálogo.
Es el Gemini hospedado por CopilotKit, no un agente tuyo. Dilo en una frase y regresa.
Si falla la red, el slide anterior ya mostró la idea. Sáltalo y sigue.
El playground no permite embeberse, así que es un cambio de ventana, no un iframe.
-->

---
layout: photo
---

<img src="/pillars/declarative.jpg" alt="Un niño armando Lego con muchas piezas y el manual de instrucciones" />
<div class="g-photo-text">
  <b>Declarativa</b>
  <p>Piezas de un catálogo que tú permites.</p>
</div>

<!--
Cierre de declarativa. Bloques e instrucciones: el agente arma algo nuevo, pero solo con tus piezas.
Este es el camino de A2UI y del resto de la charla.
-->

---
layout: section
n: '3/3'
color: red
---

# Abierta

<p>El agente escribe la interfaz desde cero</p>

<!--
Tercer enfoque. No hay catálogo. Viene un demo en vivo.
-->

---
layout: demo
color: red
url: showcase-built-in-agent-production.up.railway.app/demos/open-gen-ui
label: Abierta
---

<div class="g-demo-body">
  <h1>Cómo funciona una red neuronal.</h1>
  <p class="g-demo-line">Escribe el HTML. Un sandbox lo ejecuta.</p>
</div>

<!--
Dilo: abierto. Nada estaba prefabricado.
Pausa. Otra pestaña, ya abierta.
https://showcase-built-in-agent-production.up.railway.app/demos/open-gen-ui
El mismo built-in agent de CopilotKit. Sin API key.
Toca la sugerencia "How a neural network works." La página no estaba en la app. El agente escribe HTML, CSS y JS. Un sandbox lo ejecuta.
Otras sugerencias si la primera va lenta: Quicksort visualization, o Fourier: square wave from sines. Con una basta.
Las capturas de Thesys del inicio eran la imagen del problema. Este es el pilar abierto. No es A2UI.
Regresa a los slides para cerrar el enfoque.
-->

---
layout: photo
---

<img src="/pillars/open.jpg" alt="Una galería amplia con ventanales, piso libre y paredes blancas" />
<div class="g-photo-text">
  <b>Abierta</b>
  <p>Un cuarto vacío para HTML y JS.</p>
</div>

<!--
Cierre de abierta. Libertad total, y por eso necesita un sandbox.
El siguiente slide es lo que A2UI conserva: el catálogo y cero código arbitrario.
-->

---
layout: content
kicker: Dónde encaja A2UI
color: green
---

# Lo que conservas

<div class="g-cards" style="--cols: 3">
  <div v-click class="g-card blue">
    <carbon-chat class="ico" />
    <h3>Este prompt</h3>
    <p>Otra intención, otra pantalla.</p>
  </div>
  <div v-click class="g-card green">
    <carbon-catalog class="ico" />
    <h3>Tus componentes</h3>
    <p>El agente solo coloca lo que registraste.</p>
  </div>
  <div v-click class="g-card red">
    <carbon-locked class="ico" />
    <h3>Sin código arbitrario</h3>
    <p>Viajan mensajes. Los widgets los renderizan.</p>
  </div>
</div>

<!--
Acabas de ver los otros dos. Controlado solo podía llenar un gráfico que la app ya traía. Abierto escribió su propia página.
A2UI conserva el prompt y tus componentes. El límite de seguridad es el catálogo, no un prompt que dice "por favor no lo hagas".
A2UI 1.0, 11 de noviembre de 2026. Protocolo abierto.
-->

---
layout: section
n: '03'
color: red
---

# Cómo funciona A2UI

<p>Describe la UI. Dibújala nativa.</p>

<!--
Bajo el capó: el catálogo, los tres mensajes, el data model y después las dos interacciones.
-->

---
layout: content
kicker: Cómo funciona A2UI
color: red
---

<p class="g-statement">El agente describe la UI. <span class="hl-red">Tu app la dibuja.</span></p>

<!--
Sostén esta frase. Cada caja del siguiente diagrama está a su servicio.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/agent-side.png" alt="El lado del agente en A2UI: un catálogo de componentes, tools del dominio, un skill generator, un compiler y el runtime del agente" />
</div>

<p class="g-note">a2ui.org. Entran el catálogo y tus tools. Salen mensajes validados.</p>

<!--
Dilo: el lado del agente.
Recorre la imagen una vez. No leas la letra pequeña.
El catálogo y las tools están encima del SDK. El skill generator convierte el catálogo en la instrucción.
La caja morada es tu agente. En esta charla ese agente es Google ADK. Llama al modelo y le pasa la respuesta al compiler.
El compiler rechaza todo lo que esté fuera del catálogo. El cliente nunca ve el prompt.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/client-side.png" alt="Un asistente de vuelos en un teléfono junto al resto de la app y el renderer de A2UI" />
</div>

<p class="g-note">La caja punteada es el surface. La navegación y el chat siguen siendo tuyos.</p>

<!--
Dilo: tu app lo dibuja.
Esta es la otra mitad del mismo diagrama, a2ui.org/concepts/overview.
Señala el teléfono y después la caja punteada. Esa caja es la única región que le pertenece al agente.
Tu app es el shell. El renderer dibuja el surface con widgets nativos. El botón + se queda local. Confirm envía una acción de regreso.
El siguiente slide es ese teléfono, grande para poder leerlo.
-->

---
layout: content
---

<div class="g-focus">
  <img src="/examples/flight-surface.png" alt="Un teléfono con LH 454 a San Francisco, UA 901 de vuelta a Berlín y un botón Confirm booking" />
  <div class="g-rows">
    <div><b>Surface</b><span>La caja punteada. La única región que dibujó el agente.</span></div>
    <div><b class="blue">Botón +</b><span>Cambia la cantidad aquí. El agente no se entera.</span></div>
    <div><b class="green">Confirm</b><span>Envía confirm_booking con esas cantidades.</span></div>
  </div>
</div>

<!--
Dilo: el surface que sí pueden usar.
El vuelo de a2ui.org/concepts/overview. Señala la caja punteada, luego el +, luego Confirm.
LH 454, BER a SFO, €455, un pasajero. UA 901 de vuelta el 19 de octubre, €970, dos pasajeros.
El + escribe la cantidad de pasajeros localmente. Confirm envía la acción. Si suben la ida a 2, el context es outbound 2 y return 2.
El modelo escribió una descripción, no esta pantalla. No muestres Express ni el JSON. Si preguntan: el formato compacto es A2UI Express, el compiler lo convierte en mensajes y los números son bindings.
-->

---
layout: content
kicker: Cómo funciona A2UI
color: red
---

# El catálogo es la allow-list

<div class="g-rows">
  <div><b class="green">FlightCard</b><span>Un tramo, una tarifa, cantidad de pasajeros</span></div>
  <div><b class="blue">Column</b><span>Apila los dos tramos</span></div>
  <div><b class="red">Button</b><span>Confirmar la reserva</span></div>
  <div><b>Text</b><span>El texto de ese botón</span></div>
</div>

<p class="g-note">Si el modelo inventa un componente, el compiler lo rechaza. El cliente nunca lo ve.</p>

<!--
catalog.json. Cada componente es JSON Schema. FlightCard es tuyo. Column, Button y Text pueden venir del catálogo básico.
Tú decides el vocabulario antes de que el modelo hable. Vuelve a señalar el teléfono: esos cuatro son toda la pantalla.
-->

---
layout: content
kicker: Cómo funciona A2UI
color: red
---

# Lo que recibe el cliente

<div class="g-cards" style="--cols: 3">
  <div v-click class="g-card blue">
    <h3>createSurface</h3>
    <p>Abre un surface y nombra el catálogo.</p>
  </div>
  <div v-click class="g-card red">
    <h3>updateComponents</h3>
    <p>La lista plana de componentes, por id.</p>
  </div>
  <div v-click class="g-card green">
    <h3>updateDataModel</h3>
    <p>Precios y pasajeros, separados del layout.</p>
  </div>
</div>

<!--
Mensajes de v1.0. El compiler los emite después de validar. createSurface también puede llevar inline los primeros componentes y datos. Mostrarlos separados hace obvia la división.
-->

---
layout: content
kicker: Cómo funciona A2UI
color: red
---

# El árbol que arma el renderer

<ul class="g-tree">
  <li><b>Column</b> <span>root</span></li>
  <li class="l1"><b>FlightCard</b> <span>LH 454 · BER → SFO</span> <em>€455 · 1</em></li>
  <li class="l1"><b>FlightCard</b> <span>UA 901 · SFO → BER</span> <em>€970 · 2</em></li>
  <li class="l1 act"><b>Button</b> <span>Confirm booking</span></li>
</ul>

<p class="g-note">Las cards son una lista. Los precios viven aparte y las cards los leen.</p>

<!--
La lista plana se convierte en este árbol. Los números no están grabados en las cards. Viven en un modelo aparte, y cada card apunta a su precio y a su cantidad de pasajeros.
Cambiar la cantidad de la ida actualiza todas las cards ligadas a ese número. La lista de cards no se mueve.
No muestres el JSON. Si preguntan, el binding es @path, por ejemplo /outbound/pax.
El siguiente slide es una pausa: los mensajes llegando en vivo.
-->

---
layout: demo
color: red
url: a2ui-composer.ag-ui.com/theater?scenario=restaurant-finder&step=20
label: A2UI Theater
---

<div class="g-demo-body">
  <h1>La UI llegando en tiempo real.</h1>
  <p class="g-demo-line">Dale play: a la izquierda el stream, a la derecha la pantalla.</p>
</div>

<!--
Dilo: esto es lo que viaja por el cable.
Pausa. Cambia a la pestaña del Theater. Ya está abierta en el paso 20 de 40.
https://a2ui-composer.ag-ui.com/theater?scenario=restaurant-finder&step=20
Es un player: grabación de un stream JSONL que se reproduce, no un modelo respondiendo. A la izquierda cada mensaje, a la derecha el renderer de React.
En el paso 20 ya hay un título y el primer restaurante. Señala los tres mensajes: createSurface en el #1, updateComponents desde el #2, updateDataModel desde el #16.
Dale play desde ahí para ver llegar los datos. Para contar la historia completa, vuelve al inicio y dale play: primero los placeholders de loading, luego los componentes, al final los datos.
El Theater muestra mensajes v0.9. Los slides hablan de v1.0. Si preguntan: son los mismos tres tipos de mensaje que acabas de ver.
Es React, no Angular. Los mensajes no dependen del renderer.
Si falla la red, el slide del árbol ya explicó la idea. Sáltalo y sigue.
-->

---
layout: section
n: '04'
color: yellow
---

# Google ADK

<p>El agente decide la pantalla</p>

<!--
ADK Python. La página de integración es adk.dev/integrations/a2ui. Paquete: a2ui-agent-sdk.
-->

---
layout: content
kicker: Google ADK
color: yellow
---

# Quién hace qué

<div class="g-cards" style="--cols: 2">
  <div class="g-card yellow">
    <h3>Google ADK</h3>
    <p>Llama a <code>search_flights</code> y al modelo. Decide que un formulario le gana a un párrafo.</p>
  </div>
  <div class="g-card blue">
    <h3>A2UI SDK</h3>
    <p>Convierte el catálogo en la instrucción y revisa la salida del modelo antes de enviarla.</p>
  </div>
</div>

<!--
El código de tu agente queda fuera del SDK. El SDK no reserva vuelos. ADK no inventa botones.
-->

---
layout: content
kicker: Google ADK
color: yellow
---

# Tres pasos

<div class="g-cards" style="--cols: 3">
  <div class="g-card yellow">
    <h3>El catálogo</h3>
    <p>Se vuelve la instrucción. El modelo solo puede usar lo que listaste.</p>
  </div>
  <div class="g-card blue">
    <h3>Una tool</h3>
    <p>search_flights devuelve tramos y tarifas. El modelo los lleva a un surface.</p>
  </div>
  <div class="g-card green">
    <h3>Una validación</h3>
    <p>Lo que esté fuera del catálogo se detiene aquí. El browser nunca lo ve.</p>
  </div>
</div>

<!--
Tres pasos, sin código en el slide.
Si preguntan por las llamadas: A2uiSchemaManager y CatalogConfig cargan catalogs/travel.json, porque FlightCard no está en el catálogo estándar. generate_system_prompt convierte ese catálogo en la instrucción. LlmAgent recibe la instrucción y search_flights. parse_response_to_parts revisa la respuesta antes de que salga. El paquete es a2ui-agent-sdk. El modelo del quickstart es gemini-flash-latest.
Los componentes inválidos fallan en el SDK, no en el browser. Si el modelo devuelve prosa, el usuario ve una frase de fallback en lugar de un surface.
-->

---
layout: content
kicker: Google ADK
color: yellow
---

<p class="g-statement">El cliente nunca ve el prompt. <span class="hl">Ve mensajes.</span></p>

<div class="g-chips" style="margin-top: 36px">
  <span>A2A</span>
  <span>AG-UI</span>
  <span>MCP</span>
  <span>WebSockets</span>
</div>

<!--
El transporte es un detalle. Dilo una vez y sigue. Usa el que tu app ya esté escuchando. No abras una competencia de protocolos.
-->

---
layout: section
n: '05'
color: blue
---

# Angular

<p>Un surface, renderizado con tus componentes</p>

<!--
La mitad del cliente. Instala el renderer, registra el catálogo, pon un surface en el template y envía de regreso la acción de confirmar.
-->

---
layout: code
kicker: Angular
color: blue
ctx: terminal
heading: Renderers nativos oficiales
---

<div class="g-logos">
  <div><logos-flutter-icon /><span>Flutter</span></div>
  <div><logos-react /><span>React</span></div>
  <div><logos-lit-icon /><span>Lit</span></div>
  <div class="is-pick"><logos-angular-icon /><span>Angular</span></div>
  <div><logos-swift /><span>SwiftUI</span></div>
  <div><logos-android-icon /><span>Jetpack Compose</span></div>
</div>

<p class="g-logos-label">Instalación en Angular</p>

```bash
# Requiere @angular/core, @angular/common
# y @angular/platform-browser ^21.2.5
npm install @a2ui/angular @a2ui/web_core @a2ui/markdown-it zod
```

<!--
Dilo: el protocolo ya trae renderers nativos para estos seis.
a2ui.org/guides/client-integration. Cada uno dibuja los mismos mensajes con los widgets de su plataforma.
Señala Angular y después el comando. @a2ui/angular es el renderer, @a2ui/web_core el core, markdown-it el Markdown en los textos y zod los schemas.
Si preguntan por madurez: Jetpack Compose está en 1.0.0-alpha02 y todavía habla v0.9.1; el soporte de v1.0 está en progreso. SwiftUI está en alpha.
Hay renderers de la comunidad, por ejemplo Vue y React Native, en a2ui.org/ecosystem/renderers. No son oficiales.
-->

---
layout: content
kicker: Angular
color: blue
---

# El surface es una región

<div class="g-cards" style="--cols: 2">
  <div class="g-card">
    <h3>Tu app</h3>
    <p>Navegación, el hilo, el input. Todo lo que está fuera del surface sigue siendo Angular normal.</p>
  </div>
  <div class="g-card blue">
    <h3>El surface</h3>
    <p>Una región. El renderer la llena con los componentes que permite el catálogo.</p>
  </div>
</div>

<!--
A2UI no se apodera de la página. En un chat, el shell es tuyo y el surface vive dentro del mensaje del asistente.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/gallery.png" alt="Una galería de componentes A2UI: un vuelo, un formulario de inicio de sesión, una playlist, un recibo, una cuenta regresiva y una card de película" />
</div>

<p class="g-note">A2UI Composer. Un catálogo es un conjunto de estos, no un párrafo.</p>

<!--
Dilo: dibujado con componentes reales.
a2ui-composer.ag-ui.com/gallery. No recorras todas las cards. Señala dos: el vuelo y una que claramente no sea un vuelo.
FlightCard es lo mismo. Tú lo registras. El agente lo coloca.
-->

---
layout: content
kicker: Angular
color: blue
---

# Lo que conectas

<div class="g-cards" style="--cols: 3">
  <div class="g-card blue">
    <h3>El catálogo</h3>
    <p>El catálogo básico más FlightCard, un componente que ya es tuyo.</p>
  </div>
  <div class="g-card">
    <h3>Un surface</h3>
    <p>Una región de la página. El renderer la llena con los mensajes.</p>
  </div>
  <div class="g-card green">
    <h3>El camino de vuelta</h3>
    <p>Confirm sale como un mensaje. El agente puede responder con otro surface.</p>
  </div>
</div>

<!--
Tres conexiones, sin código en el slide.
Si preguntan: @a2ui/angular 0.17. Registra BasicCatalog, con FlightCard en extraComponents. El tag del surface sigue siendo a2ui-v09-surface. No lo renombres en el escenario. processMessages convierte el stream en el árbol. surfaceId debe coincidir con createSurface.
Confirm: provideA2Ui con unifiedOutbound y un outboundListener. No envíes también desde actionHandler, o la acción sale dos veces.
-->

---
layout: content
kicker: Para llevar
color: blue
---

# Para llevar

<ul class="g-list">
  <li>Un párrafo no es una interfaz</li>
  <li>El catálogo es el límite de seguridad</li>
  <li>Viajan mensajes, no código</li>
  <li>ADK decide la pantalla, Angular la dibuja</li>
</ul>

<!--
Cuatro líneas. Haz una pausa en el catálogo: ese es el límite de seguridad. Después entrega los links.
-->

---
layout: content
kicker: Recursos
color: blue
---

# Recursos

<div class="g-links tight">
  <div><b>A2UI</b><span>a2ui.org</span></div>
  <div><b>Cómo funciona</b><span>a2ui.org/concepts/overview</span></div>
  <div><b>Integración con ADK</b><span>adk.dev/integrations/a2ui</span></div>
  <div><b>Integración en el cliente</b><span>a2ui.org/guides/client-integration</span></div>
  <div><b>Renderer de Angular</b><span>npmjs.com/package/@a2ui/angular</span></div>
  <div><b>Playground</b><span>go.copilotkit.ai/a2ui-playground</span></div>
  <div><b>Galería de componentes</b><span>a2ui-composer.ag-ui.com/gallery</span></div>
</div>

<!--
Quickstart en a2ui.org si quieren el ejemplo de viajes. El playground no necesita instalación. La galería es la captura de componentes de la sección de Angular.
-->

---
layout: thanks
---

<p class="kicker">Gracias</p>
<h1>¿Preguntas?</h1>
<div class="links">
  <div><b>Speaker</b>Nicolas Molina · Google Developer Expert</div>
  <div><b>Web</b>nicobytes.com</div>
  <div><b>Redes</b>@nicobytes</div>
</div>

<!--
Fin. Los links están en el slide anterior. nicobytes.com y @nicobytes están en este.
-->

---
layout: parlana
---

<!--
Déjalo en pantalla durante las preguntas. El QR lleva a instagram.com/parlana.bo.
-->
