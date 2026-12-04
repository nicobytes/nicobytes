---
theme: default
title: A2UI
info: |
  Google's open protocol that lets an agent design the interface.
  The agent describes a screen. Angular draws it with native components.
canvasWidth: 1280
colorSchema: light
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
<p class="sub">The protocol that lets your agent design the interface</p>
<p class="byline">Nicolas Molina · @nicobytes</p>

<!--
One sentence: a chatbot that only replies with text is falling short. A2UI lets the agent build the screen the user actually needs.
The UI is generated for this request and drawn with native components. No arbitrary code.
-->

---
layout: content
kicker: About me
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
      <div><i style="background: var(--yellow)"></i>Instructor at Platzi</div>
      <div><i style="background: var(--green)"></i>13+ years building for the web</div>
    </div>
  </div>
</div>

<!--
Twenty seconds. Don't walk the badges. The talk starts on the next slide.
-->

---
layout: content
kicker: Agenda
color: blue
---

# What we'll cover

<ul class="g-list">
  <li><b>Text falls short</b><small>A reply is not an interface</small></li>
  <li><b>Where A2UI sits</b><small>The middle of generative UI</small></li>
  <li><b>The protocol</b><small>Catalog, messages, and a data model</small></li>
  <li><b>Google ADK</b><small>An agent that decides the screen</small></li>
  <li><b>Angular</b><small>A surface rendered with your components</small></li>
</ul>

<!--
Promise the ending: they leave with the path from an ADK agent to an Angular component.
The live demo is that path, not a tour of every generative-UI product.
-->

---
layout: section
n: '01'
color: blue
---

# Text falls short

<p>A reply is not an interface</p>

<!--
The problem, in one example. Then the kinds of UI the agent should be able to ask for.
-->

---
layout: content
kicker: Text falls short
color: blue
---

<p class="g-statement">A paragraph is <span class="hl">not an interface</span>.</p>

<!--
The user asked for flights, a booking, a confirmation. A paragraph makes them do the work the screen should have done.
-->

---
layout: content
stage: dark
---

<div class="g-stage">
  <img src="/examples/ad-spend.png" alt="Ad spend versus sales as a paragraph, and the same answer as a dashboard with totals and a chart" />
</div>

<p class="g-note">Thesys · thesys.dev. Same prompt. The right side is the interface.</p>

<!--
Say it, don't put it on the slide: text on the left, a screen on the right.
This is Thesys, not A2UI. Use it as the picture, then leave it.
Left: the chatbot writes the analysis. Right: totals, a chart, the countries. The person can read it without parsing a paragraph.
We are not building their product. The rest of the talk is how our Angular app draws that kind of screen with components we own.
-->

---
layout: content
stage: dark
---

<div class="g-stage">
  <img src="/examples/paris.png" alt="A paragraph about Paris, and the same answer as cards for cafés, landmarks, and photos" />
</div>

<p class="g-note">Same idea. Cards, photos, a next place to open.</p>

<!--
Say it: a city guide, or a city you can tap.
Second Thesys example, still not the protocol. Point at one card: a photo, a title, a line.
That card is the shape of a catalog component. Forms, cards, tables, buttons. Then go to the flight example, which is the one we build.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/weather.png" alt="A question about the weather in New York, answered with a card showing 38 degrees" />
</div>

<p class="g-note">CopilotKit. One question. A card, and the sentence under it.</p>

<!--
Say it: same question, two answers.
Real example from copilotkit.ai/generative-ui. Do not read a paragraph we invented.
Point at the card: city, temperature, a thing you can see. The sentence under it is the old answer.
The flight we build is the same shape. LH 454 BER to SFO, €455, one passenger. UA 901 back on Oct 19, €970, two passengers. A card you can change, then Confirm.
-->

---
layout: content
kicker: Text falls short
color: blue
---

# Built for this request

