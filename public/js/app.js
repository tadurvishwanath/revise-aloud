/*
 * Revise Aloud — voice flow and screens.
 * Speech recognition and text-to-speech come from the browser (Chrome/Edge),
 * so no API key is needed. Checking is done by engine.js.
 */
(function () {
  'use strict';

  const E = window.ReviseEngine;
  const CHAPTERS = window.REVISE_CHAPTERS;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const LOCALES = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' };
  const MAX_SECONDS = 120;
  const SILENCE_MS = 8000;
  const HISTORY_KEY = 'reviseAloud.history.v1';

  const MSG = {
    en: {
      ask_chapter: 'Which chapter did you revise today?',
      explain: 'Good. Explain {chapter} to me in your own words. Take your time.',
      nudge: "I'm listening. Explain {chapter} in your own words.",
      using_selected: "I'll use the chapter you selected: {chapter}.",
      checking: 'Let me check.',
      unclear: "I couldn't hear that clearly. Please say it once more.",
      silence: 'Shall I check now, or do you want to continue?',
      too_short: 'Tell me a little more. Can you give one example from daily life?',
      mismatch: 'This sounds like {other}. Did you mean that chapter? Say yes or no.',
      did_you_mean: 'Did you mean {term}? Say yes or no.',
      got_right: 'Well explained. You got {n} out of {total} points right.',
      followup_intro: 'One question for you.',
      correct: "That's right.",
      not_quite: 'Not quite.',
      try_again: 'Try once more.',
      ready: 'This chapter is ready.',
      revise: 'Revise this part again: {part}.',
      fallback: "Speech isn't working here, so you can type your answer instead.",
      mic_blocked: "I can't use the microphone. Please allow mic access, or type your answer.",
      type_answer: 'You can type your answer in the box.',
    },
    hi: {
      ask_chapter: 'आज आपने कौन सा चैप्टर रिवाइज़ किया?',
      explain: 'बहुत अच्छा। {chapter} को अपने शब्दों में समझाइए। आराम से बोलिए।',
      nudge: 'आप बोलिए, {chapter} को अपने शब्दों में समझाइए।',
      using_selected: 'चुना हुआ चैप्टर: {chapter}।',
      checking: 'चलिए, चेक करते हैं।',
      unclear: 'मुझे साफ़ सुनाई नहीं दिया। कृपया एक बार फिर बोलिए।',
      silence: 'क्या अब चेक करें, या आप और बोलना चाहेंगे?',
      too_short: 'थोड़ा और बताइए। रोज़मर्रा की ज़िंदगी से एक उदाहरण दे सकते हैं?',
      mismatch: 'यह {other} जैसा लग रहा है। क्या आपका मतलब वही चैप्टर है? हाँ या ना बोलिए।',
      did_you_mean: 'क्या आपका मतलब {term} था? हाँ या ना बोलिए।',
      got_right: 'बहुत अच्छा समझाया। {total} में से {n} पॉइंट सही हैं।',
      followup_intro: 'आपके लिए एक सवाल।',
      correct: 'बिल्कुल सही।',
      not_quite: 'पूरा सही नहीं है।',
      try_again: 'एक बार फिर कोशिश कीजिए।',
      ready: 'यह चैप्टर तैयार है।',
      revise: 'इस हिस्से को फिर से रिवाइज़ कीजिए: {part}।',
      fallback: 'यहाँ आवाज़ काम नहीं कर रही, आप अपना जवाब टाइप कर सकते हैं।',
      mic_blocked: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया अनुमति दें, या जवाब टाइप करें।',
      type_answer: 'आप जवाब बॉक्स में टाइप कर सकते हैं।',
    },
    te: {
      ask_chapter: 'ఈ రోజు మీరు ఏ చాప్టర్ రివైజ్ చేశారు?',
      explain: 'బాగుంది. {chapter} ని మీ సొంత మాటల్లో వివరించండి. నెమ్మదిగా చెప్పండి.',
      nudge: 'చెప్పండి, {chapter} ని మీ మాటల్లో వివరించండి.',
      using_selected: 'మీరు ఎంచుకున్న చాప్టర్: {chapter}.',
      checking: 'ఒక్క నిమిషం, చెక్ చేస్తాను.',
      unclear: 'నాకు స్పష్టంగా వినిపించలేదు. దయచేసి మళ్ళీ ఒకసారి చెప్పండి.',
      silence: 'ఇప్పుడు చెక్ చేయమంటారా, లేక ఇంకా చెబుతారా?',
      too_short: 'ఇంకొంచెం చెప్పండి. రోజువారీ జీవితం నుంచి ఒక ఉదాహరణ ఇవ్వగలరా?',
      mismatch: 'ఇది {other} లాగా ఉంది. మీరు ఆ చాప్టర్ అనుకున్నారా? అవును లేదా కాదు అని చెప్పండి.',
      did_you_mean: 'మీ ఉద్దేశం {term} నా? అవును లేదా కాదు అని చెప్పండి.',
      got_right: 'చాలా బాగా వివరించారు. {total} లో {n} పాయింట్లు సరిగ్గా ఉన్నాయి.',
      followup_intro: 'మీకు ఒక ప్రశ్న.',
      correct: 'సరిగ్గా చెప్పారు.',
      not_quite: 'పూర్తిగా సరిగ్గా లేదు.',
      try_again: 'ఇంకొక్కసారి ప్రయత్నించండి.',
      ready: 'ఈ చాప్టర్ సిద్ధంగా ఉంది.',
      revise: 'ఈ భాగాన్ని మళ్ళీ రివైజ్ చేయండి: {part}.',
      fallback: 'ఇక్కడ వాయిస్ పని చేయడం లేదు, మీ సమాధానం టైప్ చేయవచ్చు.',
      mic_blocked: 'మైక్ అనుమతి లేదు. దయచేసి అనుమతి ఇవ్వండి, లేదా సమాధానం టైప్ చేయండి.',
      type_answer: 'మీ సమాధానం బాక్స్‌లో టైప్ చేయవచ్చు.',
    },
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    field: $('field-select'), chapter: $('chapter-select'), lang: $('lang-select'),
    mic: $('mic-btn'), micHint: $('mic-hint'), tutor: $('tutor'),
    listenPanel: $('listen-panel'), timer: $('timer'), transcript: $('transcript'), done: $('done-btn'),
    typePanel: $('type-panel'), typeBox: $('type-box'), typeBtn: $('type-btn'),
    demo: $('demo-btn'), aiBadge: $('ai-badge'),
    fbTitle: $('fb-title'), verdict: $('verdict'), right: $('card-right'), missed: $('card-missed'),
    mistakes: $('card-mistakes'), aiNote: $('ai-note'), fuQuestion: $('fu-question'), fuMic: $('fu-mic'),
    fuText: $('fu-text'), fuSend: $('fu-send'), fuResult: $('fu-result'), heard: $('heard-text'),
    again: $('again-btn'), history: $('history-list'), clearHistory: $('clear-history'),
  };

  const state = {
    chapter: CHAPTERS[0], lang: 'en', replyLang: 'en',
    finalText: '', interimText: '', source: 'voice',
    rec: null, recording: false, paused: false, startedAt: 0, tick: null, silenceTimer: null,
    srFailures: 0, shortTries: 0, silencePrompts: 0, busy: false, typingMode: !SR,
    result: null, followUp: null, followUpTries: 0, answered: false, aiEnabled: false,
  };

  const voiceOk = () => Boolean(SR) && state.srFailures < 2 && !state.typingMode;
  const t = (key, vars) => E.fill((MSG[state.replyLang] || MSG.en)[key] || MSG.en[key], vars);

  /* ---------- speaking ---------- */

  function pickVoice(locale) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return voices.find((v) => v.lang === locale) ||
      voices.find((v) => v.lang && v.lang.startsWith(locale.slice(0, 2))) || null;
  }

  function speak(text, lang) {
    el.tutor.textContent = text;
    return new Promise((resolve) => {
      let finished = false;
      const finish = () => { if (!finished) { finished = true; resolve(); } };
      if (!('speechSynthesis' in window)) return finish();
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = LOCALES[lang] || 'en-IN';
        const voice = pickVoice(u.lang);
        if (voice) u.voice = voice;
        u.rate = 0.95;
        u.onend = finish;
        u.onerror = finish;
        window.speechSynthesis.speak(u);
        setTimeout(finish, Math.min(20000, 1500 + text.length * 90)); // never hang if onend is lost
      } catch (e) {
        finish();
      }
    });
  }

  const say = (key, vars) => speak(t(key, vars), state.replyLang);

  /* ---------- listening ---------- */

  function setMic(live) {
    el.mic.classList.toggle('live', live);
    el.mic.setAttribute('aria-label', live ? 'Listening' : 'Start speaking');
  }

  /** One short answer: a chapter name, yes/no, or a follow-up answer. Resolves '' on silence. */
  function listenOnce(timeoutMs) {
    return new Promise((resolve) => {
      if (!SR) return resolve('');
      const rec = new SR();
      rec.lang = LOCALES[state.lang];
      rec.interimResults = true;
      rec.continuous = false;
      let heard = '';
      let settled = false;
      const timer = setTimeout(() => finish(heard), timeoutMs || 8000);
      function finish(value) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { rec.stop(); } catch (e) { /* already stopped */ }
        setMic(false);
        resolve((value || '').trim());
      }
      rec.onresult = (ev) => {
        heard = Array.from(ev.results).map((r) => r[0].transcript).join(' ');
        el.micHint.textContent = '“' + heard + '”';
        if (ev.results[ev.results.length - 1].isFinal) finish(heard);
      };
      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') state.srFailures = 99;
        finish(heard);
      };
      rec.onend = () => finish(heard);
      try {
        rec.start();
        setMic(true);
      } catch (e) {
        finish('');
      }
    });
  }

  async function askYesNo(key, vars) {
    await say(key, vars);
    if (!voiceOk()) return window.confirm(t(key, vars)) ? 'yes' : 'no';
    return listenOnce(6000);
  }

  function renderTranscript() {
    el.transcript.textContent = state.finalText;
    if (state.interimText) {
      const span = document.createElement('span');
      span.className = 'interim';
      span.textContent = (state.finalText ? ' ' : '') + state.interimText;
      el.transcript.appendChild(span);
    }
  }

  function beginRecognition() {
    const rec = new SR();
    rec.lang = LOCALES[state.lang];
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (ev) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (r.isFinal) state.finalText = (state.finalText + ' ' + r[0].transcript).trim();
        else interim += r[0].transcript;
      }
      state.interimText = interim;
      renderTranscript();
      armSilence();
    };
    rec.onerror = (ev) => {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        stopRecording();
        state.srFailures = 99;
        showTyping();
        say('mic_blocked');
      }
    };
    // Chrome ends recognition after a pause; keep it going while we're still listening.
    rec.onend = () => {
      if (state.recording && !state.paused && state.rec === rec) {
        try { rec.start(); } catch (e) { /* will retry on next result */ }
      }
    };
    state.rec = rec;
    try { rec.start(); } catch (e) { /* ignore double start */ }
    setMic(true);
  }

  function startExplaining() {
    el.typePanel.classList.add('hidden');
    el.listenPanel.classList.remove('hidden');
    el.micHint.textContent = 'Speak now. Tap the mic or "Done" when you finish.';
    renderTranscript();
    if (!state.startedAt) state.startedAt = Date.now();
    state.recording = true;
    state.paused = false;
    state.silencePrompts = 0;
    beginRecognition();
    startTick();
    armSilence();
  }

  function stopRecording() {
    state.recording = false;
    state.paused = false;
    clearTimeout(state.silenceTimer);
    clearInterval(state.tick);
    const rec = state.rec;
    state.rec = null;
    if (rec) { try { rec.stop(); } catch (e) { /* ignore */ } }
    setMic(false);
  }

  function startTick() {
    clearInterval(state.tick);
    const update = () => {
      const secs = Math.floor((Date.now() - state.startedAt) / 1000);
      const m = Math.floor(secs / 60);
      const s = String(secs % 60).padStart(2, '0');
      el.timer.textContent = `${m}:${s} / 2:00`;
      if (secs >= MAX_SECONDS) finishExplaining();
    };
    update();
    state.tick = setInterval(update, 1000);
  }

  function armSilence() {
    clearTimeout(state.silenceTimer);
    if (!state.recording || state.paused) return;
    state.silenceTimer = setTimeout(onSilence, SILENCE_MS);
  }

  /** Eight seconds of silence: ask whether to check now or keep listening. */
  async function onSilence() {
    if (!state.recording || state.paused || state.busy) return;
    state.paused = true;
    const rec = state.rec;
    state.rec = null;
    if (rec) { try { rec.stop(); } catch (e) { /* ignore */ } }
    setMic(false);

    if (!E.wordCount(state.finalText + ' ' + state.interimText)) {
      await say('nudge', { chapter: state.chapter.title });
      return resumeListening();
    }
    state.silencePrompts++;
    await say('silence');
    const answer = await listenOnce(6000);
    if (E.wantsCheck(answer) || (!answer && state.silencePrompts >= 2)) return finishExplaining();
    resumeListening();
  }

  function resumeListening() {
    if (!state.recording) return;
    state.paused = false;
    beginRecognition();
    armSilence();
  }

  /* ---------- session ---------- */

  function resetCapture() {
    stopRecording();
    Object.assign(state, {
      finalText: '', interimText: '', startedAt: 0, shortTries: 0, silencePrompts: 0,
      result: null, followUp: null, followUpTries: 0, answerTries: 0, answered: false, source: 'voice', replyLang: state.lang,
    });
    el.transcript.textContent = '';
    el.listenPanel.classList.add('hidden');
    el.micHint.textContent = voiceOk() ? 'Tap the mic and say the chapter you revised' : 'Type your explanation below';
  }

  async function startSession() {
    if (state.busy) return;
    if (state.recording) return finishExplaining();
    if (!voiceOk()) {
      showTyping();
      return say('fallback');
    }
    state.busy = true;
    resetCapture();
    await say('ask_chapter');
    const spoken = await listenOnce(7000);
    const ch = E.matchChapterName(spoken, CHAPTERS);
    if (ch) selectChapter(ch);
    else if (spoken) await say('using_selected', { chapter: state.chapter.title });
    await say('explain', { chapter: state.chapter.title });
    state.busy = false;
    startExplaining();
  }

  function finishExplaining() {
    if (state.busy || !state.recording) return;
    const text = (state.finalText + ' ' + state.interimText).trim();
    stopRecording();
    el.listenPanel.classList.add('hidden');
    checkExplanation(text);
  }

  function showTyping() {
    state.typingMode = true;
    el.listenPanel.classList.add('hidden');
    el.typePanel.classList.remove('hidden');
    el.micHint.textContent = 'Type your explanation below';
    el.typeBox.focus();
  }

  async function checkExplanation(rawText) {
    state.busy = true;
    let text = rawText;
    const ch = state.chapter;
    try {
      let r = E.analyse(text, ch);

      if (r.status === 'empty' && state.source !== 'voice') {
        el.tutor.textContent = 'Please write a few lines first.';
        return;
      }
      if (r.status === 'empty') {
        state.srFailures++;
        if (!voiceOk()) {
          showTyping();
          await say('fallback');
          return;
        }
        await say('unclear');
        state.busy = false;
        return startExplaining();
      }

      if (r.status === 'too_short' && state.shortTries < 1 && state.source === 'voice' && voiceOk()) {
        state.shortTries++;
        await say('too_short');
        state.busy = false;
        return startExplaining(); // keeps what was already captured
      }
      if (r.status === 'too_short') r = E.analyse(text, ch, { minWords: 1 });

      const script = E.dominantLanguage(text);
      state.replyLang = script !== 'en' ? script : state.lang;
      await say('checking');

      if (state.source === 'voice') {
        const cand = E.findConfirmCandidate(text, ch.confirm);
        if (cand) {
          const ans = await askYesNo('did_you_mean', { term: cand.meant });
          if (E.isYes(ans)) {
            text = E.replaceTerm(text, cand.heard, cand.meant);
            r = E.analyse(text, ch, { minWords: 1 });
          }
        }
      }

      const other = E.detectOtherChapter(text, state.chapter, CHAPTERS);
      if (other) {
        const ans = await askYesNo('mismatch', { other: other.title });
        if (E.isYes(ans)) {
          selectChapter(other);
          r = E.analyse(text, other, { minWords: 1 });
        }
      }

      await showFeedback(r, text);
    } finally {
      state.busy = false;
    }
  }

  /* ---------- feedback ---------- */

  function fillList(ul, items, emptyText) {
    ul.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = emptyText;
      ul.appendChild(li);
      return;
    }
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      ul.appendChild(li);
    });
  }

  async function showFeedback(r, text) {
    const ch = state.chapter;
    state.result = r;
    state.answered = false;
    state.followUpTries = 0;
    state.answerTries = 0;
    el.fbTitle.textContent = `${ch.title} · ${ch.field}`;
    el.verdict.className = 'verdict hidden';
    fillList(el.right, r.covered.map((p) => p.label), 'Nothing yet. Try explaining the basics first.');
    fillList(el.missed, r.missed.map((p) => p.label), 'Nothing missed. Great job!');
    fillList(el.mistakes, ch.mistakes, '');
    el.heard.textContent = text;
    el.fuResult.textContent = '';
    el.fuResult.className = 'fu-result';
    el.fuText.value = '';
    el.aiNote.classList.add('hidden');
    showScreen('feedback');
    requestAiNote(text);

    await say('got_right', { n: r.covered.length, total: ch.points.length });
    state.followUp = E.pickFollowUp(r, ch);
    el.fuQuestion.textContent = state.followUp.followUp.question;
    await say('followup_intro');
    await speak(state.followUp.followUp.question, 'en');
    if (voiceOk()) answerByVoice();
    else el.fuText.focus();
  }

  async function answerByVoice() {
    if (state.answered || !state.followUp) return;
    el.fuMic.disabled = true;
    const ans = await listenOnce(12000);
    el.fuMic.disabled = false;
    if (state.answered) return;
    if (!ans) {
      state.followUpTries++;
      if (state.followUpTries < 2 && voiceOk()) {
        await say('unclear');
        return answerByVoice();
      }
      await say('type_answer');
      el.fuText.focus();
      return;
    }
    el.fuText.value = ans;
    handleAnswer(ans);
  }

  async function handleAnswer(answer) {
    if (state.answered || !state.followUp || !answer.trim()) return;
    state.answered = true;
    const point = state.followUp;
    const ok = E.checkAnswer(answer, point, state.chapter.glossary);
    state.answerTries = (state.answerTries || 0) + 1;

    if (!ok && state.answerTries < 2) {
      // One more chance: the first answer may simply have been misheard.
      el.fuResult.textContent = `${t('not_quite')} ${t('try_again')}`;
      el.fuResult.className = 'fu-result not';
      await speak(t('not_quite') + ' ' + t('try_again'), state.replyLang);
      state.answered = false;
      el.fuText.value = '';
      if (voiceOk()) answerByVoice();
      else el.fuText.focus();
      return;
    }

    el.fuResult.textContent = ok ? `✓ ${t('correct')} ${point.label}` : `${t('not_quite')} ${point.label}`;
    el.fuResult.className = 'fu-result ' + (ok ? 'ok' : 'not');
    await speak(ok ? t('correct') : t('not_quite'), state.replyLang);
    await speak(point.label, 'en');

    const v = E.verdict(state.result, point, ok);
    el.verdict.classList.remove('hidden');
    el.verdict.classList.add(v.ready ? 'ready' : 'revise');
    el.verdict.textContent = v.ready ? '✅ ' + t('ready') : '🔁 ' + t('revise', { part: v.part });
    saveHistory({
      chapter: state.chapter.title, field: state.chapter.field, ready: v.ready, part: v.part,
      score: `${state.result.covered.length}/${state.chapter.points.length}`, at: new Date().toISOString(),
    });
    await say(v.ready ? 'ready' : 'revise', { part: v.part });
  }

  async function requestAiNote(text) {
    if (!state.aiEnabled) return;
    try {
      const res = await fetch('api/ai-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapter: state.chapter.title, transcript: text, keyPoints: state.chapter.points.map((p) => p.label),
        }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.note) {
        el.aiNote.textContent = '🤖 Tutor note: ' + data.note;
        el.aiNote.classList.remove('hidden');
      }
    } catch (e) { /* the built-in checker already gave feedback */ }
  }

  /* ---------- history ---------- */

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveHistory(entry) {
    const list = [entry].concat(loadHistory()).slice(0, 100);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch (e) { /* storage blocked */ }
    renderHistory(list);
  }

  function renderHistory(list) {
    const items = list || loadHistory();
    el.history.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.textContent = 'No chapters checked yet. Explain one from the Home screen.';
      el.history.appendChild(li);
      return;
    }
    items.forEach((h) => {
      const li = document.createElement('li');
      const left = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = h.chapter;
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = `${h.field} · ${new Date(h.at).toLocaleString()} · ${h.score} points` +
        (h.part ? ` · revise: ${h.part}` : '');
      left.append(title, meta);
      const tag = document.createElement('span');
      tag.className = 'tag ' + (h.ready ? 'ready' : 'revise');
      tag.textContent = h.ready ? 'Ready' : 'Revise again';
      li.append(left, tag);
      el.history.appendChild(li);
    });
  }

  /* ---------- screens and pickers ---------- */

  function showScreen(name) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === 'screen-' + name));
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.screen === name));
    if (name === 'history') renderHistory();
  }

  function fillChapters(field) {
    el.chapter.innerHTML = '';
    CHAPTERS.filter((c) => c.field === field).forEach((c) => {
      const o = document.createElement('option');
      o.value = c.id;
      o.textContent = c.title;
      el.chapter.appendChild(o);
    });
  }

  function selectChapter(ch) {
    state.chapter = ch;
    el.field.value = ch.field;
    fillChapters(ch.field);
    el.chapter.value = ch.id;
  }

  function init() {
    const fields = Array.from(new Set(CHAPTERS.map((c) => c.field)));
    fields.forEach((f) => {
      const o = document.createElement('option');
      o.value = f;
      o.textContent = f;
      el.field.appendChild(o);
    });
    selectChapter(CHAPTERS[0]);

    el.field.addEventListener('change', () => selectChapter(CHAPTERS.find((c) => c.field === el.field.value)));
    el.chapter.addEventListener('change', () => selectChapter(CHAPTERS.find((c) => c.id === el.chapter.value)));
    el.lang.addEventListener('change', () => { state.lang = el.lang.value; state.replyLang = state.lang; });
    el.mic.addEventListener('click', startSession);
    el.done.addEventListener('click', finishExplaining);
    el.typeBtn.addEventListener('click', () => {
      if (state.busy) return;
      state.source = 'typed';
      checkExplanation(el.typeBox.value);
    });
    el.demo.addEventListener('click', () => {
      if (state.busy) return;
      resetCapture();
      state.source = 'demo';
      checkExplanation(state.chapter.sample);
    });
    el.fuMic.addEventListener('click', answerByVoice);
    el.fuSend.addEventListener('click', () => handleAnswer(el.fuText.value));
    el.fuText.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleAnswer(el.fuText.value); });
    el.again.addEventListener('click', () => { resetCapture(); el.tutor.textContent = ''; showScreen('home'); });
    el.clearHistory.addEventListener('click', () => {
      try { localStorage.removeItem(HISTORY_KEY); } catch (e) { /* ignore */ }
      renderHistory([]);
    });
    document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => showScreen(b.dataset.screen)));

    if (!SR) showTyping();
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices(); // warm up voice list

    fetch('api/config')
      .then((r) => r.json())
      .then((cfg) => {
        state.aiEnabled = Boolean(cfg.aiEnabled);
        el.aiBadge.textContent = state.aiEnabled ? 'AI tutor note: on' : 'AI key not set · built-in checker';
      })
      .catch(() => { el.aiBadge.textContent = 'Built-in checker (no AI key)'; });

    renderHistory();
  }

  init();
})();
