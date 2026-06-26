/* =========================================================================
   STUDY-MODE.JS — Defense Prep Mode controller.
   Builds a slide-out drawer (reusing the chart-panel visual language) that
   shows study content for whichever slide is currently active, plus a
   global "Bank Soal" tab across all 41 slides.
   Depends on: assets/js/study-data.js (STUDY_DATA), and a `slidechange`
   CustomEvent dispatched by main.js whenever the active slide changes.
   ========================================================================= */

(function () {
  "use strict";

  const LS_KEYS = {
    understood: "ta_study_understood",   // Set of slide indices marked understood
    practiced: "ta_study_practiced",     // Set of "slideIdx:questionIdx" practiced
    panelOpen: "ta_study_panel_open",
    activeTab: "ta_study_active_tab"
  };

  function loadSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
    catch (e) { return new Set(); }
  }
  function saveSet(key, set) {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  }

  const understoodSet = loadSet(LS_KEYS.understood);
  const practicedSet = loadSet(LS_KEYS.practiced);

  const TOTAL_SLIDES = (window.STUDY_DATA || []).length;

  /* ---------------- DOM scaffolding (built once, injected into body) ---------------- */

  const root = document.createElement("div");
  root.id = "studyPanelOverlay";
  root.className = "study-panel-overlay";
  root.innerHTML = [
    '<div class="study-panel" id="studyPanel">',
    '  <div class="study-panel-head">',
    '    <div class="study-panel-tabs">',
    '      <button class="study-tab active" data-tab="slide">📖 Slide Ini</button>',
    '      <button class="study-tab" data-tab="bank">🗂️ Bank Soal</button>',
    '    </div>',
    '    <div class="study-panel-head-right">',
    '      <span class="study-progress-chip" id="studyProgressChip">0/0 dikuasai</span>',
    '      <button class="study-panel-close" id="studyPanelClose">✕ Tutup</button>',
    '    </div>',
    '  </div>',
    '  <div class="study-panel-body" id="studyPanelBody"></div>',
    '</div>'
  ].join("");
  document.body.appendChild(root);

  const panelOverlay = root;
  const panelBody = document.getElementById("studyPanelBody");
  const progressChip = document.getElementById("studyProgressChip");
  let activeTab = localStorage.getItem(LS_KEYS.activeTab) || "slide";

  root.querySelectorAll(".study-tab").forEach(btn => {
    btn.addEventListener("click", () => setTab(btn.dataset.tab));
  });
  document.getElementById("studyPanelClose").addEventListener("click", closeStudyPanel);

  function setTab(tab) {
    activeTab = tab;
    localStorage.setItem(LS_KEYS.activeTab, tab);
    root.querySelectorAll(".study-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    render();
  }

  /* ---------------- Open / close ---------------- */

  function openStudyPanel() {
    panelOverlay.classList.add("show");
    localStorage.setItem(LS_KEYS.panelOpen, "1");
    if (window.SFX) window.SFX.open();
    render();
  }
  function closeStudyPanel() {
    panelOverlay.classList.remove("show");
    localStorage.setItem(LS_KEYS.panelOpen, "0");
    if (window.SFX) window.SFX.close();
  }
  function toggleStudyPanel() {
    if (panelOverlay.classList.contains("show")) closeStudyPanel();
    else openStudyPanel();
  }
  window.toggleStudyPanel = toggleStudyPanel;

  const triggerBtn = document.getElementById("btnStudyMode");
  if (triggerBtn) {
    triggerBtn.addEventListener("click", () => {
      if (window.SFX) window.SFX.click();
      toggleStudyPanel();
    });
  }

  /* ---------------- Helpers ---------------- */

  function currentSlideIndex() {
    const activeEl = document.querySelector(".slide.active");
    if (!activeEl) return 0;
    const idx = parseInt(activeEl.dataset.index, 10);
    return isNaN(idx) ? 0 : idx;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function updateProgressChip() {
    progressChip.textContent = understoodSet.size + "/" + TOTAL_SLIDES + " dikuasai";
  }

  const DIFFICULTY_LABEL = { Easy: "Mudah", Medium: "Sedang", Hard: "Sulit" };

  /* ---------------- Render: "Slide Ini" tab ---------------- */

  function renderSlideTab() {
    const idx = currentSlideIndex();
    const data = (window.STUDY_DATA || [])[idx];
    if (!data) {
      panelBody.innerHTML = '<p class="study-empty">Belum ada konten Study Mode untuk slide ini.</p>';
      return;
    }
    const isUnderstood = understoodSet.has(idx);

    const analogyBlock = data.analogy ? (
      '<details class="study-card analogy-box" open>' +
      '<summary>💡 Analogi Sederhana</summary>' +
      '<p>' + escapeHtml(data.analogy) + '</p>' +
      '</details>'
    ) : "";

    const questionsHtml = data.questions.map((q, qi) => questionCardHtml(q, idx, qi)).join("");

    const selfCheckHtml = (data.selfCheck || []).map((s, si) => {
      const ckKey = idx + ":selfcheck:" + si;
      const checked = practicedSet.has(ckKey) ? "checked" : "";
      return '<label class="self-check-item"><input type="checkbox" class="self-check-box" data-key="' + ckKey + '" ' + checked + '> ' + escapeHtml(s) + '</label>';
    }).join("");

    panelBody.innerHTML =
      '<div class="study-slide-header">' +
      '  <span class="study-slide-num">Slide ' + (idx + 1) + ' / ' + TOTAL_SLIDES + '</span>' +
      '  <span class="study-slide-section">' + escapeHtml(data.section) + '</span>' +
      '</div>' +
      '<h3 class="study-slide-title">' + escapeHtml(data.slideTitle) + '</h3>' +

      '<div class="study-card understanding-box">' +
      '  <div class="study-card-label">🧠 Slide Understanding</div>' +
      '  <p>' + escapeHtml(data.understanding) + '</p>' +
      '</div>' +

      '<div class="study-card why-box">' +
      '  <div class="study-card-label">🎯 Why This Slide Matters</div>' +
      '  <p>' + escapeHtml(data.whyItMatters) + '</p>' +
      '</div>' +

      analogyBlock +

      '<details class="study-card script-box">' +
      '  <summary>🎤 Presentation Script <button class="copy-script-btn" id="copyScriptBtn" title="Salin naskah">⧉ Salin</button></summary>' +
      '  <p id="scriptText">' + escapeHtml(data.presentationScript) + '</p>' +
      '</details>' +

      '<div class="study-card keypoints-box">' +
      '  <div class="study-card-label">📌 Key Points to Remember</div>' +
      '  <ul>' + data.keyPoints.map(k => '<li>' + escapeHtml(k) + '</li>').join("") + '</ul>' +
      '</div>' +

      '<div class="study-card-label questions-label">❓ Possible Examiner Questions</div>' +
      '<div class="question-list">' + questionsHtml + '</div>' +

      '<div class="study-card selfcheck-box">' +
      '  <div class="study-card-label">✅ Mini Self-Check</div>' +
      selfCheckHtml +
      '</div>' +

      '<button class="mark-understood-btn ' + (isUnderstood ? "is-marked" : "") + '" id="markUnderstoodBtn">' +
      (isUnderstood ? "✓ Slide Ini Sudah Dikuasai" : "Tandai Slide Ini Sudah Dikuasai") +
      '</button>';

    // wire interactions
    const copyBtn = document.getElementById("copyScriptBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        navigator.clipboard?.writeText(data.presentationScript).then(() => {
          copyBtn.textContent = "✓ Tersalin";
          setTimeout(() => { copyBtn.innerHTML = "⧉ Salin"; }, 1500);
        }).catch(() => {});
      });
    }
    panelBody.querySelectorAll(".self-check-box").forEach(box => {
      box.addEventListener("change", () => {
        const key = box.dataset.key;
        if (box.checked) practicedSet.add(key); else practicedSet.delete(key);
        saveSet(LS_KEYS.practiced, practicedSet);
      });
    });
    document.getElementById("markUnderstoodBtn").addEventListener("click", function () {
      if (understoodSet.has(idx)) understoodSet.delete(idx);
      else understoodSet.add(idx);
      saveSet(LS_KEYS.understood, understoodSet);
      updateProgressChip();
      renderSlideTab();
    });
    wireQuestionCards();
  }

  function questionCardHtml(q, slideIdx, qIdx) {
    const practicedKey = slideIdx + ":" + qIdx;
    const isPracticed = practicedSet.has(practicedKey);
    const diffClass = "diff-" + q.difficulty.toLowerCase();
    return (
      '<div class="question-card ' + diffClass + '" data-slide="' + slideIdx + '" data-q="' + qIdx + '">' +
      '  <div class="question-card-top">' +
      '    <span class="difficulty-badge ' + diffClass + '">' + DIFFICULTY_LABEL[q.difficulty] + '</span>' +
      '    <label class="practiced-toggle"><input type="checkbox" class="practiced-box" data-key="' + practicedKey + '" ' + (isPracticed ? "checked" : "") + '> sudah dilatih</label>' +
      '  </div>' +
      '  <p class="question-text">' + escapeHtml(q.question) + '</p>' +
      '  <button class="reveal-answer-btn">Tampilkan Jawaban ▾</button>' +
      '  <div class="answer-block" hidden>' +
      '    <p class="answer-row"><b>Maksud penguji:</b> ' + escapeHtml(q.examinerIntent) + '</p>' +
      '    <p class="answer-row"><b>Jawaban yang disarankan:</b> ' + escapeHtml(q.suggestedAnswer) + '</p>' +
      '    <p class="answer-row mistake"><b>Kesalahan umum:</b> ' + escapeHtml(q.commonMistake) + '</p>' +
      '  </div>' +
      '</div>'
    );
  }

  function wireQuestionCards() {
    panelBody.querySelectorAll(".reveal-answer-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const block = btn.nextElementSibling;
        const hidden = block.hasAttribute("hidden");
        if (hidden) { block.removeAttribute("hidden"); btn.textContent = "Sembunyikan Jawaban ▴"; }
        else { block.setAttribute("hidden", ""); btn.textContent = "Tampilkan Jawaban ▾"; }
      });
    });
    panelBody.querySelectorAll(".practiced-box").forEach(box => {
      box.addEventListener("change", () => {
        const key = box.dataset.key;
        if (box.checked) practicedSet.add(key); else practicedSet.delete(key);
        saveSet(LS_KEYS.practiced, practicedSet);
      });
    });
  }

  /* ---------------- Render: "Bank Soal" tab ---------------- */

  const bankState = { search: "", difficulty: "ALL", practiceMode: false };

  function allQuestionsFlat() {
    const out = [];
    (window.STUDY_DATA || []).forEach((slide, si) => {
      slide.questions.forEach((q, qi) => out.push({ q, si, qi, slideTitle: slide.slideTitle, section: slide.section }));
    });
    return out;
  }

  function renderBankTab() {
    const all = allQuestionsFlat();
    const filtered = all.filter(item => {
      if (bankState.difficulty !== "ALL" && item.q.difficulty !== bankState.difficulty) return false;
      if (bankState.search) {
        const hay = (item.q.question + " " + item.slideTitle).toLowerCase();
        if (!hay.includes(bankState.search.toLowerCase())) return false;
      }
      return true;
    });

    panelBody.innerHTML =
      '<div class="bank-toolbar">' +
      '  <input type="text" id="bankSearch" class="bank-search" placeholder="🔎 Cari soal (kata kunci)..." value="' + escapeHtml(bankState.search) + '">' +
      '  <div class="bank-filters">' +
      ['ALL', 'Easy', 'Medium', 'Hard'].map(d =>
        '<button class="bank-filter-btn ' + (bankState.difficulty === d ? "active" : "") + '" data-diff="' + d + '">' +
        (d === "ALL" ? "Semua" : DIFFICULTY_LABEL[d]) + '</button>'
      ).join("") +
      '  </div>' +
      '  <div class="bank-actions">' +
      '    <button class="bank-action-btn" id="randomQuestionBtn">🎲 Random Defense Question</button>' +
      '    <label class="practice-mode-toggle"><input type="checkbox" id="practiceModeToggle" ' + (bankState.practiceMode ? "checked" : "") + '> Practice Mode (sembunyikan jawaban)</label>' +
      '  </div>' +
      '</div>' +
      '<p class="bank-count">' + filtered.length + ' dari ' + all.length + ' soal ditemukan</p>' +
      '<div class="question-list bank-list">' +
      filtered.map(item => bankQuestionCardHtml(item)).join("") +
      '</div>';

    document.getElementById("bankSearch").addEventListener("input", (e) => {
      bankState.search = e.target.value;
      renderBankTab();
    });
    root.querySelectorAll(".bank-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => { bankState.difficulty = btn.dataset.diff; renderBankTab(); });
    });
    document.getElementById("practiceModeToggle").addEventListener("change", (e) => {
      bankState.practiceMode = e.target.checked;
      renderBankTab();
    });
    document.getElementById("randomQuestionBtn").addEventListener("click", openRandomQuestionModal);
    wireBankQuestionCards();
  }

  function bankQuestionCardHtml(item) {
    const practicedKey = item.si + ":" + item.qi;
    const isPracticed = practicedSet.has(practicedKey);
    const diffClass = "diff-" + item.q.difficulty.toLowerCase();
    return (
      '<div class="question-card ' + diffClass + '" data-slide="' + item.si + '" data-q="' + item.qi + '">' +
      '  <div class="question-card-top">' +
      '    <span class="difficulty-badge ' + diffClass + '">' + DIFFICULTY_LABEL[item.q.difficulty] + '</span>' +
      '    <span class="question-source" data-jump="' + item.si + '" title="Lompat ke slide ini">📍 ' + escapeHtml(item.slideTitle) + '</span>' +
      '    <label class="practiced-toggle"><input type="checkbox" class="practiced-box" data-key="' + practicedKey + '" ' + (isPracticed ? "checked" : "") + '> sudah dilatih</label>' +
      '  </div>' +
      '  <p class="question-text">' + escapeHtml(item.q.question) + '</p>' +
      (bankState.practiceMode
        ? '<button class="reveal-answer-btn">Tampilkan Jawaban ▾</button><div class="answer-block" hidden>' + answerRowsHtml(item.q) + '</div>'
        : '<div class="answer-block">' + answerRowsHtml(item.q) + '</div>') +
      '</div>'
    );
  }

  function answerRowsHtml(q) {
    return (
      '<p class="answer-row"><b>Maksud penguji:</b> ' + escapeHtml(q.examinerIntent) + '</p>' +
      '<p class="answer-row"><b>Jawaban yang disarankan:</b> ' + escapeHtml(q.suggestedAnswer) + '</p>' +
      '<p class="answer-row mistake"><b>Kesalahan umum:</b> ' + escapeHtml(q.commonMistake) + '</p>'
    );
  }

  function wireBankQuestionCards() {
    panelBody.querySelectorAll(".reveal-answer-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const block = btn.nextElementSibling;
        const hidden = block.hasAttribute("hidden");
        if (hidden) { block.removeAttribute("hidden"); btn.textContent = "Sembunyikan Jawaban ▴"; }
        else { block.setAttribute("hidden", ""); btn.textContent = "Tampilkan Jawaban ▾"; }
      });
    });
    panelBody.querySelectorAll(".practiced-box").forEach(box => {
      box.addEventListener("change", () => {
        const key = box.dataset.key;
        if (box.checked) practicedSet.add(key); else practicedSet.delete(key);
        saveSet(LS_KEYS.practiced, practicedSet);
      });
    });
    panelBody.querySelectorAll(".question-source").forEach(el => {
      el.addEventListener("click", () => {
        const slideIdx = parseInt(el.dataset.jump, 10);
        if (window.gotoSlide) window.gotoSlide(slideIdx);
        setTab("slide");
      });
    });
  }

  /* ---------------- Random Defense Question modal ---------------- */

  const randomModal = document.createElement("div");
  randomModal.id = "randomQuestionModal";
  randomModal.className = "random-q-overlay";
  randomModal.innerHTML =
    '<div class="random-q-card">' +
    '  <button class="random-q-close" id="randomQClose">✕</button>' +
    '  <div class="random-q-body" id="randomQBody"></div>' +
    '  <button class="random-q-reroll" id="randomQReroll">🎲 Soal Lain</button>' +
    '</div>';
  document.body.appendChild(randomModal);
  document.getElementById("randomQClose").addEventListener("click", closeRandomQuestionModal);
  document.getElementById("randomQReroll").addEventListener("click", fillRandomQuestion);
  randomModal.addEventListener("click", (e) => { if (e.target === randomModal) closeRandomQuestionModal(); });

  function openRandomQuestionModal() {
    fillRandomQuestion();
    randomModal.classList.add("show");
  }
  function closeRandomQuestionModal() { randomModal.classList.remove("show"); }

  function fillRandomQuestion() {
    const all = allQuestionsFlat();
    if (!all.length) return;
    const pick = all[Math.floor(Math.random() * all.length)];
    const diffClass = "diff-" + pick.q.difficulty.toLowerCase();
    document.getElementById("randomQBody").innerHTML =
      '<span class="difficulty-badge ' + diffClass + '">' + DIFFICULTY_LABEL[pick.q.difficulty] + '</span>' +
      '<span class="question-source" style="margin-left:8px">📍 ' + escapeHtml(pick.slideTitle) + '</span>' +
      '<p class="question-text" style="margin-top:14px; font-size:1.05rem">' + escapeHtml(pick.q.question) + '</p>' +
      '<button class="reveal-answer-btn" id="randomQReveal">Tampilkan Jawaban ▾</button>' +
      '<div class="answer-block" hidden id="randomQAnswer">' + answerRowsHtml(pick.q) + '</div>';
    document.getElementById("randomQReveal").addEventListener("click", () => {
      const block = document.getElementById("randomQAnswer");
      const btn = document.getElementById("randomQReveal");
      const hidden = block.hasAttribute("hidden");
      if (hidden) { block.removeAttribute("hidden"); btn.textContent = "Sembunyikan Jawaban ▴"; }
      else { block.setAttribute("hidden", ""); btn.textContent = "Tampilkan Jawaban ▾"; }
    });
  }

  /* ---------------- Master render ---------------- */

  function render() {
    updateProgressChip();
    if (activeTab === "bank") renderBankTab();
    else renderSlideTab();
  }

  /* ---------------- Hooks ---------------- */

  document.addEventListener("slidechange", () => {
    if (panelOverlay.classList.contains("show") && activeTab === "slide") render();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && randomModal.classList.contains("show")) {
      closeRandomQuestionModal();
    } else if (e.key === "Escape" && panelOverlay.classList.contains("show")) {
      closeStudyPanel();
    } else if (e.key.toLowerCase() === "t" && !e.target.closest("input,textarea")) {
      toggleStudyPanel();
    }
  });

  document.addEventListener("DOMContentLoaded", updateProgressChip);
  updateProgressChip();
})();