<div class="g-cards" style="--cols: 4">
  <div v-click class="g-card blue">
    <carbon-list-checked class="ico" />
    <h3>Form</h3>
    <p>The fields this task needs</p>
  </div>
  <div v-click class="g-card red">
    <carbon-template class="ico" />
    <h3>Card</h3>
    <p>One choice, ready to compare</p>
  </div>
  <div v-click class="g-card yellow">
    <carbon-data-table class="ico" />
    <h3>Table</h3>
    <p>The rows that matter</p>
  </div>
  <div v-click class="g-card green">
    <carbon-touch-1 class="ico" />
    <h3>Button</h3>
    <p>The next step, in the app</p>
  </div>
</div>

<!--
Not a screen you shipped last quarter for a flow you predicted. The agent assembles it for this prompt.
-->

---
layout: section
n: '02'
color: green
---

# Where A2UI sits

<p>The middle of generative UI</p>

<!--
Place A2UI before opening the protocol. Declarative is the path this talk builds.
-->

---
layout: content
kicker: Where A2UI sits
color: green
---

# Three ways to generate UI

<div class="g-pillars">
  <figure v-click>
    <img src="/pillars/controlled.jpg" alt="A child coloring inside the lines of a coloring book" />
    <figcaption>
      <b>Controlled</b>
      <span>The lines are already drawn. The agent stays inside them.</span>
    </figcaption>
  </figure>
  <figure v-click class="is-pick">
    <img src="/pillars/declarative.jpg" alt="A person building a model from a box of bricks and a picture" />
    <figcaption>
      <b>Declarative</b>
      <span>Pieces from a catalog you allow. This is A2UI.</span>
    </figcaption>
  </figure>
  <figure v-click>
    <img src="/pillars/open.jpg" alt="A large gallery with open floor and walls ready for new work" />
    <figcaption>
      <b>Open</b>
      <span>An empty room. HTML and JS, run in a sandbox.</span>
    </figcaption>
  </figure>
</div>

<!--
CopilotKit's three pillars. The photos are the same reference as the earlier Generative UI talk: coloring book, bricks, gallery.
Controlled runs out of views you already shipped. Open runs arbitrary code. Declarative is the production bet: the agent composes, the catalog is still yours.
Stay on the middle photo. The Thesys shots were the picture of the problem. This slide names the path.
The next beats are one example each, in this order. The controlled diagram, then a live chart. Then the declarative animation and the flight playground. Then a live open sandbox.
-->

---
layout: content
stage: dark
---

<div class="g-stage">
  <img src="/examples/controlled.svg" alt="An agent exposes get_weather. The frontend already has WeatherCard and renders it when that tool returns." />
</div>

<p class="g-note">CopilotKit. The card is already in the app. The agent only fills it.</p>

<!--
Say it: the component was already shipped.
CopilotKit, copilotkit.ai/generative-ui. This is the controlled pillar.
Left: the agent has one tool, get_weather. Right: the app already owns WeatherCard. AG-UI carries the call across.
Don't read the code. Point at WeatherCard, then at the tool.
The agent cannot invent a second component. The next slide is the same idea, live.
-->

---
layout: demo
color: blue
url: showcase-built-in-agent-production.up.railway.app/demos/gen-ui-tool-based
label: Controlled
---

<div class="g-demo-body">
  <h1>A pie chart of website traffic.</h1>
  <p class="g-demo-line">The chart was already in the app.</p>
</div>

<!--
Say it: same idea, live. The chart was already shipped.
Pause. Switch to the Controlled tab. It is already open.
https://showcase-built-in-agent-production.up.railway.app/demos/gen-ui-tool-based
CopilotKit built-in agent. No API key.
Tap the suggestion, or paste: Show me a pie chart of website traffic by source.
The app only shipped two components, a bar chart and a pie chart. Point at the chart. The agent filled the data. It cannot invent a third component.
Other prompts if you want a second beat: Show me a bar chart of quarterly sales for Q1, Q2, Q3, Q4. Or: Show a pie chart of smartphone market share by brand.
This is not the Angular app. One chart is enough. Come back.
-->

