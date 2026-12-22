import { lookupWord, speakWord } from './dictionary.js';

const STORAGE_KEYS = {
  WORDS: 'vocanote_saved_words_v1',
  RECENT: 'vocanote_recent_searches_v1',
  AUTO_PLAY: 'vocanote_quiz_autoplay_v1'
};

// State
let savedWords = loadFromStorage(STORAGE_KEYS.WORDS, []);
let recentSearches = loadFromStorage(STORAGE_KEYS.RECENT, []);
let currentSearchResult = null;
let blurSavedMeanings = false;

let quizConfig = {
  mode: 'en-to-ko', // Main mode: English/Phonetic -> Korean meaning
  count: 'all',
  autoPlay: loadFromStorage(STORAGE_KEYS.AUTO_PLAY, true)
};

let quizSession = null;

// DOM Elements
const $ = (id) => document.getElementById(id);

const els = {
  tabButtons: document.querySelectorAll('.tab-item'),
  tabPanels: {
    search: $('panel-search'),
    saved: $('panel-saved'),
    quiz: $('panel-quiz')
  },
  savedTabBadge: $('savedTabBadge'),
  toast: $('toast'),

  // Search
  searchForm: $('searchForm'),
  searchInput: $('searchInput'),
  clearSearchBtn: $('clearSearchBtn'),
  searchResultContainer: $('searchResultContainer'),
  recentSearchesBlock: $('recentSearchesBlock'),
  recentChips: $('recentChips'),
  clearRecentBtn: $('clearRecentBtn'),
  openManualAddBtn: $('openManualAddBtn'),

  // Saved
  savedCountValue: $('savedCountValue'),
  toggleBlurMeaningBtn: $('toggleBlurMeaningBtn'),
  quickStartQuizBtn: $('quickStartQuizBtn'),
  savedFilterInput: $('savedFilterInput'),
  savedSortSelect: $('savedSortSelect'),
  savedWordsList: $('savedWordsList'),

  // Quiz Setup
  quizSetupView: $('quizSetupView'),
  quizActiveView: $('quizActiveView'),
  quizSummaryView: $('quizSummaryView'),
  modeButtons: document.querySelectorAll('.mode-option'),
  quizCountButtons: document.querySelectorAll('#quizCountGroup .pill-btn'),
  autoPlayRow: $('autoPlayRow'),
  autoPlayAudioCheckbox: $('autoPlayAudioCheckbox'),
  quizEmptyWarning: $('quizEmptyWarning'),
  startQuizBtn: $('startQuizBtn'),

  // Quiz Active
  exitQuizBtn: $('exitQuizBtn'),
  quizProgressText: $('quizProgressText'),
  quizLiveScore: $('quizLiveScore'),
  quizProgressFill: $('quizProgressFill'),
  quizActiveModeTag: $('quizActiveModeTag'),
  quizPromptMain: $('quizPromptMain'),
  quizPromptPhonetic: $('quizPromptPhonetic'),
  quizAudioBtn: $('quizAudioBtn'),
  quizYouGlishBtn: $('quizYouGlishBtn'),
  quizHintBtn: $('quizHintBtn'),
  quizHintText: $('quizHintText'),
  quizAnswerForm: $('quizAnswerForm'),
  quizAnswerInput: $('quizAnswerInput'),
  quizSubmitRow: $('quizSubmitRow'),
  quizSkipBtn: $('quizSkipBtn'),
  quizFeedbackBox: $('quizFeedbackBox'),
  feedbackBadge: $('feedbackBadge'),
  overrideCorrectBtn: $('overrideCorrectBtn'),
  feedbackCorrectAnswer: $('feedbackCorrectAnswer'),
  quizNextBtn: $('quizNextBtn'),

  // Quiz Summary
  summaryEmoji: $('summaryEmoji'),
  summaryScoreBig: $('summaryScoreBig'),
  summaryPercent: $('summaryPercent'),
  retryWrongBtn: $('retryWrongBtn'),
  restartQuizBtn: $('restartQuizBtn'),
  summaryResultsList: $('summaryResultsList'),

  // Modals
  wordModalBackdrop: $('wordModalBackdrop'),
  wordModalTitle: $('wordModalTitle'),
  wordModalForm: $('wordModalForm'),
  modalEditOriginalWord: $('modalEditOriginalWord'),
  modalWordInput: $('modalWordInput'),
  modalPhoneticInput: $('modalPhoneticInput'),
  modalMeaningInput: $('modalMeaningInput'),
  closeWordModalBtn: $('closeWordModalBtn'),
  cancelWordModalBtn: $('cancelWordModalBtn'),

  settingsModalBackdrop: $('settingsModalBackdrop'),
  openSettingsBtn: $('openSettingsBtn'),
  closeSettingsModalBtn: $('closeSettingsModalBtn'),
  exportJsonBtn: $('exportJsonBtn'),
  importJsonInput: $('importJsonInput'),

  // YouGlish Modal
  youglishModalBackdrop: $('youglishModalBackdrop'),
  ygModalWord: $('ygModalWord'),
  ygModalStatus: $('ygModalStatus'),
  closeYgModalBtn: $('closeYgModalBtn'),
  ygAccentBar: $('ygAccentBar'),
  ygWidgetContainer: $('ygWidgetContainer'),
  ygPrevBtn: $('ygPrevBtn'),
  ygReplayBtn: $('ygReplayBtn'),
  ygNextBtn: $('ygNextBtn'),
  ygExternalLink: $('ygExternalLink')
};

