/* ==========================================================================
 * 한걸음 · 零基础韩语 — Core Interactive Application (app.js)
 * Dual-Voice Seoul Neural Audio · Stroke Animation · Tracing Pad · Quiz · PWA
 * ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'hangulgo_state_v1';

  /* ===================== 1. State & Persistence ===================== */
  const defaultState = {
    tab: 'home',
    hangulSubtab: 'learn',
    travelScenario: 'greetings',
    travelSearch: '',
    signHideZh: false,
    primerOpen: true,
    masteredSounds: [],
    masteredRules: [],
    masteredBatchim: [],
    favSounds: [],
    favPhrases: [],
    mistakes: [],          // [{ type, id, ko, hint, label }]
    quizTotalAnswered: 0,
    quizTotalCorrect: 0,
    settings: {
      voice: 'f',          // 'f' SunHiNeural | 'm' InJoonNeural
      slow: false,         // false = 1.0x, true = 0.72x
      showActualPron: true,
      showRR: true,
      showCrutch: true,
      theme: 'auto'        // 'auto' | 'light' | 'dark'
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        settings: { ...defaultState.settings, ...(parsed.settings || {}) }
      };
    } catch (e) {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // Transient UI state
  let studioSoundId = null;
  let showCardData = null;      // { ko, pron, zh, variants, activeIdx }
  let composer = { i: 0, m: 0, f: 0 }; // ㄱ + ㅏ + none = 가
  let roleplayMode = false;
  let activeDialogueIdx = -1;
  let quizSession = null;
  let toastTimer = null;

  // Lookup maps
  const SOUND_BY_ID = Object.fromEntries(window.HANGUL_40.map((s) => [s.id, s]));
  const ALL_PHRASES = [];
  for (const sc of window.TRAVEL_SCENARIOS) {
    for (const p of sc.phrases) ALL_PHRASES.push({ ...p, scenarioId: sc.id, scenarioTitle: sc.title, scenarioIcon: sc.icon });
  }
  const PHRASE_BY_ID = Object.fromEntries(ALL_PHRASES.map((p) => [p.id, p]));

  /* ===================== 2. Helpers & Theme ===================== */
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function applyTheme() {
    const pref = state.settings.theme || 'auto';
    let resolved = pref;
    if (pref === 'auto') {
      resolved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', resolved);
  }
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  }

  /* ===================== 3. Dual-Voice Seoul Neural Audio Engine ===================== */
  let audioEl = null;
  let audioSeq = 0;
  let seqCancelled = false;

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        try { window.speechSynthesis.getVoices(); } catch (e) {}
      });
    } catch (e) {}
  }

  function audioHashKey(text) {
    const norm = String(text || '').replace(/\s+/g, ' ').trim();
    if (!norm) return '';
    const bytes = new TextEncoder().encode(norm);
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i];
      h1 = Math.imul(h1 ^ b, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (b + (i & 0xff)), 0x85ebca6b) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0').slice(0, 4);
  }

  function pickBestKoreanSpeechVoice(preferGender) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const koVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
    if (!koVoices.length) return null;
    const score = (v) => {
      const name = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
      let s = 30;
      if (/sunhi|injoon|hyunsu|natural|neural/.test(name)) s += 70;
      else if (/google/.test(name)) s += 55;
      else if (/yuna|sora|premium|enhanced/.test(name)) s += 45;
      if (preferGender === 'm' && /injoon|hyunsu|minsu|male/.test(name)) s += 20;
      if (preferGender === 'f' && /sunhi|yuna|sora|female/.test(name)) s += 20;
      return s;
    };
    return koVoices.slice().sort((a, b) => score(b) - score(a))[0];
  }

  function speakFallbackTTS(text, rate, voiceGender, onEnd) {
    if (!('speechSynthesis' in window)) {
      showToast('当前浏览器不支持语音朗读');
      onEnd?.();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/\s*\/\s*/g, ', '));
      u.lang = 'ko-KR';
      u.rate = rate;
      const v = pickBestKoreanSpeechVoice(voiceGender);
      if (v) u.voice = v;
      u.onend = () => onEnd?.();
      u.onerror = () => onEnd?.();
      window.speechSynthesis.speak(u);
    } catch (e) {
      onEnd?.();
    }
  }

  function stopAllAudio() {
    seqCancelled = true;
    audioSeq++;
    try { audioEl?.pause(); } catch (e) {}
    try { window.speechSynthesis?.cancel(); } catch (e) {}
    document.querySelectorAll('.playing').forEach((el) => el.classList.remove('playing'));
  }

  function speakKorean(text, opts = {}) {
    const norm = String(text || '').replace(/\s+/g, ' ').trim();
    if (!norm) return Promise.resolve();

    const voice = opts.voice || state.settings.voice || 'f';
    const isSlow = opts.slow !== undefined ? opts.slow : state.settings.slow;
    const rate = opts.rate || (isSlow ? 0.72 : 1.0);
    const btnEl = opts.btnEl || null;

    if (!opts.keepSeq) seqCancelled = true;
    const mySeq = ++audioSeq;
    try { window.speechSynthesis?.cancel(); } catch (e) {}
    document.querySelectorAll('.playing').forEach((el) => el.classList.remove('playing'));
    if (btnEl) btnEl.classList.add('playing');

    const key = audioHashKey(norm);
    const hasF = !!(key && window.HANGULGO_AUDIO_F && window.HANGULGO_AUDIO_F.has(key));
    const hasM = !!(key && window.HANGULGO_AUDIO_M && window.HANGULGO_AUDIO_M.has(key));
    let resolvedVoice = null;
    if (voice === 'm' && hasM) resolvedVoice = 'm';
    else if (voice === 'f' && hasF) resolvedVoice = 'f';
    else if (hasF) resolvedVoice = 'f';
    else if (hasM) resolvedVoice = 'm';

    return new Promise((resolve) => {
      const cleanup = () => {
        if (btnEl) btnEl.classList.remove('playing');
        resolve();
      };

      if (resolvedVoice && typeof Audio !== 'undefined') {
        try {
          if (!audioEl) {
            audioEl = new Audio();
            audioEl.preload = 'auto';
          }
          const el = audioEl;
          let fellBack = false;
          const fallback = () => {
            if (fellBack || mySeq !== audioSeq) return;
            fellBack = true;
            speakFallbackTTS(norm, rate, voice, cleanup);
          };
          const applyRate = () => {
            if (mySeq !== audioSeq) return;
            try {
              el.preservesPitch = true;
              el.webkitPreservesPitch = true;
              el.mozPreservesPitch = true;
              el.playbackRate = rate;
            } catch (e) {}
          };

          el.onloadedmetadata = applyRate;
          el.onplay = applyRate;
          el.onended = () => { if (mySeq === audioSeq) cleanup(); else resolve(); };
          el.onerror = fallback;
          el.pause();

          const srcTag = `${resolvedVoice}:${key}`;
          if (el.dataset.srcTag === srcTag && el.readyState >= 2) {
            try { el.currentTime = 0; } catch (e) {}
          } else {
            el.dataset.srcTag = srcTag;
            el.src = `./audio/${resolvedVoice}/${key.slice(0, 2)}/${key}.mp3`;
          }
          applyRate();
          const p = el.play();
          if (p && typeof p.catch === 'function') {
            p.catch((err) => {
              if (err && err.name === 'AbortError') { cleanup(); return; }
              fallback();
            });
          }
          return;
        } catch (e) {}
      }

      speakFallbackTTS(norm, rate, voice, cleanup);
    });
  }

  async function playSequence(items, onStep, onDone) {
    stopAllAudio();
    seqCancelled = false;
    for (let i = 0; i < items.length; i++) {
      if (seqCancelled) break;
      onStep?.(i);
      const it = items[i];
      await speakKorean(it.text, { voice: it.voice, slow: it.slow, keepSeq: true });
      if (seqCancelled) break;
      await new Promise((r) => setTimeout(r, it.pauseMs ?? 380));
    }
    onDone?.();
  }

  /* ===================== 4. Local Follow-Along Recorder ===================== */
  let mediaRecorder = null;
  let recChunks = [];
  let lastRecUrl = null;
  let lastRecKey = null;
  let isRecording = false;
  let recStopTimer = null;

  async function toggleRecord(targetKey, onUpdate) {
    if (isRecording) {
      try { mediaRecorder?.stop(); } catch (e) {}
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      showToast('当前浏览器不支持录音功能，建议用 Safari / Chrome 打开');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      isRecording = true;
      lastRecKey = targetKey;
      onUpdate?.('recording');

      mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        clearTimeout(recStopTimer);
        stream.getTracks().forEach((t) => t.stop());
        isRecording = false;
        if (recChunks.length) {
          if (lastRecUrl) URL.revokeObjectURL(lastRecUrl);
          lastRecUrl = URL.createObjectURL(new Blob(recChunks));
          showToast('录音完成！点「听我的发音」和首尔原声对比吧');
        }
        onUpdate?.('ready');
      };
      mediaRecorder.start();
      recStopTimer = setTimeout(() => {
        if (isRecording) try { mediaRecorder.stop(); } catch (e) {}
      }, 6000);
    } catch (err) {
      isRecording = false;
      showToast('未获得麦克风权限，无法开启跟读录音');
      onUpdate?.('idle');
    }
  }

  function playLastRecording() {
    if (!lastRecUrl) {
      showToast('请先点击「跟读录音」录下你的发音');
      return;
    }
    stopAllAudio();
    const a = new Audio(lastRecUrl);
    a.play().catch(() => showToast('回放失败，请重新录音'));
  }

  /* ===================== 5. Vector Mouth & Articulation SVG ===================== */
  function renderMouthSVG(shape) {
    const lipStroke = 'var(--persimmon)';
    const fillSoft = 'var(--persimmon-soft)';
    const ink = 'var(--ink)';
    const jade = 'var(--jade)';
    const indigo = 'var(--indigo)';

    const svgs = {
      'open': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M16 40 Q50 14 84 40 Q50 68 16 40 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <ellipse cx="50" cy="43" rx="22" ry="15" fill="var(--surface)" stroke="${lipStroke}" stroke-width="2"/>
        <path d="M36 52 Q50 47 64 52" stroke="${jade}" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`,
      'open-wide': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M14 40 Q50 12 86 40 Q50 68 14 40 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <ellipse cx="50" cy="42" rx="24" ry="15" fill="var(--surface)" stroke="${lipStroke}" stroke-width="2"/>
        <path d="M24 20 L34 20 M29 15 L34 20 L29 25" stroke="${jade}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`,
      'vertical-open': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <ellipse cx="50" cy="41" rx="19" ry="24" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <ellipse cx="50" cy="42" rx="13" ry="17" fill="var(--surface)" stroke="${lipStroke}" stroke-width="1.8"/>
        <path d="M50 7 L50 15 M46 11 L50 7 L54 11 M50 73 L50 65 M46 69 L50 73 L54 69" stroke="${jade}" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>`,
      'round-small': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <circle cx="50" cy="40" r="20" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.4"/>
        <circle cx="50" cy="40" r="11" fill="var(--surface)" stroke="${lipStroke}" stroke-width="2.2"/>
        <path d="M18 40 L26 40 M23 36 L27 40 L23 44 M82 40 L74 40 M77 36 L73 40 L77 44" stroke="${jade}" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>`,
      'round-tiny': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <circle cx="50" cy="40" r="16" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.6"/>
        <circle cx="50" cy="40" r="6.5" fill="var(--surface)" stroke="${lipStroke}" stroke-width="2.2"/>
        <path d="M16 40 L29 40 M25 36 L29 40 L25 44 M84 40 L71 40 M75 36 L71 40 L75 44" stroke="${jade}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`,
      'flat-smile': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M14 40 Q50 28 86 40 Q50 52 14 40 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <line x1="22" y1="40" x2="78" y2="40" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M10 24 L22 24 M14 20 L10 24 L14 28 M90 24 L78 24 M86 20 L90 24 L86 28" stroke="${jade}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`,
      'flat-front': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M14 38 Q50 26 86 38 Q50 56 14 38 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <path d="M24 39 Q50 45 76 39" stroke="var(--surface)" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M24 39 Q50 45 76 39" stroke="${lipStroke}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </svg>`,
      'mid-open': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M16 40 Q50 20 84 40 Q50 62 16 40 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <ellipse cx="50" cy="41" rx="23" ry="10" fill="var(--surface)" stroke="${lipStroke}" stroke-width="2"/>
      </svg>`,
      'mid-flat': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M15 40 Q50 23 85 40 Q50 58 15 40 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="3.2"/>
        <ellipse cx="50" cy="40" rx="24" ry="8" fill="var(--surface)" stroke="${lipStroke}" stroke-width="2"/>
      </svg>`,
      'glide-open': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <circle cx="28" cy="40" r="11" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.6"/>
        <path d="M44 40 L56 40 M52 35 L57 40 L52 45" stroke="${jade}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="76" cy="40" rx="14" ry="17" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.6"/>
      </svg>`,
      'glide-mid': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <circle cx="26" cy="40" r="10" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.6"/>
        <path d="M41 40 L53 40 M49 35 L54 40 L49 45" stroke="${jade}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="75" cy="40" rx="15" ry="9" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.6"/>
      </svg>`,
      'glide-front': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <circle cx="26" cy="40" r="9" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.6"/>
        <path d="M40 40 L52 40 M48 35 L53 40 L48 45" stroke="${jade}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M60 40 Q76 31 92 40 Q76 49 60 40 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.6"/>
      </svg>`,
      // Consonant articulation side-profile diagrams
      'velar': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M18 22 Q45 14 70 28 Q78 36 78 62" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M22 56 Q48 56 60 32 Q66 26 70 46 L70 64" fill="${fillSoft}" stroke="${indigo}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="63" cy="27" r="6" fill="${lipStroke}"/>
        <text x="14" y="72" font-size="10" font-weight="700" fill="${indigo}">舌根接触点</text>
      </svg>`,
      'alveolar': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M18 22 Q48 14 76 32 L76 62" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="20" y="22" width="7" height="12" rx="2" fill="var(--surface)" stroke="${ink}" stroke-width="1.8"/>
        <path d="M72 60 Q50 58 34 30 Q30 24 38 48 L66 62" fill="${fillSoft}" stroke="${indigo}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="33" cy="25" r="5.5" fill="${lipStroke}"/>
        <text x="14" y="74" font-size="10" font-weight="700" fill="${indigo}">舌尖抵上牙龈</text>
      </svg>`,
      'flap': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M18 22 Q48 14 76 32 L76 62" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M70 58 Q48 56 36 32" fill="none" stroke="${indigo}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M30 26 Q38 18 45 26" fill="none" stroke="${lipStroke}" stroke-width="2.4" stroke-dasharray="3 2"/>
        <circle cx="36" cy="26" r="5" fill="${lipStroke}"/>
        <text x="14" y="74" font-size="10" font-weight="700" fill="${indigo}">轻弹一下(不卷舌)</text>
      </svg>`,
      'bilabial': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M16 38 Q50 22 84 38 Q50 42 16 38 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.8"/>
        <path d="M16 42 Q50 58 84 42 Q50 38 16 42 Z" fill="${fillSoft}" stroke="${lipStroke}" stroke-width="2.8"/>
        <line x1="18" y1="40" x2="82" y2="40" stroke="${indigo}" stroke-width="3" stroke-linecap="round"/>
        <text x="26" y="72" font-size="10" font-weight="700" fill="${indigo}">双唇闭合</text>
      </svg>`,
      'dental': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <rect x="26" y="18" width="12" height="17" rx="3" fill="var(--surface)" stroke="${ink}" stroke-width="2"/>
        <rect x="26" y="42" width="12" height="15" rx="3" fill="var(--surface)" stroke="${ink}" stroke-width="2"/>
        <path d="M44 38 L78 38 M72 33 L79 38 L72 43" stroke="${lipStroke}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <text x="18" y="73" font-size="10" font-weight="700" fill="${indigo}">齿缝送气流</text>
      </svg>`,
      'palatal': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <path d="M18 22 Q48 12 76 32 L76 62" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M26 52 Q46 28 66 54" fill="${fillSoft}" stroke="${indigo}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="46" cy="24" r="5.5" fill="${lipStroke}"/>
        <text x="14" y="74" font-size="10" font-weight="700" fill="${indigo}">舌面贴硬腭</text>
      </svg>`,
      'throat': `<svg viewBox="0 0 100 80" width="88" height="72" aria-hidden="true">
        <circle cx="50" cy="36" r="18" fill="${fillSoft}" stroke="${indigo}" stroke-width="3" stroke-dasharray="4 3"/>
        <path d="M50 54 L50 22 M44 28 L50 21 L56 28" stroke="${lipStroke}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <text x="20" y="73" font-size="10" font-weight="700" fill="${indigo}">喉部畅通出气</text>
      </svg>`
    };
    return svgs[shape] || svgs['open'];
  }

  /* ===================== 6. Stroke Order SVG & Canvas Tracing ===================== */
  function extractPathStart(d) {
    const m = d.match(/M\s*([\d.]+)\s+([\d.]+)/);
    return m ? { x: Number(m[1]), y: Number(m[2]) } : { x: 50, y: 50 };
  }

  function renderStrokeSVG(strokes) {
    const guides = strokes.map((d) =>
      `<path d="${d}" fill="none" stroke="var(--border-strong)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.45" />`
    ).join('');
    const animPaths = strokes.map((d, i) =>
      `<path class="anim-stroke" data-idx="${i}" d="${d}" fill="none" stroke="var(--persimmon)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />`
    ).join('');
    const dots = strokes.map((d, i) => {
      const pt = extractPathStart(d);
      return `<g class="stroke-badge" data-idx="${i}">
        <circle cx="${pt.x}" cy="${pt.y}" r="8.5" fill="var(--ink)" />
        <text x="${pt.x}" y="${pt.y + 3.4}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--bg)">${i + 1}</text>
      </g>`;
    }).join('');
    return `<svg id="stroke-svg" viewBox="0 0 100 100" width="100%" height="100%" aria-label="韩文笔顺演示">
      <line x1="50" y1="6" x2="50" y2="94" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3" />
      <line x1="6" y1="50" x2="94" y2="50" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3" />
      ${guides}
      ${animPaths}
      ${dots}
    </svg>`;
  }

  function animateStrokes() {
    const svg = document.getElementById('stroke-svg');
    if (!svg) return;
    const paths = Array.from(svg.querySelectorAll('.anim-stroke'));
    const badges = Array.from(svg.querySelectorAll('.stroke-badge'));
    paths.forEach((p) => {
      const len = p.getTotalLength ? p.getTotalLength() : 160;
      p.style.transition = 'none';
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });
    badges.forEach((b) => { b.style.opacity = '0.25'; });

    let delay = 80;
    paths.forEach((p, idx) => {
      const dur = 430;
      setTimeout(() => {
        if (!document.body.contains(p)) return;
        if (badges[idx]) badges[idx].style.opacity = '1';
        p.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(0.35, 0, 0.2, 1)`;
        p.style.strokeDashoffset = '0';
      }, delay);
      delay += dur + 130;
    });
  }

  function initTraceCanvas() {
    const canvas = document.getElementById('trace-canvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(120, Math.round(rect.width * dpr));
    canvas.height = Math.max(100, Math.round(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 6.5;

    let drawing = false;
    let last = null;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const getStrokeColor = () => getComputedStyle(document.documentElement).getPropertyValue('--persimmon').trim() || '#D95136';

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      drawing = true;
      last = getPos(e);
      ctx.strokeStyle = getStrokeColor();
      ctx.fillStyle = getStrokeColor();
      ctx.beginPath();
      ctx.arc(last.x, last.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    };
    canvas.onpointermove = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const pt = getPos(e);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      last = pt;
    };
    const end = () => { drawing = false; last = null; };
    canvas.onpointerup = end;
    canvas.onpointercancel = end;

    document.getElementById('btn-clear-trace')?.addEventListener('click', () => {
      ctx.clearRect(0, 0, rect.width + 10, rect.height + 10);
    });
  }

  /* ===================== 7. Navigation & Header Sync ===================== */
  function updateHeaderControls() {
    const vBtn = document.getElementById('btn-voice-toggle');
    const vLbl = document.getElementById('voice-label');
    const sBtn = document.getElementById('btn-speed-toggle');
    const sLbl = document.getElementById('speed-label');
    if (vBtn && vLbl) {
      const isM = state.settings.voice === 'm';
      vLbl.textContent = isM ? '👨 男声' : '👩 女声';
      vBtn.classList.toggle('is-male', isM);
    }
    if (sBtn && sLbl) {
      const isSlow = !!state.settings.slow;
      sLbl.textContent = isSlow ? '🐢 0.7×' : '1.0×';
      sBtn.classList.toggle('is-slow', isSlow);
    }
    document.querySelectorAll('.nav-btn[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });
  }

  function setTab(tab, extra = {}) {
    stopAllAudio();
    state.tab = tab;
    if (extra.hangulSubtab) state.hangulSubtab = extra.hangulSubtab;
    if (extra.travelScenario) state.travelScenario = extra.travelScenario;
    if (tab !== 'quiz') quizSession = null;
    saveState();
    updateHeaderControls();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (extra.scrollToGroup) {
      setTimeout(() => {
        document.getElementById(`group-${extra.scrollToGroup}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  /* ===================== 8. Render: HOME / ROADMAP ===================== */
  function renderHome() {
    const sCount = state.masteredSounds.length;
    const rCount = state.masteredBatchim.length + state.masteredRules.length;
    const rTotal = window.BATCHIM_7.length + window.SOUND_RULES.length;
    const favCount = state.favPhrases.length;

    const groupMastered = (gid) => window.HANGUL_40.filter((s) => s.group === gid && state.masteredSounds.includes(s.id)).length;
    const groupTotal = (gid) => window.HANGUL_40.filter((s) => s.group === gid).length;

    // Recommend next step dynamically
    let nextCta = { label: '开始第 1 课 · 10 个基本元音', action: () => setTab('hangul', { hangulSubtab: 'learn', scrollToGroup: 'basic-vowels' }) };
    if (groupMastered('basic-vowels') >= 10 && groupMastered('compound-vowels') < 11) {
      nextCta = { label: '继续第 2 课 · 11 个复合元音', action: () => setTab('hangul', { hangulSubtab: 'learn', scrollToGroup: 'compound-vowels' }) };
    } else if (groupMastered('compound-vowels') >= 11 && groupMastered('basic-consonants') < 14) {
      nextCta = { label: '继续第 3 课 · 14 个基本辅音', action: () => setTab('hangul', { hangulSubtab: 'learn', scrollToGroup: 'basic-consonants' }) };
    } else if (groupMastered('basic-consonants') >= 14 && groupMastered('tense-consonants') < 5) {
      nextCta = { label: '继续第 4 课 · 5 个紧音与三音辨析', action: () => setTab('hangul', { hangulSubtab: 'learn', scrollToGroup: 'tense-consonants' }) };
    } else if (sCount >= 40 && rCount < rTotal) {
      nextCta = { label: '进入第 5 课 · 收音与 5 大连音规则', action: () => setTab('hangul', { hangulSubtab: 'rules' }) };
    } else if (sCount >= 40) {
      nextCta = { label: '进入第 6 课 · 旅游实战场景演练', action: () => setTab('travel') };
    }

    const html = `
      <div class="view-panel">
        <section class="hero-banner">
          <div>
            <div class="hero-eyebrow">从零到出发 · 0 基础首尔原声教学</div>
            <h2 class="hero-heading">不用死记硬背，一步步学会 40 音和地道旅游韩语</h2>
            <p class="hero-desc">每个音节、词例与旅游场景都内置<strong>首尔母语级双音色（女声/男声）</strong>、0.7× 教学慢速、精准口型图解与真实连音标音，离线也能随时听读。</p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" id="home-next-cta">${esc(nextCta.label)} →</button>
              <button type="button" class="btn btn-secondary" id="home-quick-travel">✈️ 先看旅游急救句</button>
            </div>
          </div>

          <div class="progress-strip">
            <div class="prog-box">
              <div class="prog-label">40 音掌握</div>
              <div class="prog-val">${sCount}<span style="font-size:13px;font-weight:600;color:var(--ink-muted)">/40</span></div>
              <div class="prog-bar"><div class="prog-fill jade" style="width:${Math.round(sCount / 40 * 100)}%"></div></div>
            </div>
            <div class="prog-box">
              <div class="prog-label">收音与音变</div>
              <div class="prog-val">${rCount}<span style="font-size:13px;font-weight:600;color:var(--ink-muted)">/${rTotal}</span></div>
              <div class="prog-bar"><div class="prog-fill indigo" style="width:${Math.round(rCount / rTotal * 100)}%"></div></div>
            </div>
            <div class="prog-box">
              <div class="prog-label">收藏旅游句</div>
              <div class="prog-val">${favCount}<span style="font-size:13px;font-weight:600;color:var(--ink-muted)"> 句</span></div>
              <div class="prog-bar"><div class="prog-fill persimmon" style="width:${Math.min(100, Math.round(favCount / 15 * 100))}%"></div></div>
            </div>
          </div>
        </section>

        <!-- 1-Minute Hangul Visual Primer -->
        <section class="card primer-card">
          <button type="button" class="primer-toggle" id="btn-toggle-primer" aria-expanded="${state.primerOpen}">
            <span>🧩 1 分钟看懂韩文：其实就像搭乐高积木！</span>
            <span style="color:var(--ink-muted);font-size:13px">${state.primerOpen ? '收起 ▲' : '展开 ▼'}</span>
          </button>
          ${state.primerOpen ? `
          <div class="primer-body">
            <p style="margin:12px 0 0;font-size:13.5px;color:var(--ink-secondary)">
              韩文不是像汉字那样几千个独立字，而是<strong>表音拼图</strong>！只要认识 <strong>19 个辅音 + 21 个元音（合称 40 音）</strong>，像拼音一样拼成方块，就能直接读出菜单、地铁站名和咖啡名！点击下方积木听一听：
            </p>
            <div class="block-demo-grid">
              <button type="button" class="block-demo-card" data-speak="가">
                <div class="block-formula">
                  <span class="jamo-pill jamo-c">ㄱ</span> + <span class="jamo-pill jamo-v">ㅏ</span>
                </div>
                <div class="block-result">가</div>
                <div style="font-size:12.5px;color:var(--ink-secondary)">左右结构 · 竖形元音放右边</div>
              </button>
              <button type="button" class="block-demo-card" data-speak="고">
                <div class="block-formula">
                  <span class="jamo-pill jamo-c">ㄱ</span> + <span class="jamo-pill jamo-v">ㅗ</span>
                </div>
                <div class="block-result">고</div>
                <div style="font-size:12.5px;color:var(--ink-secondary)">上下结构 · 横形元音放下边</div>
              </button>
              <button type="button" class="block-demo-card" data-speak="한">
                <div class="block-formula">
                  <span class="jamo-pill jamo-c">ㅎ</span> + <span class="jamo-pill jamo-v">ㅏ</span> + <span class="jamo-pill jamo-b">ㄴ</span>
                </div>
                <div class="block-result">한</div>
                <div style="font-size:12.5px;color:var(--ink-secondary)">带收音 · 辅音放底部收尾</div>
              </button>
              <button type="button" class="block-demo-card" data-speak="아">
                <div class="block-formula">
                  <span class="jamo-pill jamo-c">ㅇ</span> + <span class="jamo-pill jamo-v">ㅏ</span>
                </div>
                <div class="block-result">아</div>
                <div style="font-size:12.5px;color:var(--ink-secondary)">ㅇ 在开头不发音 · 只负责占位</div>
              </button>
            </div>
          </div>` : ''}
        </section>

        <!-- 6-Stage Learning Path -->
        <div class="section-head">
          <div>
            <h2 class="section-title">循序渐进 · 6 步教学路径</h2>
            <p class="section-sub">推荐按顺序每天学 1 步，零基础 1 周就能看懂韩文招牌、开口点单！</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="home-ear-warmup">🎧 听音热身测验</button>
        </div>

        <div class="roadmap-list">
          <button type="button" class="step-card" data-go-group="basic-vowels">
            <div class="step-num jade">01</div>
            <div class="step-info">
              <h3 class="step-title">基本元音（10 音）</h3>
              <p class="step-desc">先攻克最易混的 ㅓ/ㅗ、ㅡ/ㅜ 口型差异</p>
              <div class="step-preview">ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ</div>
            </div>
            <div class="step-meta">
              <span class="tag tag-jade">${groupMastered('basic-vowels')}/${groupTotal('basic-vowels')}</span>
              <span style="color:var(--ink-muted);font-size:13px">进入 →</span>
            </div>
          </button>

          <button type="button" class="step-card" data-go-group="compound-vowels">
            <div class="step-num jade">02</div>
            <div class="step-info">
              <h3 class="step-title">复合元音（11 音）</h3>
              <p class="step-desc">两个元音一滑就成，解锁「와이파이 / 얼마예요」</p>
              <div class="step-preview">ㅐ ㅒ ㅔ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ</div>
            </div>
            <div class="step-meta">
              <span class="tag tag-jade">${groupMastered('compound-vowels')}/${groupTotal('compound-vowels')}</span>
              <span style="color:var(--ink-muted);font-size:13px">进入 →</span>
            </div>
          </button>

          <button type="button" class="step-card" data-go-group="basic-consonants">
            <div class="step-num indigo">03</div>
            <div class="step-info">
              <h3 class="step-title">基本辅音（14 音）</h3>
              <p class="step-desc">象形速记 + 听懂首尔词首微送气与词中浊化</p>
              <div class="step-preview">ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ</div>
            </div>
            <div class="step-meta">
              <span class="tag tag-indigo">${groupMastered('basic-consonants')}/${groupTotal('basic-consonants')}</span>
              <span style="color:var(--ink-muted);font-size:13px">进入 →</span>
            </div>
          </button>

          <button type="button" class="step-card" data-go-group="tense-consonants">
            <div class="step-num persimmon">04</div>
            <div class="step-info">
              <h3 class="step-title">双辅音紧音 & 平/送/紧辨析</h3>
              <p class="step-desc">用「气流 + 音调」三音对比彻底分清 가/카/까</p>
              <div class="step-preview">ㄲ ㄸ ㅃ ㅆ ㅉ · 易混对比台</div>
            </div>
            <div class="step-meta">
              <span class="tag tag-persimmon">${groupMastered('tense-consonants')}/${groupTotal('tense-consonants')}</span>
              <span style="color:var(--ink-muted);font-size:13px">进入 →</span>
            </div>
          </button>

          <button type="button" class="step-card" id="step-go-rules">
            <div class="step-num ochre">05</div>
            <div class="step-info">
              <h3 class="step-title">7 大收音 & 5 条必学连音规则</h3>
              <p class="step-desc">秒懂为什么 감사합니다 读 [감사함니다]、한국어 读 [한구거]</p>
              <div class="step-preview">악 안 앋 알 암 압 앙 · 连音/鼻音/送气</div>
            </div>
            <div class="step-meta">
              <span class="tag tag-ochre">${rCount}/${rTotal}</span>
              <span style="color:var(--ink-muted);font-size:13px">进入 →</span>
            </div>
          </button>

          <button type="button" class="step-card" id="step-go-travel">
            <div class="step-num persimmon">06</div>
            <div class="step-info">
              <h3 class="step-title">旅游实战 · 10 大高频场景</h3>
              <p class="step-desc">96 句地道表达 + 双人情景对话 + 全屏「给韩国人看」字卡</p>
              <div class="step-preview">餐厅 · 咖啡 · 购物退税 · 地铁打车 · 酒店 · 应急</div>
            </div>
            <div class="step-meta">
              <span class="tag tag-persimmon">10 场景</span>
              <span style="color:var(--ink-muted);font-size:13px">进入 →</span>
            </div>
          </button>
        </div>
      </div>
    `;

    const main = document.getElementById('app-main');
    main.innerHTML = html;

    document.getElementById('home-next-cta')?.addEventListener('click', nextCta.action);
    document.getElementById('home-quick-travel')?.addEventListener('click', () => setTab('travel'));
    document.getElementById('home-ear-warmup')?.addEventListener('click', () => { setTab('quiz'); startQuiz('sounds-confusable'); });
    document.getElementById('btn-toggle-primer')?.addEventListener('click', () => {
      state.primerOpen = !state.primerOpen;
      saveState();
      renderHome();
    });
    main.querySelectorAll('[data-go-group]').forEach((btn) => {
      btn.addEventListener('click', () => setTab('hangul', { hangulSubtab: 'learn', scrollToGroup: btn.dataset.goGroup }));
    });
    document.getElementById('step-go-rules')?.addEventListener('click', () => setTab('hangul', { hangulSubtab: 'rules' }));
    document.getElementById('step-go-travel')?.addEventListener('click', () => setTab('travel'));
  }

  /* ===================== 9. Render: 40-SOUND ACADEMY ===================== */
  function renderHangul() {
    const sub = state.hangulSubtab || 'learn';
    let bodyHtml = '';

    if (sub === 'learn') {
      bodyHtml = window.HANGUL_GROUPS.map((grp) => {
        const items = window.HANGUL_40.filter((s) => s.group === grp.id);
        const done = items.filter((s) => state.masteredSounds.includes(s.id)).length;
        return `
          <section class="group-block" id="group-${grp.id}">
            <div class="section-head">
              <div>
                <h2 class="section-title">${esc(grp.title)} <span class="ko" style="font-size:14.5px;font-weight:600;color:var(--ink-muted)">${esc(grp.koTitle)}</span></h2>
              </div>
              <div style="display:flex;gap:6px;align-items:center">
                <span class="tag tag-${grp.color}">${esc(grp.badge)}</span>
                <span class="tag tag-neutral">${done}/${items.length} 已掌握</span>
              </div>
            </div>
            <div class="group-intro ${grp.color}">${esc(grp.intro)}</div>
            <div class="sound-grid">
              ${items.map((s) => {
                const isDone = state.masteredSounds.includes(s.id);
                return `
                  <button type="button" class="sound-tile ${isDone ? 'mastered' : ''}" data-open-sound="${s.id}" id="tile-${s.id}">
                    <span class="sound-tile-char">${esc(s.char)}</span>
                    <span class="sound-tile-rr">${esc(s.rr)}</span>
                    <span class="sound-tile-syl">${s.type === 'consonant' ? esc(s.syllable) + ' · ' + esc(s.name) : esc(s.syllable)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('');
    } else if (sub === 'contrast') {
      bodyHtml = renderConfusableLabHtml();
    } else if (sub === 'builder') {
      bodyHtml = renderComposerHtml();
    } else if (sub === 'rules') {
      bodyHtml = renderBatchimAndRulesHtml();
    }

    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="view-panel">
        <div class="subtabs" role="tablist">
          <button type="button" class="subtab-btn ${sub === 'learn' ? 'active' : ''}" data-hsub="learn">🔤 40音</button>
          <button type="button" class="subtab-btn ${sub === 'contrast' ? 'active' : ''}" data-hsub="contrast">⚡ 易混对比</button>
          <button type="button" class="subtab-btn ${sub === 'builder' ? 'active' : ''}" data-hsub="builder">🧱 拼读工坊</button>
          <button type="button" class="subtab-btn ${sub === 'rules' ? 'active' : ''}" data-hsub="rules">⚓ 收音连音</button>
        </div>
        ${bodyHtml}
      </div>
    `;

    main.querySelectorAll('[data-hsub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllAudio();
        state.hangulSubtab = btn.dataset.hsub;
        saveState();
        renderHangul();
      });
    });

    if (sub === 'learn') {
      main.querySelectorAll('[data-open-sound]').forEach((btn) => {
        btn.addEventListener('click', () => openStudio(btn.dataset.openSound));
      });
    } else if (sub === 'contrast') {
      bindConfusableEvents(main);
    } else if (sub === 'builder') {
      bindComposerEvents(main);
    } else if (sub === 'rules') {
      bindRulesEvents(main);
    }
  }

  function renderConfusableLabHtml() {
    const trinaryHtml = window.CONFUSABLE_LAB.trinary.map((row) => `
      <div class="card trinary-card" id="${row.id}">
        <div class="section-head" style="margin-bottom:4px">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:750">${esc(row.title)}</h3>
            <p style="margin:2px 0 0;font-size:13px;color:var(--ink-secondary)">${esc(row.desc)}</p>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="speak-btn" data-play-tri="${row.id}" data-kind="syl">▶ 连播音节</button>
            <button type="button" class="speak-btn slow-btn" data-play-tri="${row.id}" data-kind="word">▶ 连播真词</button>
          </div>
        </div>
        <div class="trinary-row">
          ${row.items.map((it, idx) => `
            <div class="tri-cell" data-tri-cell="${row.id}-${idx}">
              <span class="tag ${idx === 0 ? 'tag-indigo' : idx === 1 ? 'tag-ochre' : 'tag-persimmon'}">${esc(it.role)}</span>
              <div class="tri-syl">${esc(it.syl)}</div>
              <div style="font-size:12px;font-weight:650;color:var(--ink)">${esc(it.airflow)} · ${esc(it.pitch)}</div>
              <div style="font-size:12px;color:var(--ink-secondary);margin:3px 0 9px">${esc(it.note)}</div>
              <div style="display:flex;gap:6px;justify-content:center">
                <button type="button" class="btn btn-secondary btn-xs" data-speak="${esc(it.syl)}">🔊 ${esc(it.syl)}</button>
                <button type="button" class="btn btn-secondary btn-xs" data-speak="${esc(it.word)}">🔊 <span class="ko">${esc(it.word)}</span> ${esc(it.wordZh)}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    const vowelsHtml = window.CONFUSABLE_LAB.vowels.map((vp) => `
      <div class="card trinary-card">
        <div class="section-head" style="margin-bottom:4px">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:750">${esc(vp.title)}</h3>
            <p style="margin:3px 0 0;font-size:13px;color:var(--ink-secondary)">${esc(vp.tip)}</p>
          </div>
          <button type="button" class="speak-btn" data-play-vpair="${vp.id}">▶ 对比连播</button>
        </div>
        <div class="trinary-row">
          ${[vp.left, vp.right].map((side, idx) => `
            <div class="tri-cell" data-vp-cell="${vp.id}-${idx}">
              <div style="font-size:12px;font-weight:700;color:var(--jade)">${esc(side.label)}</div>
              <div class="tri-syl">${esc(side.syl)}</div>
              <div style="display:flex;gap:6px;justify-content:center;margin-top:8px">
                <button type="button" class="btn btn-secondary btn-xs" data-speak="${esc(side.syl)}">🔊 听音</button>
                <button type="button" class="btn btn-secondary btn-xs" data-speak="${esc(side.word)}">🔊 <span class="ko">${esc(side.word)}</span> (${esc(side.wordZh)})</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    return `
      <div class="callout-tip callout-mnemonic" style="margin-bottom:16px">
        <strong>🧪 纸巾小实验（超有效！）：</strong>拿一张薄纸巾轻放在嘴前 5 厘米处，依次跟着原声读 <strong>가 · 카 · 까</strong>：<br>
        <strong>松音 ㄱ</strong>（纸巾微颤 + 音调低）→ <strong>送气音 ㅋ</strong>（纸巾大幅吹起 + 音调高）→ <strong>紧音 ㄲ</strong>（纸巾纹丝不动 + 声音脆亮高）！
      </div>
      <div class="section-head">
        <div>
          <h2 class="section-title">平音 · 送气音 · 紧音 铁三角对比</h2>
          <p class="section-sub">点击「连播音节」或「连播真词」，边听边对比高亮卡片，3 分钟打开耳朵！</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-go-confusable-quiz">🔥 立刻听辨特训</button>
      </div>
      ${trinaryHtml}
      <div class="section-head" style="margin-top:24px">
        <div>
          <h2 class="section-title">易混元音 & 词首/词中浊化对比</h2>
          <p class="section-sub">把最容易发串音的元音和真实浊化词放在一起反复听</p>
        </div>
      </div>
      ${vowelsHtml}
    `;
  }

  function bindConfusableEvents(container) {
    document.getElementById('btn-go-confusable-quiz')?.addEventListener('click', () => {
      setTab('quiz');
      startQuiz('sounds-confusable');
    });
    container.querySelectorAll('[data-play-tri]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = window.CONFUSABLE_LAB.trinary.find((r) => r.id === btn.dataset.playTri);
        if (!row) return;
        const kind = btn.dataset.kind;
        const seq = row.items.map((it) => ({ text: kind === 'word' ? it.word : it.syl, pauseMs: 420 }));
        playSequence(seq, (idx) => {
          container.querySelectorAll('.tri-cell.highlight').forEach((c) => c.classList.remove('highlight'));
          container.querySelector(`[data-tri-cell="${row.id}-${idx}"]`)?.classList.add('highlight');
        }, () => {
          container.querySelectorAll('.tri-cell.highlight').forEach((c) => c.classList.remove('highlight'));
        });
      });
    });
    container.querySelectorAll('[data-play-vpair]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vp = window.CONFUSABLE_LAB.vowels.find((v) => v.id === btn.dataset.playVpair);
        if (!vp) return;
        const seq = [
          { text: vp.left.word, pauseMs: 480 },
          { text: vp.right.word, pauseMs: 400 }
        ];
        playSequence(seq, (idx) => {
          container.querySelectorAll('.tri-cell.highlight').forEach((c) => c.classList.remove('highlight'));
          container.querySelector(`[data-vp-cell="${vp.id}-${idx}"]`)?.classList.add('highlight');
        }, () => {
          container.querySelectorAll('.tri-cell.highlight').forEach((c) => c.classList.remove('highlight'));
        });
      });
    });
  }

  function renderComposerHtml() {
    const C = window.HANGUL_COMPOSER;
    const init = C.initials[composer.i];
    const med = C.medials[composer.m];
    const fin = C.finals[composer.f];
    const composed = String.fromCharCode(0xAC00 + (init.idx * 21 + med.idx) * 28 + fin.idx);
    const rrStr = `${init.rr}${med.rr}${fin.rr}`;
    const layoutText = fin.idx > 0
      ? '上中下 / 左右+收音结构'
      : (med.layout === 'right' ? '左右拼合（竖形元音居右）' : med.layout === 'below' ? '上下拼合（横形元音居下）' : '包围拼合（复合元音右+下）');

    const initMap = Object.fromEntries(C.initials.map((x) => [x.ch, x.idx]));
    const medMap = Object.fromEntries(C.medials.map((x) => [x.ch, x.idx]));

    return `
      <div class="section-head">
        <div>
          <h2 class="section-title">🧱 韩文拼读工坊</h2>
          <p class="section-sub">任意挑选「辅音 + 元音 + 收音」实时拼出方块字，点字立刻发标准首尔音！</p>
        </div>
      </div>

      <div class="composer-stage">
        <div class="card composer-output-card">
          <div class="block-formula">
            <span class="jamo-pill jamo-c">${esc(init.ch)}</span>
            <span>+</span>
            <span class="jamo-pill jamo-v">${esc(med.ch)}</span>
            ${fin.idx > 0 ? `<span>+</span><span class="jamo-pill jamo-b">${esc(fin.ch)}</span>` : ''}
          </div>
          <div class="composer-big-char" id="composer-big-char" role="button" tabindex="0" title="点击朗读">${esc(composed)}</div>
          <div style="font-size:17px;font-weight:750;margin-bottom:4px">[ ${esc(rrStr)} ]</div>
          <div style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:14px">${esc(layoutText)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
            <button type="button" class="speak-btn" id="btn-composer-play">🔊 原声朗读</button>
            <button type="button" class="speak-btn slow-btn" id="btn-composer-slow">🐢 0.7× 慢速</button>
          </div>
        </div>

        <div class="card card-pad">
          <div class="picker-group">
            <div class="picker-label"><span class="tag tag-indigo">1. 声母（初声 19）</span></div>
            <div class="picker-chips">
              ${C.initials.map((it, idx) => `
                <button type="button" class="jamo-pick-btn ${composer.i === idx ? 'active' : ''}" data-pick-i="${idx}">${esc(it.ch)}</button>
              `).join('')}
            </div>
          </div>

          <div class="picker-group">
            <div class="picker-label"><span class="tag tag-jade">2. 元音（中声 21）</span></div>
            <div class="picker-chips">
              ${C.medials.map((it, idx) => `
                <button type="button" class="jamo-pick-btn ${composer.m === idx ? 'active-jade' : ''}" data-pick-m="${idx}">${esc(it.ch)}</button>
              `).join('')}
            </div>
          </div>

          <div class="picker-group" style="margin-bottom:0">
            <div class="picker-label"><span class="tag tag-ochre">3. 可选收音（7 代表音）</span></div>
            <div class="picker-chips">
              ${C.finals.map((it, idx) => `
                <button type="button" class="jamo-pick-btn ${composer.f === idx ? 'active-ochre' : ''}" data-pick-f="${idx}" style="font-size:14px;padding:0 11px">${esc(it.label)}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="section-head">
        <div>
          <h2 class="section-title">📋 经典 14×10 基础拼读表（가나다라 表）</h2>
          <p class="section-sub">全部 140 个基础音节均内置首尔真人级 MP3！点任意格子即刻发声，像查九九乘法表一样顺手</p>
        </div>
      </div>
      <div class="matrix-scroll">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>辅 \ 元</th>
              ${C.matrixCols.map((c) => `<th>${esc(c)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${C.matrixRows.map((r) => `
              <tr>
                <th>${esc(r)}</th>
                ${C.matrixCols.map((c) => {
                  const ch = String.fromCharCode(0xAC00 + (initMap[r] * 21 + medMap[c]) * 28);
                  return `<td><button type="button" class="matrix-cell-btn" data-matrix-char="${esc(ch)}">${esc(ch)}</button></td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function bindComposerEvents(container) {
    const playCurrent = (slow = false) => {
      const C = window.HANGUL_COMPOSER;
      const ch = String.fromCharCode(0xAC00 + (C.initials[composer.i].idx * 21 + C.medials[composer.m].idx) * 28 + C.finals[composer.f].idx);
      speakKorean(ch, { slow });
    };
    document.getElementById('composer-big-char')?.addEventListener('click', () => playCurrent(false));
    document.getElementById('btn-composer-play')?.addEventListener('click', () => playCurrent(false));
    document.getElementById('btn-composer-slow')?.addEventListener('click', () => playCurrent(true));

    container.querySelectorAll('[data-pick-i]').forEach((b) => b.addEventListener('click', () => {
      composer.i = Number(b.dataset.pickI);
      renderHangul();
      playCurrent(false);
    }));
    container.querySelectorAll('[data-pick-m]').forEach((b) => b.addEventListener('click', () => {
      composer.m = Number(b.dataset.pickM);
      renderHangul();
      playCurrent(false);
    }));
    container.querySelectorAll('[data-pick-f]').forEach((b) => b.addEventListener('click', () => {
      composer.f = Number(b.dataset.pickF);
      renderHangul();
      playCurrent(false);
    }));
    container.querySelectorAll('[data-matrix-char]').forEach((b) => b.addEventListener('click', () => {
      container.querySelectorAll('.matrix-cell-btn.active').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      speakKorean(b.dataset.matrixChar);
    }));
  }

  function renderBatchimAndRulesHtml() {
    const batHtml = window.BATCHIM_7.map((b) => {
      const done = state.masteredBatchim.includes(b.id);
      return `
        <article class="card batchim-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <div style="display:flex;align-items:center;gap:10px">
              <button type="button" class="brand-seal" style="width:46px;height:46px;font-size:24px;background:var(--${b.color})" data-speak="${esc(b.sample)}" title="点击听收音样例">${esc(b.sample)}</button>
              <div>
                <div style="font-size:16px;font-weight:800">代表音 <span class="ko">${esc(b.rep)}</span> <span class="mono" style="font-size:13px;color:var(--ink-secondary)">${esc(b.ipa)}</span></div>
                <div style="font-size:12px;color:var(--ink-secondary)">涵盖：${esc(b.groupChars)}</div>
              </div>
            </div>
            <button type="button" class="btn btn-xs ${done ? 'btn-jade' : 'btn-secondary'}" data-toggle-bat="${b.id}">${done ? '✓ 已掌握' : '标记学会'}</button>
          </div>
          <span class="tag tag-${b.color}" style="align-self:flex-start">${esc(b.type)}</span>
          <p style="margin:0;font-size:13.5px;color:var(--ink)">${esc(b.how)}</p>
          <div style="font-size:12.5px;color:var(--ink-secondary);background:var(--bg-subtle);padding:8px 10px;border-radius:10px">💡 ${esc(b.tip)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${b.words.map((w) => `
              <button type="button" class="btn btn-secondary btn-xs" data-speak="${esc(w.ko)}">
                🔊 <span class="ko" style="font-weight:750">${esc(w.ko)}</span>
                ${w.pron !== w.ko ? `<span class="ko" style="color:var(--jade)">[${esc(w.pron)}]</span>` : ''}
                <span style="color:var(--ink-secondary)">${esc(w.zh)}</span>
              </button>
            `).join('')}
          </div>
        </article>
      `;
    }).join('');

    const rulesHtml = window.SOUND_RULES.map((r) => {
      const done = state.masteredRules.includes(r.id);
      return `
        <article class="card rule-card">
          <div class="section-head" style="margin-bottom:6px">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <span class="tag tag-indigo">规则 ${esc(r.num)}</span>
              <h3 style="margin:0;font-size:17px;font-weight:800">${esc(r.name)} <span class="ko" style="font-weight:600;color:var(--ink-muted)">${esc(r.koName)}</span></h3>
              <span class="tag tag-ochre">${esc(r.badge)}</span>
            </div>
            <button type="button" class="btn btn-xs ${done ? 'btn-jade' : 'btn-secondary'}" data-toggle-rule="${r.id}">${done ? '✓ 已掌握' : '标记学会'}</button>
          </div>
          <div class="rule-formula">${esc(r.formula)}</div>
          <p style="margin:0 0 8px;font-size:14px">${esc(r.summary)}</p>
          <p style="margin:0 0 12px;font-size:12.5px;color:var(--ink-secondary)">📌 ${esc(r.note)}</p>
          <div class="example-word-list">
            ${r.examples.map((ex) => `
              <button type="button" class="example-word-btn" data-speak="${esc(ex.ko)}">
                <div>
                  <div class="ko" style="font-size:17px;font-weight:800">${esc(ex.ko)} <span style="color:var(--jade);font-size:14.5px">→ [${esc(ex.pron)}]</span></div>
                  <div style="font-size:12.5px;color:var(--ink-secondary)">${esc(ex.zh)} · ${esc(ex.explain)}</div>
                </div>
                <span style="color:var(--persimmon);font-size:15px">🔊</span>
              </button>
            `).join('')}
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="section-head">
        <div>
          <h2 class="section-title">⚓ 收音（받침）其实只有 7 个读音！</h2>
          <p class="section-sub">写在韩文字最底部的辅音叫「收音」。别被 27 种拼写吓到——单独发声时全都归拢成下面 7 个代表音！</p>
        </div>
      </div>
      <div class="batchim-grid">${batHtml}</div>

      <div class="section-head">
        <div>
          <h2 class="section-title">🔗 旅游必懂 5 大核心音变</h2>
          <p class="section-sub">学会这 5 条，你就能瞬间听懂为什么「감사합니다」读作 [감사함니다]、「식당」读作 [식땅]！</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-go-rules-quiz">🎧 测测音变掌握度</button>
      </div>
      ${rulesHtml}
    `;
  }

  function bindRulesEvents(container) {
    container.querySelectorAll('[data-toggle-bat]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.toggleBat;
        if (state.masteredBatchim.includes(id)) state.masteredBatchim = state.masteredBatchim.filter((x) => x !== id);
        else state.masteredBatchim.push(id);
        saveState();
        renderHangul();
      });
    });
    container.querySelectorAll('[data-toggle-rule]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.toggleRule;
        if (state.masteredRules.includes(id)) state.masteredRules = state.masteredRules.filter((x) => x !== id);
        else state.masteredRules.push(id);
        saveState();
        renderHangul();
      });
    });
    document.getElementById('btn-go-rules-quiz')?.addEventListener('click', () => {
      setTab('quiz');
      startQuiz('rules');
    });
  }

  /* ===================== 10. Interactive 40-Sound Phonetics Studio Modal ===================== */
  function openStudio(soundId) {
    studioSoundId = soundId;
    renderStudio();
    const s = SOUND_BY_ID[soundId];
    if (s) setTimeout(() => speakKorean(s.syllable), 90);
  }

  function closeStudio() {
    studioSoundId = null;
    stopAllAudio();
    document.getElementById('studio-root').innerHTML = '';
  }

  function renderStudio() {
    const root = document.getElementById('studio-root');
    if (!studioSoundId || !SOUND_BY_ID[studioSoundId]) {
      root.innerHTML = '';
      return;
    }
    const s = SOUND_BY_ID[studioSoundId];
    const idx = window.HANGUL_40.findIndex((x) => x.id === s.id);
    const prev = window.HANGUL_40[(idx - 1 + window.HANGUL_40.length) % window.HANGUL_40.length];
    const next = window.HANGUL_40[(idx + 1) % window.HANGUL_40.length];
    const isMastered = state.masteredSounds.includes(s.id);
    const isFav = state.favSounds.includes(s.id);

    const airflowLabels = ['零送气（纸巾不动 🔒）', '自然平稳气流', '柔和微送气 💨', '强劲喷气（吹动纸巾 💨💨）'];
    const pitchLabels = { low: '词首偏低音 ↓', mid: '自然平稳音 →', high: '起音偏高亮 ↑' };

    root.innerHTML = `
      <div class="modal-backdrop" id="studio-backdrop" role="dialog" aria-modal="true" aria-label="${esc(s.char)} 发音精讲">
        <div class="studio-sheet">
          <div class="studio-head">
            <div style="display:flex;align-items:center;gap:8px">
              <button type="button" class="btn btn-secondary btn-xs" id="studio-prev">← ${esc(prev.char)}</button>
              <span style="font-size:13px;font-weight:700;color:var(--ink-secondary)">${idx + 1} / 40</span>
              <button type="button" class="btn btn-secondary btn-xs" id="studio-next">${esc(next.char)} →</button>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button type="button" class="btn btn-xs ${isFav ? 'btn-primary' : 'btn-secondary'}" id="studio-fav">${isFav ? '★ 已收藏' : '☆ 收藏'}</button>
              <button type="button" class="btn btn-xs ${isMastered ? 'btn-jade' : 'btn-secondary'}" id="studio-master">${isMastered ? '✓ 已掌握' : '标记掌握'}</button>
              <button type="button" class="btn-icon" id="studio-close" aria-label="关闭" style="width:32px;height:32px">✕</button>
            </div>
          </div>

          <div class="studio-body">
            <!-- Hero Sound & Controls -->
            <div class="studio-hero">
              <div class="studio-glyph-box" id="studio-glyph-tap" title="点击发声">
                <div class="studio-glyph">${esc(s.char)}</div>
                <div class="ko" style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px">${s.type === 'consonant' ? `代表音 ${esc(s.syllable)}` : `写法 ${esc(s.syllable)}`}</div>
              </div>
              <div>
                <div class="studio-phonetics">
                  <span class="studio-rr">${esc(s.rr)}</span>
                  <span class="studio-ipa">${esc(s.ipa)}</span>
                  <span class="tag ${s.type === 'vowel' ? 'tag-jade' : s.group === 'tense-consonants' ? 'tag-persimmon' : 'tag-indigo'}">${s.type === 'vowel' ? '元音' : s.group === 'tense-consonants' ? '双辅音(紧音)' : '基本辅音'}</span>
                </div>
                ${state.settings.showCrutch ? `<div style="font-size:13px;color:var(--ink-secondary);margin-bottom:6px">辅助感知：${esc(s.crutch)}</div>` : ''}
                <div class="studio-audio-row">
                  <button type="button" class="speak-btn" id="studio-play-norm">🔊 ${s.type === 'consonant' ? `听音节「${esc(s.syllable)}」` : `听原声「${esc(s.syllable)}」`}</button>
                  <button type="button" class="speak-btn slow-btn" id="studio-play-slow">🐢 0.7× 慢速</button>
                  ${s.type === 'consonant' ? `<button type="button" class="btn btn-secondary btn-xs" id="studio-play-name">🏷️ 字母本名「${esc(s.name)}」</button>` : ''}
                </div>
                <div class="studio-audio-row">
                  <button type="button" class="rec-btn" id="studio-rec-btn">🎙️ 跟读录音</button>
                  ${lastRecUrl && lastRecKey === s.id ? `<button type="button" class="btn btn-secondary btn-xs" id="studio-play-rec">▶ 听我的发音</button>` : ''}
                </div>
              </div>
            </div>

            <!-- Mouth Diagram + Stroke Writing Pad -->
            <div class="studio-two-col">
              <div class="mouth-panel">
                <div style="font-size:13.5px;font-weight:800;margin-bottom:4px">👄 口型与舌位精讲</div>
                <div class="mouth-visual-row">
                  <div class="mouth-svg-wrap">${renderMouthSVG(s.mouth.shape)}</div>
                  <div style="font-size:13px;line-height:1.55">
                    <div><strong>嘴唇：</strong>${esc(s.mouth.lips)}</div>
                    <div style="margin-top:3px"><strong>舌位：</strong>${esc(s.mouth.tongue)}</div>
                  </div>
                </div>
                <div class="meter-row">
                  <span><strong>气流：</strong>
                    <span class="airflow-bars" aria-hidden="true">
                      <span class="airflow-bar ${s.airflow >= 1 ? 'on' : ''}"></span>
                      <span class="airflow-bar ${s.airflow >= 2 ? 'on' : ''}"></span>
                      <span class="airflow-bar ${s.airflow >= 3 ? 'on' : ''}"></span>
                    </span>
                    ${esc(airflowLabels[s.airflow])}
                  </span>
                  <span><strong>首尔音调：</strong>${esc(pitchLabels[s.pitch])}</span>
                </div>
                <p style="margin:10px 0 0;font-size:13.5px;color:var(--ink)">${esc(s.guide)}</p>
              </div>

              <div class="writing-panel">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div style="font-size:13.5px;font-weight:800">✍️ 笔顺演示 & 手指描红</div>
                  <div style="display:flex;gap:6px">
                    <button type="button" class="btn btn-secondary btn-xs" id="btn-replay-stroke">▶ 播笔顺</button>
                    <button type="button" class="btn btn-secondary btn-xs" id="btn-clear-trace">清空</button>
                  </div>
                </div>
                <div class="writing-workspace">
                  <div class="stroke-box">${renderStrokeSVG(s.strokes)}</div>
                  <div class="trace-canvas-wrap">
                    <div class="trace-guide-char">${esc(s.char)}</div>
                    <canvas id="trace-canvas" class="trace-canvas"></canvas>
                  </div>
                </div>
                <div style="font-size:12px;color:var(--ink-muted);margin-top:7px">左侧看官方笔顺（从左到右、从上到下），右侧直接用手指/鼠标临摹书写！</div>
              </div>
            </div>

            <!-- Mnemonic & Common Trap -->
            <div class="callout-tip callout-mnemonic"><strong>✨ 象形速记：</strong>${esc(s.mnemonic)}</div>
            <div class="callout-tip callout-trap"><strong>⚠️ 零基础避坑提醒：</strong>${esc(s.trap)}</div>

            <!-- Curated Real Examples -->
            <div style="font-size:14px;font-weight:800;margin:14px 0 9px">🧩 实战高频例词（点击听首尔原声）</div>
            <div class="example-word-list">
              ${s.examples.map((ex) => `
                <button type="button" class="example-word-btn" data-speak="${esc(ex.ko)}">
                  <div>
                    <div class="ko" style="font-size:18px;font-weight:800">${esc(ex.ko)}
                      ${ex.pron !== ex.ko ? `<span style="font-size:13.5px;color:var(--jade)">[${esc(ex.pron)}]</span>` : ''}
                    </div>
                    <div style="font-size:12.5px;color:var(--ink-secondary)">${esc(ex.rr)} · ${esc(ex.zh)}</div>
                  </div>
                  <span style="color:var(--persimmon);font-size:15px">🔊</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind events inside studio
    document.getElementById('studio-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'studio-backdrop') closeStudio();
    });
    document.getElementById('studio-close')?.addEventListener('click', closeStudio);
    document.getElementById('studio-prev')?.addEventListener('click', () => openStudio(prev.id));
    document.getElementById('studio-next')?.addEventListener('click', () => openStudio(next.id));

    document.getElementById('studio-glyph-tap')?.addEventListener('click', () => speakKorean(s.syllable));
    document.getElementById('studio-play-norm')?.addEventListener('click', (e) => speakKorean(s.syllable, { slow: false, btnEl: e.currentTarget }));
    document.getElementById('studio-play-slow')?.addEventListener('click', (e) => speakKorean(s.syllable, { slow: true, btnEl: e.currentTarget }));
    document.getElementById('studio-play-name')?.addEventListener('click', (e) => speakKorean(s.name, { btnEl: e.currentTarget }));

    document.getElementById('studio-master')?.addEventListener('click', () => {
      if (state.masteredSounds.includes(s.id)) state.masteredSounds = state.masteredSounds.filter((x) => x !== s.id);
      else state.masteredSounds.push(s.id);
      saveState();
      renderStudio();
      if (state.tab === 'hangul') renderHangul();
    });
    document.getElementById('studio-fav')?.addEventListener('click', () => {
      if (state.favSounds.includes(s.id)) state.favSounds = state.favSounds.filter((x) => x !== s.id);
      else state.favSounds.push(s.id);
      saveState();
      renderStudio();
    });

    const recBtn = document.getElementById('studio-rec-btn');
    recBtn?.addEventListener('click', () => {
      toggleRecord(s.id, (status) => {
        if (status === 'recording') {
          recBtn.classList.add('recording');
          recBtn.textContent = '⏹ 点击停止录音...';
        } else {
          renderStudio();
        }
      });
    });
    document.getElementById('studio-play-rec')?.addEventListener('click', playLastRecording);

    document.getElementById('btn-replay-stroke')?.addEventListener('click', animateStrokes);
    requestAnimationFrame(() => {
      animateStrokes();
      initTraceCanvas();
    });
  }

  /* ===================== 11. Render: TRAVEL KOREAN ===================== */
  function renderTravel() {
    const activeScId = state.travelScenario || 'greetings';
    const q = (state.travelSearch || '').trim().toLowerCase();

    const pillsHtml = [
      ...window.TRAVEL_SCENARIOS.map((sc) => `
        <button type="button" class="scenario-pill ${!q && activeScId === sc.id ? 'active' : ''}" data-sc="${sc.id}">
          <span>${sc.icon}</span><span>${esc(sc.title)}</span>
        </button>
      `),
      `<button type="button" class="scenario-pill ${!q && activeScId === '__numbers' ? 'active' : ''}" data-sc="__numbers">🔢 旅游数字</button>`,
      `<button type="button" class="scenario-pill ${!q && activeScId === '__signs' ? 'active' : ''}" data-sc="__signs">🪧 街头招牌</button>`
    ].join('');

    let contentHtml = '';
    if (q) {
      const matched = ALL_PHRASES.filter((p) =>
        p.zh.toLowerCase().includes(q) ||
        p.ko.toLowerCase().includes(q) ||
        p.rr.toLowerCase().includes(q) ||
        p.pron.toLowerCase().includes(q) ||
        p.tip.toLowerCase().includes(q)
      );
      contentHtml = `
        <div class="section-head">
          <div>
            <h2 class="section-title">搜索结果：共 ${matched.length} 句</h2>
            <p class="section-sub">点击韩文听原声，或点「给韩国人看」全屏大字展示</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-search">清空搜索</button>
        </div>
        ${matched.length ? `<div class="phrase-list">${matched.map(renderPhraseCardHtml).join('')}</div>`
          : `<div class="card card-pad" style="text-align:center;color:var(--ink-secondary)">没有找到包含「${esc(q)}」的句子，试试搜「辣 / 刷卡 / 咖啡 / 洗手间 / 退税」吧！</div>`}
      `;
    } else if (activeScId === '__numbers') {
      contentHtml = renderNumbersHtml();
    } else if (activeScId === '__signs') {
      contentHtml = renderSignsHtml();
    } else {
      const sc = window.TRAVEL_SCENARIOS.find((x) => x.id === activeScId) || window.TRAVEL_SCENARIOS[0];
      contentHtml = `
        <div class="section-head">
          <div>
            <h2 class="section-title">${sc.icon} ${esc(sc.title)} <span class="ko" style="font-size:14.5px;font-weight:600;color:var(--ink-muted)">${esc(sc.koTitle)}</span></h2>
            <p class="section-sub">${esc(sc.desc)}</p>
          </div>
        </div>

        ${sc.dialogue ? renderDialogueCardHtml(sc) : ''}

        <div class="section-head" style="margin-top:6px">
          <h3 style="margin:0;font-size:16px;font-weight:800">核心实用句（${sc.phrases.length} 句）</h3>
          <span style="font-size:12.5px;color:var(--ink-muted)">绿色括号 [ ] 为首尔真实连音读法</span>
        </div>
        <div class="phrase-list">
          ${sc.phrases.map(renderPhraseCardHtml).join('')}
        </div>
      `;
    }

    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="view-panel">
        <div class="travel-search-row">
          <input type="search" id="travel-search-input" class="search-input" placeholder="🔍 搜索场景句：例如 咖啡、不辣、退税、洗手间、打车..." value="${esc(state.travelSearch)}" />
          <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-crutch-quick">${state.settings.showCrutch ? '🙈 隐藏谐音' : '👀 显示谐音'}</button>
        </div>
        <div class="scenario-scroll" role="tablist">${pillsHtml}</div>
        ${contentHtml}
      </div>
    `;

    // Bind events
    const searchEl = document.getElementById('travel-search-input');
    searchEl?.addEventListener('input', (e) => {
      state.travelSearch = e.target.value;
      renderTravel();
      const el = document.getElementById('travel-search-input');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.getElementById('btn-clear-search')?.addEventListener('click', () => {
      state.travelSearch = '';
      renderTravel();
    });
    document.getElementById('btn-toggle-crutch-quick')?.addEventListener('click', () => {
      state.settings.showCrutch = !state.settings.showCrutch;
      saveState();
      renderTravel();
      showToast(state.settings.showCrutch ? '已开启零基础辅助谐音' : '已切换「脱拐杖模式」：直接看韩文与连音最准确！');
    });

    main.querySelectorAll('[data-sc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllAudio();
        state.travelSearch = '';
        state.travelScenario = btn.dataset.sc;
        roleplayMode = false;
        activeDialogueIdx = -1;
        saveState();
        renderTravel();
      });
    });

    bindPhraseCardEvents(main);
    bindDialogueEvents(main);
    document.getElementById('btn-toggle-sign-zh')?.addEventListener('click', () => {
      state.signHideZh = !state.signHideZh;
      renderTravel();
    });
  }

  function renderPhraseCardHtml(p) {
    const isFav = state.favPhrases.includes(p.id);
    const hasDiffPron = p.pron && p.pron !== p.ko;
    return `
      <article class="card phrase-card" id="phrase-${p.id}">
        <div class="phrase-top">
          <div>
            <div class="phrase-zh">${esc(p.zh)}</div>
            ${p.rule ? `<span class="tag tag-jade" style="margin-top:4px">🔗 ${esc(p.rule)}</span>` : ''}
          </div>
          <button type="button" class="btn-icon" data-fav-phrase="${p.id}" aria-label="收藏该句" title="${isFav ? '取消收藏' : '收藏到我的复习本'}" style="width:34px;height:34px;${isFav ? 'color:var(--ochre);border-color:var(--ochre-border);background:var(--ochre-soft)' : ''}">
            ${isFav ? '★' : '☆'}
          </button>
        </div>

        <div class="phrase-ko" data-speak="${esc(p.ko)}" role="button" tabindex="0" title="点击听首尔原声">${esc(p.ko)}</div>

        <div class="phrase-pron-row">
          ${state.settings.showActualPron && hasDiffPron ? `<span class="pron-actual" title="韩国人实际连音读法">读作 [${esc(p.pron)}]</span>` : ''}
          ${state.settings.showRR ? `<span class="pron-rr">${esc(p.rr)}</span>` : ''}
          ${state.settings.showCrutch && p.crutch ? `<span class="pron-crutch">谐音：${esc(p.crutch)}</span>` : ''}
        </div>

        <div class="phrase-tip">💡 ${esc(p.tip)}</div>

        <div class="phrase-actions">
          <button type="button" class="speak-btn" data-speak-norm="${esc(p.ko)}">🔊 原声</button>
          <button type="button" class="speak-btn slow-btn" data-speak-slow="${esc(p.ko)}">🐢 慢速</button>
          <button type="button" class="btn btn-secondary btn-xs" data-showcard="${p.id}">📱 给韩国人看</button>
          <button type="button" class="rec-btn" style="padding:5px 10px;font-size:12px" data-rec-phrase="${p.id}">🎙️ 跟读</button>
          ${lastRecUrl && lastRecKey === p.id ? `<button type="button" class="btn btn-secondary btn-xs" data-play-rec="1">▶ 我的</button>` : ''}
        </div>
      </article>
    `;
  }

  function renderDialogueCardHtml(sc) {
    const dl = sc.dialogue;
    return `
      <section class="card dialogue-card">
        <div class="section-head" style="margin-bottom:6px">
          <div>
            <span class="tag tag-indigo" style="margin-bottom:4px">🎭 双音色实景微对话</span>
            <h3 style="margin:0;font-size:16.5px;font-weight:800">${esc(dl.title)}</h3>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="speak-btn" id="btn-play-dialogue" data-sc-id="${sc.id}">▶ 连播整段</button>
            <button type="button" class="btn btn-xs ${roleplayMode ? 'btn-primary' : 'btn-secondary'}" id="btn-toggle-roleplay">${roleplayMode ? '👁️ 退出角色扮演' : '🎤 角色扮演跟读'}</button>
          </div>
        </div>
        ${roleplayMode ? `<div style="font-size:12.5px;color:var(--persimmon);margin-top:4px">角色扮演已开启：你的台词已遮挡，看中文先试着开口说，点击气泡即可核对并听原声！</div>` : ''}
        <div class="dialogue-lines">
          ${dl.lines.map((ln, idx) => `
            <div class="dl-bubble ${ln.role === 'me' ? 'role-me' : 'role-other'} ${activeDialogueIdx === idx ? 'active-line' : ''}" data-dl-line="${idx}" data-dl-voice="${ln.voice}" data-dl-ko="${esc(ln.ko)}">
              <div class="dl-speaker">
                <span>${ln.voice === 'm' ? '👨' : '👩'} ${esc(ln.speaker)}</span>
                <span style="margin-left:auto;color:var(--persimmon)">🔊</span>
              </div>
              <div class="dl-ko ${roleplayMode && ln.role === 'me' ? 'blurred' : ''}">${esc(ln.ko)}</div>
              ${state.settings.showActualPron && ln.pron !== ln.ko ? `<div class="ko" style="font-size:12.5px;color:var(--jade);margin-top:2px">[${esc(ln.pron)}]</div>` : ''}
              <div style="font-size:13px;color:var(--ink-secondary);margin-top:3px">${esc(ln.zh)}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderNumbersHtml() {
    const renderBlock = (block, accent) => `
      <section class="card card-pad" style="margin-bottom:16px">
        <h3 style="margin:0 0 4px;font-size:17px;font-weight:800">${esc(block.title)}</h3>
        <p style="margin:0 0 14px;font-size:13.5px;color:var(--ink-secondary)">${esc(block.desc)}</p>
        <div class="sign-grid">
          ${block.items.map((it) => `
            <button type="button" class="sign-card" data-speak="${esc(it.ko)}">
              <div class="tag tag-${accent}">${esc(it.n)}</div>
              <div class="sign-ko">${esc(it.ko)}</div>
              <div style="font-size:12.5px;color:var(--jade);font-weight:650">${it.pron !== it.ko ? `[${esc(it.pron)}] · ` : ''}${esc(it.rr)}</div>
              <div style="font-size:12px;color:var(--ink-secondary);margin-top:5px">${esc(it.use)}</div>
            </button>
          `).join('')}
        </div>
      </section>
    `;
    return `
      <div class="callout-tip callout-mnemonic" style="margin-bottom:16px">
        <strong>💡 一句话秒分韩国两套数字：</strong>看钱（3千韩元 <strong>삼천 원</strong>）、地铁（2号线 <strong>이 호선</strong>）、分钟用<strong>汉字数词</strong>；点菜几份（<strong>하나/두 개</strong>）、几个人（<strong>한 명/두 명</strong>）用<strong>固有数词</strong>！
      </div>
      ${renderBlock(window.TRAVEL_NUMBERS.sino, 'indigo')}
      ${renderBlock(window.TRAVEL_NUMBERS.native, 'persimmon')}
    `;
  }

  function renderSignsHtml() {
    return `
      <div class="section-head">
        <div>
          <h2 class="section-title">🪧 韩国街头真实招牌认字</h2>
          <p class="section-sub">把刚学的 40 音立刻用起来！打开「遮住中文」检验自己能拼出几个真实招牌吧</p>
        </div>
        <button type="button" class="btn btn-sm ${state.signHideZh ? 'btn-primary' : 'btn-secondary'}" id="btn-toggle-sign-zh">
          ${state.signHideZh ? '👁️ 显示中文答案' : '🙈 遮住中文考考自己'}
        </button>
      </div>
      <div class="sign-grid">
        ${window.STREET_SIGNS.map((sg) => `
          <button type="button" class="sign-card" data-speak="${esc(sg.ko)}">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font-size:20px">${sg.icon}</span>
              <span class="tag tag-neutral">${esc(sg.tag)}</span>
            </div>
            <div class="sign-ko">${esc(sg.ko)}</div>
            ${sg.pron !== sg.ko ? `<div class="ko" style="font-size:12.5px;color:var(--jade);font-weight:700">[${esc(sg.pron)}]</div>` : ''}
            <div style="font-size:12px;color:var(--ink-muted)">${esc(sg.rr)}</div>
            <div style="font-size:14px;font-weight:750;margin-top:6px;${state.signHideZh ? 'filter:blur(6px)' : ''}">${esc(sg.zh)}</div>
          </button>
        `).join('')}
      </div>
    `;
  }

  function bindPhraseCardEvents(container) {
    container.querySelectorAll('[data-speak-norm]').forEach((b) => {
      b.addEventListener('click', (e) => { e.stopPropagation(); speakKorean(b.dataset.speakNorm, { slow: false, btnEl: b }); });
    });
    container.querySelectorAll('[data-speak-slow]').forEach((b) => {
      b.addEventListener('click', (e) => { e.stopPropagation(); speakKorean(b.dataset.speakSlow, { slow: true, btnEl: b }); });
    });
    container.querySelectorAll('[data-fav-phrase]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = b.dataset.favPhrase;
        if (state.favPhrases.includes(id)) {
          state.favPhrases = state.favPhrases.filter((x) => x !== id);
          showToast('已从我的收藏移除');
        } else {
          state.favPhrases.push(id);
          showToast('已收藏到「我的」——赴韩随时一秒调出！');
        }
        saveState();
        if (state.tab === 'travel') renderTravel();
        else if (state.tab === 'review') renderReview();
      });
    });
    container.querySelectorAll('[data-showcard]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        openShowCard(b.dataset.showcard);
      });
    });
    container.querySelectorAll('[data-rec-phrase]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = b.dataset.recPhrase;
        toggleRecord(pid, (status) => {
          if (status === 'recording') {
            b.classList.add('recording');
            b.textContent = '⏹ 停止';
          } else {
            if (state.tab === 'travel') renderTravel();
            else if (state.tab === 'review') renderReview();
          }
        });
      });
    });
    container.querySelectorAll('[data-play-rec]').forEach((b) => {
      b.addEventListener('click', (e) => { e.stopPropagation(); playLastRecording(); });
    });
  }

  function bindDialogueEvents(container) {
    const playAllBtn = document.getElementById('btn-play-dialogue');
    if (playAllBtn) {
      playAllBtn.addEventListener('click', () => {
        const sc = window.TRAVEL_SCENARIOS.find((x) => x.id === playAllBtn.dataset.scId);
        if (!sc || !sc.dialogue) return;
        const seq = sc.dialogue.lines.map((ln) => ({ text: ln.ko, voice: ln.voice, pauseMs: 480 }));
        playSequence(seq, (idx) => {
          activeDialogueIdx = idx;
          container.querySelectorAll('[data-dl-line]').forEach((el) => {
            el.classList.toggle('active-line', Number(el.dataset.dlLine) === idx);
          });
        }, () => {
          activeDialogueIdx = -1;
          container.querySelectorAll('.active-line').forEach((el) => el.classList.remove('active-line'));
        });
      });
    }
    document.getElementById('btn-toggle-roleplay')?.addEventListener('click', () => {
      roleplayMode = !roleplayMode;
      renderTravel();
    });
    container.querySelectorAll('[data-dl-line]').forEach((el) => {
      el.addEventListener('click', () => {
        const koEl = el.querySelector('.dl-ko');
        if (koEl && koEl.classList.contains('blurred')) koEl.classList.remove('blurred');
        speakKorean(el.dataset.dlKo, { voice: el.dataset.dlVoice });
      });
    });
  }

  /* ===================== 12. Fullscreen "Show-to-Local" Card ===================== */
  function openShowCard(phraseId) {
    const p = PHRASE_BY_ID[phraseId];
    if (!p) return;
    const matchIdx = p.showVariants ? Math.max(0, p.showVariants.findIndex((v) => v.ko === p.ko)) : 0;
    showCardData = {
      ko: p.ko,
      pron: p.pron,
      zh: p.zh,
      variants: p.showVariants || null,
      activeIdx: matchIdx
    };
    renderShowCard();
  }

  function closeShowCard() {
    showCardData = null;
    stopAllAudio();
    document.getElementById('showcard-root').innerHTML = '';
  }

  function renderShowCard() {
    const root = document.getElementById('showcard-root');
    if (!showCardData) { root.innerHTML = ''; return; }
    const activeVar = showCardData.variants ? showCardData.variants[showCardData.activeIdx] : null;
    const activeKo = activeVar ? activeVar.ko : showCardData.ko;
    const activePron = activeVar ? activeVar.pron : showCardData.pron;
    const activeZh = (activeVar && activeVar.zh) ? activeVar.zh : (activeVar ? `${showCardData.zh}（${activeVar.label}）` : showCardData.zh);

    root.innerHTML = `
      <div class="showcard-overlay" role="dialog" aria-modal="true" aria-label="给韩国人看大字卡">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span class="tag tag-persimmon" style="background:#FBE9E4;color:#C24127;border-color:#F0C2B5">📱 给韩国人看 · 高对比大字卡</span>
          <button type="button" id="btn-close-showcard" style="padding:8px 14px;border-radius:99px;background:#ECE7DE;color:#221F1B;font-weight:750;font-size:14px">✕ 关闭</button>
        </div>

        <div class="showcard-center">
          <div class="showcard-ko">${esc(activeKo)}</div>
          <div class="showcard-zh">${esc(activeZh)}</div>
          ${activePron && activePron !== activeKo ? `<div class="ko" style="font-size:15px;color:#2D7B6C;font-weight:700;margin-bottom:16px">读作：[${esc(activePron)}]</div>` : ''}

          ${showCardData.variants ? `
            <div class="showcard-variants">
              ${showCardData.variants.map((v, i) => `
                <button type="button" class="showcard-var-btn ${showCardData.activeIdx === i ? 'active' : ''}" data-sc-var="${i}">${esc(v.label)}</button>
              `).join('')}
            </div>
          ` : ''}

          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">
            <button type="button" id="btn-showcard-speak" class="btn btn-primary" style="padding:14px 26px;font-size:16px;border-radius:999px">🔊 帮我播放给对方听</button>
            <button type="button" id="btn-showcard-slow" class="btn btn-secondary" style="padding:14px 20px;font-size:15px;border-radius:999px;background:#FFFFFF;color:#221F1B;border-color:#D5CEC2">🐢 慢速播放</button>
          </div>
        </div>

        <div style="text-align:center;font-size:12.5px;color:#857E74">提示：把手机横过来或调高亮度展示给店员 / 司机更清晰！</div>
      </div>
    `;

    document.getElementById('btn-close-showcard')?.addEventListener('click', closeShowCard);
    document.getElementById('btn-showcard-speak')?.addEventListener('click', (e) => speakKorean(activeKo, { slow: false, btnEl: e.currentTarget }));
    document.getElementById('btn-showcard-slow')?.addEventListener('click', (e) => speakKorean(activeKo, { slow: true, btnEl: e.currentTarget }));
    root.querySelectorAll('[data-sc-var]').forEach((b) => {
      b.addEventListener('click', () => {
        showCardData.activeIdx = Number(b.dataset.scVar);
        renderShowCard();
        speakKorean(showCardData.variants[showCardData.activeIdx].ko);
      });
    });
  }

  /* ===================== 13. 4-Mode Interactive Quiz / Ear Trainer ===================== */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuizQuestions(mode) {
    const qs = [];
    if (mode === 'sounds-all' || mode === 'sounds-confusable') {
      const confusableIds = ['v-eo','v-o','v-eu','v-u','v-yeo','v-yo','c-g','c-k','c-kk','c-d','c-t','c-tt','c-b','c-p','c-pp','c-j','c-ch','c-jj','c-s','c-ss'];
      const pool = mode === 'sounds-confusable'
        ? window.HANGUL_40.filter((s) => confusableIds.includes(s.id))
        : window.HANGUL_40;
      const picked = shuffle(pool).slice(0, 10);
      for (const ans of picked) {
        // Pick smart distractors of the same type (vowel vs consonant)
        const sameType = pool.filter((x) => x.id !== ans.id && x.type === ans.type);
        const distractors = shuffle(sameType).slice(0, 3);
        const opts = shuffle([ans, ...distractors]).map((o) => ({
          id: o.id,
          label: o.char,
          sub: o.type === 'consonant' ? o.syllable : '',
          isCorrect: o.id === ans.id
        }));
        qs.push({
          type: 'sound',
          id: ans.id,
          audioText: ans.syllable,
          prompt: mode === 'sounds-confusable' ? '🔥 易混音听辨：点击喇叭，选出你听到的字母！' : '👂 听首尔原声，选出对应的韩文字母',
          options: opts,
          explain: `正确答案是 ${ans.char} (${ans.syllable} · ${ans.rr}) — ${ans.mouth.hint}`,
          mistakeItem: { type: 'sound', id: ans.id, ko: ans.syllable, label: `${ans.char} (${ans.rr})`, hint: ans.mouth.hint }
        });
      }
    } else if (mode === 'words') {
      const wordBank = [];
      for (const s of window.HANGUL_40) {
        for (const ex of s.examples) {
          if (ex.ko.length >= 2 && ex.ko.length <= 5 && !ex.ko.includes(' ')) {
            if (!wordBank.some((w) => w.ko === ex.ko)) wordBank.push(ex);
          }
        }
      }
      const picked = shuffle(wordBank).slice(0, 10);
      for (const ans of picked) {
        const distractors = shuffle(wordBank.filter((x) => x.ko !== ans.ko)).slice(0, 3);
        const opts = shuffle([ans, ...distractors]).map((o) => ({
          id: o.ko,
          label: o.ko,
          sub: '',
          isCorrect: o.ko === ans.ko
        }));
        qs.push({
          type: 'word',
          id: ans.ko,
          audioText: ans.ko,
          prompt: `🧩 听词拼读：这是哪个韩语高频词？（提示：${ans.zh}）`,
          options: opts,
          explain: `${ans.ko} ${ans.pron !== ans.ko ? `[读作 ${ans.pron}] ` : ''}(${ans.rr}) = ${ans.zh}`,
          mistakeItem: { type: 'word', id: ans.ko, ko: ans.ko, label: `${ans.ko} (${ans.zh})`, hint: `${ans.rr}` }
        });
      }
    } else if (mode === 'rules') {
      const ruleBank = [];
      for (const r of window.SOUND_RULES) {
        for (const ex of r.examples) ruleBank.push({ ...ex, ruleName: r.name });
      }
      const picked = shuffle(ruleBank).slice(0, 10);
      for (const ans of picked) {
        // Generate plausible wrong pronunciations (e.g., literal spelling + 2 shuffled real prons)
        const fakeCandidates = new Set([ans.ko]);
        for (const other of shuffle(ruleBank)) {
          if (other.pron !== ans.pron) fakeCandidates.add(other.pron);
          if (fakeCandidates.size >= 3) break;
        }
        const fakes = Array.from(fakeCandidates).filter((x) => x !== ans.pron).slice(0, 3);
        const opts = shuffle([ans.pron, ...fakes]).map((pr) => ({
          id: pr,
          label: `[${pr}]`,
          sub: '',
          isCorrect: pr === ans.pron
        }));
        qs.push({
          type: 'rule',
          id: ans.ko,
          audioText: ans.ko,
          showKo: ans.ko,
          prompt: `🔗 音变实战：韩文写「${ans.ko}」(${ans.zh})，首尔人实际怎么读？`,
          options: opts,
          explain: `触发【${ans.ruleName}】：${ans.ko} → [${ans.pron}]（${ans.explain}）`,
          mistakeItem: { type: 'rule', id: ans.ko, ko: ans.ko, label: `${ans.ko} → [${ans.pron}]`, hint: `${ans.ruleName}：${ans.explain}` }
        });
      }
    } else if (mode === 'travel') {
      const picked = shuffle(ALL_PHRASES).slice(0, 10);
      for (const ans of picked) {
        const distractors = shuffle(ALL_PHRASES.filter((x) => x.id !== ans.id)).slice(0, 3);
        const isListenMode = Math.random() < 0.5;
        if (isListenMode) {
          const opts = shuffle([ans, ...distractors]).map((o) => ({
            id: o.id,
            label: o.zh,
            sub: '',
            isCorrect: o.id === ans.id
          }));
          qs.push({
            type: 'travel-listen',
            id: ans.id,
            audioText: ans.ko,
            singleCol: true,
            prompt: '✈️ 旅游听力：听听韩国人/你在说什么？选出正确中文意思',
            options: opts,
            explain: `${ans.ko} ${ans.pron !== ans.ko ? `[${ans.pron}]` : ''} = ${ans.zh}`,
            mistakeItem: { type: 'phrase', id: ans.id, ko: ans.ko, label: ans.ko, hint: ans.zh }
          });
        } else {
          const opts = shuffle([ans, ...distractors]).map((o) => ({
            id: o.id,
            label: o.ko,
            sub: state.settings.showRR ? o.rr : '',
            isCorrect: o.id === ans.id
          }));
          qs.push({
            type: 'travel-say',
            id: ans.id,
            audioText: ans.ko,
            hideAutoAudio: true,
            singleCol: true,
            prompt: `✈️ 旅游情景：你想表达「${ans.zh}」，应该说哪一句？`,
            options: opts,
            explain: `地道表达：${ans.ko} ${ans.pron !== ans.ko ? `[读作 ${ans.pron}]` : ''} — ${ans.tip}`,
            mistakeItem: { type: 'phrase', id: ans.id, ko: ans.ko, label: ans.ko, hint: ans.zh }
          });
        }
      }
    } else if (mode === 'mistakes') {
      // Drill saved wrong answers
      const list = shuffle(state.mistakes).slice(0, 10);
      for (const m of list) {
        const distractors = shuffle(ALL_PHRASES).slice(0, 3).map((p) => ({ id: p.id, label: p.zh, sub: '', isCorrect: false }));
        if (m.type === 'sound' && SOUND_BY_ID[m.id]) {
          const ans = SOUND_BY_ID[m.id];
          const ds = shuffle(window.HANGUL_40.filter((x) => x.id !== ans.id && x.type === ans.type)).slice(0, 3);
          qs.push({
            type: 'sound', id: ans.id, audioText: ans.syllable,
            prompt: '🔁 错题重测：听音选出对应的 40 音字母',
            options: shuffle([ans, ...ds]).map((o) => ({ id: o.id, label: o.char, sub: o.type === 'consonant' ? o.syllable : '', isCorrect: o.id === ans.id })),
            explain: `${ans.char} (${ans.syllable} · ${ans.rr}) — ${ans.mouth.hint}`,
            mistakeItem: m
          });
        } else {
          qs.push({
            type: 'mistake-listen', id: m.id, audioText: m.ko, singleCol: true,
            prompt: '🔁 错题重测：听首尔原声，选出对应的含义/读音',
            options: shuffle([{ id: m.id, label: `${m.label} · ${m.hint}`, sub: '', isCorrect: true }, ...distractors]),
            explain: `${m.ko} — ${m.label} (${m.hint})`,
            mistakeItem: m
          });
        }
      }
    }
    return qs;
  }

  function startQuiz(mode) {
    const questions = buildQuizQuestions(mode);
    if (!questions.length) {
      showToast('当前题库为空');
      return;
    }
    quizSession = {
      mode,
      questions,
      idx: 0,
      score: 0,
      answered: false,
      chosenId: null,
      done: false
    };
    renderQuiz();
    const q0 = quizSession.questions[0];
    if (q0 && !q0.hideAutoAudio) setTimeout(() => speakKorean(q0.audioText), 160);
  }

  function renderQuiz() {
    const main = document.getElementById('app-main');

    if (!quizSession) {
      const acc = state.quizTotalAnswered ? Math.round(state.quizTotalCorrect / state.quizTotalAnswered * 100) : 0;
      main.innerHTML = `
        <div class="view-panel">
          <div class="section-head">
            <div>
              <h2 class="section-title">🎧 听辨测验 & 发音特训</h2>
              <p class="section-sub">全部采用首尔原声实时考测！选一个专项开始 10 题轻量挑战</p>
            </div>
            ${state.quizTotalAnswered ? `<span class="tag tag-jade">累计答题 ${state.quizTotalAnswered} · 正确率 ${acc}%</span>` : ''}
          </div>

          <div class="quiz-mode-grid">
            <button type="button" class="quiz-mode-card" data-start-quiz="sounds-confusable">
              <span class="tag tag-persimmon" style="margin-bottom:8px">最推荐 · 磨耳朵</span>
              <h3 style="margin:0 0 5px;font-size:17px;font-weight:800">🔥 易混音魔鬼特训</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">专攻 ㅓ/ㅗ、ㅡ/ㅜ 和 平音/送气音/紧音（가/카/까），练完不再傻傻分不清！</p>
            </button>

            <button type="button" class="quiz-mode-card" data-start-quiz="sounds-all">
              <span class="tag tag-jade" style="margin-bottom:8px">基础巩固</span>
              <h3 style="margin:0 0 5px;font-size:17px;font-weight:800">👂 40 音全范围听辨</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">随机抽考全部 21 个元音 + 19 个辅音，检验 40 音是否条件反射！</p>
            </button>

            <button type="button" class="quiz-mode-card" data-start-quiz="words">
              <span class="tag tag-indigo" style="margin-bottom:8px">拼读飞跃</span>
              <h3 style="margin:0 0 5px;font-size:17px;font-weight:800">🧩 真词拼读听选</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">听首尔原声读出「커피、라면、지하철、김밥」，一眼认出对应韩文！</p>
            </button>

            <button type="button" class="quiz-mode-card" data-start-quiz="rules">
              <span class="tag tag-ochre" style="margin-bottom:8px">告别哑巴拼读</span>
              <h3 style="margin:0 0 5px;font-size:17px;font-weight:800">🔗 连音与音变辨析</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">看到「감사합니다 / 식당 / 좋아요」，选出韩国人真实连音读法！</p>
            </button>

            <button type="button" class="quiz-mode-card" data-start-quiz="travel">
              <span class="tag tag-persimmon" style="margin-bottom:8px">赴韩模拟考</span>
              <h3 style="margin:0 0 5px;font-size:17px;font-weight:800">✈️ 旅游情景应对挑战</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">混合考查「听懂对方说什么」+「该怎么礼貌开口」，提前在脑中逛一遍首尔！</p>
            </button>

            ${state.mistakes.length ? `
            <button type="button" class="quiz-mode-card" data-start-quiz="mistakes" style="border-color:var(--ochre-border)">
              <span class="tag tag-ochre" style="margin-bottom:8px">待消灭 ${state.mistakes.length} 项</span>
              <h3 style="margin:0 0 5px;font-size:17px;font-weight:800">🔁 错题本定向重测</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">把之前听错的音节和句子集中拉出来复习，答对后自动移出错题本！</p>
            </button>` : ''}
          </div>
        </div>
      `;
      main.querySelectorAll('[data-start-quiz]').forEach((b) => {
        b.addEventListener('click', () => startQuiz(b.dataset.startQuiz));
      });
      return;
    }

    // Active Quiz Session
    if (quizSession.done) {
      const pct = Math.round(quizSession.score / quizSession.questions.length * 100);
      const cheer = pct >= 90 ? '太厉害了！耳朵已经非常敏锐 🎉' : pct >= 70 ? '进步神速！再听几遍易混音就完美啦 ✨' : '零基础刚开始听混非常正常，多点慢速对比很快开窍 💪';
      main.innerHTML = `
        <div class="view-panel">
          <div class="card quiz-stage" style="text-align:center">
            <div style="font-size:48px;margin-bottom:8px">${pct >= 80 ? '🏆' : '🌱'}</div>
            <h2 style="margin:0 0 6px;font-size:24px;font-weight:850">本轮得分：${quizSession.score} / ${quizSession.questions.length}（${pct}%）</h2>
            <p style="color:var(--ink-secondary);margin:0 0 22px">${cheer}</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button type="button" class="btn btn-primary" id="btn-quiz-again">再来一轮</button>
              <button type="button" class="btn btn-secondary" id="btn-quiz-menu">切换其他测验</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('btn-quiz-again')?.addEventListener('click', () => startQuiz(quizSession.mode));
      document.getElementById('btn-quiz-menu')?.addEventListener('click', () => { quizSession = null; renderQuiz(); });
      return;
    }

    const q = quizSession.questions[quizSession.idx];
    const progressPct = Math.round(((quizSession.idx + (quizSession.answered ? 1 : 0)) / quizSession.questions.length) * 100);

    main.innerHTML = `
      <div class="view-panel">
        <div class="card quiz-stage">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">
            <button type="button" class="btn btn-secondary btn-xs" id="btn-quiz-exit">← 退出测验</button>
            <span style="font-size:13px;font-weight:700;color:var(--ink-secondary)">第 ${quizSession.idx + 1} / ${quizSession.questions.length} 题 · 得分 ${quizSession.score}</span>
          </div>
          <div class="prog-bar" style="margin-bottom:20px"><div class="prog-fill persimmon" style="width:${progressPct}%"></div></div>

          <div style="text-align:center">
            <div style="font-size:15.5px;font-weight:750;margin-bottom:14px">${esc(q.prompt)}</div>
            ${q.showKo ? `<div class="ko" style="font-size:44px;font-weight:850;color:var(--persimmon);margin-bottom:12px">${esc(q.showKo)}</div>` : ''}
            ${!q.hideAutoAudio || quizSession.answered ? `
              <div style="display:flex;gap:8px;justify-content:center;margin-bottom:8px">
                <button type="button" class="speak-btn" id="btn-quiz-play" style="padding:11px 22px;font-size:15px">🔊 播放原声</button>
                <button type="button" class="speak-btn slow-btn" id="btn-quiz-slow" style="padding:11px 16px;font-size:14px">🐢 0.7× 慢速</button>
              </div>
            ` : ''}
          </div>

          <div class="quiz-options ${q.singleCol ? 'single-col' : ''}">
            ${q.options.map((o) => {
              let cls = '';
              if (quizSession.answered) {
                if (o.isCorrect) cls = 'correct';
                else if (quizSession.chosenId === o.id) cls = 'wrong';
              }
              return `
                <button type="button" class="quiz-opt-btn ${cls}" data-q-opt="${esc(o.id)}" ${quizSession.answered ? 'disabled' : ''}>
                  <div class="${q.type === 'sound' ? 'ko' : 'ko'}" style="font-size:${q.type === 'sound' ? '34px' : q.singleCol ? '17px' : '22px'};font-weight:800">${esc(o.label)}</div>
                  ${o.sub ? `<div style="font-size:12.5px;color:var(--ink-secondary);margin-top:3px">${esc(o.sub)}</div>` : ''}
                </button>
              `;
            }).join('')}
          </div>

          ${quizSession.answered ? `
            <div class="callout-tip ${q.options.find((o) => o.id === quizSession.chosenId)?.isCorrect ? 'callout-mnemonic' : 'callout-trap'}" style="margin-top:16px">
              <strong>${q.options.find((o) => o.id === quizSession.chosenId)?.isCorrect ? '✅ 回答正确！' : '💡 再听一次对比一下：'}</strong>
              ${esc(q.explain)}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px">
              <button type="button" class="btn btn-primary" id="btn-quiz-next">${quizSession.idx + 1 < quizSession.questions.length ? '下一题 →' : '查看本轮成绩 →'}</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    document.getElementById('btn-quiz-exit')?.addEventListener('click', () => { stopAllAudio(); quizSession = null; renderQuiz(); });
    document.getElementById('btn-quiz-play')?.addEventListener('click', (e) => speakKorean(q.audioText, { slow: false, btnEl: e.currentTarget }));
    document.getElementById('btn-quiz-slow')?.addEventListener('click', (e) => speakKorean(q.audioText, { slow: true, btnEl: e.currentTarget }));

    main.querySelectorAll('[data-q-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizSession.answered) return;
        const chosen = q.options.find((o) => String(o.id) === btn.dataset.qOpt);
        quizSession.answered = true;
        quizSession.chosenId = chosen.id;
        state.quizTotalAnswered++;
        if (chosen.isCorrect) {
          quizSession.score++;
          state.quizTotalCorrect++;
          // Remove from mistakes if answered right
          state.mistakes = state.mistakes.filter((m) => !(m.type === q.mistakeItem.type && m.id === q.mistakeItem.id));
        } else {
          if (!state.mistakes.some((m) => m.type === q.mistakeItem.type && m.id === q.mistakeItem.id)) {
            state.mistakes.unshift(q.mistakeItem);
            if (state.mistakes.length > 50) state.mistakes.pop();
          }
        }
        saveState();
        renderQuiz();
        speakKorean(q.audioText);
      });
    });

    document.getElementById('btn-quiz-next')?.addEventListener('click', () => {
      if (quizSession.idx + 1 < quizSession.questions.length) {
        quizSession.idx++;
        quizSession.answered = false;
        quizSession.chosenId = null;
        renderQuiz();
        const nq = quizSession.questions[quizSession.idx];
        if (nq && !nq.hideAutoAudio) setTimeout(() => speakKorean(nq.audioText), 150);
      } else {
        quizSession.done = true;
        renderQuiz();
      }
    });
  }

  /* ===================== 14. Render: MY REVIEW DECK & SETTINGS ===================== */
  function renderReview() {
    const favSoundObjs = state.favSounds.map((id) => SOUND_BY_ID[id]).filter(Boolean);
    const favPhraseObjs = state.favPhrases.map((id) => PHRASE_BY_ID[id]).filter(Boolean);
    const totalClips = (window.HANGULGO_AUDIO_F ? window.HANGULGO_AUDIO_F.size : 0);

    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="view-panel">
        <!-- Saved Travel Phrases (Travel Quick Pocket!) -->
        <section style="margin-bottom:24px">
          <div class="section-head">
            <div>
              <h2 class="section-title">⭐ 我的赴韩随身收藏（${favPhraseObjs.length} 句）</h2>
              <p class="section-sub">出发前把最常用的点单、问路、应急句标星，到了韩国打开这里一秒大字展示！</p>
            </div>
            ${!favPhraseObjs.length ? `<button type="button" class="btn btn-primary btn-sm" id="btn-go-pick-favs">去旅游场景挑几句 →</button>` : ''}
          </div>
          ${favPhraseObjs.length
            ? `<div class="phrase-list">${favPhraseObjs.map(renderPhraseCardHtml).join('')}</div>`
            : `<div class="card card-pad" style="color:var(--ink-secondary);font-size:14px">还没有收藏旅游句哦～去「✈️ 旅游韩语」点击卡片右上角的 ☆ 即可收入这里！</div>`}
        </section>

        <!-- Saved 40 Sounds -->
        ${favSoundObjs.length ? `
        <section style="margin-bottom:24px">
          <div class="section-head">
            <h2 class="section-title">🔤 重点复习的 40 音（${favSoundObjs.length} 个）</h2>
          </div>
          <div class="sound-grid">
            ${favSoundObjs.map((s) => `
              <button type="button" class="sound-tile ${state.masteredSounds.includes(s.id) ? 'mastered' : ''}" data-open-sound="${s.id}">
                <span class="sound-tile-char">${esc(s.char)}</span>
                <span class="sound-tile-rr">${esc(s.rr)}</span>
                <span class="sound-tile-syl">${esc(s.syllable)}</span>
              </button>
            `).join('')}
          </div>
        </section>` : ''}

        <!-- Mistakes Notebook -->
        <section style="margin-bottom:24px">
          <div class="section-head">
            <div>
              <h2 class="section-title">📝 听辨错题本（${state.mistakes.length} 项）</h2>
              <p class="section-sub">测验中听混的音节与句子会自动收集在这里，答对一次即移出</p>
            </div>
            ${state.mistakes.length ? `<button type="button" class="btn btn-primary btn-sm" id="btn-drill-mistakes">🔁 立即重测错题</button>` : ''}
          </div>
          ${state.mistakes.length ? `
            <div class="example-word-list">
              ${state.mistakes.map((m) => `
                <button type="button" class="example-word-btn" data-speak="${esc(m.ko)}">
                  <div>
                    <div class="ko" style="font-size:16.5px;font-weight:800">${esc(m.label)}</div>
                    <div style="font-size:12.5px;color:var(--ink-secondary)">${esc(m.hint)}</div>
                  </div>
                  <span style="color:var(--persimmon)">🔊</span>
                </button>
              `).join('')}
            </div>
          ` : `<div class="card card-pad" style="color:var(--ink-secondary);font-size:14px">目前错题本清空啦！去「🎧 听辨测验」挑战一下易混音吧～</div>`}
        </section>

        <!-- Settings & Offline Audio Pre-Cache -->
        <section class="card card-pad">
          <h2 class="section-title" style="margin-bottom:6px">⚙️ 语音、显示与离线设置</h2>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">默认首尔音色</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">均内置真人级神经网络原声 MP3</div>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-xs ${state.settings.voice === 'f' ? 'btn-primary' : 'btn-secondary'}" data-set-voice="f">👩 女声 SunHi</button>
              <button type="button" class="btn btn-xs ${state.settings.voice === 'm' ? 'btn-primary' : 'btn-secondary'}" data-set-voice="m">👨 男声 InJoon</button>
            </div>
          </div>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">显示真实连音读法 [실제 발음]</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">按韩国国立国语院《标准发音法》标注音变，强推常开</div>
            </div>
            <button type="button" class="switch ${state.settings.showActualPron ? 'on' : ''}" id="sw-pron" aria-label="切换连音显示"></button>
          </div>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">显示罗马音标注</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">辅助初学阶段对照声母韵母</div>
            </div>
            <button type="button" class="switch ${state.settings.showRR ? 'on' : ''}" id="sw-rr" aria-label="切换罗马音显示"></button>
          </div>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">显示零基础中文谐音拐杖</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">学会 40 音后建议关闭，直接听首尔原声模仿最准确！</div>
            </div>
            <button type="button" class="switch ${state.settings.showCrutch ? 'on' : ''}" id="sw-crutch" aria-label="切换中文谐音显示"></button>
          </div>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">外观主题</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">暖纸浅色 / 护眼深色</div>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-xs ${state.settings.theme === 'auto' ? 'btn-primary' : 'btn-secondary'}" data-set-theme="auto">自动</button>
              <button type="button" class="btn btn-xs ${state.settings.theme === 'light' ? 'btn-primary' : 'btn-secondary'}" data-set-theme="light">浅色</button>
              <button type="button" class="btn btn-xs ${state.settings.theme === 'dark' ? 'btn-primary' : 'btn-secondary'}" data-set-theme="dark">深色</button>
            </div>
          </div>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">✈️ 出行前一键离线缓存全部语音包</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">把当前音色的全部 ${totalClips} 条首尔原声提前存入本机，坐飞机开飞行模式也能正常播放！</div>
              <div id="cache-progress-text" style="font-size:12.5px;color:var(--jade);font-weight:700;margin-top:4px"></div>
            </div>
            <button type="button" class="btn btn-jade btn-sm" id="btn-precache-audio">一键缓存</button>
          </div>

          <div class="setting-row">
            <div>
              <div style="font-weight:700">学习进度备份 / 重置</div>
              <div style="font-size:12.5px;color:var(--ink-secondary)">导出 JSON 保存或迁移到其他设备</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-xs" id="btn-export-json">导出进度</button>
              <button type="button" class="btn btn-secondary btn-xs" id="btn-import-json">导入进度</button>
              <button type="button" class="btn btn-secondary btn-xs" id="btn-reset-progress" style="color:var(--danger)">清空进度</button>
            </div>
          </div>
        </section>
      </div>
    `;

    document.getElementById('btn-go-pick-favs')?.addEventListener('click', () => setTab('travel'));
    document.getElementById('btn-drill-mistakes')?.addEventListener('click', () => { setTab('quiz'); startQuiz('mistakes'); });
    main.querySelectorAll('[data-open-sound]').forEach((b) => b.addEventListener('click', () => openStudio(b.dataset.openSound)));
    bindPhraseCardEvents(main);

    main.querySelectorAll('[data-set-voice]').forEach((b) => b.addEventListener('click', () => {
      state.settings.voice = b.dataset.setVoice;
      saveState();
      updateHeaderControls();
      renderReview();
      speakKorean('안녕하세요');
    }));
    document.getElementById('sw-pron')?.addEventListener('click', () => { state.settings.showActualPron = !state.settings.showActualPron; saveState(); renderReview(); });
    document.getElementById('sw-rr')?.addEventListener('click', () => { state.settings.showRR = !state.settings.showRR; saveState(); renderReview(); });
    document.getElementById('sw-crutch')?.addEventListener('click', () => { state.settings.showCrutch = !state.settings.showCrutch; saveState(); renderReview(); });
    main.querySelectorAll('[data-set-theme]').forEach((b) => b.addEventListener('click', () => {
      state.settings.theme = b.dataset.setTheme;
      saveState();
      applyTheme();
      renderReview();
    }));

    document.getElementById('btn-precache-audio')?.addEventListener('click', precacheAllAudio);
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `hangul-go-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      showToast('已导出学习进度备份文件');
    });
    document.getElementById('btn-import-json')?.addEventListener('click', () => {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = '.json,application/json';
      inp.onchange = async () => {
        const f = inp.files?.[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          state = { ...structuredClone(defaultState), ...parsed, settings: { ...defaultState.settings, ...(parsed.settings || {}) } };
          saveState();
          applyTheme();
          updateHeaderControls();
          renderReview();
          showToast('学习进度导入成功！');
        } catch (e) {
          showToast('导入失败：文件格式不正确');
        }
      };
      inp.click();
    });
    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      if (!confirm('确定清空全部学习进度与收藏吗？')) return;
      state = structuredClone(defaultState);
      saveState();
      applyTheme();
      updateHeaderControls();
      renderReview();
      showToast('学习进度已重置');
    });
  }

  async function precacheAllAudio() {
    if (!('caches' in window)) {
      showToast('当前环境不支持离线缓存 API');
      return;
    }
    const v = state.settings.voice || 'f';
    const keySet = v === 'm' ? window.HANGULGO_AUDIO_M : window.HANGULGO_AUDIO_F;
    if (!keySet || !keySet.size) {
      showToast('未检测到离线语音清单');
      return;
    }
    const btn = document.getElementById('btn-precache-audio');
    const txt = document.getElementById('cache-progress-text');
    if (btn) { btn.disabled = true; btn.textContent = '缓存中...'; }

    try {
      const cache = await caches.open('hangulgo-audio-v1');
      const keys = Array.from(keySet);
      let done = 0;
      const batch = 10;
      for (let i = 0; i < keys.length; i += batch) {
        const slice = keys.slice(i, i + batch);
        await Promise.all(slice.map(async (k) => {
          const url = `./audio/${v}/${k.slice(0, 2)}/${k}.mp3`;
          const hit = await cache.match(url);
          if (!hit) {
            try {
              const resp = await fetch(url);
              if (resp && resp.ok) await cache.put(url, resp);
            } catch (e) {}
          }
          done++;
        }));
        if (txt) txt.textContent = `已缓存 ${done} / ${keys.length} 条首尔原声 (${Math.round(done / keys.length * 100)}%)`;
      }
      showToast(`全部 ${keys.length} 条首尔原声已存入本机，飞行模式也能听！`);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '✓ 已缓存'; }
    }
  }

  /* ===================== 15. Root Render & Global Listeners ===================== */
  function renderMain() {
    if (state.tab === 'home') renderHome();
    else if (state.tab === 'hangul') renderHangul();
    else if (state.tab === 'travel') renderTravel();
    else if (state.tab === 'quiz') renderQuiz();
    else if (state.tab === 'review') renderReview();
  }

  function init() {
    applyTheme();
    updateHeaderControls();
    renderMain();

    // Navigation clicks
    document.querySelectorAll('.nav-btn[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setTab(btn.dataset.tab));
    });
    document.getElementById('brand-home-btn')?.addEventListener('click', () => setTab('home'));

    // Global Voice & Speed quick toggles in header
    document.getElementById('btn-voice-toggle')?.addEventListener('click', () => {
      state.settings.voice = state.settings.voice === 'f' ? 'm' : 'f';
      saveState();
      updateHeaderControls();
      showToast(state.settings.voice === 'm' ? '已切换：首尔标准男声 (InJoon)' : '已切换：首尔标准女声 (SunHi)');
      speakKorean('안녕하세요');
    });
    document.getElementById('btn-speed-toggle')?.addEventListener('click', () => {
      state.settings.slow = !state.settings.slow;
      saveState();
      updateHeaderControls();
      showToast(state.settings.slow ? '已开启 0.72× 教学慢速（原调清晰不变形）' : '已恢复 1.0× 首尔自然语速');
    });

    // Global delegated [data-speak] handler
    document.addEventListener('click', (e) => {
      const btn = e.target.closest?.('[data-speak]');
      if (!btn) return;
      e.stopPropagation();
      speakKorean(btn.dataset.speak, { btnEl: btn.classList.contains('speak-btn') ? btn : null });
    });

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (showCardData) closeShowCard();
        else if (studioSoundId) closeStudio();
      }
    });

    // Register offline Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  init();
})();