---
layout: content
---

<div class="g-fit">
  <FormFactors />
</div>

<p class="g-note">a2ui.org. One message. Each screen draws it in its own layout.</p>

<!--
Say it: one description, every screen.
This is the declarative picture. One message, drawn with components from a catalog.
Let one cycle play. The message at the top streams in, then the five screens repaint. Same payload, a different layout on each device.
Three messages rotate: an order, weekly spend, a delivery slot.
Same messages. Angular, React, Lit, Flutter, SwiftUI, Jetpack Compose.
Jetpack Compose is still moving from 0.9.1 to 1.0. Say that only if asked.
The agent does not know which renderer it is talking to. The rest of the talk is the Angular path.
The next slide is a pause. Switch to the playground and generate one for real.
-->

---
layout: demo
color: green
url: a2ui.open.bot
---

<div class="g-demo-body">
  <h1>Berlin to San Francisco. Two tickets back.</h1>
  <p class="g-demo-line">Type it. Wait for the surface.</p>
</div>

<!--
Say it: declarative. Pieces from a catalog.
Pause. Switch to the playground tab. It is already open: a2ui.open.bot, also linked as go.copilotkit.ai/a2ui-playground. No API key.
Catalog: CopilotKit Standard is fine. Paste: "Berlin to San Francisco today, and two tickets back on Oct 19."
Don't narrate the wait. When the surface lands, point at one control that is a real widget.
This is the declarative pillar. Compare it with the pie chart: there the agent could only fill a chart the app already shipped. Here it assembles a surface from the catalog.
This is CopilotKit's hosted Gemini, not our Angular app. Say that in one sentence, then come back.
If the network fails, the previous slide already showed the idea. Skip this and move on.
The playground refuses to be embedded, so this is a window switch, not an iframe.
-->

---
layout: demo
color: red
url: showcase-built-in-agent-production.up.railway.app/demos/open-gen-ui
label: Open
---

<div class="g-demo-body">
  <h1>How a neural network works.</h1>
  <p class="g-demo-line">It writes the HTML. A sandbox runs it.</p>
</div>

<!--
Say it: open. Nothing was prebuilt.
Pause. Other tab, already open.
https://showcase-built-in-agent-production.up.railway.app/demos/open-gen-ui
Same CopilotKit built-in agent. No API key.
Tap the suggestion "How a neural network works." The page was not in the app. The agent writes HTML, CSS, and JS. A sandbox runs it.
Other suggestions if the first is slow: Quicksort visualization, or Fourier: square wave from sines. One is enough.
The Thesys shots earlier were the picture of the problem. This is the open pillar. It is not A2UI.
Come back. The next slide is what A2UI keeps: the catalog, and no arbitrary code.
-->

---
layout: content
kicker: Where A2UI sits
color: green
---

# What you keep

<div class="g-cards" style="--cols: 3">
  <div v-click class="g-card blue">
    <carbon-chat class="ico" />
    <h3>This prompt</h3>
    <p>A different intent gets a different screen.</p>
  </div>
  <div v-click class="g-card green">
    <carbon-catalog class="ico" />
    <h3>Your components</h3>
    <p>The agent places only what you registered.</p>
  </div>
  <div v-click class="g-card red">
    <carbon-locked class="ico" />
    <h3>No arbitrary code</h3>
    <p>Messages cross the wire. Widgets render them.</p>
  </div>
</div>

<!--
You just saw the other two. Controlled could only fill a chart the app shipped. Open wrote its own page.
A2UI keeps the prompt and your components. The security boundary is the catalog, not a prompt that says "please don't".
A2UI 1.0, 11 Nov 2026. Open protocol.
-->

---
layout: section
n: '03'
color: red
---

# How A2UI works

<p>Describe the UI. Draw it natively.</p>