// Utilities
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast('저장 공간이 부족하여 데이터를 저장하지 못했습니다.');
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Formats an IPA phonetic string into safe HTML where the primary stressed
 * syllable (starting with ˈ) is rendered in bold.
 */
function formatPhoneticHtml(phonetic) {
  if (!phonetic) return '';
  const str = String(phonetic);
  const stressRegex = /ˈ/g;
  if (!stressRegex.test(str)) {
    return escapeHtml(str);
  }

  const VOWEL_RE = /[aeiouæɑɒɔəɚɛɜɝɪɨʊʌyøœɐɶːˑ̃̈]/i;
  const BOUNDARY_RE = /[.\s/\[\],ˌˈ-]/;

  let result = '';
  let i = 0;

  while (i < str.length) {
    if (str[i] === 'ˈ') {
      const start = i;
      let j = i + 1;

      let nextBoundary = j;
      while (nextBoundary < str.length && !BOUNDARY_RE.test(str[nextBoundary])) {
        nextBoundary++;
      }

      const segment = str.slice(j, nextBoundary);
      const hasDotInWord = str.includes('.');

      if (hasDotInWord || segment.length <= 4) {
        j = nextBoundary;
      } else {
        while (j < nextBoundary && !VOWEL_RE.test(str[j])) j++;
        while (j < nextBoundary && VOWEL_RE.test(str[j])) j++;

        let cEnd = j;
        while (cEnd < nextBoundary && !VOWEL_RE.test(str[cEnd])) cEnd++;

        if (cEnd === nextBoundary) {
          j = cEnd;
        } else if (cEnd - j >= 2) {
          j = j + 1;
        }
      }

      result += `<strong class="phonetic-stress">${escapeHtml(str.slice(start, j))}</strong>`;
      i = j;
    } else {
      result += escapeHtml(str[i]);
      i++;
    }
  }

  return result;
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2200);
}

function findSavedWord(word) {
  const key = word.trim().toLowerCase();
  return savedWords.find((item) => item.word.toLowerCase() === key) || null;
}

function persistWords() {
  saveToStorage(STORAGE_KEYS.WORDS, savedWords);
  updateSavedBadges();
  renderSavedWords();
  updateQuizSetupAvailability();
}

function updateSavedBadges() {
  const count = savedWords.length;
  els.savedCountValue.textContent = count;
  if (count > 0) {
    els.savedTabBadge.textContent = count > 99 ? '99+' : String(count);
    els.savedTabBadge.classList.remove('hidden');
  } else {
    els.savedTabBadge.classList.add('hidden');
  }
}

async function handlePlayAudio(word, audioUrl, buttonEl) {
  if (buttonEl) buttonEl.classList.add('playing');
  await speakWord(word, audioUrl);
  if (buttonEl) buttonEl.classList.remove('playing');
}

// Tabs
function switchTab(tabName) {
  els.tabButtons.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  Object.entries(els.tabPanels).forEach(([key, panel]) => {
    panel.classList.toggle('active', key === tabName);
  });

  if (tabName === 'saved') {
    renderSavedWords();
  } else if (tabName === 'quiz') {
    updateQuizSetupAvailability();
  }
}

// ==========================================
// TAB 1: SEARCH
// ==========================================
function renderRecentChips() {
  if (recentSearches.length === 0) {
    els.recentSearchesBlock.hidden = true;
    return;
  }
  els.recentSearchesBlock.hidden = false;
  els.recentChips.innerHTML = recentSearches
    .map((w) => `<button type="button" class="chip" data-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`)
    .join('');
}

function addRecentSearch(word) {
  const clean = word.trim().toLowerCase();
  if (!clean) return;
  recentSearches = [clean, ...recentSearches.filter((w) => w !== clean)].slice(0, 8);
  saveToStorage(STORAGE_KEYS.RECENT, recentSearches);
  renderRecentChips();
}

async function performSearch(rawWord) {
  const query = rawWord.trim();
  if (!query) return;

  els.searchInput.value = query;
  els.clearSearchBtn.classList.remove('hidden');
  els.searchInput.blur();

  els.searchResultContainer.innerHTML = `
    <div class="card loading-card">
      <div class="spinner"></div>
      <div>"${escapeHtml(query)}" 검색 중...</div>
    </div>
  `;

  try {
    const result = await lookupWord(query);
    currentSearchResult = result;
    addRecentSearch(result.word);
    renderSearchResult(result);
  } catch (err) {
    currentSearchResult = null;
    els.searchResultContainer.innerHTML = `
      <div class="card error-card">
        <p>${escapeHtml(err.message || '검색 중 오류가 발생했습니다.')}</p>
        <button type="button" class="btn btn-secondary" id="errorManualAddBtn">
          "${escapeHtml(query)}" 직접 단어장에 추가하기
        </button>
      </div>
    `;
    const btn = $('errorManualAddBtn');
    if (btn) {
      btn.addEventListener('click', () => openWordModal({ word: query }));
    }
  }
}

