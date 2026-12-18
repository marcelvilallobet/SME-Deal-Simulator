# Contributing / Contribuir

Thanks for helping! / ¡Gracias por querer ayudar! 🙌

## 🇬🇧 Adding a role

Each role is **one file** in `roles/`. Fork, copy `roles/sell-side.js`, edit, add a `<script>` tag in `index.html`, play-test in both languages and open a pull request.

## 🇪🇸 Cómo añadir un rol

Cada rol es **un único archivo** en `roles/`. El motor (`js/engine.js`) no sabe nada de M&A: solo pinta fases, decisiones, eventos y ofertas, aplica efectos sobre unas métricas y al final llama a tu función `ending`.

1. Haz **fork** del repositorio.
2. Copia `roles/sell-side.js` como `roles/tu-rol.js` (por ejemplo `roles/abogado.js`).
3. Cambia `id`, títulos, métricas, fases y textos.
4. Añade tu script en `index.html`, debajo del de sell-side:
   ```html
   <script src="roles/abogado.js"></script>
   ```
5. Quita el `registerPlaceholder` correspondiente del final de `sell-side.js`.
6. Abre `index.html` en el navegador, juégalo entero en ES y EN y manda un **pull request**.

No hace falta saber mucho JavaScript: el 90% es texto. Si te atascas, abre un *issue* con tu idea en texto plano y lo montamos juntos.

### Criterios de contenido
- **Realismo español**: normativa, prácticas y cultura de verdad, pero sin pretender ser asesoramiento.
- **Cada opción explica su «por qué»**, y la mejor opción no siempre es la más obvia.
- **Bilingüe**: todo texto va como `L("español", "English")`.
- **Ficticio**: nada de empresas o personas reales.
- **Humor sí, mal gusto no.**

## Role format / Formato de un rol

```js
DealSim.registerRole({
  id: "lawyer",                         // unique
  tag: L("Lado vendedor", "Sell side"),
  title: L("Abogado de M&A", "M&A lawyer"),
  blurb: L("…", "…"),
  difficulty: L("Alta", "Hard"),
  minutes: 25,

  initialState: { risk: 50, trust: 60, weeks: 0, flags: {} },

  metrics: [
    // display: "bar" (0–100 bar) | "stat" (small box) | "none" (hidden, still gets effect chips)
    // good: 1 if higher is better, -1 if lower is better
    // format: "money" | "x" | "weeks" | "pct" | undefined
    { key: "risk", label: L("Riesgo", "Risk"), display: "bar", min: 0, max: 100, good: -1 },
    { key: "weeks", label: L("Semanas", "Weeks"), display: "stat", format: "weeks", good: -1 },
    // computed stat: { key: "_x", compute: s => …, display: "stat", hidden: true }
  ],

  headline: (s, lang) => ({ label: "…", value: "…", sub: "…" }),   // big black box in the dashboard

  cast: {   // speakers
    ines: { name: "Inés Soler", initials: "IS", color: "#2e5e7a", title: L("Abogada", "Lawyer") }
  },

  phases: [{
    id: "dd", short: L("DD", "DD"), title: L("…", "…"), subtitle: L("…", "…"),
    steps: [
      // scene: narrative only.   event: narrative + effects (badge shown). Both may have `when`.
      { type: "scene", id: "intro", speaker: "ines", text: L("…", "…"), effects: { weeks: 1 } },
      { type: "event", id: "x", when: s => s.flags.something, badge: L("Sorpresa", "Surprise"),
        title: L("…", "…"), text: L("…", "…"), effects: { risk: 10 } },

      // decision: 2–4 options. effects/flags can be objects or functions of state.
      { type: "decision", id: "unique-id", speaker: "ines", short: L("Etiqueta corta", "Short label"),
        text: L("…", "…"), question: L("¿Qué haces?", "What do you do?"),
        options: [
          { label: L("…", "…"), desc: L("…", "…"),
            effects: { risk: -10 }, flags: { choice: "a" },
            grade: "best",            // "best" | "ok" | "bad" (shown in the final review)
            feedback: L("Por qué…", "Why…") }
        ] },

      // offers: cards with numbers computed from state
      { type: "offers", id: "o", text: L("…", "…"), compute: (s, lang) => [
          { name: "…", flag: "us", flagLabel: "US", type: "…", value: "…", notes: "…", highlight: true }
      ] }
    ]
  }],

  ending: (s, lang) => ({
    title: "…", grade: "…", score: 0,       // 0–100
    summary: "markdown-ish text",
    breakdown: [{ label: "…", value: "…", strong: false, sub: false }],
    lessons: ["**bold** and _italic_ supported"]
  })
});
```

Text supports `**bold**`, `_italic_` and blank-line paragraphs. Text fields can also be functions `(state, lang) => L(...)` for dynamic copy.

Glossary terms: add to `js/glossary.js` or call `DealSim.registerGlossary([...])` from your role.