<!--
Under the hood: catalog, the three messages, the data model, then the two interactions.
-->

---
layout: content
kicker: How A2UI works
color: red
---

<p class="g-statement">The agent describes the UI. <span class="hl-red">Your app draws it.</span></p>

<!--
Hold this sentence. Every box in the next diagram is in service of it.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/agent-side.png" alt="The A2UI agent side: a component catalog, domain tools, a skill generator, a compiler, and the agent runtime" />
</div>

<p class="g-note">a2ui.org. The catalog and your tools go in. Checked messages come out.</p>

<!--
Say it: the agent side.
Walk the picture once. Don't read the small print.
Catalog and tools sit above the SDK. The skill generator turns the catalog into the instruction.
The purple box is your agent. In this talk that agent is Google ADK. It calls the model, then hands the answer to the compiler.
The compiler rejects anything outside the catalog. The client never sees the prompt.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/client-side.png" alt="A flight assistant on a phone beside the rest of the app and the A2UI renderer" />
</div>

<p class="g-note">The dashed box is the surface. Navigation and chat stay yours.</p>

<!--
Say it: your app draws it.
This is the other half of the same diagram, a2ui.org/concepts/overview.
Point at the phone, then at the dashed box. That box is the only region the agent owns.
Your app is the shell. The renderer draws the surface with native widgets. Plus stays local. Confirm sends an action back.
The next slide is that phone, large enough to read.
-->

---
layout: content
---

<div class="g-focus">
  <img src="/examples/flight-surface.png" alt="A phone showing LH 454 to San Francisco, UA 901 back to Berlin, and a Confirm booking button" />
  <div class="g-rows">
    <div><b>Surface</b><span>The dashed box. The only region the agent drew.</span></div>
    <div><b class="blue">Plus</b><span>Changes the count here. The agent hears nothing.</span></div>
    <div><b class="green">Confirm</b><span>Sends confirm_booking with those counts.</span></div>
  </div>
</div>

<!--
Say it: the surface they can use.
The flight from a2ui.org/concepts/overview. Point at the dashed box, then at plus, then at Confirm.
LH 454, BER to SFO, €455, one passenger. UA 901 back on Oct 19, €970, two passengers.
Plus writes the passenger count locally. Confirm sends the action. After they bump the outbound count to 2, the context is outbound 2 and return 2.
The model wrote a description, not this screen. Don't show Express or the JSON. If someone asks: the compact format is A2UI Express, the compiler turns it into messages, and the numbers are bindings.
-->

---
layout: content
kicker: How A2UI works
color: red
---

# The catalog is the allow-list

<div class="g-rows">
  <div><b class="green">FlightCard</b><span>A leg, a fare, a passenger count</span></div>
  <div><b class="blue">Column</b><span>Stacks the two legs</span></div>
  <div><b class="red">Button</b><span>Confirm booking</span></div>
  <div><b>Text</b><span>The label on that button</span></div>
</div>

<p class="g-note">If the model invents a component, the compiler rejects it. The client never sees it.</p>

<!--
catalog.json. Each component is JSON Schema. FlightCard is yours. Column, Button, and Text can come from the basic catalog.
You decide the vocabulary before the model speaks. Point back at the phone: those four are the whole screen.
-->

---
layout: content
kicker: How A2UI works
color: red
---

# What the client receives

<div class="g-cards" style="--cols: 3">
  <div v-click class="g-card blue">
    <h3>createSurface</h3>
    <p>Opens a surface and names the catalog.</p>
  </div>
  <div v-click class="g-card red">
    <h3>updateComponents</h3>
    <p>The flat list of components, by id.</p>
  </div>
  <div v-click class="g-card green">
    <h3>updateDataModel</h3>
    <p>Prices and passenger counts, separate from layout.</p>
  </div>
</div>

<!--
v1.0 messages. The compiler emits them after validation. createSurface can also carry the first components and data inline. Showing them split makes the split obvious.
-->