function renderSearchResult(entry) {
  const existing = findSavedWord(entry.word);
  const displayMeaning = existing ? existing.meaning : entry.meaning;
  const displayPhonetic = entry.phonetic || existing?.phonetic || '';

  els.searchResultContainer.innerHTML = `
    <article class="card word-card">
      <div class="word-card-top">
        <div>
          <div class="word-title-row">
            <h2 class="word-main">${escapeHtml(entry.word)}</h2>
            ${entry.partOfSpeech ? `<span class="pos-tag">${escapeHtml(entry.partOfSpeech)}</span>` : ''}
          </div>
          <div class="word-phonetic-row">
            <span class="phonetic-text">${displayPhonetic ? formatPhoneticHtml(displayPhonetic) : '발음기호 없음'}</span>
          </div>
        </div>
        <div class="audio-btn-group">
          <button type="button" class="audio-btn" id="resultAudioBtn" aria-label="발음 듣기">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
            </svg>
            <span>발음</span>
          </button>
          <button type="button" class="yg-btn" id="resultYouGlishBtn" aria-label="YouGlish 실제 원어민 발음 듣기">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            <span>유글리쉬</span>
          </button>
        </div>
      </div>

      <div class="meaning-box">
        <div class="meaning-label-row">
          <span class="meaning-label">한글 뜻 (직접 수정 가능)</span>
        </div>
        <input
          type="text"
          id="resultMeaningInput"
          class="meaning-input"
          value="${escapeHtml(displayMeaning)}"
          placeholder="한글 뜻을 입력하세요"
        />
      </div>

      <div class="word-card-actions">
        <button type="button" class="btn ${existing ? 'save-btn saved' : 'btn-primary save-btn'} btn-grow" id="resultSaveBtn">
          ${existing ? '✓ 저장됨 (수정 반영)' : '+ 단어장에 저장 (Save)'}
        </button>
        ${
          existing
            ? `<button type="button" class="btn btn-danger-ghost" id="resultRemoveBtn">삭제</button>`
            : ''
        }
      </div>
    </article>
  `;

  const audioBtn = $('resultAudioBtn');
  audioBtn.addEventListener('click', () => {
    handlePlayAudio(entry.word, entry.audioUrl, audioBtn);
  });

  const ygBtn = $('resultYouGlishBtn');
  ygBtn.addEventListener('click', () => {
    openYouGlishModal(entry.word);
  });

  const saveBtn = $('resultSaveBtn');
  const meaningInput = $('resultMeaningInput');
  saveBtn.addEventListener('click', () => {
    const meaning = meaningInput.value.trim();
    if (!meaning) {
      showToast('저장할 한글 뜻을 입력해 주세요.');
      meaningInput.focus();
      return;
    }
    upsertSavedWord({
      word: entry.word,
      phonetic: displayPhonetic,
      meaning,
      audioUrl: entry.audioUrl || '',
      partOfSpeech: entry.partOfSpeech || ''
    });
    renderSearchResult({ ...entry, meaning });
  });

  const removeBtn = $('resultRemoveBtn');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      deleteSavedWord(entry.word);
      renderSearchResult(entry);
    });
  }
}

function upsertSavedWord(wordObj, originalWord = null) {
  const cleanWord = wordObj.word.trim().toLowerCase();
  const targetKey = (originalWord || cleanWord).trim().toLowerCase();
  const idx = savedWords.findIndex((item) => item.word.toLowerCase() === targetKey);

  if (idx >= 0) {
    savedWords[idx] = {
      ...savedWords[idx],
      word: cleanWord,
      phonetic: wordObj.phonetic ?? savedWords[idx].phonetic,
      meaning: wordObj.meaning.trim(),
      audioUrl: wordObj.audioUrl ?? savedWords[idx].audioUrl ?? '',
      partOfSpeech: wordObj.partOfSpeech ?? savedWords[idx].partOfSpeech ?? '',
      updatedAt: Date.now()
    };
    showToast(`"${cleanWord}" 단어를 업데이트했어요.`);
  } else {
    savedWords.unshift({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      word: cleanWord,
      phonetic: wordObj.phonetic || '',
      meaning: wordObj.meaning.trim(),
      audioUrl: wordObj.audioUrl || '',
      partOfSpeech: wordObj.partOfSpeech || '',
      correctCount: 0,
      wrongCount: 0,
      createdAt: Date.now()
    });
    showToast(`"${cleanWord}" 단어장에 저장했어요!`);
  }

  persistWords();
}

function deleteSavedWord(word) {
  const key = word.trim().toLowerCase();
  savedWords = savedWords.filter((item) => item.word.toLowerCase() !== key);
  persistWords();
  showToast(`"${key}" 단어를 삭제했어요.`);
}

