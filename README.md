# SME Deal Simulator 🇪🇸 → 🇺🇸

**Un simulador gratuito y open source de cómo se vende una pyme española a un comprador americano.**
**A free, open-source simulator of how a Spanish SME gets sold to a US buyer.**

▶️ **Jugar / Play:** `https://marcelvilallobet.github.io/SME-Deal-Simulator/` *(activa GitHub Pages: Settings → Pages → Deploy from branch → `main` / root)*

---

## 🇪🇸 Español

### ¿Qué es?
Un juego en el navegador (sin instalar nada, sin cuentas, sin recogida de datos) en el que vives una operación de M&A completa: **Filtrova Levante, S.L.**, una empresa familiar valenciana de sistemas de filtración de agua (24 M€ de ventas, 3,6 M€ de EBITDA, 112 empleados), recibe el interés de **Brightwater Process Systems**, un grupo cotizado de Ohio que quiere entrar en Europa. También pujan un fondo de Londres y un competidor alemán.

Juegas como **asesor sell-side** en una boutique de M&A de Valencia y llevas el proceso de principio a fin, en 9 fases:

1. **Mandato**: honorarios y expectativas de precio del fundador
2. **Preparación**: vendor due diligence, normalización del EBITDA, fiscalidad (y el cuñado)
3. **Compradores**: tipo de proceso, teaser y NDA
4. **Ofertas indicativas**: short list y clean team
5. **Data room**: management presentation (en inglés…) y data room
6. **Due diligence**: concentración de clientes, falsos autónomos, control de inversión extranjera
7. **Ofertas vinculantes**: locked box vs. completion accounts, earn-out, W&I, exclusividad
8. **SPA y firma**: equipo directivo, notario español, comunicación a la plantilla
9. **Cierre**: lo que de verdad cobra el vendedor

Cada decisión tiene consecuencias sobre la **valoración** (EBITDA normalizado × múltiplo), la **tensión competitiva**, la **confianza del cliente** y la **certeza de cierre**, y cada una viene con un **«por qué»** que explica la práctica real. Al final ves el desglose entre el precio de cabecera y el dinero que entra el día del cierre.

Partidas de unos 25 minutos. Bilingüe (botón ES/EN).

### 🤝 ¿Trabajas en M&A? Este proyecto te necesita
Ahora mismo solo existe el rol de asesor sell-side. Faltan, entre otros:

- **Abogado/a de M&A**: due diligence legal, mark-up del SPA, garantías, W&I y firma ante notario
- **Corporate development del comprador**: ser Brad, convencer al consejo y no pagar de más
- **Fundador vendedor**: ser Josep
- **Asesor fiscal**, **auditor/QoE**, **fondo de private equity**…

Si eres abogado, banker, fiscalista o simplemente sabes de esto: **haz un fork, escribe tu rol y manda un pull request.** Cada rol es un único archivo JavaScript con texto y números, y no hace falta saber programar mucho. Lo tienes explicado en **[CONTRIBUTING.md](CONTRIBUTING.md)**.

¿Prefieres hablarlo antes? Abre un *issue* o escribe al autor (abajo). Y si algún día haces algo parecido, nos encantará saberlo 🙌

### Aviso
Proyecto educativo. Empresas, personas y cifras ficticias. El modelo está simplificado a propósito. **No es asesoramiento legal, fiscal ni financiero.** Las referencias normativas (p. ej., art. 21 LIS, art. 7 bis Ley 19/2003, RD 571/2023) son orientativas y pueden cambiar.

---

## 🇬🇧 English

### What is it?
A browser game (no install, no account, no data collection) where you live through a full M&A deal: **Filtrova Levante, S.L.**, a Valencian family business making water-filtration systems (€24M revenue, €3.6M EBITDA, 112 employees), attracts **Brightwater Process Systems**, a listed group from Ohio looking for a European foothold. A London fund and a German competitor also bid.

You play the **sell-side adviser** at a Valencia M&A boutique and run the process from mandate to closing across 9 phases. You'll deal with fee structures, EBITDA normalisation, auction design, clean teams, customer concentration, bogus self-employment, Spanish FDI screening, locked box vs. completion accounts, earn-outs, W&I insurance, exclusivity, Spanish notaries and Americans who love lunch at 3pm.

Every choice moves **valuation**, **competitive tension**, **client trust** and **deal certainty**, and each one comes with a **"why"** explaining real-world practice. ~25 minutes per game. Bilingual (ES/EN toggle).

### 🤝 Work in M&A? Write a role
Only the sell-side adviser exists today. Missing: **M&A lawyer**, **buyer's corp dev**, **founder-seller**, **tax adviser**, **PE fund**… Fork the repo, write your role (a single JS file of text and numbers) and open a pull request. See **[CONTRIBUTING.md](CONTRIBUTING.md)**.

### Disclaimer
Educational project. Fictional companies, people and numbers. Deliberately simplified model. **Not legal, tax or financial advice.**

---

## Run locally / Ejecutar en local
Open `index.html` in a browser. That's it. No build step, no dependencies.
Abre `index.html` en el navegador. Ya está.

```
index.html          ← shell
css/style.css       ← styles
js/engine.js        ← generic game engine (role-agnostic)
js/glossary.js      ← shared M&A glossary (ES/EN)
js/config.js        ← repo URL, version
roles/sell-side.js  ← the sell-side adviser role
```

## Credits / Créditos
Idea and direction: **Marcel Vilallobet ([@marcelvilallobet](https://github.com/marcelvilallobet))**
Inspired in part by Samir Saad's [M&A Leadership Simulator](https://github.com/SamirSaad786/mergers-acquisitions), which covers the post-deal integration side.

License: [MIT](LICENSE)
