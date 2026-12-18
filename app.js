(() => {
  "use strict";

  const catalog = window.PATTERN_CATALOG;
  const state = {
    group:"Grupo 1",
    patternId:catalog[0].id,
    exampleIndex:0,
    audio:null,
    audioUrl:null,
    feedbackText:"",
    isLoadingAudio:false,
    provider:"bundled"
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    }[char]));
  }

  function loadSavedPrompt() {
    try {
      return JSON.parse(localStorage.getItem("studyPromptLab")) || null;
    } catch (_) {
      return null;
    }
  }

  function savePrompt(prompt) {
    const pattern = getPattern();
    localStorage.setItem("studyPromptLab", JSON.stringify({
      patternId:pattern.id,
      patternName:pattern.name,
      prompt,
      savedAt:new Date().toISOString()
    }));
  }

  function getPattern() {
    return catalog.find(pattern => pattern.id === state.patternId) || catalog[0];
  }

  function uniqueGroups() {
    return [...new Set(catalog.map(pattern => pattern.group))];
  }

  function renderSelects() {
    const groupSelect = document.getElementById("groupSelect");
    groupSelect.innerHTML = uniqueGroups().map(group =>
      `<option value="${escapeHTML(group)}">${escapeHTML(group)}</option>`
    ).join("");
    groupSelect.value = state.group;
    renderPatternSelect();
  }

  function renderPatternSelect() {
    const patternSelect = document.getElementById("patternSelect");
    const patterns = catalog.filter(pattern => pattern.group === state.group);
    patternSelect.innerHTML = patterns.map(pattern =>
      `<option value="${pattern.id}">${escapeHTML(pattern.spanish)} · ${escapeHTML(pattern.name)}</option>`
    ).join("");
    state.patternId = patterns[0].id;
    state.exampleIndex = 0;
    patternSelect.value = state.patternId;
    renderLesson();
  }

  function stopSpeech() {
    if (state.audio) {
      state.audio.pause();
      state.audio.currentTime = 0;
      state.audio = null;
    }
    if (state.audioUrl) {
      URL.revokeObjectURL(state.audioUrl);
      state.audioUrl = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.isLoadingAudio = false;
  }

  function speakFallback(text) {
    if (!("speechSynthesis" in window)) {
      showToast("La reproducción de voz no está disponible en este navegador.");
      return;
    }
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    window.speechSynthesis.speak(utterance);
    showToast("Usando voz local del navegador.");
  }

  async function speakBundled(kind) {
    const pattern = getPattern();
    const path = `voices/${pattern.id}-${kind}.mp3`;
    stopSpeech();
    state.isLoadingAudio = true;
    try {
      state.audio = new Audio(`${path}?v=elevenlabs`);
      state.audio.addEventListener("ended", () => { state.audio = null; state.isLoadingAudio = false; });
      state.audio.addEventListener("error", () => {
        state.isLoadingAudio = false;
        const example = pattern.examples[state.exampleIndex];
        speakFallback(kind.includes("filled") ? example.filledExample : pattern.formula.join(". "));
      });
      await state.audio.play();
      showToast("Reproduciendo voz integrada.");
    } catch (_) {
      state.isLoadingAudio = false;
      const example = pattern.examples[state.exampleIndex];
      speakFallback(kind.includes("filled") ? example.filledExample : example.formula);
    }
  }

  function speakFeedback(level) {
    stopSpeech();
    state.audio = new Audio(`voices/feedback-${level}.mp3?v=elevenlabs`);
    state.audio.play().catch(() => speakFallback(state.feedbackText));
  }

  async function speakText(text, bundledKind = null) {
    if (state.provider === "browser") {
      speakFallback(text);
    } else if (bundledKind) {
      await speakBundled(bundledKind);
    } else {
      speakFallback(text);
    }
  }

  function renderLesson() {
    const pattern = getPattern();
    state.exampleIndex = Math.min(state.exampleIndex, pattern.examples.length - 1);
    const activeExample = pattern.examples[state.exampleIndex];
    document.getElementById("patternLesson").innerHTML = `
      <h3 class="pattern-title">${escapeHTML(pattern.name)}</h3>
      <p class="pattern-subtitle">${escapeHTML(pattern.spanish)} · ${escapeHTML(pattern.groupName)}</p>
      <div class="analogy">${escapeHTML(pattern.analogy)}</div>
      <p class="formula-title">Fórmula esencial</p>
      <ul class="formula">${pattern.formula.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      <div class="voice-controls">
        <button type="button" class="secondary-button" data-listen="formula-essential">Escuchar fórmula</button>
      </div>
      <p class="formula-title">Ejemplos para usar</p>
      <div class="example-tabs" role="tablist" aria-label="Ejemplos del patrón">
        ${pattern.examples.map((example,index) => `<button type="button" class="example-tab ${index === state.exampleIndex ? "active" : ""}" role="tab" aria-selected="${index === state.exampleIndex}" data-example-index="${index}">${escapeHTML(example.title)}</button>`).join("")}
      </div>
      <div class="example-card">
        <p class="example-context">${escapeHTML(activeExample.context)}</p>
        <div class="dual-example">
          <div class="example-block formula-block">
            <strong>Fórmula</strong>
            <p>${escapeHTML(activeExample.formula)}</p>
          </div>
          <div class="example-block filled-block">
            <strong>Ejemplo concreto (lleno)</strong>
            <p>${escapeHTML(activeExample.filledExample)}</p>
            <button type="button" class="listen-example-button" data-listen="example" aria-label="Escuchar el ejemplo concreto">
              🔊 Escuchar ejemplo concreto
            </button>
          </div>
        </div>
        <div class="example-actions">
          <button type="button" class="secondary-button" data-load-mode="formula">Cargar fórmula</button>
          <button type="button" class="primary-button small-button" data-load-mode="filled">Probar ejemplo lleno</button>
        </div>
        <div class="voice-controls">
          <button type="button" class="secondary-button" data-listen="stop">Detener</button>
        </div>
      </div>
      <p class="risk-title">¿Cuándo puede fallar?</p>
      <div class="risk risk-example">
        <p><strong>Prompt que puede fallar:</strong></p>
        <blockquote>${escapeHTML(pattern.risk.badPrompt)}</blockquote>
        <p><strong>La parte problemática:</strong> <mark>${escapeHTML(pattern.risk.problemPart)}</mark></p>
        <p><strong>Qué podría responder:</strong> ${escapeHTML(pattern.risk.couldHappen)}</p>
        <p><strong>Por qué falla:</strong> ${escapeHTML(pattern.risk.why)}</p>
        <p><strong>Prueba esta versión:</strong></p>
        <blockquote class="risk-better-prompt">${escapeHTML(pattern.risk.betterPrompt)}</blockquote>
        <p><strong>Qué comprobar:</strong> ${escapeHTML(pattern.risk.check)}</p>
      </div>
    `;
  }

  function useActiveExample(mode = "filled") {
    const pattern = getPattern();
    const example = pattern.examples[state.exampleIndex];
    const editor = document.getElementById("promptEditor");
    editor.value = mode === "formula" ? example.formula : (example.plainPrompt || example.filledExample);
    editor.focus();
    const firstPlaceholder = editor.value.search(/\[[^\]]+\]/);
    if (firstPlaceholder >= 0) {
      const match = editor.value.slice(firstPlaceholder).match(/\[[^\]]+\]/);
      if (match) editor.setSelectionRange(firstPlaceholder, firstPlaceholder + match[0].length);
    }
    document.getElementById("feedback").innerHTML = "";
    showToast("Plantilla cargada");
  }

  function evaluatePrompt(text) {
    const pattern = getPattern();
    if (!text.trim()) {
      return {
        score:0,
        pieces:pattern.rubric.map(item => ({label:item.label,present:false,tip:item.tip}))
      };
    }
    let score = 0;
    const normalized = text.toLowerCase();
    const pieces = pattern.rubric.map(item => {
      const present = item.signals.some(signal => normalized.includes(signal.toLowerCase()));
      if (present) score += item.weight;
      return {label:item.label,present,weight:item.weight,tip:item.tip};
    });
    return {score,pieces};
  }

  function showFeedback(result) {
    state.lastScore = result.score;
    const firstMissing = result.pieces.find(piece => !piece.present);
    const status = result.score >= 80
      ? "Incluye las piezas clave"
      : result.score >= 50
        ? "Va por buen camino"
        : "Necesita una pieza central";
    document.getElementById("feedback").innerHTML = `
      <div class="feedback-card">
        <div class="score-line">
          <span class="score">${result.score}%</span>
          <span class="score-status">${status}</span>
        </div>
        <ul class="pieces">
          ${result.pieces.map(piece => `
            <li><span>${escapeHTML(piece.label)}</span><b class="${piece.present ? "present" : "missing"}">${piece.present ? "Detectada" : "Falta"}</b></li>
          `).join("")}
        </ul>
        ${firstMissing ? `<p class="tip"><strong>Consejo:</strong> ${escapeHTML(firstMissing.tip)}</p>` : `<p class="tip"><strong>Consejo:</strong> Tu prompt ya contiene la estructura central. Puedes hacer un ejemplo más concreto.</p>`}
      </div>
    `;
    const presentCount = result.pieces.filter(piece => piece.present).length;
    state.feedbackText = `Tu puntuación es ${result.score} por ciento. ${status}. Se detectaron ${presentCount} de ${result.pieces.length} piezas.${firstMissing ? " Consejo: " + firstMissing.tip : " Tu prompt ya contiene la estructura central."}`;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("studyPromptTheme", theme);
    document.getElementById("themeToggle").textContent = theme === "dark" ? "☀" : "☾";
  }

  function downloadPrompt() {
    const text = document.getElementById("promptEditor").value.trim();
    if (!text) {
      showToast("Escribe o carga un ejemplo primero");
      return;
    }
    savePrompt(text);
    const pattern = getPattern();
    const content = `# Mi prompt · ${pattern.name}\n\n**Grupo:** ${pattern.group}\n**Patrón:** ${pattern.spanish} (${pattern.name})\n\n## Prompt\n\n${text}\n`;
    const blob = new Blob([content], {type:"text/markdown;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mi_prompt.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function restoreSavedState() {
    const saved = loadSavedPrompt();
    if (!saved) return;
    const pattern = catalog.find(item => item.id === saved.patternId);
    if (pattern) {
      state.group = pattern.group;
      state.patternId = pattern.id;
      state.exampleIndex = 0;
      document.getElementById("groupSelect").value = state.group;
      renderPatternSelect();
      document.getElementById("patternSelect").value = pattern.id;
      renderLesson();
      document.getElementById("promptEditor").value = saved.prompt || "";
    }
  }

  function init() {
    setTheme(localStorage.getItem("studyPromptTheme") || "light");
    state.provider = "bundled";
    renderSelects();

    document.getElementById("groupSelect").addEventListener("change", event => {
      state.group = event.target.value;
      renderPatternSelect();
      document.getElementById("feedback").innerHTML = "";
    });
    document.getElementById("patternSelect").addEventListener("change", event => {
      state.patternId = event.target.value;
      state.exampleIndex = 0;
      renderLesson();
      document.getElementById("feedback").innerHTML = "";
    });
    document.getElementById("patternLesson").addEventListener("click", event => {
      const tab = event.target.closest("[data-example-index]");
      if (tab) {
        state.exampleIndex = Number(tab.dataset.exampleIndex);
        renderLesson();
      }
      const loader = event.target.closest("[data-load-mode]");
      if (loader) useActiveExample(loader.dataset.loadMode);
      const listener = event.target.closest("[data-listen]");
      if (listener) {
        if (listener.dataset.listen === "stop") {
          stopSpeech();
          showToast("Audio detenido.");
        } else {
          const kind = listener.dataset.listen === "example"
            ? `example-${state.exampleIndex}-filled`
            : "formula-essential";
          const pattern = getPattern();
          const example = pattern.examples[state.exampleIndex];
          const text = listener.dataset.listen === "example"
            ? example.filledExample
            : pattern.formula.join(". ");
          speakText(text, kind);
        }
      }
    });
    document.getElementById("loadExample").addEventListener("click", () => {
      useActiveExample("filled");
    });
    document.getElementById("evaluatePrompt").addEventListener("click", () => {
      const text = document.getElementById("promptEditor").value;
      const result = evaluatePrompt(text);
      showFeedback(result);
      if (text.trim()) savePrompt(text);
    });
    document.getElementById("downloadKit").addEventListener("click", downloadPrompt);
    document.getElementById("listenFeedback").addEventListener("click", () => {
      if (!state.feedbackText) {
        showToast("Primero evalúa tu prompt.");
        return;
      }
      const level = state.lastScore >= 80 ? "high" : state.lastScore >= 50 ? "partial" : "low";
      if (state.provider === "bundled") speakFeedback(level);
      else speakText(state.feedbackText);
    });
    document.getElementById("stopAudio").addEventListener("click", () => {
      stopSpeech();
      showToast("Audio detenido.");
    });
    document.getElementById("themeToggle").addEventListener("click", () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
    restoreSavedState();
  }

  init();
})();