---
layout: content
kicker: How A2UI works
color: red
---

# The tree the renderer builds

<ul class="g-tree">
  <li><b>Column</b> <span>root</span></li>
  <li class="l1"><b>FlightCard</b> <span>LH 454 · BER → SFO</span> <em>€455 · 1</em></li>
  <li class="l1"><b>FlightCard</b> <span>UA 901 · SFO → BER</span> <em>€970 · 2</em></li>
  <li class="l1 act"><b>Button</b> <span>Confirm booking</span></li>
</ul>

<p class="g-note">The cards are a list. The prices live beside it, and the cards read them.</p>

<!--
The flat list becomes this tree. The numbers are not baked into the cards. They live in a separate model, and each card points at its own price and passenger count.
Changing the outbound count updates every card bound to that count. The list of cards stays put.
Don't show the JSON. If someone asks, the binding is @path, for example /outbound/pax.
-->

---
layout: section
n: '04'
color: yellow
---

# Google ADK

<p>The agent decides the screen</p>

<!--
ADK Python. The integration page is adk.dev/integrations/a2ui. Package: a2ui-agent-sdk.
-->

---
layout: content
kicker: Google ADK
color: yellow
---

# Who does what

<div class="g-cards" style="--cols: 2">
  <div class="g-card yellow">
    <h3>Google ADK</h3>
    <p>Calls <code>search_flights</code> and the model. Decides a form beats a paragraph.</p>
  </div>
  <div class="g-card blue">
    <h3>A2UI SDK</h3>
    <p>Turns the catalog into the instruction, then checks the model's output before it leaves.</p>
  </div>
</div>

<!--
Your agent code sits outside the SDK. The SDK does not book flights. ADK does not invent buttons.
-->

---
layout: content
kicker: Google ADK
color: yellow
---

# Three moves

<div class="g-cards" style="--cols: 3">
  <div class="g-card yellow">
    <h3>The catalog</h3>
    <p>Becomes the instruction. The model can only place what you listed.</p>
  </div>
  <div class="g-card blue">
    <h3>One tool</h3>
    <p>search_flights returns the legs and the fares. The model spends them on a surface.</p>
  </div>
  <div class="g-card green">
    <h3>A check</h3>
    <p>Anything outside the catalog stops here. The browser never sees it.</p>
  </div>
</div>

<!--
Three beats, no code on the slide.
If someone asks for the calls: A2uiSchemaManager and CatalogConfig load catalogs/travel.json, because FlightCard is not in the stock catalog. generate_system_prompt turns that catalog into the instruction. LlmAgent takes the instruction and search_flights. parse_response_to_parts checks the answer before it leaves. Package is a2ui-agent-sdk. Model in the quickstart is gemini-flash-latest.
Invalid components fail in the SDK, not in the browser. If the model returns prose, the user sees a fallback sentence instead of a surface.
-->

---
layout: content
kicker: Google ADK
color: yellow
---

<p class="g-statement">The client never sees the prompt. <span class="hl">It sees messages.</span></p>

<div class="g-chips" style="margin-top: 36px">
  <span>A2A</span>
  <span>AG-UI</span>
  <span>MCP</span>
  <span>WebSockets</span>
</div>

<!--
Transport is a detail. Say it once and move on. The demo uses whatever the Angular app is already listening to. Don't open a protocol bake-off.
-->

---
layout: section
n: '05'
color: blue
---

# Angular

<p>A surface, rendered with your components</p>

<!--
The client half. Register the catalog, put a surface in the template, then send the confirm action back.
-->

---
layout: content
kicker: Angular
color: blue
---

# The surface is a region

<div class="g-cards" style="--cols: 2">
  <div class="g-card">
    <h3>Your app</h3>
    <p>Navigation, the thread, the composer. Everything outside the surface stays ordinary Angular.</p>
  </div>
  <div class="g-card blue">
    <h3>The surface</h3>
    <p>One region. The renderer fills it with the components the catalog allows.</p>
  </div>
