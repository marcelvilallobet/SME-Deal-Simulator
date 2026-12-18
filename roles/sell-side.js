/* Role: Sell-side M&A adviser
 * Scenario: Filtrova Levante, S.L. (Paterna, Valencia) is sold to Brightwater Process Systems, Inc. (Cleveland, Ohio).
 * All companies and people are fictional.
 */
(function () {
  "use strict";
  const L = (es, en) => ({ es, en });

  // ---- valuation model -------------------------------------------------
  // EV = normalised EBITDA × (base multiple + competitive tension / 30)
  const multiple = s => s.baseMultiple + s.tension / 30;
  const ev = s => s.ebitda * multiple(s);
  const money = (v, lang) => {
    const n = Math.round(v * 10) / 10;
    return lang === "en"
      ? "€" + n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "M"
      : n.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " M€";
  };
  const range = (v, lang) => money(v * 0.97, lang) + " – " + money(v * 1.04, lang);

  const inProcess = {
    thames: s => !s.flags.bilateral && !s.flags.single,
    rhein: s => !s.flags.bilateral && !s.flags.single && s.flags.rheinIn !== false
  };

  const role = {
    id: "sell-side",
    tag: L("Lado vendedor", "Sell side"),
    title: L("Asesor sell-side", "Sell-side adviser"),
    blurb: L(
      "Eres asociado en Turia Partners, una boutique de M&A en Valencia. Tu cliente quiere vender la empresa familiar y un grupo de Ohio quiere comprarla. Lleva el proceso de principio a fin.",
      "You're an associate at Turia Partners, an M&A boutique in Valencia. Your client wants to sell the family business and a group from Ohio wants to buy it. Run the process end to end."
    ),
    difficulty: L("Media", "Medium"),
    minutes: 25,
    cover: L(
      "**Filtrova Levante, S.L.** fabrica sistemas de filtración y tratamiento de agua para fábricas de alimentación y azulejeras de Castellón. 24 M€ de ventas, 3,6 M€ de EBITDA, 112 empleados, fundada en 1991 en Paterna. **Brightwater Process Systems, Inc.** (Cleveland, Ohio) quiere entrar en Europa. Un fondo de Londres y un competidor alemán también huelen la oportunidad.",
      "**Filtrova Levante, S.L.** makes water filtration and treatment systems for food plants and the tile makers of Castellón. €24M revenue, €3.6M EBITDA, 112 employees, founded in 1991 near Valencia. **Brightwater Process Systems, Inc.** (Cleveland, Ohio) wants a foothold in Europe. A London fund and a German competitor smell the opportunity too."
    ),

    initialState: {
      ebitda: 3.6, baseMultiple: 6.0, tension: 15, trust: 60, certainty: 60,
      weeks: 0, netDebt: 2.0, adjust: 0, escrowExtra: 0, flags: {}
    },

    metrics: [
      { key: "ebitda", label: L("EBITDA normalizado", "Normalised EBITDA"), short: "EBITDA", display: "stat", format: "money", min: 0, good: 1 },
      { key: "_mult", label: L("Múltiplo", "Multiple"), display: "stat", format: "x", compute: multiple, hidden: true },
      { key: "adjust", label: L("Ajustes al precio", "Price adjustments"), short: L("ajustes precio", "price adj."), display: "stat", format: "money", good: 1 },
      { key: "weeks", label: L("Semanas de proceso", "Weeks into process"), short: L("semanas", "weeks"), display: "stat", format: "weeks", min: 0, good: -1 },
      { key: "baseMultiple", label: L("Múltiplo base", "Base multiple"), short: L("múltiplo", "multiple"), display: "none", format: "x", min: 4, max: 9, good: 1 },
      { key: "tension", label: L("Tensión competitiva", "Competitive tension"), short: L("tensión", "tension"), display: "bar", min: 0, max: 100, good: 1,
        hint: L("Cuantos más compradores pujando de verdad, más sube el múltiplo.", "More real bidders → higher multiple.") },
      { key: "trust", label: L("Confianza de Josep", "Josep's trust"), short: L("confianza", "trust"), display: "bar", min: 0, max: 100, good: 1,
        hint: L("Si la pierdes, tu cliente puede tumbar el deal.", "Lose it and your client may walk away.") },
      { key: "certainty", label: L("Certeza de cierre", "Deal certainty"), short: L("certeza", "certainty"), display: "bar", min: 0, max: 100, good: 1,
        hint: L("Por debajo de 25 al final, el deal se rompe.", "Below 25 at the end, the deal breaks.") },
      { key: "escrowExtra", label: L("Retención específica", "Specific escrow"), short: L("retención", "escrow"), display: "none", format: "money", good: -1 }
    ],

    headline(s, lang) {
      return {
        label: s.flags.lockedEV ? (lang === "en" ? "Agreed enterprise value" : "Valor empresa acordado")
                                : (lang === "en" ? "Estimated enterprise value" : "Valoración estimada (EV)"),
        value: money(s.flags.lockedEV || ev(s), lang),
        sub: s.flags.lockedEV ? (lang === "en" ? "Locked in the term sheet" : "Fijado en el term sheet")
          : "EBITDA " + money(s.ebitda, lang) + " × " + multiple(s).toFixed(1).replace(".", lang === "en" ? "." : ",") + "x"
      };
    },

    cast: {
      elena: { name: "Elena Ruiz", initials: "ER", color: "#b8442a", title: L("Socia de Turia Partners (tu jefa)", "Partner at Turia Partners (your boss)") },
      josep: { name: "Josep Lluch", initials: "JL", color: "#8a5a2b", title: L("Fundador y dueño de Filtrova, 63 años", "Founder and owner of Filtrova, 63") },
      marta: { name: "Marta Lluch", initials: "ML", color: "#3d7a6a", title: L("Directora de operaciones (COO), hija de Josep", "COO, Josep's daughter") },
      paco: { name: "Paco Gil", initials: "PG", color: "#6b6558", title: L("Director financiero desde 1994", "CFO since 1994") },
      toni: { name: "Toni", initials: "T", color: "#c08a1e", title: L("El cuñado de Josep. Lo sabe todo.", "Josep's brother-in-law. Knows everything.") },
      brad: { name: "Brad Kowalski", initials: "BK", color: "#1f3a5f", title: L("VP Corporate Development, Brightwater (Ohio)", "VP Corporate Development, Brightwater (Ohio)") },
      sophie: { name: "Sophie Hart", initials: "SH", color: "#5b3f7a", title: L("Partner, Thames Ridge Capital (Londres)", "Partner, Thames Ridge Capital (London)") },
      klaus: { name: "Klaus Brenner", initials: "KB", color: "#4a4a4a", title: L("CEO, Rheinfluss Filtertechnik (Alemania)", "CEO, Rheinfluss Filtertechnik (Germany)") },
      ines: { name: "Inés Soler", initials: "IS", color: "#2e5e7a", title: L("Abogada de M&A del vendedor", "Seller's M&A counsel") }
    },

    phases: [
      // ===================================================== 1
      {
        id: "mandate", short: L("Mandato", "Mandate"),
        title: L("El mandato", "The mandate"),
        subtitle: L("Primero hay que ganarse al cliente, y no a cualquier precio.", "First you need to win the client — but not at any cost."),
        steps: [
          { type: "scene", id: "intro", speaker: "elena", effects: { weeks: 1 },
            text: L(
              "Lunes, 9:10. Elena entra en tu despacho con un café y una carpeta.\n\n«Josep Lluch, de Filtrova. Tiene 63 años, quiere jubilarse y su hija Marta quiere seguir dirigiendo la empresa, pero no tiene 25 millones para comprársela. En la feria de Múnich se le acercó un americano, un tal Brad, de Brightwater, y le dijo que _they'd love to have a conversation_. Josep se ha asustado y nos ha llamado. Esta tarde nos vemos con él. Tú llevas el día a día.»",
              "Monday, 9:10am. Elena walks into your office with a coffee and a folder.\n\n\"Josep Lluch, from Filtrova. He's 63, wants to retire, and his daughter Marta wants to keep running the company — but she doesn't have €25M to buy him out. At the Munich trade fair an American called Brad, from Brightwater, came up to him and said _they'd love to have a conversation_. Josep got nervous and called us. We see him this afternoon. You'll run the day-to-day.\""
            ) },
          { type: "decision", id: "fee", speaker: "josep", short: L("Honorarios", "Fees"),
            text: L("Josep, en la sala de juntas, con la mano en la cartera: «¿Y vosotros cuánto cobráis por esto?»",
                    "Josep, in the boardroom, hand on his wallet: \"And how much do you lot charge for this?\""),
            question: L("¿Qué estructura de honorarios propones?", "What fee structure do you propose?"),
            options: [
              { label: L("Retainer moderado + success fee con escalado", "Moderate retainer + success fee with a ratchet"),
                desc: L("8.000 €/mes descontables del éxito; 2% del precio, y 4% sobre lo que pase de 30 M€.", "€8k/month, credited against the success fee; 2% of price, 4% on anything above €30M."),
                effects: { trust: 6, certainty: 5 }, flags: { fee: "ratchet" }, grade: "best",
                feedback: L(
                  "Es la estructura más habitual en pymes. El retainer filtra a los vendedores que «solo quieren ver cuánto vale» y, al ser descontable, Josep no siente que paga dos veces. El escalado alinea incentivos: tú ganas más exactamente cuando él gana más.",
                  "This is the most common structure in SME deals. The retainer filters out sellers who \"just want to see what it's worth\", and since it's credited, Josep doesn't feel he pays twice. The ratchet aligns incentives: you earn more exactly when he does.") },
              { label: L("Retainer alto y success fee bajo", "High retainer, low success fee"),
                desc: L("25.000 €/mes no descontables y 1% si se vende.", "€25k/month, not credited, and 1% if it sells."),
                effects: { trust: -12 }, flags: { fee: "retainer" }, grade: "bad",
                feedback: L(
                  "Para Josep el mensaje es: «cobramos vendas o no». Un fundador de pyme lo detecta enseguida y desconfía. Además, tu incentivo para pelear cada euro del precio es mínimo.",
                  "Josep hears: \"we get paid whether you sell or not.\" A founder spots that instantly and stops trusting you. And your incentive to fight for every euro of price is tiny.") },
              { label: L("Solo success fee, sin retainer", "Success fee only, no retainer"),
                desc: L("3% si se vende; si no, nada.", "3% if it sells; nothing otherwise."),
                effects: { trust: 8, certainty: -6 }, flags: { fee: "pure" }, grade: "ok",
                feedback: L(
                  "A Josep le encanta, pero sin nada en juego es fácil que el vendedor se eche atrás a mitad del proceso «porque no tiene prisa». Muchas boutiques piden algo de retainer precisamente para comprobar que el cliente va en serio.",
                  "Josep loves it, but with nothing at stake sellers often get cold feet halfway through \"because there's no rush\". Many boutiques ask for some retainer precisely to test that the client is serious.") }
            ] },
          { type: "decision", id: "expect", speaker: "josep", short: L("Expectativas de precio", "Price expectations"),
            text: L("«Un amigo mío de Onda vendió su fábrica por 40 millones. La mía es igual de buena. Quiero 40.»\n\nTú has hecho números: 3,6 M€ de EBITDA y empresas comparables cambiando de manos a 6-8 veces EBITDA.",
                    "\"A friend of mine in Onda sold his factory for 40 million. Mine is just as good. I want 40.\"\n\nYou've run the numbers: €3.6M EBITDA, and comparable companies changing hands at 6–8x EBITDA."),
            question: L("¿Qué le dices?", "What do you tell him?"),
            options: [
              { label: L("La verdad, con un rango", "The truth, with a range"),
                desc: L("«Hoy, entre 22 y 30 M€. Si preparamos bien la empresa y hay competencia, podemos ir a la parte alta.»", "\"Today, €22–30M. If we prepare well and get competition going, we can aim for the top end.\""),
                effects: { trust: -5, certainty: 12 }, flags: { honest: true }, grade: "best",
                feedback: L(
                  "Duele un poco hoy, pero la diferencia entre lo que el dueño espera y lo que paga el mercado es la causa número uno de que se rompan ventas de pymes. Fijar el ancla pronto, con argumentos, te ahorra una crisis cuando lleguen las ofertas.",
                  "It stings a bit today, but the gap between what the owner expects and what the market pays is the number-one reason SME sales collapse. Setting the anchor early, with reasons, saves you a crisis when offers arrive.") },
              { label: L("«Si quieres 40, iremos a por 40»", "\"If you want 40, we'll go for 40\""),
                desc: L("Te llevas el mandato y una sonrisa.", "You win the mandate and a smile."),
                effects: { trust: 10 }, flags: { promised40: true }, grade: "bad",
                feedback: L(
                  "Clásico: ganar el mandato prometiendo un precio que el mercado no va a pagar. El día que lleguen ofertas de 27 M€, el problema serás tú.",
                  "Classic: winning the mandate by promising a price the market won't pay. The day €27M offers arrive, the problem will be you.") },
              { label: L("«El mercado dirá»", "\"The market will decide\""),
                desc: L("Evitas dar una cifra.", "You avoid giving a number."),
                effects: { certainty: -4 }, flags: { vague: true }, grade: "ok",
                feedback: L(
                  "Es verdad a medias, porque en una subasta el precio lo pone la competencia. Pero el 40 se queda en la cabeza de Josep y nadie lo ha bajado de ahí.",
                  "Half true, since in an auction competition sets the price. But the 40 stays lodged in Josep's head and nobody has talked him down.") }
            ] }
        ]
      },

      // ===================================================== 2
      {
        id: "prep", short: L("Preparación", "Preparation"),
        title: L("Preparar la casa", "Getting the house in order"),
        subtitle: L("Lo que no encuentres tú, lo encontrará el comprador, y lo cobrará.", "Whatever you don't find, the buyer will — and will charge for it."),
        steps: [
          { type: "decision", id: "vdd", speaker: "paco", short: L("Vendor due diligence", "Vendor due diligence"),
            text: L("Paco, el director financiero, te enseña las cuentas: auditadas, en Plan General Contable, con un Excel de 2009 que «funciona perfectamente».\n\nBrad ya ha escrito dos emails preguntando «_where we are on timing_».",
                    "Paco, the CFO, shows you the accounts: audited, under Spanish GAAP, with a 2009 spreadsheet that \"works perfectly\".\n\nBrad has already emailed twice asking \"_where we are on timing_\"."),
            question: L("¿Cómo preparas la empresa para salir al mercado?", "How do you prepare the company for market?"),
            options: [
              { label: L("Vendor due diligence financiera + Quality of Earnings", "Financial vendor due diligence + Quality of Earnings"),
                desc: L("Unos 60.000 € y 5 semanas más.", "Around €60k and 5 extra weeks."),
                effects: { weeks: 5, certainty: 15, baseMultiple: 0.2 }, flags: { vdd: true }, grade: "best",
                feedback: L(
                  "Los compradores americanos viven del _Quality of Earnings_. Si llegas con uno de una firma reconocida, hablas su idioma, su due diligence va más rápida y tienen menos excusas para bajar el precio después. Cinco semanas ahora te ahorran meses (y millones) luego.",
                  "US buyers live by the Quality of Earnings report. Arrive with one from a recognised firm and you speak their language, their diligence runs faster and they have fewer excuses to cut price later. Five weeks now save months (and millions) later.") },
              { label: L("Data room básica y salir", "Basic data room and go"),
                desc: L("Ordenar papeles, sin informes externos.", "Organise documents, no external reports."),
                effects: { weeks: 2 }, flags: { vdd: false }, grade: "ok",
                feedback: L(
                  "Para operaciones pequeñas a veces vale. Pero cualquier sorpresa contable aparecerá en la due diligence del comprador, cuando ya no tienes competencia que te proteja.",
                  "Sometimes fine for small deals. But any accounting surprise will surface in the buyer's diligence, when you no longer have competition to protect you.") },
              { label: L("Nada: Brightwater tiene prisa", "Nothing — Brightwater is in a hurry"),
                desc: L("Mandar las cuentas a Brad esta semana.", "Send Brad the accounts this week."),
                effects: { certainty: -8 }, flags: { vdd: false, rushed: true }, grade: "bad",
                feedback: L(
                  "La prisa del comprador no es tu prisa. Correr para complacer a un único interesado te deja sin preparación y sin alternativas.",
                  "The buyer's urgency isn't your urgency. Rushing to please a single suitor leaves you unprepared and without alternatives.") }
            ] },
          { type: "decision", id: "addbacks", speaker: "paco", short: L("Normalizar el EBITDA", "Normalising EBITDA"),
            text: L("Revisáis el EBITDA línea a línea. Encontráis:\n\n• Josep cobra 280.000 €/año; un director general de mercado cobraría unos 150.000 €.\n• Un pleito con un antiguo distribuidor costó 210.000 € el año pasado y no se repetirá.\n• Un pedido extraordinario de un cliente de Marruecos aportó 120.000 € de EBITDA y tampoco se repetirá.",
                    "You go through EBITDA line by line and find:\n\n• Josep pays himself €280k a year; a market-rate CEO would cost about €150k.\n• A lawsuit with a former distributor cost €210k last year and won't recur.\n• A one-off order from a Moroccan customer added €120k of EBITDA and won't recur either."),
            question: L("¿Qué EBITDA presentas a los compradores?", "What EBITDA do you present to buyers?"),
            options: [
              { label: L("Ajustes defendibles en ambos sentidos", "Defensible adjustments, both ways"),
                desc: L("Sumas sueldo y pleito, restas el pedido extraordinario: ≈ 3,8 M€.", "Add back salary and lawsuit, deduct the one-off order: ≈ €3.8M."),
                effects: { ebitda: 0.2, certainty: 5 }, flags: { addbacks: "clean" }, grade: "best",
                feedback: L(
                  "Normalizar es legítimo, pero en las dos direcciones. Quitar también lo bueno que no se repite te da credibilidad: cuando el QoE del comprador confirme tu cifra, se fiarán del resto de lo que digas.",
                  "Normalising is legitimate, but it cuts both ways. Removing the one-off upside too buys you credibility: when the buyer's QoE confirms your number, they'll trust everything else you say.") },
              { label: L("A tope", "Go all-in"),
                desc: L("Sumas sueldo y pleito, ignoras el pedido, y añades «sinergias» y una subida de precios futura: ≈ 4,2 M€.", "Add salary and lawsuit, ignore the one-off order, add \"synergies\" and a future price rise: ≈ €4.2M."),
                effects: { ebitda: 0.6 }, flags: { addbacks: "aggressive" }, grade: "bad",
                feedback: L(
                  "Infla la valoración hoy… y te explotará en la due diligence. Las sinergias son del comprador, no tuyas, y nadie paga hoy por una subida de precios que aún no ha pasado.",
                  "It inflates value today… and will blow up in diligence. Synergies belong to the buyer, not to you, and nobody pays today for a price rise that hasn't happened.") },
              { label: L("Ningún ajuste: el EBITDA contable", "No adjustments: reported EBITDA"),
                desc: L("3,6 M€, tal cual.", "€3.6M, as is."),
                effects: {}, flags: { addbacks: "none" }, grade: "ok",
                feedback: L(
                  "Prudente, pero dejas dinero en la mesa. El sueldo de Josep y el pleito son ajustes que cualquier comprador acepta si están documentados.",
                  "Conservative, but you leave money on the table. Josep's salary and the lawsuit are adjustments any buyer accepts if documented.") }
            ] },
          { type: "decision", id: "holding", speaker: "toni", short: L("La holding del cuñado", "The brother-in-law's holding company"),
            text: L("Comida familiar del domingo. Toni, el cuñado, con la segunda copa de vino:\n\n«Josep, lo vi en un vídeo de YouTube. Metes las participaciones en una holding la semana antes de vender y no pagas casi nada de impuestos. ¡Está chupado!»\n\nEl lunes Josep te llama: «¿Lo hacemos?»",
                    "Family Sunday lunch. Toni, the brother-in-law, on his second glass of wine:\n\n\"Josep, I saw it on YouTube. You put your shares into a holding company the week before you sell and you pay almost no tax. Easy!\"\n\nOn Monday Josep calls you: \"Shall we do it?\""),
            question: L("¿Qué le respondes?", "What do you say?"),
            options: [
              { label: L("Que lo vea un fiscalista ya, antes de salir al mercado", "Get a tax adviser on it now, before going to market"),
                desc: L("Y que coordine con Inés, la abogada.", "And coordinate with Inés, the lawyer."),
                effects: { weeks: 2, trust: 5 }, flags: { taxAdvice: true }, grade: "best",
                feedback: L(
                  "Hay algo de verdad: si vende una sociedad holding, el 95% de la plusvalía puede quedar exenta en el Impuesto sobre Sociedades (art. 21 LIS), mientras que una persona física tributa en IRPF a tipos del ahorro altos. Pero reestructurar justo antes de vender puede cuestionarse si no hay un motivo económico válido, y el dinero se queda en la holding. Es una decisión de especialista y hay que tomarla pronto, no la semana antes.",
                  "There's some truth in it: if a holding company sells, 95% of the gain may be exempt from Spanish corporate tax (art. 21 CIT Law), whereas an individual pays personal income tax at high savings rates. But restructuring right before a sale can be challenged without a valid business reason, and the cash stays inside the holding. It's a specialist call, and it has to be made early — not the week before.") },
              { label: L("«Toni tiene razón, lo montamos esta semana»", "\"Toni's right, let's set it up this week\""),
                desc: L("Ahorro fiscal exprés.", "Express tax savings."),
                effects: { certainty: -10 }, flags: { rushedHolding: true }, grade: "bad",
                feedback: L(
                  "Una reestructuración exprés justo antes de vender es una bandera roja para Hacienda y para el comprador, que la verá en la due diligence y pedirá garantías. No sigas consejos fiscales de YouTube (ni de cuñados).",
                  "A rushed restructuring right before a sale is a red flag for the tax authority and for the buyer, who will spot it in diligence and ask for protection. Don't take tax advice from YouTube (or brothers-in-law).") },
              { label: L("«Eso no es cosa nuestra»", "\"That's not our job\""),
                desc: L("Tú eres asesor financiero, no fiscalista.", "You're a financial adviser, not a tax adviser."),
                effects: { trust: -3 }, flags: {}, grade: "ok",
                feedback: L(
                  "Técnicamente es cierto, pero un buen asesor sell-side coordina a todo el equipo: fiscalista, abogado y auditor. La fiscalidad cambia mucho lo que Josep se lleva a casa.",
                  "Technically true, but a good sell-side adviser coordinates the whole team: tax, legal and audit. Tax changes a lot of what Josep actually takes home.") }
            ] }
        ]
      },

      // ===================================================== 3
      {
        id: "buyers", short: L("Compradores", "Buyers"),
        title: L("¿A quién se lo vendemos?", "Who do we sell to?"),
        subtitle: L("Un solo comprador es una negociación. Varios son un mercado.", "One buyer is a negotiation. Several are a market."),
        steps: [
          { type: "scene", id: "longlist", speaker: "elena", effects: { weeks: 1 },
            text: L(
              "Elena despliega la _long list_ en la pantalla:\n\n• **Brightwater Process Systems** (Ohio, EE. UU.). Estratégico, cotizado, quiere una base en Europa. Ya ha llamado.\n• **Thames Ridge Capital** (Londres). Fondo de _mid-market_ que busca una plataforma en el sur de Europa para comprar más empresas.\n• **Rheinfluss Filtertechnik** (Alemania). Competidor directo en Francia y Marruecos.\n• Una docena más: grupos industriales españoles, family offices y otros fondos.\n\n«El americano ya está enamorado», dice Elena. «Ahora hay que hacer que tenga miedo de perderla.»",
              "Elena puts the long list on the screen:\n\n• **Brightwater Process Systems** (Ohio, USA). Strategic, listed, wants a European base. Already called.\n• **Thames Ridge Capital** (London). Mid-market fund looking for a southern-European platform to buy more companies.\n• **Rheinfluss Filtertechnik** (Germany). Direct competitor in France and Morocco.\n• A dozen more: Spanish industrial groups, family offices, other funds.\n\n\"The American is already in love,\" says Elena. \"Now he needs to be afraid of losing her.\""
            ) },
          { type: "decision", id: "process", speaker: "elena", short: L("Tipo de proceso", "Process type"),
            text: L("Toca decidir cómo salir al mercado.", "Time to decide how to go to market."),
            question: L("¿Qué proceso diseñas?", "What process do you run?"),
            options: [
              { label: L("Subasta restringida", "Targeted auction"),
                desc: L("10-12 compradores elegidos: estratégicos y fondos, incluido Brightwater.", "10–12 hand-picked buyers, strategics and funds, including Brightwater."),
                effects: { tension: 35, weeks: 4, certainty: 5 }, flags: {}, grade: "best",
                feedback: L(
                  "Es el formato más habitual en el mid-market: suficientes compradores para crear tensión, pocos para controlar la confidencialidad y no volver loco al equipo directivo.",
                  "The mid-market's default: enough buyers to create tension, few enough to keep things confidential and not drive management mad.") },
              { label: L("Subasta amplia", "Broad auction"),
                desc: L("Teaser a 60 posibles compradores de todo el mundo.", "Teaser to 60 potential buyers worldwide."),
                effects: { tension: 40, weeks: 6, certainty: -8 }, flags: { broad: true }, grade: "ok",
                feedback: L(
                  "Maximiza la tensión, pero con 60 interesados la confidencialidad es casi imposible y el equipo directivo pasa meses respondiendo preguntas en lugar de llevar la empresa.",
                  "Maximises tension, but with 60 parties confidentiality is nearly impossible and management spends months answering questions instead of running the business.") },
              { label: L("Negociación exclusiva con Brightwater", "Exclusive talks with Brightwater"),
                desc: L("Ya han llamado, son serios y es rápido.", "They called, they're serious, it's quick."),
                effects: { tension: -10 }, flags: { bilateral: true }, grade: "bad",
                feedback: L(
                  "Rápido y discreto, pero sin competencia no hay forma de saber cuál es el precio de mercado, y Brad lo sabe. Pasarás el resto del proceso negociando contra ti mismo.",
                  "Fast and discreet, but without competition there's no price discovery — and Brad knows it. You'll spend the rest of the process negotiating against yourself.") }
            ] },
          { type: "decision", id: "nda", speaker: "ines", short: L("Teaser y NDA", "Teaser and NDA"),
            text: L("Inés, la abogada, te pasa el borrador del NDA. Tú tienes el teaser casi listo.", "Inés, the lawyer, sends over the draft NDA. Your teaser is nearly ready."),
            question: L("¿Cómo proteges la información?", "How do you protect the information?"),
            options: [
              { label: L("Teaser anónimo «Proyecto Azahar» y NDA completo", "Anonymous \"Project Azahar\" teaser and full NDA"),
                desc: L("Con cláusula de no captación de empleados y previsión de clean team.", "With employee non-solicit and a clean-team provision."),
                effects: { certainty: 6 }, flags: { nda: "full" }, grade: "best",
                feedback: L(
                  "Los nombres en clave no son teatro: protegen a la empresa si el proceso falla. Y con un competidor en la lista, el clean team y el non-solicit son imprescindibles.",
                  "Code names aren't theatre: they protect the company if the process fails. And with a competitor on the list, clean-team and non-solicit clauses are essential.") },
              { label: L("Teaser con el nombre", "Named teaser"),
                desc: L("«Total, en el sector ya se sabe todo».", "\"Everyone in the industry knows anyway.\""),
                effects: { certainty: -5 }, flags: { leaky: true, nda: "full" }, grade: "bad",
                feedback: L(
                  "Si se sabe que Filtrova está en venta, los competidores lo usarán con los clientes («cuidado, igual cambian de dueño») y la plantilla se pondrá nerviosa.",
                  "If word gets out that Filtrova is for sale, competitors will use it with customers (\"careful, they may change hands\") and staff will get nervous.") },
              { label: L("NDA estándar de plantilla", "Standard template NDA"),
                desc: L("Confidencialidad básica, sin non-solicit.", "Basic confidentiality, no non-solicit."),
                effects: {}, flags: { nda: "basic" }, grade: "ok",
                feedback: L(
                  "Mejor que nada, pero sin la cláusula de no captación un comprador puede usar el proceso para fichar a tu mejor gente.",
                  "Better than nothing, but without a non-solicit a buyer can use the process to poach your best people.") }
            ] }
        ]
      },

      // ===================================================== 4
      {
        id: "nbo", short: L("Ofertas indicativas", "NBOs"),
        title: L("Ofertas indicativas", "Non-binding offers"),
        subtitle: L("Cuaderno de venta enviado. Llegan los primeros números.", "Information memorandum sent. The first numbers arrive."),
        steps: [
          { type: "event", id: "leak", when: s => s.flags.broad || s.flags.leaky, badge: L("Filtración", "Leak"),
            effects: { certainty: -8, trust: -6, weeks: 1 },
            title: L("«Filtrova, en venta»", "\"Filtrova up for sale\""),
            text: L("La prensa económica valenciana publica que Filtrova busca comprador. Un competidor ya está llamando a vuestros clientes para decirles que «igual cambian de dueño». Josep está furioso y dos ingenieros han pedido reunirse con Marta.",
                    "The Valencian business press reports that Filtrova is looking for a buyer. A competitor is already calling your customers to say \"they may be changing hands\". Josep is furious, and two engineers have asked to meet Marta.") },
          { type: "event", id: "poach", when: s => s.flags.nda === "basic" && !s.flags.bilateral, badge: L("Fichaje", "Poaching"),
            effects: { certainty: -6 }, speaker: "marta",
            title: L("Klaus quiere a tu director comercial", "Klaus wants your sales director"),
            text: L("«Rheinfluss acaba de ofrecer un puesto a nuestro director comercial», dice Marta. «Lo han conocido en la visita a la fábrica.» Sin cláusula de no captación, poco puedes hacer.",
                    "\"Rheinfluss just offered our sales director a job,\" says Marta. \"They met him on the site visit.\" Without a non-solicit, there's little you can do.") },
          { type: "offers", id: "nbos", speaker: "elena", effects: { weeks: 4 },
            text: L("Han pasado cuatro semanas. Elena imprime las ofertas y las pone encima de la mesa.",
                    "Four weeks later, Elena prints the offers and lays them on the table."),
            tableTitle: L("Ofertas indicativas (valor empresa)", "Non-binding offers (enterprise value)"),
            compute(s, lang) {
              const v = ev(s);
              const en = lang === "en";
              if (s.flags.bilateral) {
                return [
                  { name: "Brightwater", flag: "us", flagLabel: "US", type: en ? "Strategic · exclusive talks" : "Estratégico · negociación exclusiva",
                    value: range(v * 1.0, lang), highlight: true,
                    notes: en ? "Wants Josep for 2 years. Their own QoE. Cash." : "Quiere a Josep 2 años. QoE propio. Paga en efectivo." },
                  { name: "Thames Ridge", flag: "uk", flagLabel: "UK", type: en ? "Not invited" : "No invitado", value: "—", out: true, notes: "" },
                  { name: "Rheinfluss", flag: "de", flagLabel: "DE", type: en ? "Not invited" : "No invitado", value: "—", out: true, notes: "" }
                ];
              }
              return [
                { name: "Brightwater", flag: "us", flagLabel: "US", type: en ? "US strategic" : "Estratégico EE. UU.",
                  value: range(v * 1.03, lang), highlight: true,
                  notes: en ? "Wants Josep for 2 years. Their own QoE. Cash." : "Quiere a Josep 2 años. QoE propio. Paga en efectivo." },
                { name: "Thames Ridge", flag: "uk", flagLabel: "UK", type: en ? "London private equity" : "Fondo de Londres",
                  value: range(v * 0.94, lang),
                  notes: en ? "Marta as CEO. Josep reinvests 20% (rollover). Buy-and-build." : "Marta como CEO. Josep reinvierte el 20% (rollover). Compra de más empresas." },
                { name: "Rheinfluss", flag: "de", flagLabel: "DE", type: en ? "German competitor" : "Competidor alemán",
                  value: range(v * 0.97, lang),
                  notes: en ? "Wants full access to customers and pricing." : "Quiere acceso total a clientes y precios." }
              ];
            } },
          { type: "event", id: "angry40", when: s => s.flags.promised40, speaker: "josep", badge: L("Crisis con el cliente", "Client crisis"),
            effects: { trust: -25, certainty: -10 },
            title: L("«¡Me dijiste 40!»", "\"You told me 40!\""),
            text: L("Josep mira las ofertas, se quita las gafas y te mira fijamente. «Me dijiste 40. Esto es un insulto. Igual no vendo.» Marta te escribe por WhatsApp: «Déjale un par de días…»",
                    "Josep looks at the offers, takes off his glasses and stares at you. \"You told me 40. This is an insult. Maybe I won't sell.\" Marta texts you: \"Give him a couple of days…\"") },
          { type: "event", id: "vague40", when: s => s.flags.vague, speaker: "josep", badge: L("Decepción", "Disappointment"),
            effects: { trust: -10 },
            title: L("«¿Y esto es el mercado?»", "\"So this is the market?\""),
            text: L("Josep esperaba algo cerca de 40. Nadie le había dicho lo contrario. Lo acepta, pero te mira distinto.",
                    "Josep was expecting something near 40. Nobody told him otherwise. He accepts it, but looks at you differently.") },
          { type: "decision", id: "shortlist", speaker: "elena", when: s => !s.flags.bilateral, short: L("Short list", "Shortlist"),
            text: L("Toca decidir quién pasa a la segunda fase: data room, visita a la fábrica y reunión con la dirección.", "Time to decide who goes to phase two: data room, site visit and management presentation."),
            question: L("¿A quién invitas?", "Who do you invite?"),
            options: [
              { label: L("A los tres, con clean team para Rheinfluss", "All three, with a clean team for Rheinfluss"),
                desc: L("Más trabajo, más tensión.", "More work, more tension."),
                effects: { tension: 10, weeks: 1 }, flags: { rheinIn: true }, grade: "best",
                feedback: L(
                  "Tres postores serios de tres tipos (estratégico americano, fondo y competidor) es el escenario soñado. El clean team te permite mantener a Rheinfluss sin enseñarle a un competidor tus precios por cliente.",
                  "Three serious bidders of three kinds (US strategic, fund and competitor) is the dream scenario. The clean team lets you keep Rheinfluss in without showing a competitor your customer-level pricing.") },
              { label: L("Brightwater y Thames Ridge", "Brightwater and Thames Ridge"),
                desc: L("Fuera el competidor: demasiado riesgo.", "Drop the competitor: too risky."),
                effects: {}, flags: { rheinIn: false }, grade: "ok",
                feedback: L(
                  "Prudente y defendible: dos postores siguen creando tensión y te ahorras el riesgo de dar información a un competidor. Pierdes algo de presión sobre el precio.",
                  "Prudent and defensible: two bidders still create tension and you avoid feeding information to a competitor. You lose a bit of price pressure.") },
              { label: L("Solo Brightwater, la más alta", "Only Brightwater, the highest"),
                desc: L("Para qué perder el tiempo con los demás.", "Why waste time on the others."),
                effects: { tension: -25 }, flags: { single: true, rheinIn: false }, grade: "bad",
                feedback: L(
                  "Acabas de convertir una subasta en una negociación bilateral. En cuanto Brad sepa que está solo, y lo sabrá, el precio solo puede bajar.",
                  "You've just turned an auction into a bilateral negotiation. As soon as Brad knows he's alone — and he will — price can only go down.") }
            ] }
        ]
      },

      // ===================================================== 5
      {
        id: "dataroom", short: L("Data room", "Data room"),
        title: L("Presentación a la dirección y data room", "Management presentation and data room"),
        subtitle: L("Los compradores compran equipos, no solo cuentas.", "Buyers buy teams, not just numbers."),
        steps: [
          { type: "decision", id: "mgmt", speaker: "brad", short: L("Management presentation", "Management presentation"),
            text: L("Brad confirma la visita: «_We'll fly in Tuesday. Can we do the management presentation in English? Our CEO will dial in from Cleveland at 8am our time._»\n\nEso son las 14:00 en Valencia. Y el inglés de Josep es, siendo generosos, justito.",
                    "Brad confirms the visit: \"_We'll fly in Tuesday. Can we do the management presentation in English? Our CEO will dial in from Cleveland at 8am our time._\"\n\nThat's 2pm in Valencia. And Josep's English is, to be generous, basic."),
            question: L("¿Quién presenta?", "Who presents?"),
            options: [
              { label: L("Marta lidera y Josep abre", "Marta leads, Josep opens"),
                desc: L("Josep abre 5 minutos en español con traducción; Marta, con inglés fluido, lleva el resto. Tres ensayos.", "Josep opens for 5 minutes in Spanish with translation; Marta, fluent in English, takes the rest. Three rehearsals."),
                effects: { certainty: 10, trust: 5, baseMultiple: 0.1, weeks: 2 }, flags: { mp: "marta" }, grade: "best",
                feedback: L(
                  "Un comprador extranjero necesita saber quién llevará la empresa cuando el fundador se vaya. Ver a Marta dominar las operaciones resuelve su mayor miedo, el riesgo de sucesión. Y Josep se siente respetado.",
                  "A foreign buyer needs to know who will run the company once the founder leaves. Seeing Marta own the operations solves their biggest fear, succession risk. And Josep feels respected.") },
              { label: L("Josep solo, en inglés", "Josep alone, in English"),
                desc: L("«El inglés de negocios se entiende».", "\"Business English is easy.\""),
                effects: { certainty: -10, weeks: 2 }, flags: { mp: "josep" }, grade: "bad",
                feedback: L(
                  "El CEO de Ohio se pasó la reunión pidiendo que repitieran las respuestas. Y lo peor: confirmó su sospecha de que todo depende de Josep.",
                  "The Ohio CEO spent the meeting asking for answers to be repeated. Worse, it confirmed his fear that everything depends on Josep.") },
              { label: L("Presentas tú", "You present"),
                desc: L("Te sabes el cuaderno de venta de memoria.", "You know the information memorandum by heart."),
                effects: { certainty: -5, weeks: 2 }, flags: { mp: "adviser" }, grade: "ok",
                feedback: L(
                  "Queda pulido, pero un comprador quiere conocer a quien lleva el negocio, no al banquero. Que hable el asesor en lugar de la dirección es una pequeña alarma.",
                  "It's polished, but buyers want to meet the people who run the business, not the banker. An adviser-led presentation is a small red flag.") }
            ] },
          { type: "scene", id: "brad-coffee", speaker: "brad",
            text: L(
              "En la pausa del café, Brad se te acerca con un _cortado_ que ha pedido «porque suena guay»:\n\n«_Look, between us._ ¿Sabes por qué estamos aquí? Un ingeniero en Valencia nos cuesta lo que un _intern_ en Cleveland. Tenéis el puerto, clientes en Francia y Marruecos, sol todo el año… y coméis a las tres de la tarde, _which I love_. _It's a no-brainer._»\n\nApuntas mentalmente: el diferencial de costes laborales es parte real de su tesis de inversión. Si para ellos el negocio vale más que para otros, es un argumento para defender el precio.",
              "During the coffee break, Brad comes over with a _cortado_ he ordered \"because it sounds cool\":\n\n\"_Look, between us._ You know why we're here? An engineer in Valencia costs us what an intern costs in Cleveland. You've got the port, customers in France and Morocco, sunshine all year… and you have lunch at 3pm, _which I love_. _It's a no-brainer._\"\n\nYou make a mental note: the labour-cost gap is a real part of their investment thesis. If the business is worth more to them than to others, that's an argument to defend the price."
            ),
            effects: { tension: 3 } },
          { type: "decision", id: "dr-competitor", speaker: "ines", when: s => s.flags.rheinIn, short: L("Data room con un competidor", "Data room with a competitor"),
            text: L("Klaus Brenner pide acceso a «todo»: precios por cliente, márgenes por contrato y la lista de los 20 mayores clientes. Inés frunce el ceño.",
                    "Klaus Brenner asks for access to \"everything\": pricing by customer, margins by contract and the top-20 customer list. Inés frowns."),
            question: L("¿Qué ve Rheinfluss?", "What does Rheinfluss get to see?"),
            options: [
              { label: L("Lo sensible, solo por el clean team", "Sensitive data only via a clean team"),
                desc: L("Asesores externos de Rheinfluss ven el detalle y el equipo comercial recibe datos agregados.", "Rheinfluss's outside advisers see the detail; their commercial team gets aggregates."),
                effects: { certainty: 6 }, flags: { cleanTeam: true }, grade: "best",
                feedback: L(
                  "Es la práctica estándar cuando el comprador es competidor. Intercambiar información comercial sensible entre competidores puede infringir la normativa de competencia, y si la venta no sale, Klaus se habría llevado tus precios gratis.",
                  "Standard practice when the buyer is a competitor. Swapping commercially sensitive data between competitors can breach competition law, and if the deal fails Klaus would have walked off with your pricing for free.") },
              { label: L("Todo para todos, igualdad de armas", "Everything to everyone, a level field"),
                desc: L("Así nadie se queja.", "That way nobody complains."),
                effects: { certainty: -12 }, flags: { cleanTeam: false, gunjump: true }, grade: "bad",
                feedback: L(
                  "Inés se lleva las manos a la cabeza: es un riesgo de competencia y un regalo para un rival. Dos semanas después, un cliente te cuenta que Rheinfluss le ha ofrecido un precio sospechosamente ajustado.",
                  "Inés is horrified: it's a competition-law risk and a gift to a rival. Two weeks later, a customer tells you Rheinfluss offered them a suspiciously sharp price.") },
              { label: L("Nada de clientes a nadie", "No customer data for anyone"),
                desc: L("Ni a Rheinfluss ni a los demás.", "Not for Rheinfluss, not for the others."),
                effects: { certainty: -8, tension: -5 }, flags: { cleanTeam: false }, grade: "ok",
                feedback: L(
                  "Seguro, pero ningún comprador firma sin entender su cartera de clientes. Brightwater y Thames Ridge rebajarán la oferta por la incertidumbre.",
                  "Safe, but no buyer signs without understanding the customer base. Brightwater and Thames Ridge will discount their offers for the uncertainty.") }
            ] },
          { type: "decision", id: "dr-org", speaker: "paco", when: s => !s.flags.rheinIn, short: L("Organización del data room", "Data room set-up"),
            text: L("Paco ha estado escaneando papeles: tiene 3.000 PDFs y algunos se llaman «escaner_final_bueno_2.pdf».", "Paco has been scanning: he has 3,000 PDFs, some called \"scan_final_good_2.pdf\"."),
            question: L("¿Cómo montas el data room?", "How do you set up the data room?"),
            options: [
              { label: L("Data room virtual con índice y Q&A", "Virtual data room with index and Q&A"),
                desc: L("Estructurada por áreas, con un proceso de preguntas y respuestas en 48 h.", "Structured by area, with a 48-hour Q&A process."),
                effects: { certainty: 10 }, flags: {}, grade: "best",
                feedback: L(
                  "Un data room ordenado transmite que la empresa está bien gestionada. El Q&A centralizado evita que el comprador llame directamente a la plantilla.",
                  "An orderly data room signals a well-run company. Centralised Q&A stops the buyer calling staff directly.") },
              { label: L("Carpeta compartida en la nube", "Shared cloud folder"),
                desc: L("Gratis y rápido.", "Free and quick."),
                effects: { certainty: -8 }, flags: {}, grade: "bad",
                feedback: L(
                  "Sin control de permisos ni registro de accesos, y con nombres de archivo imposibles. Los abogados de Brightwater facturan horas buscando documentos, y lo notarás en su mark-up.",
                  "No permissions, no access log, impossible filenames. Brightwater's lawyers bill hours hunting for documents, and you'll feel it in their mark-up.") },
              { label: L("Por fases: lo más sensible al final", "Staged: most sensitive last"),
                desc: L("Contratos de clientes solo para el finalista.", "Customer contracts only for the finalist."),
                effects: { certainty: 6 }, flags: {}, grade: "ok",
                feedback: L(
                  "Razonable y muy común. Bien gestionado protege información sin frenar demasiado la due diligence.",
                  "Reasonable and very common. Handled well, it protects information without slowing diligence too much.") }
            ] }
        ]
      },

      // ===================================================== 6
      {
        id: "dd", short: L("Due diligence", "Due diligence"),
        title: L("Due diligence", "Due diligence"),
        subtitle: L("El comprador levanta las alfombras.", "The buyer looks under the rugs."),
        steps: [
          { type: "event", id: "qoe-cut", when: s => s.flags.addbacks === "aggressive", badge: L("QoE del comprador", "Buyer's QoE"),
            speaker: "brad", effects: { ebitda: -0.4, baseMultiple: -0.2, certainty: -10, weeks: 2 },
            title: L("«_We need to talk about EBITDA_»", "\"We need to talk about EBITDA\""),
            text: L("El QoE de Brightwater elimina 400.000 € de tus ajustes: las «sinergias», la subida de precios y el pedido de Marruecos. Brad, muy educado: «_Now we're wondering what else we should double-check._»",
                    "Brightwater's QoE strips €400k from your add-backs: the \"synergies\", the price rise and the Moroccan order. Brad, very politely: \"_Now we're wondering what else we should double-check._\"") },
          { type: "event", id: "no-vdd", when: s => s.flags.vdd === false, badge: L("Sorpresa", "Surprise"),
            speaker: "paco", effects: { adjust: -0.6, certainty: -5, weeks: 3 },
            title: L("Existencias que no cuadran", "Inventory that doesn't add up"),
            text: L("Los auditores del comprador encuentran 600.000 € de existencias obsoletas que siguen valoradas a coste. Paco: «Eso siempre ha estado ahí…». Brightwater lo descuenta del precio.",
                    "The buyer's auditors find €600k of obsolete inventory still carried at cost. Paco: \"That's always been there…\". Brightwater deducts it from the price.") },
          { type: "decision", id: "customer", speaker: "marta", short: L("Concentración de clientes", "Customer concentration"),
            text: L("Grupo Hortensa Alimentación supone el **27% de las ventas** y su contrato vence en 9 meses. Nadie del lado comprador lo ha preguntado… todavía.",
                    "Grupo Hortensa Alimentación is **27% of revenue** and its contract expires in 9 months. Nobody on the buy side has asked… yet."),
            question: L("¿Qué haces?", "What do you do?"),
            options: [
              { label: L("Contarlo tú primero, con una carta del cliente", "Raise it first, with a customer letter"),
                desc: L("Marta consigue una carta de intención de renovación de Hortensa.", "Marta gets a letter of intent to renew from Hortensa."),
                effects: { certainty: 10, baseMultiple: -0.1 }, flags: { customer: "disclosed" }, grade: "best",
                feedback: L(
                  "La concentración de clientes se va a descubrir sí o sí. Si la explicas tú, con la solución en la mano, controlas el relato y el impacto en precio es mínimo.",
                  "Customer concentration will be found either way. If you raise it yourself, solution in hand, you control the narrative and the price impact is minimal.") },
              { label: L("Esperar a que pregunten", "Wait until they ask"),
                desc: L("Quizá no lo vean.", "Maybe they won't notice."),
                effects: { certainty: -15, baseMultiple: -0.3 }, flags: { customer: "hidden" }, grade: "bad",
                feedback: L(
                  "Lo vieron en la segunda semana. Ahora no solo descuentan el riesgo, sino que dudan de todo lo demás. Además, ocultar algo material puede acabar en una reclamación por incumplimiento de garantías.",
                  "They found it in week two. Now they don't just price the risk — they doubt everything else. And hiding something material can end in a warranty claim.") },
              { label: L("Proponer un earn-out ligado a la renovación", "Offer an earn-out tied to the renewal"),
                desc: L("Si Hortensa renueva, Josep cobra 1 M€ extra.", "If Hortensa renews, Josep gets an extra €1M."),
                effects: { certainty: 5 }, flags: { customer: "earnout" }, grade: "ok",
                feedback: L(
                  "Es una buena herramienta para cerrar diferencias de valoración, pero hace que parte del precio dependa de algo que Josep ya no controlará.",
                  "A good tool for bridging valuation gaps, but part of the price now depends on something Josep will no longer control.") }
            ] },
          { type: "decision", id: "autonomos", speaker: "ines", short: L("Falsos autónomos", "Bogus self-employment"),
            text: L("Inés detecta que 4 comerciales facturan como autónomos, pero trabajan en exclusiva, con horario y coche de empresa. Riesgo de reclasificación con cotizaciones atrasadas: unos 350.000 €.",
                    "Inés finds 4 sales reps invoicing as freelancers but working exclusively, with set hours and a company car. Reclassification risk with back social-security contributions: around €350k."),
            question: L("¿Cómo lo gestionas?", "How do you handle it?"),
            options: [
              { label: L("Contratarlos ya y ofrecer una indemnidad específica", "Hire them now and offer a specific indemnity"),
                desc: L("Se regulariza antes de firmar y Josep cubre el pasado.", "Fix it before signing; Josep covers the past."),
                effects: { adjust: -0.15, certainty: 10 }, flags: { autonomos: "fixed" }, grade: "best",
                feedback: L(
                  "Arreglar el problema antes de firmar y acotar el riesgo pasado con una indemnidad concreta es lo que hace un vendedor serio. Al comprador le quitas el miedo y la excusa.",
                  "Fixing the problem before signing and capping the past exposure with a specific indemnity is what serious sellers do. You remove the buyer's fear — and their excuse.") },
              { label: L("«Es lo normal en el sector»", "\"It's standard in the industry\""),
                desc: L("Que no se haga un drama.", "No need for drama."),
                effects: { adjust: -0.6, certainty: -10 }, flags: { autonomos: "ignored" }, grade: "bad",
                feedback: L(
                  "Que sea habitual no lo hace legal. Brightwater descuenta el riesgo con margen de seguridad (600.000 € en vez de 350.000 €) y su comité de inversión pide más garantías.",
                  "Common doesn't mean legal. Brightwater prices the risk with a safety margin (€600k instead of €350k) and their investment committee asks for more protection.") },
              { label: L("Aceptar una retención de 0,5 M€ durante 3 años", "Accept a €0.5M escrow for 3 years"),
                desc: L("El dinero se queda bloqueado hasta que prescriba el riesgo.", "Cash stays blocked until the risk expires."),
                effects: { escrowExtra: 0.5, certainty: 4 }, flags: { autonomos: "escrow" }, grade: "ok",
                feedback: L(
                  "Funciona, pero Josep tendrá medio millón bloqueado años por algo que podía arreglar ahora por menos.",
                  "It works, but Josep has half a million locked up for years over something he could fix now for less.") }
            ] },
          { type: "decision", id: "fdi", speaker: "brad", short: L("Inversión extranjera", "Foreign investment screening"),
            text: L("Email de los abogados de Brightwater en Nueva York: «_Does this deal require Spanish FDI clearance? Water treatment may be considered critical infrastructure._»\n\nComo inversor de fuera de la UE que adquiere el control, la duda es razonable.",
                    "Email from Brightwater's New York lawyers: \"_Does this deal require Spanish FDI clearance? Water treatment may be considered critical infrastructure._\"\n\nAs a non-EU investor acquiring control, it's a fair question."),
            question: L("¿Qué propones?", "What do you propose?"),
            options: [
              { label: L("Consulta voluntaria al Ministerio, ya", "Voluntary consultation with the Ministry, now"),
                desc: L("En paralelo a la due diligence.", "In parallel with due diligence."),
                effects: { weeks: 2, certainty: 10 }, flags: { fdi: "consulted" }, grade: "best",
                feedback: L(
                  "El régimen español (art. 7 bis de la Ley 19/2003 y RD 571/2023) prevé una consulta para saber si una inversión necesita autorización previa. Hacerla pronto y en paralelo despeja la duda sin retrasar la firma.",
                  "The Spanish regime (art. 7 bis Law 19/2003 and RD 571/2023) allows a consultation to find out whether an investment needs prior authorisation. Doing it early and in parallel clears the doubt without delaying signing.") },
              { label: L("«Son filtros, no una presa»", "\"They're filters, not a dam\""),
                desc: L("Seguir adelante sin más.", "Just carry on."),
                effects: {}, flags: { fdi: "ignored" }, grade: "bad",
                feedback: L(
                  "Quizá no haga falta autorización, pero ese análisis no se despacha con una frase. Una inversión que la necesita y se hace sin ella no tiene validez jurídica, y ningún abogado americano dejará cerrar con esa duda.",
                  "Maybe no approval is needed, but that analysis isn't done in one sentence. An investment that needs authorisation and goes ahead without it has no legal effect, and no US lawyer will let their client close with that doubt.") },
              { label: L("Ponerlo como condición suspensiva", "Make it a condition precedent"),
                desc: L("Firmar ya y cerrar cuando llegue la autorización, con fecha límite a 6 meses.", "Sign now, close when clearance arrives, 6-month long-stop."),
                effects: { certainty: 4 }, flags: { fdi: "cp" }, grade: "ok",
                feedback: L(
                  "Es la solución estándar si la autorización es necesaria, pero alarga el periodo entre firma y cierre, cuando la empresa vive en el limbo.",
                  "The standard fix if clearance is required, but it lengthens the gap between signing and closing, while the company sits in limbo.") }
            ] }
        ]
      },

      // ===================================================== 7
      {
        id: "binding", short: L("Ofertas vinculantes", "Binding offers"),
        title: L("Ofertas vinculantes", "Binding offers"),
        subtitle: L("El precio de cabecera es solo el principio.", "The headline price is only the beginning."),
        steps: [
          { type: "event", id: "fx", badge: L("Mercados", "Markets"), effects: { tension: 5, weeks: 1 },
            title: L("El dólar se aprecia", "The dollar strengthens"),
            text: L("El euro cae frente al dólar en las últimas semanas. Para Brightwater, que paga en dólares, Filtrova sale de repente un 4% más barata. Brad está de buen humor.",
                    "The euro has fallen against the dollar in recent weeks. For Brightwater, paying in dollars, Filtrova is suddenly 4% cheaper. Brad is in a good mood.") },
          { type: "offers", id: "bos", speaker: "elena", effects: { weeks: 3 },
            text: L("Llegan las ofertas vinculantes con el SPA comentado. Elena: «Fíjate menos en el número grande y más en cómo y cuándo se cobra.»",
                    "Binding offers arrive with SPA mark-ups. Elena: \"Look less at the big number and more at how and when it's paid.\""),
            tableTitle: L("Ofertas vinculantes (valor empresa)", "Binding offers (enterprise value)"),
            compute(s, lang) {
              const v = ev(s);
              const en = lang === "en";
              const out = [{
                name: "Brightwater", flag: "us", flagLabel: "US", type: en ? "US strategic" : "Estratégico EE. UU.",
                value: money(v * 1.03, lang), highlight: true,
                notes: en ? "85% at closing + 15% earn-out over 2 years. Completion accounts. 10% escrow for 18 months."
                          : "85% al cierre + 15% earn-out a 2 años. Completion accounts. Escrow del 10% durante 18 meses."
              }];
              if (inProcess.thames(s)) out.push({
                name: "Thames Ridge", flag: "uk", flagLabel: "UK", type: en ? "London private equity" : "Fondo de Londres",
                value: money(v * 0.95, lang),
                notes: en ? "100% at closing, locked box, W&I insurance. Josep reinvests 20%." : "100% al cierre, locked box, seguro W&I. Josep reinvierte el 20%."
              });
              if (inProcess.rhein(s)) out.push({
                name: "Rheinfluss", flag: "de", flagLabel: "DE", type: en ? "German competitor" : "Competidor alemán",
                value: money(v * 0.97, lang),
                notes: en ? "Wants to close the Paterna plant and move production to Germany." : "Quiere cerrar la planta de Paterna y llevarse la producción a Alemania."
              });
              return out;
            } },
          { type: "event", id: "retrade-alone", when: s => s.flags.bilateral || s.flags.single, speaker: "brad", badge: L("Retrade", "Retrade"),
            effects: { adjust: -0.8, certainty: -5 },
            title: L("«_After diligence, we see more risk_»", "\"After diligence, we see more risk\""),
            text: L("Sin nadie más en la mesa, Brad baja 800.000 € respecto a su oferta indicativa. «_Nothing personal. Our board just sees more risk._» No tienes alternativa que ponerle delante.",
                    "With nobody else at the table, Brad cuts €800k from his indicative offer. \"_Nothing personal. Our board just sees more risk._\" You have no alternative to put in front of him.") },
          { type: "decision", id: "structure", speaker: "brad", short: L("Estructura del precio", "Price structure"),
            text: L("Brad te llama a las 23:00 (las 17:00 en Ohio): «_So, do we have a deal?_»",
                    "Brad calls you at 11pm (5pm in Ohio): \"_So, do we have a deal?_\""),
            question: L("¿Cómo negocias la oferta de Brightwater?", "How do you negotiate Brightwater's offer?"),
            options: [
              { label: L("Usar a los demás para limpiar la estructura", "Use the others to clean up the structure"),
                desc: L("Locked box, sin earn-out a cambio de algo de precio y seguro W&I con retención mínima.", "Locked box, no earn-out in exchange for a bit of price, W&I insurance with a minimal retention."),
                effects: s => ({ adjust: (s.flags.bilateral || s.flags.single) ? 0 : (s.tension >= 50 ? 0.8 : 0.3), certainty: 5 }),
                flags: s => ({ structure: "clean", lockedEV: ev(s) }), grade: "best",
                feedback: L(
                  "Para un fundador que se jubila, «un euro hoy y sin ataduras» vale más que «un euro y pico dentro de dos años si se cumplen objetivos». El locked box da certeza de precio y el W&I permite una salida limpia. Con competencia creíble, Brad cede. Sin ella, no tanto.",
                  "For a retiring founder, \"a euro today with no strings\" beats \"a euro and change in two years if targets are hit\". The locked box gives price certainty and W&I enables a clean exit. With credible competition, Brad gives ground. Without it, not so much.") },
              { label: L("Aceptar tal cual", "Accept as is"),
                desc: L("Que no se escape.", "Don't let him get away."),
                effects: { certainty: 5 }, flags: s => ({ structure: "buyer", lockedEV: ev(s) * 1.03 }), grade: "ok",
                feedback: L(
                  "El deal se cierra, pero con un 15% en earn-out, un 10% retenido y ajustes de circulante después del cierre. El «precio» de cabecera y lo que cobra Josep el día de la firma son números muy distintos.",
                  "The deal gets done, but with 15% in earn-out, 10% held back and working-capital true-ups after closing. The headline \"price\" and what Josep receives on signing day are very different numbers.") },
              { label: L("«40 millones o nada»", "\"40 million or nothing\""),
                desc: L("Farol a lo grande.", "A big bluff."),
                effects: { certainty: -25, tension: -10 }, flags: s => ({ structure: "buyer", bluff: true, lockedEV: ev(s) * 1.03 }), grade: "bad",
                feedback: L(
                  "Un farol solo funciona si te pueden creer. Brad ha visto los números del resto (sabe que no hay 40 en la mesa) y su consejo empieza a hablar de «_walking away_».",
                  "A bluff only works if it's believable. Brad has seen the numbers (he knows there's no 40 on the table) and his board starts talking about walking away.") }
            ] },
          { type: "decision", id: "exclusivity", speaker: "brad", short: L("Exclusividad", "Exclusivity"),
            text: L("«_We need exclusivity to get our lawyers going. Let's say… four months?_»", "\"_We need exclusivity to get our lawyers going. Let's say… four months?_\""),
            question: L("¿Qué exclusividad das?", "What exclusivity do you grant?"),
            options: [
              { label: L("5 semanas, con el term sheet cerrado", "5 weeks, with an agreed term sheet"),
                desc: L("Precio, estructura y puntos clave del SPA ya pactados por escrito.", "Price, structure and key SPA points agreed in writing."),
                effects: { certainty: 10, tension: -10, weeks: 1 }, flags: { excl: "short" }, grade: "best",
                feedback: L(
                  "La exclusividad es la última carta del vendedor: se da tarde, por poco tiempo y a cambio de cerrar todo lo importante. Así, cuando desaparece la competencia, ya no queda nada relevante por negociar.",
                  "Exclusivity is the seller's last card: give it late, briefly, and only once everything important is locked down. That way, when competition disappears, nothing big is left to negotiate.") },
              { label: L("Los 4 meses que pide", "The 4 months he asks for"),
                desc: L("Hay buen rollo.", "The vibe is good."),
                effects: { tension: -30, weeks: 2 }, flags: { excl: "long" }, grade: "bad",
                feedback: L(
                  "Cuatro meses sin competencia con muchos puntos aún abiertos es una invitación a renegociar (el famoso _retrade_).",
                  "Four months with no competition and many open points is an invitation to renegotiate (the famous retrade).") },
              { label: L("Sin exclusividad", "No exclusivity"),
                desc: L("Seguir subastando hasta la firma.", "Keep the auction running until signing."),
                effects: { tension: 5, certainty: -8 }, flags: { excl: "none" }, grade: "ok",
                feedback: L(
                  "Mantiene la presión, pero una corporación americana rara vez gasta cientos de miles en abogados sin exclusividad. Brad amenaza con retirarse.",
                  "It keeps up the pressure, but a US corporate rarely spends hundreds of thousands on lawyers without exclusivity. Brad threatens to walk.") }
            ] },
          { type: "event", id: "retrade-long", when: s => s.flags.excl === "long", speaker: "brad", badge: L("Retrade", "Retrade"),
            effects: { adjust: -1.2, certainty: -5, weeks: 4 },
            title: L("Semana 11 de exclusividad", "Week 11 of exclusivity"),
            text: L("«_Our investment committee had some concerns…_» Brightwater baja 1,2 M€ citando «el entorno macro». Thames Ridge se ha comprometido con otra operación. Estás solo.",
                    "\"_Our investment committee had some concerns…_\" Brightwater cuts €1.2M citing \"the macro environment\". Thames Ridge has committed to another deal. You're alone.") }
        ]
      },

      // ===================================================== 8
      {
        id: "spa", short: L("SPA y firma", "SPA & signing"),
        title: L("SPA y firma", "SPA and signing"),
        subtitle: L("Los últimos metros son los más largos.", "The last mile is the longest."),
        steps: [
          { type: "decision", id: "team", speaker: "marta", short: L("Quién dirige después", "Who runs it afterwards"),
            text: L("Brightwater quiere a Josep dos años más como director general. Josep quiere jubilarse y llevar a sus nietos a la playa de la Malvarrosa. Marta quiere el puesto.",
                    "Brightwater wants Josep to stay two more years as CEO. Josep wants to retire and take his grandkids to the beach. Marta wants the job."),
            question: L("¿Qué propones para el día después?", "What do you propose for the day after?"),
            options: [
              { label: L("Marta directora general y Josep 6 meses de transición", "Marta as CEO, Josep 6 months' transition"),
                desc: L("Con un plan de incentivos para Marta y el equipo clave.", "Plus an incentive plan for Marta and key staff."),
                effects: { certainty: 10, trust: 10 }, flags: { team: "marta" }, grade: "best",
                feedback: L(
                  "Resuelve los miedos de las dos partes: el comprador tiene continuidad y Josep su jubilación. Los planes de retención del equipo clave son habituales en compras de pymes.",
                  "It solves both sides' fears: the buyer gets continuity and Josep gets his retirement. Retention plans for key staff are standard in SME acquisitions.") },
              { label: L("Josep 2 años, como pide Brightwater", "Josep for 2 years, as Brightwater asks"),
                desc: L("El cliente siempre tiene razón… el que paga, digo.", "The customer is always right… the one paying, that is."),
                effects: { trust: -15 }, flags: { team: "josep" }, grade: "ok",
                feedback: L(
                  "El deal sale, pero un fundador que no quiere estar se convierte en un directivo desmotivado bajo el mando de otros. Y eso se nota en el earn-out.",
                  "The deal happens, but a founder who doesn't want to be there becomes a demotivated manager reporting to others. And it shows in the earn-out.") },
              { label: L("Que pongan a alguien de Ohio", "Let them send someone from Ohio"),
                desc: L("Kyle, primo de Brad, que hizo un Erasmus en Salamanca.", "Kyle, Brad's cousin, who did a semester in Salamanca."),
                effects: { certainty: -10, trust: -5 }, flags: { team: "expat" }, grade: "bad",
                feedback: L(
                  "Un directivo desplazado sin conocer clientes, equipo ni idioma es una receta clásica para perder talento en el primer año. Marta ya está mirando LinkedIn.",
                  "An expat manager who doesn't know the customers, the team or the language is a classic recipe for losing talent in year one. Marta is already browsing LinkedIn.") }
            ] },
          { type: "decision", id: "notary", speaker: "brad", short: L("Logística de firma", "Signing logistics"),
            text: L("Inés explica que el cierre se firma ante notario español. Brad, por Zoom: «_A notary? Like… the guy at the UPS store?_»",
                    "Inés explains that closing is signed before a Spanish notary. Brad, on Zoom: \"_A notary? Like… the guy at the UPS store?_\""),
            question: L("¿Cómo preparas la firma?", "How do you prepare signing?"),
            options: [
              { label: L("Con 4 semanas de antelación", "Four weeks ahead"),
                desc: L("Poderes apostillados, NIE para el comprador, traducciones juradas y cita con el notario.", "Apostilled powers of attorney, a Spanish tax ID (NIE) for the buyer, sworn translations, notary booked."),
                effects: { certainty: 6, weeks: 1 }, flags: { notary: "prepared" }, grade: "best",
                feedback: L(
                  "La transmisión de participaciones de una S.L. debe constar en documento público, así que hay notario sí o sí. Los poderes extranjeros necesitan apostilla y el comprador necesita NIE. Si lo dejas para el final, el deal se retrasa por papeles.",
                  "Transfers of shares in a Spanish S.L. must be recorded in a public deed, so a notary is unavoidable. Foreign powers of attorney need an apostille and the buyer needs a NIE. Leave it to the end and the deal slips over paperwork.") },
              { label: L("«Ya lo vemos la semana de la firma»", "\"We'll sort it out signing week\""),
                desc: L("Total, es firmar.", "It's just signing."),
                effects: { certainty: -10, weeks: 3 }, flags: { notary: "late" }, grade: "bad",
                feedback: L(
                  "El poder de Brightwater llega sin apostilla, el NIE tarda y el notario no tiene hueco. Tres semanas de retraso y un Brad cada vez más nervioso.",
                  "Brightwater's power of attorney arrives without an apostille, the NIE takes time and the notary has no slots. Three weeks' delay and an increasingly nervous Brad.") },
              { label: L("Firmar en Nueva York y legalizar después", "Sign in New York and legalise later"),
                desc: L("Que vengan ellos si quieren.", "Let them come here if they want."),
                effects: { certainty: -4, weeks: 2 }, flags: { notary: "ny" }, grade: "ok",
                feedback: L(
                  "Se puede, pero añade pasos (apostillas y comprobar que el documento extranjero sirve en España). Lo habitual es firmar aquí con apoderados.",
                  "Possible, but it adds steps (apostilles, checking the foreign document is valid in Spain). The usual route is signing here via attorneys-in-fact.") }
            ] },
          { type: "decision", id: "announce", speaker: "marta", short: L("Comunicación a la plantilla", "Telling the staff"),
            text: L("Ya hay fecha de firma. Marta pregunta cuándo y cómo se lo contáis a los 112 empleados.",
                    "Signing is scheduled. Marta asks when and how you tell the 112 employees."),
            question: L("¿Cuándo lo anunciáis?", "When do you announce it?"),
            options: [
              { label: L("El miércoles después de firmar, en persona", "The Wednesday after signing, in person"),
                desc: L("Josep, Marta y Brad juntos ante toda la plantilla, con preguntas frecuentes preparadas, y luego reunión con el comité de empresa.", "Josep, Marta and Brad together in front of all staff, with prepared FAQs, then a meeting with the works council."),
                effects: { trust: 5, certainty: 6 }, flags: { announce: "wed" }, grade: "best",
                feedback: L(
                  "Así quedan días laborables para resolver dudas antes del fin de semana. Que estén los tres manda el mensaje correcto: continuidad. (Si has jugado al M&A Leadership Simulator de Samir Saad, esto te sonará.)",
                  "It leaves working days to answer questions before the weekend. Having all three there sends the right message: continuity. (If you've played Samir Saad's M&A Leadership Simulator, this will sound familiar.)") },
              { label: L("Viernes a las 16:00, por email", "Friday 4pm, by email"),
                desc: L("Así tienen el finde para digerirlo.", "So they have the weekend to digest it."),
                effects: { certainty: -8, trust: -5 }, flags: { announce: "fri" }, grade: "bad",
                feedback: L(
                  "Se pasan el fin de semana sin nadie a quien preguntar. El lunes, dos ingenieros tienen entrevistas en otra empresa.",
                  "They spend the weekend with nobody to ask. By Monday, two engineers have interviews elsewhere.") },
              { label: L("No decir nada hasta el cierre", "Say nothing until closing"),
                desc: L("Para que no se asusten.", "So they don't panic."),
                effects: { certainty: -8, trust: -3 }, flags: { announce: "late" }, grade: "bad",
                feedback: L(
                  "Con abogados, auditores y americanos paseando por la fábrica, la plantilla ya sabía algo. Que se enteren por rumores es lo peor para la confianza.",
                  "With lawyers, auditors and Americans walking the factory floor, staff already suspected something. Learning it through rumours is the worst outcome for trust.") }
            ] }
        ]
      },

      // ===================================================== 9
      {
        id: "closing", short: L("Cierre", "Closing"),
        title: L("Cierre", "Closing"),
        subtitle: L("Hasta que no llega la transferencia, no hay deal.", "No wire, no deal."),
        steps: [
          { type: "event", id: "fdi-late", when: s => s.flags.fdi === "ignored", speaker: "ines", badge: L("Bloqueo", "Roadblock"),
            effects: { weeks: 10, certainty: -15 },
            title: L("Los abogados de Nueva York se plantan", "The New York lawyers dig in"),
            text: L("A una semana del cierre, el abogado de Brightwater se niega a cerrar sin certeza sobre la autorización de inversión extranjera. Toca presentar la consulta ahora y esperar. El calendario salta por los aires y Josep no duerme.",
                    "A week before closing, Brightwater's counsel refuses to close without certainty on FDI clearance. You have to file the consultation now and wait. The timetable explodes and Josep isn't sleeping.") },
          { type: "event", id: "fdi-cp", when: s => s.flags.fdi === "cp", badge: L("Condición", "Condition"),
            effects: { weeks: 6 },
            title: L("Esperando la autorización", "Waiting for clearance"),
            text: L("Entre firma y cierre pasan seis semanas esperando la respuesta del Ministerio. Llega favorable. Nadie ha podido tomar decisiones grandes mientras tanto.",
                    "Six weeks pass between signing and closing waiting for the Ministry. Clearance comes through. Nobody could make big decisions in the meantime.") },
          { type: "event", id: "holding-late", when: s => s.flags.rushedHolding, speaker: "ines", badge: L("Fiscalidad", "Tax"),
            effects: { trust: -6, escrowExtra: 0.4 },
            title: L("La holding exprés", "The express holding company"),
            text: L("Los asesores fiscales de Brightwater piden una indemnidad fiscal específica y una retención de 400.000 € por la reestructuración de última hora. Toni ya no viene a las comidas.",
                    "Brightwater's tax advisers ask for a specific tax indemnity and a €400k holdback because of the last-minute restructuring. Toni has stopped coming to Sunday lunch.") },
          { type: "event", id: "fatigue", when: s => s.weeks > 44, badge: L("Fatiga", "Deal fatigue"),
            effects: { certainty: -6 },
            title: L("Fatiga de deal", "Deal fatigue"),
            text: L("Llevas casi un año de proceso. «_Time kills all deals_», dicen en Ohio. Hay ganas de acabar en los dos lados… o de dejarlo.",
                    "Nearly a year into the process. \"Time kills all deals\", they say in Ohio. Both sides want it over… or to walk away.") },
          { type: "scene", id: "close", speaker: "elena", effects: { weeks: 2 },
            text: s => (s.certainty >= 25
              ? L("Notaría de la calle Colón, 10:00. Brad ha venido en persona y ha aprendido a decir «encantado». Firmas, escrituras, una espera eterna a que llegue la transferencia… y a las 13:42 Paco confirma: «Ha entrado.»\n\nJosep abre una botella de cava. Brad pide paella para todos. Son las 14:00 y, por primera vez, comer a esa hora le parece perfecto.",
                  "Notary's office in central Valencia, 10am. Brad has come in person and learned to say \"encantado\". Signatures, deeds, an endless wait for the wire… and at 1:42pm Paco confirms: \"It's in.\"\n\nJosep opens a bottle of cava. Brad orders paella for everyone. It's 2pm and, for once, lunch at that hour feels perfect.")
              : L("El último correo de Brad llega a las 3:12 de la madrugada: «_After careful consideration, our board has decided not to proceed._»\n\nElena te llama a primera hora. No hace falta que diga nada.",
                  "Brad's last email lands at 3:12am: \"_After careful consideration, our board has decided not to proceed._\"\n\nElena calls you first thing. She doesn't need to say anything.")),
            cta: L("Ver resultado", "See result") }
        ]
      }
    ],

    // ---- ending ------------------------------------------------------------
    ending(s, lang) {
      const en = lang === "en";
      const M = v => money(v, lang);
      const broke = s.certainty < 25;
      const fallback = broke && !s.flags.bilateral && !s.flags.single && s.flags.excl !== "long";
      let EV = s.flags.lockedEV || ev(s);
      const locked = !!s.flags.lockedEV;
      let buyer = "Brightwater";
      if (broke && fallback) { EV = EV * 0.9; buyer = "Thames Ridge"; }

      const clean = s.flags.structure === "clean" || (broke && fallback);
      const headline = (clean || locked) ? EV : EV * 1.03;
      const equity = headline - s.netDebt + s.adjust;
      const earnout = clean ? 0 : equity * 0.15;
      const escrow = (clean ? equity * 0.01 : equity * 0.10) + s.escrowExtra;
      const cashClose = equity - earnout - escrow;
      const pEarn = s.flags.team === "marta" ? 0.8 : s.flags.team === "josep" ? 0.6 : 0.4;
      const expected = cashClose + earnout * pEarn + escrow * 0.85;
      const rollover = buyer === "Thames Ridge" ? cashClose * 0.2 : 0;

      // adviser fee
      let fee = 0;
      if (s.flags.fee === "ratchet") fee = 0.02 * Math.min(headline, 30) + 0.04 * Math.max(0, headline - 30);
      else if (s.flags.fee === "retainer") fee = 0.01 * headline + 0.025 * Math.round(s.weeks / 4.3);
      else fee = 0.03 * headline;

      // score
      const valuePts = Math.max(0, Math.min(1, (expected - 17) / (29 - 17))) * 55;
      const trustPts = s.trust * 0.2;
      const certPts = Math.max(0, s.certainty) * 0.15;
      let score = Math.round(valuePts + trustPts + certPts + (broke ? 0 : 10));
      if (broke && !fallback) score = Math.min(score, 25);
      score = Math.max(0, Math.min(100, score));

      const grades = [
        [85, en ? "Rainmaker" : "Rainmaker"],
        [70, en ? "Senior banker" : "Banquero senior"],
        [55, en ? "Solid associate" : "Asociado sólido"],
        [40, en ? "Analyst with potential" : "Analista con potencial"],
        [0, en ? "Back to the spreadsheet" : "De vuelta al Excel"]
      ];
      const grade = grades.find(g => score >= g[0])[1];

      let title, summary;
      if (!broke) {
        title = en ? `Deal closed: Filtrova is now part of Brightwater` : `Deal cerrado: Filtrova ya es de Brightwater`;
        summary = en
          ? `After ${s.weeks} weeks, Josep has sold. Headline enterprise value: **${M(headline)}**. But what matters is what lands in his account on closing day: **${M(cashClose)}**.`
          : `Después de ${s.weeks} semanas, Josep ha vendido. Valor empresa de cabecera: **${M(headline)}**. Pero lo que importa es lo que entra en su cuenta el día del cierre: **${M(cashClose)}**.`;
      } else if (fallback) {
        title = en ? "Brightwater walked… Thames Ridge saved the day" : "Brightwater se retiró… y Thames Ridge salvó el deal";
        summary = en
          ? `Brightwater pulled out at the last minute, but because you kept a credible alternative, Thames Ridge stepped in at a lower price (**${M(headline)}**). Keeping competition alive just paid off.`
          : `Brightwater se retiró en el último momento, pero como mantuviste una alternativa creíble, Thames Ridge entró a un precio menor (**${M(headline)}**). Mantener viva la competencia acaba de salvarte.`;
      } else {
        title = en ? "The deal broke" : "El deal se ha roto";
        summary = en
          ? "Brightwater walked away and there was no alternative at the table. Josep still owns Filtrova, the whole industry knows it was for sale, and your success fee is zero. It happens more often than people admit."
          : "Brightwater se ha retirado y no había alternativa en la mesa. Josep sigue siendo el dueño de Filtrova, todo el sector sabe que estaba en venta y tu success fee es cero. Pasa más de lo que se cuenta.";
      }

      const breakdown = (broke && !fallback) ? [
        { label: en ? "Final estimated EV (unrealised)" : "EV estimado final (no realizado)", value: M(EV) },
        { label: en ? "Josep's trust" : "Confianza de Josep", value: Math.round(s.trust) + "/100" },
        { label: en ? "Deal certainty" : "Certeza de cierre", value: Math.round(s.certainty) + "/100" },
        { label: en ? "Your success fee" : "Tu success fee", value: M(0), strong: true }
      ] : [
        { label: (en ? "Headline enterprise value · " : "Valor empresa de cabecera · ") + buyer, value: M(headline) },
        { label: en ? "− Net financial debt" : "− Deuda financiera neta", value: "−" + M(s.netDebt), sub: true },
        { label: en ? "± Price adjustments (diligence, retrades, negotiation)" : "± Ajustes de precio (due diligence, retrades, negociación)", value: (s.adjust >= 0 ? "+" : "−") + M(Math.abs(s.adjust)), sub: true },
        { label: en ? "= Equity value" : "= Valor de las participaciones", value: M(equity) },
        ...(earnout ? [{ label: en ? "− Earn-out (contingent)" : "− Earn-out (contingente)", value: "−" + M(earnout), sub: true }] : []),
        { label: en ? "− Escrow / holdbacks" : "− Escrow / retenciones", value: "−" + M(escrow), sub: true },
        ...(rollover ? [{ label: en ? "− Reinvested in Thames Ridge (rollover)" : "− Reinvertido en Thames Ridge (rollover)", value: "−" + M(rollover), sub: true }] : []),
        { label: en ? "Cash to Josep at closing (before tax)" : "Efectivo para Josep al cierre (antes de impuestos)", value: M(cashClose - rollover), strong: true },
        { label: en ? "Expected total incl. earn-out and escrow release" : "Total esperado con earn-out y liberación del escrow", value: M(expected) },
        { label: en ? "Turia Partners' fee (yours!)" : "Honorarios de Turia Partners (¡los tuyos!)", value: M(fee) }
      ];

      const lessons = [];
      const add = (cond, es_, en_) => { if (cond) lessons.push(en ? en_ : es_); };
      add(s.flags.promised40 || s.flags.vague, "**Gestiona las expectativas el primer día.** La distancia entre lo que espera el dueño y lo que paga el mercado rompe más ventas de pymes que cualquier due diligence.", "**Manage expectations on day one.** The gap between what an owner expects and what the market pays kills more SME deals than any diligence finding.");
      add(s.flags.bilateral || s.flags.single, "**Sin competencia no hay precio.** Negociar con un solo comprador te deja sin defensa ante los retrades.", "**No competition, no price.** Negotiating with one buyer leaves you defenceless against retrades.");
      add(s.flags.addbacks === "aggressive", "**Normaliza en las dos direcciones.** Los ajustes inflados se descubren en el QoE y te cuestan credibilidad, no solo EBITDA.", "**Normalise both ways.** Inflated add-backs get caught in the QoE and cost you credibility, not just EBITDA.");
      add(s.flags.vdd === false, "**La vendor due diligence se paga sola.** Lo que no encuentras tú, lo encuentra el comprador y lo descuenta con margen.", "**Vendor due diligence pays for itself.** Whatever you don't find, the buyer will, and will discount it with a margin.");
      add(s.flags.customer === "hidden", "**Los problemas se cuentan, no se esconden.** Lo material sale siempre, y es mejor que lo cuentes tú con la solución.", "**Disclose, don't hide.** Material issues always surface; better you raise them with the fix.");
      add(s.flags.excl === "long", "**La exclusividad es tu última carta.** Corta, tardía y solo con el term sheet cerrado.", "**Exclusivity is your last card.** Short, late, and only once the term sheet is locked.");
      add(s.flags.fdi === "ignored", "**Revisa pronto las autorizaciones.** Con un comprador de fuera de la UE, el control de inversiones extranjeras se analiza al principio, no la semana del cierre.", "**Check approvals early.** With a non-EU buyer, FDI screening is analysed at the start, not closing week.");
      add(s.flags.structure !== "clean", "**El precio de cabecera no es lo que cobras.** Earn-outs, retenciones y ajustes de circulante pueden comerse un buen trozo.", "**Headline price isn't what you get.** Earn-outs, holdbacks and working-capital adjustments can eat a big chunk.");
      add(s.flags.team === "expat" || s.flags.mp === "josep", "**Los compradores compran equipos.** Resolver la sucesión (aquí, Marta) vale múltiplo.", "**Buyers buy teams.** Solving succession (here, Marta) is worth multiple turns.");
      if (lessons.length < 3) {
        lessons.push(en ? "**Competition is the seller's best friend.** Your multiple moved with tension more than with anything else." : "**La competencia es la mejor amiga del vendedor.** Tu múltiplo se movió más por la tensión competitiva que por nada más.");
        lessons.push(en ? "**Tax is decided before selling, not after.** Get specialists in early (and leave the brother-in-law out of it)." : "**La fiscalidad se decide antes de vender, no después.** Especialistas pronto, y el cuñado fuera.");
      }
      lessons.push(en
        ? "_Simplified model for learning: real deals depend on many more factors. This is not legal, tax or financial advice._"
        : "_Modelo simplificado con fines educativos: en la realidad influyen muchos más factores. No es asesoramiento legal, fiscal ni financiero._");

      return { title, grade, score, summary, breakdown, lessons: lessons.slice(0, 6) };
    }
  };

  DealSim.registerRole(role);

  // Roles waiting for a contributor (see CONTRIBUTING.md)
  DealSim.registerPlaceholder({
    title: L("Corporate development del comprador", "Buyer's corporate development"),
    blurb: L("Eres Brad, en Ohio. Convence a tu consejo, sobrevive a la subasta y no pagues de más.", "You're Brad, in Ohio. Convince your board, survive the auction and don't overpay.")
  });
  DealSim.registerPlaceholder({
    title: L("Abogado de M&A", "M&A lawyer"),
    blurb: L("Due diligence legal, mark-up del SPA, garantías, W&I y la firma ante notario. ¿Eres abogado de M&A? Este rol es tuyo.", "Legal diligence, SPA mark-up, warranties, W&I and the notary signing. Are you an M&A lawyer? This role is yours.")
  });
  DealSim.registerPlaceholder({
    title: L("Fundador vendedor", "Founder-seller"),
    blurb: L("Eres Josep. Vendes la empresa de tu vida y no entiendes la mitad de las siglas.", "You're Josep. You're selling your life's work and don't understand half the acronyms.")
  });
})();
