# SME Deal Simulator 🇪🇸 → 🇺🇸

**A free, open-source simulator of how a Spanish SME gets sold to a US buyer.**
*Un simulador gratuito y open source de cómo se vende una pyme española a un comprador americano.*

▶️ **Play / Jugar:** https://marcelvilallobet.github.io/SME-Deal-Simulator/

---

## 🇬🇧 English

### What is it?
A browser game (no install, no account, no data collection) where you live through a full M&A deal: **Filtrova Levante, S.L.**, a Valencian family business making water-filtration systems (€24M revenue, €3.6M EBITDA, 112 employees), attracts **Brightwater Process Systems**, a listed group from Ohio looking for a European foothold. A London fund and a German competitor also bid.

You play the **sell-side adviser** at a Valencia M&A boutique and run the process end to end, across 9 phases:

1. **Mandate**: fees and the founder's price expectations
2. **Preparation**: vendor due diligence, EBITDA normalisation, tax (and the brother-in-law)
3. **Buyers**: process design, teaser and NDA
4. **Non-binding offers**: shortlist and clean team
5. **Data room**: management presentation (in English…) and data room
6. **Due diligence**: customer concentration, bogus self-employment, Spanish FDI screening
7. **Binding offers**: locked box vs. completion accounts, earn-out, W&I, exclusivity
8. **SPA & signing**: management team, the Spanish notary, telling the staff
9. **Closing**: what the seller actually takes home

Every choice moves **valuation** (normalised EBITDA × multiple), **competitive tension**, **client trust** and **deal certainty**, and each comes with a **"why"** explaining real-world practice. At the end you see the gap between the headline price and the cash that lands on closing day.

~25 minutes per game. Bilingual (EN/ES toggle).

### 🤝 Work in M&A? This project needs you
Only the sell-side adviser role exists today. Still missing:

- **M&A lawyer**: legal due diligence, SPA mark-up, reps & warranties, W&I, the notary signing
- **Buyer's corporate development**: be Brad, convince your board, don't overpay
- **Founder-seller**: be Josep
- **Tax adviser**, **auditor / QoE**, **private equity fund**…

If you're a lawyer, banker, tax adviser or just know this world: **fork the repo, write your role and open a pull request.** Each role is a single JavaScript file of text and numbers, so not much coding is needed. See **[CONTRIBUTING.md](CONTRIBUTING.md)**.

Prefer to talk first? Open an issue or reach out to the author (below). And if you ever build something similar, we'd love to hear about it 🙌

### Disclaimer
Educational project. Fictional companies, people and numbers. The model is deliberately simplified. **Not legal, tax or financial advice.** Legal references (e.g. art. 21 Spanish CIT Law, art. 7 bis Law 19/2003, RD 571/2023) are indicative and may change.

---

## 🇪🇸 Español

### ¿Qué es?
Un juego en el navegador (sin instalar nada, sin cuentas, sin recogida de datos) en el que vives una operación de M&A completa: **Filtrova Levante, S.L.**, una empresa familiar valenciana de sistemas de filtración de agua (24 M€ de ventas, 3,6 M€ de EBITDA, 112 empleados), recibe el interés de **Brightwater Process Systems**, un grupo cotizado de Ohio que quiere entrar en Europa. También pujan un fondo de Londres y un competidor alemán.

Juegas como **asesor sell-side** en una boutique de M&A de Valencia y llevas el proceso de principio a fin, en 9 fases: mandato, preparación, compradores, ofertas indicativas, data room, due diligence, ofertas vinculantes, SPA y firma, y cierre.

Cada decisión mueve la **valoración**, la **tensión competitiva**, la **confianza del cliente** y la **certeza de cierre**, y viene con un **«por qué»** que explica la práctica real. Partidas de unos 25 minutos. Bilingüe (botón EN/ES).

### 🤝 ¿Trabajas en M&A? Este proyecto te necesita
Faltan roles: **abogado/a de M&A**, **corporate development del comprador**, **fundador vendedor**, **asesor fiscal**, **fondo de private equity**… Haz un fork, escribe tu rol (un solo archivo JS, casi todo texto) y manda un pull request. Lo tienes explicado en **[CONTRIBUTING.md](CONTRIBUTING.md)**.

### Aviso
Proyecto educativo. Empresas, personas y cifras ficticias. **No es asesoramiento legal, fiscal ni financiero.**

---

## Run locally / Ejecutar en local
Open `index.html` in a browser. That's it. No build step, no dependencies.

```
index.html          ← shell
css/style.css       ← styles
js/engine.js        ← generic game engine (role-agnostic)
js/glossary.js      ← shared M&A glossary (EN/ES)
js/config.js        ← repo URL, version
roles/sell-side.js  ← the sell-side adviser role
```

## Credits
Idea and direction: **Marcel Vilallobet** ([@marcelvilallobet](https://github.com/marcelvilallobet))
Partly inspired by Samir Saad's [M&A Leadership Simulator](https://github.com/SamirSaad786/mergers-acquisitions), which covers the post-deal integration side.

License: [MIT](LICENSE)