</div>

<!--
A2UI does not take over the page. If the demo has a chat shell, point at it and then at the surface inside the assistant message.
-->

---
layout: content
---

<div class="g-fit">
  <img src="/examples/gallery.png" alt="A gallery of A2UI components: a flight, a sign-in form, a playlist, a receipt, a countdown, and a movie card" />
</div>

<p class="g-note">A2UI Composer. A catalog is a set of these, not a paragraph.</p>

<!--
Say it: drawn with real components.
a2ui-composer.ag-ui.com/gallery. Don't tour every card. Point at two: the flight, and one that is obviously not a flight.
FlightCard in our demo is the same kind of thing. You register it. The agent places it.
-->

---
layout: content
kicker: Angular
color: blue
---

# What you wire

<div class="g-cards" style="--cols: 3">
  <div class="g-card blue">
    <h3>The catalog</h3>
    <p>The basic catalog, plus FlightCard, a component you already own.</p>
  </div>
  <div class="g-card">
    <h3>One surface</h3>
    <p>A region in the page. The renderer fills it from the messages.</p>
  </div>
  <div class="g-card green">
    <h3>The way back</h3>
    <p>Confirm leaves as a message. The agent can answer with another surface.</p>
  </div>
</div>

<!--
Three wires, no code on the slide.
If someone asks: @a2ui/angular 0.17. Register BasicCatalog, with FlightCard in extraComponents. The surface tag is still a2ui-v09-surface. Don't rename it on stage. processMessages turns the stream into the tree. surfaceId must match createSurface.
Confirm: provideA2Ui with unifiedOutbound and an outboundListener. Don't also send from actionHandler, or the action goes twice.
-->

---
layout: demo
color: blue
---

<div class="g-demo-body">
  <h1>ADK + Angular</h1>
  <ul class="g-list">
    <li>Ask for the two flights</li>
    <li>Watch the surface appear</li>
    <li>Change the passenger count</li>
    <li>Confirm, and see the action hit the agent</li>
  </ul>
</div>

<!--
Live demo from the separate app. Order: prompt, surface streams in, tap +, then confirm.
The plus must not round-trip. Confirm must.
Have a screenshot ready if the model or the network misbehaves.
-->

---
layout: content
kicker: Takeaways
color: blue
---

# Takeaways

<ul class="g-list">
  <li>A paragraph is not an interface</li>
  <li>The catalog is the security boundary</li>
  <li>Messages cross the wire, not code</li>
  <li>ADK decides the screen, Angular draws it</li>
</ul>

<!--
Four lines. Pause on the catalog: that is the security boundary. Then hand them the links.
-->

---
layout: content
kicker: Resources
color: blue
---

# Resources

<div class="g-links tight">
  <div><b>A2UI</b><span>a2ui.org</span></div>
  <div><b>How it works</b><span>a2ui.org/concepts/overview</span></div>
  <div><b>ADK integration</b><span>adk.dev/integrations/a2ui</span></div>
  <div><b>Angular renderer</b><span>npmjs.com/package/@a2ui/angular</span></div>
  <div><b>Playground</b><span>go.copilotkit.ai/a2ui-playground</span></div>
  <div><b>Component gallery</b><span>a2ui-composer.ag-ui.com/gallery</span></div>
</div>

<!--
Quickstart on a2ui.org if they want the travel sample. The playground needs no install. The gallery is the component screenshot from the Angular section.
-->

---
layout: thanks
---

<p class="kicker">Thank you</p>
<h1>Questions?</h1>
<div class="links">
  <div><b>Speaker</b>Nicolas Molina · Google Developer Expert</div>
  <div><b>Web</b>nicobytes.com</div>
  <div><b>Social</b>@nicobytes</div>
</div>

<!--
Stop. The links are on the previous slide. nicobytes.com and @nicobytes are on this one.
-->
