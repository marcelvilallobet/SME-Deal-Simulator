/* Pyme Deal Simulator — engine
 * Generic, role-agnostic. Roles live in /roles and call DealSim.registerRole({...}).
 * See CONTRIBUTING.md for the role format.
 */
(function () {
  "use strict";

  const UI = {
    es: {
      glossary: "Glosario", restart: "Reiniciar", chooseRole: "Elige tu papel",
      chooseRoleSub: "Una pyme valenciana, un comprador de Ohio y meses de negociación. ¿Cómo lo llevas tú?",
      play: "Jugar", comingSoon: "Próximamente", contribute: "¿Eres de este mundo? Escribe este rol →",
      continue: "Continuar", decide: "¿Qué haces?", why: "Por qué", phase: "Fase",
      dashboard: "Panel del deal", log: "Cuaderno de bitácora", noLog: "Aún no has tomado decisiones.",
      week: "Semana", offersTitle: "Ofertas recibidas", bidder: "Postor", offer: "Oferta", notes: "Notas",
      playAgain: "Jugar otra vez", review: "Repaso de tus decisiones", lessons: "Lo que te llevas",
      resume: "Tienes una partida a medias.", resumeBtn: "Continuar partida", newGame: "Empezar de nuevo",
      confirmRestart: "¿Seguro? Pulsa otra vez",
      footer: "Proyecto educativo y open source. Empresas y personas ficticias. No es asesoramiento legal, fiscal ni financiero.",
      github: "Código en GitHub", difficulty: "Dificultad", minutes: "min", score: "Puntuación"
    },
    en: {
      glossary: "Glossary", restart: "Restart", chooseRole: "Choose your role",
      chooseRoleSub: "A Valencian family business, a buyer from Ohio and months of negotiation. How will you play it?",
      play: "Play", comingSoon: "Coming soon", contribute: "Work in this field? Write this role →",
      continue: "Continue", decide: "What do you do?", why: "Why", phase: "Phase",
      dashboard: "Deal dashboard", log: "Deal log", noLog: "No decisions yet.",
      week: "Week", offersTitle: "Offers received", bidder: "Bidder", offer: "Offer", notes: "Notes",
      playAgain: "Play again", review: "Your decisions, reviewed", lessons: "Key takeaways",
      resume: "You have a game in progress.", resumeBtn: "Resume game", newGame: "Start over",
      confirmRestart: "Sure? Click again",
      footer: "Educational, open-source project. Fictional companies and people. Not legal, tax or financial advice.",
      github: "Code on GitHub", difficulty: "Difficulty", minutes: "min", score: "Score"
    }
  };

  const STORAGE_KEY = "pyme-deal-sim-v1";
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };

  const DealSim = {
    roles: [],
    glossary: [],
    placeholders: [],
    lang: "es",
    game: null,

    registerRole(role) { this.roles.push(role); },
    registerPlaceholder(p) { this.placeholders.push(p); },
    registerGlossary(entries) { this.glossary = this.glossary.concat(entries); },

    // ---------- helpers ----------
    ui(key) { return (UI[this.lang] || UI.es)[key] || key; },
    t(x, s) {
      if (x == null) return "";
      if (typeof x === "function") return this.t(x(s || (this.game && this.game.state), this.lang), s);
      if (typeof x === "string") return x;
      if (typeof x === "number") return String(x);
      return x[this.lang] != null ? x[this.lang] : (x.es != null ? x.es : "");
    },
    esc(str) {
      return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },
    // tiny markup: paragraphs, **bold**, _italic_
    md(str) {
      const safe = this.esc(str);
      return safe.split(/\n\n+/).map(p =>
        "<p>" + p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|\W)_(.+?)_(?=\W|$)/g, "$1<em>$2</em>").replace(/\n/g, "<br>") + "</p>"
      ).join("");
    },
    money(v) {
      const n = Math.round(v * 10) / 10;
      return this.lang === "es"
        ? n.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " M€"
        : "€" + n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "M";
    },
    num(v, d) {
      return Number(v).toLocaleString(this.lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
    },
    fmtMetric(m, v) {
      if (m.format === "money") return this.money(v);
      if (m.format === "x") return this.num(v, 1) + "x";
      if (m.format === "weeks") return this.num(v) + (this.lang === "es" ? " sem." : " wks");
      if (m.format === "pct") return this.num(v) + "%";
      return this.num(v, m.decimals || 0);
    },

    // ---------- game state ----------
    newGame(role) {
      const state = JSON.parse(JSON.stringify(role.initialState));
      state.flags = state.flags || {};
      this.game = { roleId: role.id, phase: 0, step: 0, state, log: [], answered: null, done: false };
      this.save();
    },
    role() { return this.roles.find(r => r.id === (this.game && this.game.roleId)); },
    save() { if (this.game) store.set(STORAGE_KEY, this.game); },

    applyEffects(effects, flags) {
      const s = this.game.state;
      const role = this.role();
      const eff = typeof effects === "function" ? effects(s) : (effects || {});
      const applied = [];
      Object.keys(eff).forEach(k => {
        const delta = eff[k];
        if (typeof delta !== "number" || delta === 0) return;
        const m = role.metrics.find(mm => mm.key === k) || { key: k };
        let v = (s[k] || 0) + delta;
        if (m.min != null) v = Math.max(m.min, v);
        if (m.max != null) v = Math.min(m.max, v);
        v = Math.round(v * 100) / 100;
        s[k] = v;
        applied.push({ key: k, delta });
      });
      const fl = typeof flags === "function" ? flags(s) : (flags || {});
      Object.assign(s.flags, fl);
      return applied;
    },

    visibleSteps(phase) {
      const s = this.game.state;
      return phase.steps.filter(st => !st.when || st.when(s));
    },

    currentStep() {
      const role = this.role();
      while (this.game.phase < role.phases.length) {
        const phase = role.phases[this.game.phase];
        const steps = phase.steps;
        while (this.game.step < steps.length) {
          const st = steps[this.game.step];
          if (!st.when || st.when(this.game.state)) return { phase, step: st };
          this.game.step++;
        }
        this.game.phase++;
        this.game.step = 0;
      }
      return null;
    },

    advance() {
      this.game.step++;
      this.game.answered = null;
      if (!this.currentStep()) this.game.done = true;
      this.save();
      this.render(true);
    },

    choose(optIdx) {
      const cur = this.currentStep();
      if (!cur || this.game.answered) return;
      const opt = cur.step.options[optIdx];
      const applied = this.applyEffects(opt.effects, opt.flags);
      this.game.answered = { optIdx, applied };
      this.game.log.push({
        phase: this.game.phase, stepId: cur.step.id, optIdx,
        weeks: this.game.state.weeks
      });
      this.save();
      this.render(false);
    },

    autoApply() {
      // events & scenes with effects apply once when first shown
      const cur = this.currentStep();
      if (!cur || this.game.answered) return;
      if (cur.step.type !== "decision") {
        const applied = this.applyEffects(cur.step.effects, cur.step.flags);
        this.game.answered = { applied, auto: true };
        this.save();
      }
    },

    // ---------- rendering ----------
    start() {
      const saved = store.get("pyme-deal-sim-lang");
      if (saved === "en" || saved === "es") this.lang = saved;
      else if ((navigator.language || "").slice(0, 2) !== "es") this.lang = "en";
      document.querySelectorAll(".lang-toggle button").forEach(b =>
        b.addEventListener("click", () => this.setLang(b.dataset.lang)));
      document.getElementById("btn-glossary").addEventListener("click", () => this.openGlossary());
      document.getElementById("glossary-close").addEventListener("click", () => this.closeGlossary());
      document.getElementById("glossary-modal").addEventListener("click", e => { if (e.target.id === "glossary-modal") this.closeGlossary(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") this.closeGlossary(); });
      // two-click confirm (window.confirm is blocked in sandboxed frames)
      const rb = document.getElementById("btn-restart");
      rb.addEventListener("click", () => {
        if (this.game && !this.game.done && !rb.dataset.armed) {
          rb.dataset.armed = "1"; rb.textContent = this.ui("confirmRestart"); rb.classList.add("armed");
          clearTimeout(this._rbT); this._rbT = setTimeout(() => { delete rb.dataset.armed; rb.classList.remove("armed"); rb.textContent = this.ui("restart"); }, 3500);
          return;
        }
        delete rb.dataset.armed; rb.classList.remove("armed");
        store.del(STORAGE_KEY); this.game = null; this.pendingResume = false; this.render(true);
      });
      const g = store.get(STORAGE_KEY);
      if (g && this.roles.find(r => r.id === g.roleId)) { this.game = g; this.pendingResume = !g.done; }
      this.render(true);
    },

    setLang(l) {
      this.lang = l;
      store.set("pyme-deal-sim-lang", l);
      this.render(false);
      if (!document.getElementById("glossary-modal").hidden) this.openGlossary();
    },

    chrome() {
      document.documentElement.lang = this.lang;
      document.querySelectorAll(".lang-toggle button").forEach(b => b.classList.toggle("active", b.dataset.lang === this.lang));
      document.getElementById("btn-glossary").textContent = this.ui("glossary");
      if (!document.getElementById("btn-restart").dataset.armed) document.getElementById("btn-restart").textContent = this.ui("restart");
      document.getElementById("btn-restart").hidden = !this.game;
      const cfg = window.DEAL_SIM_CONFIG || {};
      document.getElementById("footer").innerHTML =
        `<span>${this.esc(this.ui("footer"))}</span>` +
        (cfg.REPO_URL && cfg.REPO_URL !== "https://github.com/" ? ` · <a href="${this.esc(cfg.REPO_URL)}" target="_blank" rel="noopener">${this.esc(this.ui("github"))}</a>` : "") +
        ` · v${this.esc(cfg.VERSION || "")}`;
    },

    render(scrollTop) {
      this.chrome();
      const app = document.getElementById("app");
      if (!this.game) app.innerHTML = this.renderRoleSelect();
      else if (this.pendingResume) app.innerHTML = this.renderResume();
      else if (this.game.done) app.innerHTML = this.renderEnding();
      else { this.autoApply(); app.innerHTML = this.renderPlay(); }
      this.bind();
      if (scrollTop) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    },

    renderRoleSelect() {
      const cfg = window.DEAL_SIM_CONFIG || {};
      const contribUrl = (cfg.REPO_URL || "") + (cfg.REPO_URL && cfg.REPO_URL !== "https://github.com/" ? "/blob/main/CONTRIBUTING.md" : "");
      const cards = this.roles.map(r => `
        <article class="role-card">
          <div class="role-tag">${this.esc(this.t(r.tag))}</div>
          <h3>${this.esc(this.t(r.title))}</h3>
          <p>${this.esc(this.t(r.blurb))}</p>
          <div class="role-meta"><span>${this.esc(this.ui("difficulty"))}: ${this.esc(this.t(r.difficulty))}</span><span>~${r.minutes} ${this.ui("minutes")}</span></div>
          <button class="primary" data-action="start-role" data-role="${this.esc(r.id)}">${this.esc(this.ui("play"))}</button>
        </article>`).join("");
      const soon = this.placeholders.map(p => `
        <article class="role-card soon">
          <div class="role-tag">${this.esc(this.ui("comingSoon"))}</div>
          <h3>${this.esc(this.t(p.title))}</h3>
          <p>${this.esc(this.t(p.blurb))}</p>
          ${contribUrl && contribUrl.includes("CONTRIBUTING") ? `<a class="contrib" href="${this.esc(contribUrl)}" target="_blank" rel="noopener">${this.esc(this.ui("contribute"))}</a>` : `<span class="contrib">${this.esc(this.ui("contribute"))}</span>`}
        </article>`).join("");
      const intro = this.roles[0] && this.roles[0].cover ? this.t(this.roles[0].cover) : "";
      return `
        <section class="hero">
          <div class="hero-flags"><span class="flag es">ES</span><span class="arrow">→</span><span class="flag us">US</span></div>
          <h1>${this.esc(this.ui("chooseRole"))}</h1>
          <p class="lead">${this.esc(this.ui("chooseRoleSub"))}</p>
          ${intro ? `<div class="hero-intro">${this.md(intro)}</div>` : ""}
        </section>
        <section class="role-grid">${cards}${soon}</section>`;
    },

    renderResume() {
      const r = this.role();
      return `<section class="hero small">
        <h1>${this.esc(this.t(r.title))}</h1>
        <p class="lead">${this.esc(this.ui("resume"))}</p>
        <div class="btn-row">
          <button class="primary" data-action="resume">${this.esc(this.ui("resumeBtn"))}</button>
          <button class="ghost" data-action="new">${this.esc(this.ui("newGame"))}</button>
        </div></section>`;
    },

    renderTimeline() {
      const role = this.role();
      return `<ol class="timeline">${role.phases.map((p, i) => {
        const cls = i < this.game.phase ? "done" : i === this.game.phase ? "current" : "";
        return `<li class="${cls}" title="${this.esc(this.t(p.title))}"><span class="dot">${i + 1}</span><span class="tl-label">${this.esc(this.t(p.short || p.title))}</span></li>`;
      }).join("")}</ol>`;
    },

    renderDashboard() {
      const role = this.role();
      const s = this.game.state;
      const head = role.headline(s, this.lang);
      const bars = role.metrics.filter(m => m.display === "bar").map(m => {
        const v = s[m.key];
        const pct = Math.max(0, Math.min(100, ((v - (m.min || 0)) / ((m.max || 100) - (m.min || 0))) * 100));
        const lvl = pct >= 66 ? "hi" : pct >= 33 ? "mid" : "lo";
        return `<div class="metric">
          <div class="metric-row"><span>${this.esc(this.t(m.label))}</span><span class="mono">${this.esc(this.fmtMetric(m, v))}</span></div>
          <div class="bar"><div class="fill ${lvl}" style="width:${pct}%"></div></div>
          ${m.hint ? `<div class="metric-hint">${this.esc(this.t(m.hint))}</div>` : ""}
        </div>`;
      }).join("");
      const stats = role.metrics.filter(m => m.display === "stat").map(m =>
        `<div class="stat"><span class="stat-label">${this.esc(this.t(m.label))}</span><span class="stat-val mono">${this.esc(this.fmtMetric(m, m.compute ? m.compute(s) : s[m.key]))}</span></div>`).join("");
      return `<aside class="dashboard">
        <h4>${this.esc(this.ui("dashboard"))}</h4>
        <div class="headline">
          <div class="headline-label">${this.esc(head.label)}</div>
          <div class="headline-value mono">${this.esc(head.value)}</div>
          <div class="headline-sub mono">${this.esc(head.sub)}</div>
        </div>
        <div class="stats">${stats}</div>
        ${bars}
        ${this.renderLog()}
      </aside>`;
    },

    renderLog() {
      const role = this.role();
      if (!this.game.log.length) return `<div class="log"><h5>${this.esc(this.ui("log"))}</h5><p class="muted">${this.esc(this.ui("noLog"))}</p></div>`;
      const items = this.game.log.slice().reverse().slice(0, 8).map(l => {
        const st = this.findStep(l.stepId);
        if (!st) return "";
        return `<li><span class="mono muted">${this.esc(this.ui("week"))} ${l.weeks}</span> ${this.esc(this.t(st.options[l.optIdx].label))}</li>`;
      }).join("");
      return `<div class="log"><h5>${this.esc(this.ui("log"))}</h5><ul>${items}</ul></div>`;
    },

    findStep(id) {
      for (const p of this.role().phases) for (const s of p.steps) if (s.id === id) return s;
      return null;
    },

    renderSpeaker(id) {
      const role = this.role();
      const c = role.cast && role.cast[id];
      if (!c) return "";
      return `<div class="speaker">
        <span class="avatar" style="background:${this.esc(c.color)}">${this.esc(c.initials)}</span>
        <span><strong>${this.esc(c.name)}</strong><br><span class="muted">${this.esc(this.t(c.title))}</span></span>
      </div>`;
    },

    effectChips(applied) {
      const role = this.role();
      return (applied || []).map(a => {
        const m = role.metrics.find(mm => mm.key === a.key);
        if (!m || m.hidden) return "";
        const good = (m.good || 1) * a.delta > 0;
        const sign = a.delta > 0 ? "+" : "−";
        const abs = Math.abs(a.delta);
        const val = m.format === "money" ? this.money(abs).replace(/^€/, "€") : m.format === "x" ? this.num(abs, 1) + "x" : this.num(abs, m.decimals || 0);
        return `<span class="chip ${good ? "good" : "bad"}">${sign}${this.esc(val)} ${this.esc(this.t(m.short || m.label))}</span>`;
      }).join("");
    },

    renderPlay() {
      const cur = this.currentStep();
      if (!cur) { this.game.done = true; return this.renderEnding(); }
      const { phase, step } = cur;
      const s = this.game.state;
      const ans = this.game.answered;
      let body = "";

      if (step.type === "decision") {
        const opts = step.options.map((o, i) => {
          const chosen = ans && ans.optIdx === i;
          const dim = ans && !chosen;
          return `<button class="option ${chosen ? "chosen" : ""} ${dim ? "dim" : ""}" data-action="choose" data-idx="${i}" ${ans ? "disabled" : ""}>
            <span class="opt-key">${String.fromCharCode(65 + i)}</span>
            <span class="opt-text"><strong>${this.esc(this.t(o.label))}</strong>${o.desc ? `<span class="opt-desc">${this.esc(this.t(o.desc))}</span>` : ""}</span>
          </button>`;
        }).join("");
        const fb = ans ? `<div class="feedback">
            <div class="chips">${this.effectChips(ans.applied)}</div>
            <h5>${this.esc(this.ui("why"))}</h5>
            ${this.md(this.t(step.options[ans.optIdx].feedback))}
            <button class="primary" data-action="continue">${this.esc(this.ui("continue"))} →</button>
          </div>` : "";
        body = `
          ${this.renderSpeaker(step.speaker)}
          <div class="narrative">${this.md(this.t(step.text))}</div>
          <h4 class="decide">${this.esc(this.t(step.question) || this.ui("decide"))}</h4>
          <div class="options">${opts}</div>
          ${fb}`;
      } else if (step.type === "offers") {
        const offers = step.compute(s, this.lang);
        body = `
          ${this.renderSpeaker(step.speaker)}
          <div class="narrative">${this.md(this.t(step.text))}</div>
          <h4 class="decide">${this.esc(this.t(step.tableTitle) || this.ui("offersTitle"))}</h4>
          <div class="offers">${offers.map(o => `
            <div class="offer-card ${o.highlight ? "hl" : ""} ${o.out ? "out" : ""}">
              <div class="offer-head"><span class="flag ${this.esc(o.flag || "")}">${this.esc(o.flagLabel || "")}</span><strong>${this.esc(o.name)}</strong></div>
              <div class="offer-type muted">${this.esc(o.type)}</div>
              <div class="offer-val mono">${this.esc(o.value)}</div>
              <div class="offer-notes">${this.esc(o.notes)}</div>
            </div>`).join("")}</div>
          ${ans && ans.applied.length ? `<div class="chips">${this.effectChips(ans.applied)}</div>` : ""}
          <button class="primary" data-action="continue">${this.esc(this.ui("continue"))} →</button>`;
      } else {
        // scene or event
        body = `
          ${step.type === "event" ? `<div class="event-badge">${this.esc(this.t(step.badge) || "⚡")}</div>` : ""}
          ${this.renderSpeaker(step.speaker)}
          ${step.title ? `<h3 class="step-title">${this.esc(this.t(step.title))}</h3>` : ""}
          <div class="narrative">${this.md(this.t(step.text))}</div>
          ${ans && ans.applied.length ? `<div class="chips">${this.effectChips(ans.applied)}</div>` : ""}
          <button class="primary" data-action="continue">${this.esc(this.t(step.cta) || this.ui("continue"))} →</button>`;
      }

      return `
        ${this.renderTimeline()}
        <div class="layout">
          <main class="stage">
            <div class="phase-head">
              <span class="phase-num">${this.esc(this.ui("phase"))} ${this.game.phase + 1}/${this.role().phases.length} · ${this.esc(this.ui("week"))} ${s.weeks}</span>
              <h2>${this.esc(this.t(phase.title))}</h2>
              ${phase.subtitle ? `<p class="muted">${this.esc(this.t(phase.subtitle))}</p>` : ""}
            </div>
            <section class="card step step-${step.type}">${body}</section>
          </main>
          ${this.renderDashboard()}
        </div>`;
    },

    renderEnding() {
      const role = this.role();
      const s = this.game.state;
      const end = role.ending(s, this.lang);
      const review = this.game.log.map(l => {
        const st = this.findStep(l.stepId);
        if (!st) return "";
        const o = st.options[l.optIdx];
        return `<li class="${o.grade || ""}"><span class="mono muted">${this.esc(this.ui("week"))} ${l.weeks}</span>
          <strong>${this.esc(this.t(st.short || st.question))}</strong> → ${this.esc(this.t(o.label))}
          ${o.grade ? `<span class="grade-pill ${o.grade}">${o.grade === "best" ? "✓" : o.grade === "ok" ? "~" : "✗"}</span>` : ""}</li>`;
      }).join("");
      return `
        <section class="ending">
          <div class="ending-grade">${this.esc(end.grade)}</div>
          <h1>${this.esc(end.title)}</h1>
          <div class="narrative">${this.md(end.summary)}</div>
          <div class="ending-score"><span>${this.esc(this.ui("score"))}</span><strong class="mono">${end.score}/100</strong></div>
          <div class="breakdown">
            ${end.breakdown.map(b => `<div class="bd-row ${b.strong ? "strong" : ""} ${b.sub ? "sub" : ""}"><span>${this.esc(b.label)}</span><span class="mono">${this.esc(b.value)}</span></div>`).join("")}
          </div>
          <h3>${this.esc(this.ui("lessons"))}</h3>
          <ul class="lessons">${end.lessons.map(l => `<li>${this.md(l)}</li>`).join("")}</ul>
          <h3>${this.esc(this.ui("review"))}</h3>
          <ul class="review">${review}</ul>
          <div class="btn-row">
            <button class="primary" data-action="new">${this.esc(this.ui("playAgain"))}</button>
          </div>
        </section>`;
    },

    openGlossary() {
      const m = document.getElementById("glossary-modal");
      document.getElementById("glossary-title").textContent = this.ui("glossary");
      const items = this.glossary.slice().sort((a, b) => this.t(a.term).localeCompare(this.t(b.term)));
      document.getElementById("glossary-body").innerHTML = `<dl class="glossary">${items.map(g =>
        `<dt>${this.esc(this.t(g.term))}</dt><dd>${this.md(this.t(g.def))}</dd>`).join("")}</dl>`;
      m.hidden = false;
    },
    closeGlossary() { document.getElementById("glossary-modal").hidden = true; },

    bind() {
      document.querySelectorAll("[data-action]").forEach(el => {
        el.addEventListener("click", () => {
          const a = el.dataset.action;
          if (a === "start-role") { this.newGame(this.roles.find(r => r.id === el.dataset.role)); this.render(true); }
          else if (a === "choose") this.choose(Number(el.dataset.idx));
          else if (a === "continue") this.advance();
          else if (a === "resume") { this.pendingResume = false; this.render(true); }
          else if (a === "new") { const r = this.role() || this.roles[0]; this.pendingResume = false; this.newGame(r); this.render(true); }
        });
      });
      const fb = document.querySelector(".feedback");
      if (fb && fb.scrollIntoView) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  window.DealSim = DealSim;
})();
