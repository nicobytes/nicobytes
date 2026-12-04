# A2UI — speaker outline

Not published. 37 slides. About 35 minutes if each spectrum pause is one prompt. Four pauses: the controlled chart, the flight playground, the open sandbox, then the Angular app.

The room does not read code. Diagrams and the flight surface carry the protocol. API names stay in the speaker notes of the ADK and Angular slides, for questions.

## Flow

| # | Part | Slides | Key message |
|---|------|--------|-------------|
| 1 | Opening | 1–3 | The agent can design the screen, not only answer |
| 2 | Text falls short | 4–9 | A paragraph is not an interface. Thesys shots, then a real CopilotKit card |
| 3 | Where A2UI sits | 10–17 | Three pillars, then one example each. Controlled diagram 12, controlled pause 13, animation 14, flight playground 15, open pause 16. What you keep is 17 |
| 4 | Protocol | 18–25 | The a2ui.org diagram, then the flight surface, then the messages |
| 5 | Google ADK | 26–29 | ADK calls the tool and the model. The SDK checks the output |
| 6 | Angular | 30–34 | Surface, the component gallery, three wires. **App demo is 34** |
| 7 | Close | 35–37 | Takeaways, resources |

The two dark slides (ad spend, Paris) are Thesys, thesys.dev. They are the picture of the problem, not the protocol. Say that, then leave them. The three photos on the spectrum slide are the coloring book, the brick build, and the loft.

## Pauses

Three spectrum pauses, in the photo order, then the Angular app later. None of them iframe. Switch windows. Have the tabs open before you start.

### Controlled (slides 12 and 13)

Slide 12 is the diagram: the app already owns WeatherCard, the agent only calls get_weather. Don't read the code. Point at the card, then at the tool.

Slide 13 is the window switch.

1. Tab already open: https://showcase-built-in-agent-production.up.railway.app/demos/gen-ui-tool-based
2. CopilotKit built-in agent. No API key. The pill on the slide says Controlled. The host is too long to print.
3. Tap the suggestion, or paste: Show me a pie chart of website traffic by source.
4. Point at the chart. The app shipped only a bar chart and a pie chart. The agent filled the data. It cannot invent a third component.
5. One chart is enough. This is not the Angular app.

### Declarative (slides 14 and 15)

The homepage animation on slide 14 plays inside the deck. Slide 15 is a window switch to the playground, because a2ui.open.bot sends `X-Frame-Options: DENY`.

1. Tab already open: https://a2ui.open.bot/ (docs link: go.copilotkit.ai/a2ui-playground). No API key.
2. Paste: Berlin to San Francisco today, and two tickets back on Oct 19.
3. Let the surface stream. Point at one real control.
4. Say it is CopilotKit's hosted Gemini, not the Angular app. Compare it with the pie chart: there the agent could only fill a shipped chart. Here it assembles a surface from the catalog.
5. If the network fails, skip it. Slide 14 already made the point.

### Open (slide 16)

1. Tab already open: https://showcase-built-in-agent-production.up.railway.app/demos/open-gen-ui
2. Same built-in agent. No API key. The pill says Open.
3. Tap the suggestion: How a neural network works.
4. The page was not in the app. The agent writes HTML, CSS, and JS. A sandbox runs it.
5. If it is slow, one suggestion is enough. Quicksort visualization is the backup.
6. The Thesys shots were the picture of the problem. This is the open pillar. It is not A2UI.

Thesys stays the two dark shots. It is not a pause. The Composer gallery is the full-bleed slide in the Angular section, not another window switch. Do not open the Hashbrown demo.

## Demo (slide 34)

The app lives outside this repo.

1. Ask: Berlin to San Francisco today, two tickets back on Oct 19.
2. The surface streams in: two flight cards and Confirm.
3. Tap +. The count changes locally. Nothing is sent.
4. Confirm. The agent receives `confirm_booking` with the current counts.

Fallback: a screenshot, if the model or the network misbehaves.

## Facts to keep straight on stage

- A2UI 1.0 shipped 11 Nov 2026. The old "Generative UI meets Angular" deck showed v0.9 and a stale renderer table.
- Renderers: Angular, React, Lit, and Flutter are on 1.0. SwiftUI is alpha on 1.0. Jetpack Compose is alpha on 0.9.1, with 1.0 still landing. Say it only if asked. It is in the notes of the animation slide.
- Wire messages are v1.0: `createSurface`, `updateComponents`, `updateDataModel`, and `action`. Bindings use `@path`. Not on a slide.
- The model can write A2UI Express. The compiler turns that into the three messages. Do not show the syntax. The ADK quickstart on adk.dev still teaches the model a JSON schema via `generate_system_prompt(include_schema=True)` and parses it with `parse_response_to_parts`. Same pipeline. The client only sees messages.
- ADK names, if asked, from adk.dev/integrations/a2ui: package `a2ui-agent-sdk`. `A2uiSchemaManager` and `CatalogConfig.from_path` load `catalogs/travel.json` because FlightCard is not in the stock catalog. `LlmAgent` takes the instruction and `search_flights`. `parse_response_to_parts` checks the answer.
- Angular, if asked: `@a2ui/angular` 0.17. The surface selector is still `a2ui-v09-surface`. Do not rename it on stage. `extraComponents` registers FlightCard. `unifiedOutbound` plus `outboundListener` sends Confirm. Using `actionHandler` to send as well would double-send.
- A2A parts use MIME type `application/json+a2ui`.

## Sources

- https://a2ui.org/concepts/overview/
- https://adk.dev/integrations/a2ui/
- https://www.npmjs.com/package/@a2ui/angular (`@a2ui/angular@0.17.0` readme and type declarations)
- Spectrum framing: https://www.copilotkit.ai/generative-ui
- Earlier talk this one does not repeat: *Generative UI meets Angular* (controlled UI with Hashbrown)