// ==========================================
// TAB 2: SAVED WORDS
// ==========================================
function renderSavedWords() {
  const filter = els.savedFilterInput.value.trim().toLowerCase();
  const sortBy = els.savedSortSelect.value;

  let list = [...savedWords];
  if (filter) {
    list = list.filter(
      (item) =>
        item.word.toLowerCase().includes(filter) ||
        item.meaning.toLowerCase().includes(filter)
    );
  }

  if (sortBy === 'alpha') {
    list.sort((a, b) => a.word.localeCompare(b.word));
  } else if (sortBy === 'missed') {
    list.sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0));
  } else {
    list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  if (list.length === 0) {
    els.savedWordsList.innerHTML = `
      <div class="card empty-state">
        <p style="margin:0 0 12px; color: var(--text-secondary);">
          ${savedWords.length === 0 ? '아직 저장된 단어가 없어요.<br/>검색 탭에서 단어를 검색하고 저장해 보세요!' : '검색 조건에 맞는 단어가 없어요.'}
        </p>
        ${
          savedWords.length === 0
            ? `<button type="button" class="btn btn-primary" id="goSearchFromEmptyBtn">단어 검색하러 가기</button>`
            : ''
        }
      </div>
    `;
    const btn = $('goSearchFromEmptyBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        switchTab('search');
        els.searchInput.focus();
      });
    }
    return;
  }

  els.savedWordsList.innerHTML = list
    .map((item) => {
      const total = (item.correctCount || 0) + (item.wrongCount || 0);
      const masteryText =
        total > 0
          ? `시험 ${total}회 · 정답 ${item.correctCount || 0} / 오답 ${item.wrongCount || 0}`
          : '아직 시험 전';

      return `
        <article class="saved-item" data-word="${escapeHtml(item.word)}">
          <div class="saved-item-top">
            <div class="saved-word-block">
              <span class="saved-word-text">${escapeHtml(item.word)}</span>
              ${item.phonetic ? `<span class="saved-phonetic">${formatPhoneticHtml(item.phonetic)}</span>` : ''}
            </div>
            <div class="audio-btn-group">
              <button type="button" class="yg-btn yg-btn-sm" data-action="youglish" aria-label="${escapeHtml(item.word)} 유글리쉬 발음 듣기">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                <span>YG</span>
              </button>
              <button type="button" class="audio-btn audio-icon-only" data-action="audio" aria-label="${escapeHtml(item.word)} 발음 듣기">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                </svg>
              </button>
            </div>
          </div>
          <div class="saved-meaning ${blurSavedMeanings ? 'blurred' : ''}" data-action="reveal">
            ${escapeHtml(item.meaning)}
          </div>
          <div class="saved-item-footer">
            <span class="mastery-meta">${masteryText}</span>
            <div class="saved-item-btns">
              <button type="button" class="text-btn" data-action="edit">수정</button>
              <button type="button" class="text-btn" style="color: var(--danger);" data-action="delete">삭제</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==========================================
// TAB 3: QUIZ
// ==========================================
function updateQuizSetupAvailability() {
  const hasWords = savedWords.length > 0;
  els.quizEmptyWarning.classList.toggle('hidden', hasWords);
  els.startQuizBtn.disabled = !hasWords;
  els.autoPlayRow.classList.toggle('hidden', quizConfig.mode !== 'en-to-ko');
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeKorean(str) {
  return String(str || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[~·•.,!?'"“”‘’]/g, '')
    .replace(/\s+/g, '')
    .trim()
    .toLowerCase();
}

function normalizeEnglish(str) {
  return String(str || '')
    .replace(/[.,!?'"“”‘’]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function checkQuizAnswer(userInput, item, mode) {
  if (!userInput.trim()) return false;

  if (mode === 'en-to-ko') {
    const normUser = normalizeKorean(userInput);
    if (!normUser) return false;
    const acceptedParts = item.meaning
      .split(/[,;/·|]+/)
      .map((part) => normalizeKorean(part))
      .filter(Boolean);

    const fullNormalized = normalizeKorean(item.meaning);
    if (normUser === fullNormalized) return true;
    return acceptedParts.some((part) => part === normUser);
  } else {
    return normalizeEnglish(userInput) === normalizeEnglish(item.word);
  }
}

function startQuiz(customWords = null) {
  let pool = customWords ? [...customWords] : [...savedWords];

  if (!customWords && quizConfig.count === 'missed') {
    const missed = pool.filter((w) => (w.wrongCount || 0) > 0);
    if (missed.length === 0) {
      showToast('틀린 기록이 있는 단어가 아직 없어요. 전체 단어로 시작합니다.');
    } else {
      pool = missed;
    }
  }

  if (pool.length === 0) {
    showToast('시험 볼 단어를 먼저 저장해 주세요.');
    return;
  }

  pool = shuffleArray(pool);
  if (!customWords && quizConfig.count !== 'all' && quizConfig.count !== 'missed') {
    const limit = parseInt(quizConfig.count, 10);
    if (!Number.isNaN(limit)) {
      pool = pool.slice(0, limit);
    }
  }

  quizSession = {
    mode: quizConfig.mode,
    questions: pool,
    index: 0,
    correct: 0,
    answered: false,
    results: []
  };

  els.quizSetupView.classList.add('hidden');
  els.quizSummaryView.classList.add('hidden');
  els.quizActiveView.classList.remove('hidden');

  renderCurrentQuizQuestion();
}

function renderCurrentQuizQuestion() {
  const { questions, index, mode, correct } = quizSession;
  const item = questions[index];
  quizSession.answered = false;

  const total = questions.length;
  els.quizProgressText.textContent = `${index + 1} / ${total}`;
  els.quizLiveScore.textContent = `정답 ${correct}`;
  els.quizProgressFill.style.width = `${(index / total) * 100}%`;

  els.quizFeedbackBox.classList.add('hidden');
  els.quizFeedbackBox.classList.remove('correct', 'wrong');
  els.quizSubmitRow.classList.remove('hidden');
  els.overrideCorrectBtn.classList.add('hidden');
  els.quizHintText.classList.add('hidden');
  els.quizHintText.textContent = '';

  els.quizAnswerInput.value = '';
  els.quizAnswerInput.disabled = false;

  if (mode === 'en-to-ko') {
    els.quizActiveModeTag.textContent = '영어 / 발음 → 한글 뜻';
    els.quizPromptMain.textContent = item.word;
    els.quizPromptPhonetic.innerHTML = item.phonetic ? formatPhoneticHtml(item.phonetic) : '';
    els.quizPromptPhonetic.classList.toggle('hidden', !item.phonetic);
    els.quizAudioBtn.classList.remove('hidden');
    els.quizYouGlishBtn.classList.remove('hidden');
    els.quizHintBtn.classList.add('hidden');
    els.quizAnswerInput.placeholder = '한글 뜻을 입력하세요';
    els.quizAnswerInput.setAttribute('lang', 'ko');

    if (quizConfig.autoPlay) {
      handlePlayAudio(item.word, item.audioUrl, els.quizAudioBtn);
    }
  } else {
    els.quizActiveModeTag.textContent = '한글 뜻 → 영어 단어';
    els.quizPromptMain.textContent = item.meaning;
    els.quizPromptPhonetic.classList.add('hidden');
    els.quizAudioBtn.classList.add('hidden');
    els.quizYouGlishBtn.classList.add('hidden');
    els.quizHintBtn.classList.remove('hidden');
    els.quizAnswerInput.placeholder = '영어 단어를 입력하세요';
    els.quizAnswerInput.setAttribute('lang', 'en');
  }

  setTimeout(() => els.quizAnswerInput.focus(), 60);
}

function recordWordResult(word, isCorrect) {
  const target = findSavedWord(word);
  if (!target) return;
  if (isCorrect) {
    target.correctCount = (target.correctCount || 0) + 1;
  } else {
    target.wrongCount = (target.wrongCount || 0) + 1;
  }
  saveToStorage(STORAGE_KEYS.WORDS, savedWords);
}

function submitQuizAnswer(isSkip = false) {
  if (!quizSession || quizSession.answered) return;

  const { questions, index, mode } = quizSession;
  const item = questions[index];
  const userAnswer = isSkip ? '' : els.quizAnswerInput.value.trim();
  const isCorrect = !isSkip && checkQuizAnswer(userAnswer, item, mode);

  quizSession.answered = true;
  if (isCorrect) quizSession.correct += 1;

  recordWordResult(item.word, isCorrect);

  quizSession.results.push({
    item,
    userAnswer,
    isCorrect
  });

  els.quizAnswerInput.disabled = true;
  els.quizSubmitRow.classList.add('hidden');
  els.quizLiveScore.textContent = `정답 ${quizSession.correct}`;
  els.quizProgressFill.style.width = `${((index + 1) / questions.length) * 100}%`;

  els.quizFeedbackBox.classList.remove('hidden', 'correct', 'wrong');
  els.quizFeedbackBox.classList.add(isCorrect ? 'correct' : 'wrong');

  if (isCorrect) {
    els.feedbackBadge.textContent = '✓ 정답이에요!';
    els.overrideCorrectBtn.classList.add('hidden');
  } else {
    els.feedbackBadge.textContent = isSkip ? '정답을 확인해 보세요' : '✕ 아쉬워요!';
    els.overrideCorrectBtn.classList.toggle('hidden', isSkip || mode !== 'en-to-ko');
  }

  if (mode === 'en-to-ko') {
    els.feedbackCorrectAnswer.textContent = item.meaning;
  } else {
    els.feedbackCorrectAnswer.innerHTML = `${escapeHtml(item.word)}${
      item.phonetic ? ` <span class="phonetic-text">${formatPhoneticHtml(item.phonetic)}</span>` : ''
    }`;
    els.quizAudioBtn.classList.remove('hidden');
    els.quizYouGlishBtn.classList.remove('hidden');
    handlePlayAudio(item.word, item.audioUrl, els.quizAudioBtn);
  }

  els.quizNextBtn.textContent = index + 1 < questions.length ? '다음 문제' : '결과 보기';
  els.quizNextBtn.focus();
}

function overrideLastAnswerAsCorrect() {
  if (!quizSession || !quizSession.answered) return;
  const last = quizSession.results[quizSession.results.length - 1];
  if (!last || last.isCorrect) return;

  last.isCorrect = true;
  quizSession.correct += 1;

  const target = findSavedWord(last.item.word);
  if (target) {
    target.wrongCount = Math.max(0, (target.wrongCount || 1) - 1);
    target.correctCount = (target.correctCount || 0) + 1;
    saveToStorage(STORAGE_KEYS.WORDS, savedWords);
  }

  els.quizLiveScore.textContent = `정답 ${quizSession.correct}`;
  els.quizFeedbackBox.classList.remove('wrong');
  els.quizFeedbackBox.classList.add('correct');
  els.feedbackBadge.textContent = '✓ 정답으로 인정했어요!';
  els.overrideCorrectBtn.classList.add('hidden');
}

function advanceQuiz() {
  if (!quizSession) return;
  quizSession.index += 1;
  if (quizSession.index >= quizSession.questions.length) {
    renderQuizSummary();
  } else {
    renderCurrentQuizQuestion();
  }
}

function renderQuizSummary() {
  els.quizActiveView.classList.add('hidden');
  els.quizSummaryView.classList.remove('hidden');

  const total = quizSession.results.length;
  const correct = quizSession.correct;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  els.summaryEmoji.textContent = percent === 100 ? '🏆' : percent >= 70 ? '🎉' : '💪';
  els.summaryScoreBig.textContent = `${correct} / ${total}`;
  els.summaryPercent.textContent = `정답률 ${percent}%`;

  const wrongItems = quizSession.results.filter((r) => !r.isCorrect).map((r) => r.item);
  els.retryWrongBtn.classList.toggle('hidden', wrongItems.length === 0);

  els.summaryResultsList.innerHTML = quizSession.results
    .map(
      (r) => `
      <div class="summary-row">
        <div class="summary-row-left">
          <div class="summary-row-word">${escapeHtml(r.item.word)}</div>
          <div class="summary-row-meaning">${escapeHtml(r.item.meaning)}</div>
          ${!r.isCorrect && r.userAnswer ? `<div class="summary-row-user">내 답: ${escapeHtml(r.userAnswer)}</div>` : ''}
        </div>
        <span class="result-dot ${r.isCorrect ? 'ok' : 'no'}">${r.isCorrect ? '정답' : '오답'}</span>
      </div>
    `
    )
    .join('');
}

function resetQuizToSetup() {
  quizSession = null;
  els.quizActiveView.classList.add('hidden');
  els.quizSummaryView.classList.add('hidden');
  els.quizSetupView.classList.remove('hidden');
  updateQuizSetupAvailability();
}

// ==========================================
// MODALS (Manual Add / Edit & Settings)
// ==========================================
function openWordModal(prefill = null, isEdit = false) {
  els.wordModalTitle.textContent = isEdit ? '단어 수정' : '단어 직접 추가';
  els.modalEditOriginalWord.value = isEdit && prefill?.word ? prefill.word : '';
  els.modalWordInput.value = prefill?.word || '';
  els.modalPhoneticInput.value = prefill?.phonetic || '';
  els.modalMeaningInput.value = prefill?.meaning || '';

  els.wordModalBackdrop.classList.remove('hidden');
  els.wordModalBackdrop.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    if (!els.modalWordInput.value) els.modalWordInput.focus();
    else els.modalMeaningInput.focus();
  }, 50);
}

function closeWordModal() {
  els.wordModalBackdrop.classList.add('hidden');
  els.wordModalBackdrop.setAttribute('aria-hidden', 'true');
  els.wordModalForm.reset();
}

function openSettingsModal() {
  els.settingsModalBackdrop.classList.remove('hidden');
  els.settingsModalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeSettingsModal() {
  els.settingsModalBackdrop.classList.add('hidden');
  els.settingsModalBackdrop.setAttribute('aria-hidden', 'true');
}

// ==========================================
// YOUGLISH NATIVE PRONUNCIATION WIDGET
// ==========================================
let ygWidget = null;
let ygCurrentWord = '';
let ygAccent = 'us';
let ygTotalResults = 0;
let ygPendingFetch = false;

function updateYgExternalLink() {
  const accentPath = ygAccent || 'all';
  els.ygExternalLink.href = `https://youglish.com/pronounce/${encodeURIComponent(
    ygCurrentWord
  )}/english/${accentPath}`;
}

function initYgWidgetIfReady() {
  if (ygWidget || !window.YG || !window.YG.Widget) return Boolean(ygWidget);

  const containerWidth = Math.min(
    460,
    Math.max(280, (els.ygWidgetContainer.parentElement?.clientWidth || 340) - 2)
  );

  ygWidget = new window.YG.Widget('ygWidgetContainer', {
    width: containerWidth,
    components: 9,
    events: {
      onFetchDone: (e) => {
        ygTotalResults = e?.totalResult || 0;
        if (ygTotalResults === 0) {
          if (ygAccent !== '') {
            // Auto-retry with all accents when US/UK has no exact match
            ygAccent = '';
            syncYgAccentButtons();
            updateYgExternalLink();
            els.ygModalStatus.textContent = '미국식 영상이 없어 전체 영어 발음으로 검색 중...';
            ygWidget.fetch(ygCurrentWord, 'english');
            return;
          }
          els.ygModalStatus.textContent = 'YouGlish에서 일치하는 영상을 찾지 못했습니다.';
        } else {
          els.ygModalStatus.textContent = `실제 원어민 발음 ${ygTotalResults.toLocaleString()}개 찾음 · 1번째 재생`;
        }
      },
      onVideoChange: (e) => {
        if (ygTotalResults > 0 && e?.trackNumber) {
          els.ygModalStatus.textContent = `실제 원어민 발음 ${e.trackNumber} / ${ygTotalResults.toLocaleString()}`;
        }
      },
      onError: () => {
        els.ygModalStatus.textContent = '재생이 제한된 영상입니다. "다음 원어민" 또는 하단 링크를 눌러보세요.';
      }
    }
  });

  if (ygPendingFetch && ygCurrentWord) {
    ygPendingFetch = false;
    fetchCurrentYgWord();
  }
  return true;
}

window.onYouglishAPIReady = () => {
  initYgWidgetIfReady();
};

function syncYgAccentButtons() {
  els.ygAccentBar.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.accent === ygAccent);
  });
}

function fetchCurrentYgWord() {
  if (!ygCurrentWord) return;
  updateYgExternalLink();
  els.ygModalStatus.textContent = 'YouGlish 원어민 실제 발음 불러오는 중...';

  if (!initYgWidgetIfReady()) {
    ygPendingFetch = true;
    return;
  }

  if (ygAccent) {
    ygWidget.fetch(ygCurrentWord, 'english', ygAccent);
  } else {
    ygWidget.fetch(ygCurrentWord, 'english');
  }
}

function openYouGlishModal(word) {
  const clean = String(word || '').trim();
  if (!clean) return;

  ygCurrentWord = clean;
  els.ygModalWord.textContent = clean;
  syncYgAccentButtons();

  els.youglishModalBackdrop.classList.remove('hidden');
  els.youglishModalBackdrop.setAttribute('aria-hidden', 'false');

  fetchCurrentYgWord();
}

function closeYouGlishModal() {
  if (ygWidget && typeof ygWidget.pause === 'function') {
    try {
      ygWidget.pause();
    } catch (_) {}
  }
  els.youglishModalBackdrop.classList.add('hidden');
  els.youglishModalBackdrop.setAttribute('aria-hidden', 'true');
}

// ==========================================
// EVENT LISTENERS
// ==========================================
function bindEvents() {
  // Tabs
  els.tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Search form
  els.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    performSearch(els.searchInput.value);
  });

  els.searchInput.addEventListener('input', () => {
    els.clearSearchBtn.classList.toggle('hidden', !els.searchInput.value);
  });

  els.clearSearchBtn.addEventListener('click', () => {
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    els.searchInput.focus();
  });

  els.recentChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (chip?.dataset.word) {
      performSearch(chip.dataset.word);
    }
  });

  els.clearRecentBtn.addEventListener('click', () => {
    recentSearches = [];
    saveToStorage(STORAGE_KEYS.RECENT, recentSearches);
    renderRecentChips();
  });

  els.openManualAddBtn.addEventListener('click', () => openWordModal());

  // Saved tab
  els.savedFilterInput.addEventListener('input', renderSavedWords);
  els.savedSortSelect.addEventListener('change', renderSavedWords);

  els.toggleBlurMeaningBtn.addEventListener('click', () => {
    blurSavedMeanings = !blurSavedMeanings;
    els.toggleBlurMeaningBtn.textContent = blurSavedMeanings ? '뜻 보이기' : '뜻 가리기';
    renderSavedWords();
  });

  els.quickStartQuizBtn.addEventListener('click', () => {
    switchTab('quiz');
    resetQuizToSetup();
  });

  els.savedWordsList.addEventListener('click', (e) => {
    const card = e.target.closest('.saved-item');
    if (!card) return;
    const word = card.dataset.word;
    const item = findSavedWord(word);
    if (!item) return;

    const actionEl = e.target.closest('[data-action]');
    const action = actionEl?.dataset.action;

    if (action === 'audio') {
      handlePlayAudio(item.word, item.audioUrl, actionEl);
    } else if (action === 'youglish') {
      openYouGlishModal(item.word);
    } else if (action === 'edit') {
      openWordModal(item, true);
    } else if (action === 'delete') {
      deleteSavedWord(item.word);
      if (currentSearchResult && currentSearchResult.word === item.word) {
        renderSearchResult(currentSearchResult);
      }
    } else if (action === 'reveal' && actionEl.classList.contains('blurred')) {
      actionEl.classList.remove('blurred');
    }
  });

  // Quiz setup
  els.modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      quizConfig.mode = btn.dataset.mode;
      els.modeButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-checked', String(isSelected));
      });
      updateQuizSetupAvailability();
    });
  });

  els.quizCountButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      quizConfig.count = btn.dataset.count;
      els.quizCountButtons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  els.autoPlayAudioCheckbox.checked = Boolean(quizConfig.autoPlay);
  els.autoPlayAudioCheckbox.addEventListener('change', () => {
    quizConfig.autoPlay = els.autoPlayAudioCheckbox.checked;
    saveToStorage(STORAGE_KEYS.AUTO_PLAY, quizConfig.autoPlay);
  });

  els.startQuizBtn.addEventListener('click', () => startQuiz());

  // Quiz active
  els.exitQuizBtn.addEventListener('click', resetQuizToSetup);

  els.quizAudioBtn.addEventListener('click', () => {
    if (!quizSession) return;
    const item = quizSession.questions[quizSession.index];
    handlePlayAudio(item.word, item.audioUrl, els.quizAudioBtn);
  });

  els.quizYouGlishBtn.addEventListener('click', () => {
    if (!quizSession) return;
    const item = quizSession.questions[quizSession.index];
    openYouGlishModal(item.word);
  });

  els.quizHintBtn.addEventListener('click', () => {
    if (!quizSession) return;
    const item = quizSession.questions[quizSession.index];
    const w = item.word;
    const masked =
      w.length <= 2
        ? `${w[0]}_`
        : `${w[0]}${' _'.repeat(w.length - 2)} ${w[w.length - 1]}`;
    els.quizHintText.textContent = `힌트 (${w.length}글자): ${masked}`;
    els.quizHintText.classList.remove('hidden');
  });

  els.quizAnswerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!quizSession) return;
    if (!quizSession.answered) {
      submitQuizAnswer(false);
    } else {
      advanceQuiz();
    }
  });

  els.quizSkipBtn.addEventListener('click', () => submitQuizAnswer(true));
  els.overrideCorrectBtn.addEventListener('click', overrideLastAnswerAsCorrect);
  els.quizNextBtn.addEventListener('click', advanceQuiz);

  // Quiz summary
  els.retryWrongBtn.addEventListener('click', () => {
    if (!quizSession) return;
    const wrongItems = quizSession.results.filter((r) => !r.isCorrect).map((r) => r.item);
    if (wrongItems.length > 0) startQuiz(wrongItems);
  });
  els.restartQuizBtn.addEventListener('click', resetQuizToSetup);

  // Word Modal
  els.closeWordModalBtn.addEventListener('click', closeWordModal);
  els.cancelWordModalBtn.addEventListener('click', closeWordModal);
  els.wordModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.wordModalBackdrop) closeWordModal();
  });

  els.wordModalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = els.modalWordInput.value.trim();
    const meaning = els.modalMeaningInput.value.trim();
    if (!word || !meaning) return;

    const originalWord = els.modalEditOriginalWord.value || null;
    upsertSavedWord(
      {
        word,
        phonetic: els.modalPhoneticInput.value.trim(),
        meaning
      },
      originalWord
    );
    closeWordModal();
    if (currentSearchResult && currentSearchResult.word === word.toLowerCase()) {
      renderSearchResult({ ...currentSearchResult, meaning });
    }
  });

  // YouGlish Modal controls
  els.closeYgModalBtn.addEventListener('click', closeYouGlishModal);
  els.youglishModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.youglishModalBackdrop) closeYouGlishModal();
  });

  els.ygAccentBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    ygAccent = btn.dataset.accent;
    syncYgAccentButtons();
    fetchCurrentYgWord();
  });

  els.ygPrevBtn.addEventListener('click', () => {
    if (ygWidget && typeof ygWidget.previous === 'function') ygWidget.previous();
  });
  els.ygReplayBtn.addEventListener('click', () => {
    if (ygWidget && typeof ygWidget.replay === 'function') ygWidget.replay();
  });
  els.ygNextBtn.addEventListener('click', () => {
    if (ygWidget && typeof ygWidget.next === 'function') ygWidget.next();
  });

  // Settings Modal & Backup
  els.openSettingsBtn.addEventListener('click', openSettingsModal);
  els.closeSettingsModalBtn.addEventListener('click', closeSettingsModal);
  els.settingsModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.settingsModalBackdrop) closeSettingsModal();
  });

  els.exportJsonBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(savedWords, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vocanote-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('단어장 백업 파일을 저장했어요.');
  });

  els.importJsonInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) throw new Error('올바른 백업 형식이 아닙니다.');
      let added = 0;
      for (const item of parsed) {
        if (item?.word && item?.meaning && !findSavedWord(item.word)) {
          savedWords.push({
            id: item.id || `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            word: String(item.word).trim().toLowerCase(),
            phonetic: String(item.phonetic || ''),
            meaning: String(item.meaning).trim(),
            audioUrl: String(item.audioUrl || ''),
            partOfSpeech: String(item.partOfSpeech || ''),
            correctCount: Number(item.correctCount || 0),
            wrongCount: Number(item.wrongCount || 0),
            createdAt: Number(item.createdAt || Date.now())
          });
          added += 1;
        }
      }
      persistWords();
      closeSettingsModal();
      showToast(`${added}개의 새 단어를 불러왔어요.`);
    } catch {
      showToast('백업 파일을 불러오지 못했습니다.');
    } finally {
      els.importJsonInput.value = '';
    }
  });
}

// Init
function init() {
  renderRecentChips();
  updateSavedBadges();
  renderSavedWords();
  updateQuizSetupAvailability();
  bindEvents();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();
