// Built-in English-Korean dictionary (general + extensive medical terminology with accurate US IPA)
export const BUILTIN_DICTIONARY = {
  // --- Core Medical & Clinical Terms ---
  hypertension: {
    word: 'hypertension',
    phonetic: '/ˌhaɪ.pərˈten.ʃən/',
    meaning: '고혈압',
    partOfSpeech: 'noun'
  },
  hypotension: {
    word: 'hypotension',
    phonetic: '/ˌhaɪ.poʊˈten.ʃən/',
    meaning: '저혈압',
    partOfSpeech: 'noun'
  },
  tachycardia: {
    word: 'tachycardia',
    phonetic: '/ˌtæk.ɪˈkɑːr.di.ə/',
    meaning: '빈맥, 빠른맥',
    partOfSpeech: 'noun'
  },
  bradycardia: {
    word: 'bradycardia',
    phonetic: '/ˌbreɪ.dɪˈkɑːr.di.ə/',
    meaning: '서맥, 느린맥',
    partOfSpeech: 'noun'
  },
  arrhythmia: {
    word: 'arrhythmia',
    phonetic: '/əˈrɪð.mi.ə/',
    meaning: '부정맥',
    partOfSpeech: 'noun'
  },
  dyspnea: {
    word: 'dyspnea',
    phonetic: '/dɪspˈniː.ə/',
    meaning: '호흡곤란',
    partOfSpeech: 'noun'
  },
  tachypnea: {
    word: 'tachypnea',
    phonetic: '/ˌtæk.ɪpˈniː.ə/',
    meaning: '빈호흡, 빠른호흡',
    partOfSpeech: 'noun'
  },
  apnea: {
    word: 'apnea',
    phonetic: '/ˈæp.ni.ə/',
    meaning: '무호흡',
    partOfSpeech: 'noun'
  },
  cyanosis: {
    word: 'cyanosis',
    phonetic: '/ˌsaɪ.əˈnoʊ.sɪs/',
    meaning: '청색증',
    partOfSpeech: 'noun'
  },
  edema: {
    word: 'edema',
    phonetic: '/ɪˈdiː.mə/',
    meaning: '부종',
    partOfSpeech: 'noun'
  },
  erythema: {
    word: 'erythema',
    phonetic: '/ˌer.ɪˈθiː.mə/',
    meaning: '홍반, 발적',
    partOfSpeech: 'noun'
  },
  anaphylaxis: {
    word: 'anaphylaxis',
    phonetic: '/ˌæn.ə.fəˈlæk.sɪs/',
    meaning: '아나필락시스, 급성 중증 알레르기 반응',
    partOfSpeech: 'noun'
  },
  sepsis: {
    word: 'sepsis',
    phonetic: '/ˈsep.sɪs/',
    meaning: '패혈증',
    partOfSpeech: 'noun'
  },
  ischemia: {
    word: 'ischemia',
    phonetic: '/ɪˈskiː.mi.ə/',
    meaning: '허혈',
    partOfSpeech: 'noun'
  },
  infarction: {
    word: 'infarction',
    phonetic: '/ɪnˈfɑːrk.ʃən/',
    meaning: '경색, 조직 괴사',
    partOfSpeech: 'noun'
  },
  embolism: {
    word: 'embolism',
    phonetic: '/ˈem.bə.lɪ.zəm/',
    meaning: '색전증',
    partOfSpeech: 'noun'
  },
  thrombosis: {
    word: 'thrombosis',
    phonetic: '/θrɑːmˈboʊ.sɪs/',
    meaning: '혈전증',
    partOfSpeech: 'noun'
  },
  hemorrhage: {
    word: 'hemorrhage',
    phonetic: '/ˈhem.ər.ɪdʒ/',
    meaning: '출혈',
    partOfSpeech: 'noun'
  },
  hematoma: {
    word: 'hematoma',
    phonetic: '/ˌhiː.məˈtoʊ.mə/',
    meaning: '혈종',
    partOfSpeech: 'noun'
  },
  hemolysis: {
    word: 'hemolysis',
    phonetic: '/hɪˈmɑː.lə.sɪs/',
    meaning: '용혈',
    partOfSpeech: 'noun'
  },
  hematocrit: {
    word: 'hematocrit',
    phonetic: '/hɪˈmæt.ə.krɪt/',
    meaning: '헤마토크릿, 적혈구 용적률',
    partOfSpeech: 'noun'
  },
  hemoglobin: {
    word: 'hemoglobin',
    phonetic: '/ˈhiː.məˌɡloʊ.bɪn/',
    meaning: '헤모글로빈, 혈색소',
    partOfSpeech: 'noun'
  },
  erythrocyte: {
    word: 'erythrocyte',
    phonetic: '/ɪˈrɪθ.rə.saɪt/',
    meaning: '적혈구',
    partOfSpeech: 'noun'
  },
  leukocyte: {
    word: 'leukocyte',
    phonetic: '/ˈluː.kə.saɪt/',
    meaning: '백혈구',
    partOfSpeech: 'noun'
  },
  thrombocyte: {
    word: 'thrombocyte',
    phonetic: '/ˈθrɑːm.bə.saɪt/',
    meaning: '혈소판',
    partOfSpeech: 'noun'
  },
  thrombocytopenia: {
    word: 'thrombocytopenia',
    phonetic: '/ˌθrɑːm.boʊˌsaɪ.təˈpiː.ni.ə/',
    meaning: '혈소판 감소증',
    partOfSpeech: 'noun'
  },
  leukocytosis: {
    word: 'leukocytosis',
    phonetic: '/ˌluː.koʊ.saɪˈtoʊ.sɪs/',
    meaning: '백혈구 증가증',
    partOfSpeech: 'noun'
  },
  anemia: {
    word: 'anemia',
    phonetic: '/əˈniː.mi.ə/',
    meaning: '빈혈',
    partOfSpeech: 'noun'
  },
  coagulation: {
    word: 'coagulation',
    phonetic: '/koʊˌæɡ.jəˈleɪ.ʃən/',
    meaning: '혈액 응고',
    partOfSpeech: 'noun'
  },
  phlebotomy: {
    word: 'phlebotomy',
    phonetic: '/fləˈbɑː.tə.mi/',
    meaning: '채혈, 정맥절개술',
    partOfSpeech: 'noun'
  },
  bilirubin: {
    word: 'bilirubin',
    phonetic: '/ˌbɪl.ɪˈruː.bɪn/',
    meaning: '빌리루빈',
    partOfSpeech: 'noun'
  },
  creatinine: {
    word: 'creatinine',
    phonetic: '/kriˈæt.ɪ.niːn/',
    meaning: '크레아티닌',
    partOfSpeech: 'noun'
  },
  electrolyte: {
    word: 'electrolyte',
    phonetic: '/ɪˈlek.trə.laɪt/',
    meaning: '전해질',
    partOfSpeech: 'noun'
  },
  pneumonia: {
    word: 'pneumonia',
    phonetic: '/nuːˈmoʊ.njə/',
    meaning: '폐렴',
    partOfSpeech: 'noun'
  },
  bronchitis: {
    word: 'bronchitis',
    phonetic: '/brɑːŋˈkaɪ.tɪs/',
    meaning: '기관지염',
    partOfSpeech: 'noun'
  },
  asthma: {
    word: 'asthma',
    phonetic: '/ˈæz.mə/',
    meaning: '천식',
    partOfSpeech: 'noun'
  },
  auscultation: {
    word: 'auscultation',
    phonetic: '/ˌɔːs.kəlˈteɪ.ʃən/',
    meaning: '청진',
    partOfSpeech: 'noun'
  },
  palpation: {
    word: 'palpation',
    phonetic: '/pælˈpeɪ.ʃən/',
    meaning: '촉진',
    partOfSpeech: 'noun'
  },
  percussion: {
    word: 'percussion',
    phonetic: '/pərˈkʌʃ.ən/',
    meaning: '타진',
    partOfSpeech: 'noun'
  },
  diaphoresis: {
    word: 'diaphoresis',
    phonetic: '/ˌdaɪ.ə.fəˈriː.sɪs/',
    meaning: '발한, 땀 과다 분비',
    partOfSpeech: 'noun'
  },
  syncope: {
    word: 'syncope',
    phonetic: '/ˈsɪŋ.kə.pi/',
    meaning: '실신',
    partOfSpeech: 'noun'
  },
  vertigo: {
    word: 'vertigo',
    phonetic: '/ˈvɜːr.tɪ.ɡoʊ/',
    meaning: '현기증, 어지럼증',
    partOfSpeech: 'noun'
  },
  nausea: {
    word: 'nausea',
    phonetic: '/ˈnɔː.zi.ə/',
    meaning: '오심, 메스꺼움',
    partOfSpeech: 'noun'
  },
  emesis: {
    word: 'emesis',
    phonetic: '/ˈem.ə.sɪs/',
    meaning: '구토',
    partOfSpeech: 'noun'
  },
  pruritus: {
    word: 'pruritus',
    phonetic: '/prʊˈraɪ.təs/',
    meaning: '소양증, 가려움증',
    partOfSpeech: 'noun'
  },
  urticaria: {
    word: 'urticaria',
    phonetic: '/ˌɜːr.tɪˈker.i.ə/',
    meaning: '두드러기',
    partOfSpeech: 'noun'
  },
  dermatitis: {
    word: 'dermatitis',
    phonetic: '/ˌdɜːr.məˈtaɪ.tɪs/',
    meaning: '피부염',
    partOfSpeech: 'noun'
  },
  ecchymosis: {
    word: 'ecchymosis',
    phonetic: '/ˌek.ɪˈmoʊ.sɪs/',
    meaning: '반상출혈, 멍',
    partOfSpeech: 'noun'
  },
  alopecia: {
    word: 'alopecia',
    phonetic: '/ˌæl.əˈpiː.ʃə/',
    meaning: '탈모증',
    partOfSpeech: 'noun'
  },
  melasma: {
    word: 'melasma',
    phonetic: '/məˈlæz.mə/',
    meaning: '기미, 흑피증',
    partOfSpeech: 'noun'
  },
  hyaluronic: {
    word: 'hyaluronic',
    phonetic: '/ˌhaɪ.ə.lʊˈrɑː.nɪk/',
    meaning: '히알루론산의',
    partOfSpeech: 'adjective'
  },
  collagen: {
    word: 'collagen',
    phonetic: '/ˈkɑː.lə.dʒən/',
    meaning: '콜라겐',
    partOfSpeech: 'noun'
  },
  elastin: {
    word: 'elastin',
    phonetic: '/ɪˈlæs.tɪn/',
    meaning: '엘라스틴, 탄력섬유',
    partOfSpeech: 'noun'
  },
  dermis: {
    word: 'dermis',
    phonetic: '/ˈdɜːr.mɪs/',
    meaning: '진피',
    partOfSpeech: 'noun'
  },
  epidermis: {
    word: 'epidermis',
    phonetic: '/ˌep.ɪˈdɜːr.mɪs/',
    meaning: '표피',
    partOfSpeech: 'noun'
  },
  subcutaneous: {
    word: 'subcutaneous',
    phonetic: '/ˌsʌb.kjuːˈteɪ.ni.əs/',
    meaning: '피하의',
    partOfSpeech: 'adjective'
  },
  intramuscular: {
    word: 'intramuscular',
    phonetic: '/ˌɪn.trəˈmʌs.kjə.lər/',
    meaning: '근육 내의',
    partOfSpeech: 'adjective'
  },
  intravenous: {
    word: 'intravenous',
    phonetic: '/ˌɪn.trəˈviː.nəs/',
    meaning: '정맥 내의',
    partOfSpeech: 'adjective'
  },
  anesthesia: {
    word: 'anesthesia',
    phonetic: '/ˌæn.əsˈθiː.ʒə/',
    meaning: '마취',
    partOfSpeech: 'noun'
  },
  analgesic: {
    word: 'analgesic',
    phonetic: '/ˌæn.əlˈdʒiː.zɪk/',
    meaning: '진통제',
    partOfSpeech: 'noun'
  },
  antibiotic: {
    word: 'antibiotic',
    phonetic: '/ˌæn.ti.baɪˈɑː.tɪk/',
    meaning: '항생제',
    partOfSpeech: 'noun'
  },
  anticoagulant: {
    word: 'anticoagulant',
    phonetic: '/ˌæn.ti.koʊˈæɡ.jə.lənt/',
    meaning: '항응고제',
    partOfSpeech: 'noun'
  },
  contraindication: {
    word: 'contraindication',
    phonetic: '/ˌkɑːn.trə.ɪn.dɪˈkeɪ.ʃən/',
    meaning: '금기 사항',
    partOfSpeech: 'noun'
  },
  prognosis: {
    word: 'prognosis',
    phonetic: '/prɑːɡˈnoʊ.sɪs/',
    meaning: '예후',
    partOfSpeech: 'noun'
  },
  diagnosis: {
    word: 'diagnosis',
    phonetic: '/ˌdaɪ.əɡˈnoʊ.sɪs/',
    meaning: '진단',
    partOfSpeech: 'noun'
  },
  etiology: {
    word: 'etiology',
    phonetic: '/ˌiː.tiˈɑː.lə.dʒi/',
    meaning: '병인, 원인',
    partOfSpeech: 'noun'
  },
  pathology: {
    word: 'pathology',
    phonetic: '/pəˈθɑː.lə.dʒi/',
    meaning: '병리학',
    partOfSpeech: 'noun'
  },
  metastasis: {
    word: 'metastasis',
    phonetic: '/məˈtæs.tə.sɪs/',
    meaning: '전이',
    partOfSpeech: 'noun'
  },
  benign: {
    word: 'benign',
    phonetic: '/bɪˈnaɪn/',
    meaning: '양성의',
    partOfSpeech: 'adjective'
  },
  malignant: {
    word: 'malignant',
    phonetic: '/məˈlɪɡ.nənt/',
    meaning: '악성의',
    partOfSpeech: 'adjective'
  },
  biopsy: {
    word: 'biopsy',
    phonetic: '/ˈbaɪ.ɑːp.si/',
    meaning: '생검, 조직검사',
    partOfSpeech: 'noun'
  },
  pericarditis: {
    word: 'pericarditis',
    phonetic: '/ˌper.ɪ.kɑːrˈdaɪ.tɪs/',
    meaning: '심낭염',
    partOfSpeech: 'noun'
  },
  myocardial: {
    word: 'myocardial',
    phonetic: '/ˌmaɪ.əˈkɑːr.di.əl/',
    meaning: '심근의',
    partOfSpeech: 'adjective'
  },
  nephritis: {
    word: 'nephritis',
    phonetic: '/nəˈfraɪ.tɪs/',
    meaning: '신장염',
    partOfSpeech: 'noun'
  },
  hepatitis: {
    word: 'hepatitis',
    phonetic: '/ˌhep.əˈtaɪ.tɪs/',
    meaning: '간염',
    partOfSpeech: 'noun'
  },
  cirrhosis: {
    word: 'cirrhosis',
    phonetic: '/sɪˈroʊ.sɪs/',
    meaning: '간경변증',
    partOfSpeech: 'noun'
  },
  gastritis: {
    word: 'gastritis',
    phonetic: '/ɡæˈstraɪ.tɪs/',
    meaning: '위염',
    partOfSpeech: 'noun'
  },
  pancreatitis: {
    word: 'pancreatitis',
    phonetic: '/ˌpæŋ.kri.əˈtaɪ.tɪs/',
    meaning: '췌장염',
    partOfSpeech: 'noun'
  },
  osteoporosis: {
    word: 'osteoporosis',
    phonetic: '/ˌɑːs.ti.oʊ.pəˈroʊ.sɪs/',
    meaning: '골다공증',
    partOfSpeech: 'noun'
  },
  arthritis: {
    word: 'arthritis',
    phonetic: '/ɑːrˈθraɪ.tɪs/',
    meaning: '관절염',
    partOfSpeech: 'noun'
  },
  diabetes: {
    word: 'diabetes',
    phonetic: '/ˌdaɪ.əˈbiː.tiːz/',
    meaning: '당뇨병',
    partOfSpeech: 'noun'
  },
  hypoglycemia: {
    word: 'hypoglycemia',
    phonetic: '/ˌhaɪ.poʊ.ɡlaɪˈsiː.mi.ə/',
    meaning: '저혈당증',
    partOfSpeech: 'noun'
  },
  hyperglycemia: {
    word: 'hyperglycemia',
    phonetic: '/ˌhaɪ.pər.ɡlaɪˈsiː.mi.ə/',
    meaning: '고혈당증',
    partOfSpeech: 'noun'
  },
  catheter: {
    word: 'catheter',
    phonetic: '/ˈkæθ.ə.tər/',
    meaning: '카테터, 도관',
    partOfSpeech: 'noun'
  },
  intubation: {
    word: 'intubation',
    phonetic: '/ˌɪn.tuːˈbeɪ.ʃən/',
    meaning: '기관 내 삽관',
    partOfSpeech: 'noun'
  },
  tracheostomy: {
    word: 'tracheostomy',
    phonetic: '/ˌtreɪ.kiˈɑːs.tə.mi/',
    meaning: '기관절개술',
    partOfSpeech: 'noun'
  },
  dialysis: {
    word: 'dialysis',
    phonetic: '/daɪˈæl.ə.sɪs/',
    meaning: '투석',
    partOfSpeech: 'noun'
  },
  ultrasound: {
    word: 'ultrasound',
    phonetic: '/ˈʌl.trə.saʊnd/',
    meaning: '초음파',
    partOfSpeech: 'noun'
  },
  suture: {
    word: 'suture',
    phonetic: '/ˈsuː.tʃər/',
    meaning: '봉합, 봉합사',
    partOfSpeech: 'noun'
  },
  aseptic: {
    word: 'aseptic',
    phonetic: '/eɪˈsep.tɪk/',
    meaning: '무균의',
    partOfSpeech: 'adjective'
  },

  // --- General Words ---
  serendipity: {
    word: 'serendipity',
    phonetic: '/ˌser.ənˈdɪp.ə.ti/',
    meaning: '뜻밖의 행운, 우연한 발견',
    partOfSpeech: 'noun'
  },
  resilient: {
    word: 'resilient',
    phonetic: '/rɪˈzɪl.jənt/',
    meaning: '회복력이 있는, 탄력적인',
    partOfSpeech: 'adjective'
  },
  eloquent: {
    word: 'eloquent',
    phonetic: '/ˈel.ə.kwənt/',
    meaning: '유창한, 설득력 있는',
    partOfSpeech: 'adjective'
  },
  ephemeral: {
    word: 'ephemeral',
    phonetic: '/ɪˈfem.ər.əl/',
    meaning: '덧없는, 일시적인, 수명이 짧은',
    partOfSpeech: 'adjective'
  },
  meticulous: {
    word: 'meticulous',
    phonetic: '/məˈtɪk.jə.ləs/',
    meaning: '꼼꼼한, 세심한',
    partOfSpeech: 'adjective'
  },
  pragmatic: {
    word: 'pragmatic',
    phonetic: '/præɡˈmæt.ɪk/',
    meaning: '실용적인, 현실적인',
    partOfSpeech: 'adjective'
  },
  consistent: {
    word: 'consistent',
    phonetic: '/kənˈsɪs.tənt/',
    meaning: '일관된, 꾸준한',
    partOfSpeech: 'adjective'
  }
};

const HAS_KOREAN_REGEX = /[가-힣]/;

function cleanKoreanTranslation(raw, originalWord) {
  if (!raw || typeof raw !== 'string') return '';
  let text = raw.trim();
  text = text.replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').replace(/[.。!！?？]+$/g, '').trim();
  if (!text) return '';
  if (text.toLowerCase() === originalWord.toLowerCase()) return '';
  return text;
}

async function fetchFreeDictionary(word) {
  const res = await fetch(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
  );
  if (!res.ok) return null;
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) return null;

  const entry = data[0];
  let phonetic = entry.phonetic || '';
  let audioUrl = '';

  if (Array.isArray(entry.phonetics)) {
    // Prefer US MP3 audio
    const usAudio = entry.phonetics.find(
      (p) => p.audio && (/\.mp3(\?|$)/i.test(p.audio)) && (p.audio.includes('-us.') || p.audio.includes('us.mp3'))
    );
    const anyMp3 = entry.phonetics.find((p) => p.audio && /\.mp3(\?|$)/i.test(p.audio));
    audioUrl = (usAudio || anyMp3)?.audio || '';

    // Prefer phonetic with stress mark ˈ
    const stressedPhonetic = entry.phonetics.find((p) => p.text && p.text.includes('ˈ'));
    const anyPhonetic = entry.phonetics.find((p) => p.text && p.text.trim().length > 0);
    if (!phonetic || !phonetic.includes('ˈ')) {
      phonetic = stressedPhonetic?.text || phonetic || anyPhonetic?.text || '';
    }
  }

  let partOfSpeech = '';
  if (Array.isArray(entry.meanings) && entry.meanings.length > 0) {
    partOfSpeech = entry.meanings[0].partOfSpeech || '';
  }

  return {
    word: entry.word || word,
    phonetic,
    audioUrl,
    partOfSpeech
  };
}

/**
 * Fetches IPA phonetic transcription from English Wiktionary (covers almost all
 * medical, anatomical, clinical, and pharmacological terms).
 */
async function fetchWiktionaryPhonetic(word) {
  const url = `https://en.wiktionary.org/w/api.php?action=parse&page=${encodeURIComponent(
    word
  )}&prop=wikitext&format=json&origin=*`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const wikitext = data?.parse?.wikitext?.['*'];
  if (!wikitext) return null;

  // Limit search to the English language section (==English== ... next ==Language==)
  const enStart = wikitext.search(/^==\s*English\s*==/m);
  if (enStart === -1) return null;
  const afterEn = wikitext.slice(enStart + 11);
  const nextLangMatch = afterEn.search(/^==[^=]/m);
  const enSection = nextLangMatch === -1 ? afterEn : afterEn.slice(0, nextLangMatch);

  // Find all {{IPA|en|...}} templates
  const ipaMatches = [...enSection.matchAll(/\{\{IPA\|en\|([^}]+)\}\}/gi)];
  const candidates = [];

  for (const match of ipaMatches) {
    const rawParams = match[1];
    // Check if the line has US / GA accent tag
    const lineStart = enSection.lastIndexOf('\n', match.index) + 1;
    const line = enSection.slice(lineStart, match.index + match[0].length);
    const isUS = /\b(US|GA|GenAm)\b/i.test(line);

    const parts = rawParams.split('|');
    for (const part of parts) {
      const cleaned = part.trim();
      if (/^\/[^/]+\/$/.test(cleaned) || /^\[[^\]]+\]$/.test(cleaned)) {
        candidates.push({ ipa: cleaned, isUS, hasStress: cleaned.includes('ˈ') });
      }
    }
  }

  // Pick best candidate: US + stressed > US > stressed > first
  const best =
    candidates.find((c) => c.isUS && c.hasStress) ||
    candidates.find((c) => c.isUS) ||
    candidates.find((c) => c.hasStress) ||
    candidates[0] ||
    null;

  // Also detect part of speech if available
  const posMatch = enSection.match(/^===\s*(Noun|Verb|Adjective|Adverb)\s*===/im);

  return {
    phonetic: best ? best.ipa : '',
    partOfSpeech: posMatch ? posMatch[1].toLowerCase() : ''
  };
}

async function fetchKoreanMeaning(word) {
  const res = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|ko`
  );
  if (!res.ok) return '';
  const data = await res.json();

  const candidates = [];
  const primary = cleanKoreanTranslation(data?.responseData?.translatedText, word);
  if (primary && HAS_KOREAN_REGEX.test(primary)) {
    candidates.push(primary);
  }

  if (Array.isArray(data?.matches)) {
    for (const match of data.matches) {
      const segment = (match.segment || '').trim().toLowerCase();
      if (segment === word.toLowerCase()) {
        const cleaned = cleanKoreanTranslation(match.translation, word);
        if (
          cleaned &&
          HAS_KOREAN_REGEX.test(cleaned) &&
          cleaned.length <= 24 &&
          !candidates.includes(cleaned)
        ) {
          candidates.push(cleaned);
        }
      }
      if (candidates.length >= 3) break;
    }
  }

  return candidates.join(', ');
}

/**
 * Look up an English word (including medical terms) combining:
 * 1. Built-in medical & general dictionary
 * 2. Free Dictionary API (IPA + human MP3 audio)
 * 3. Wiktionary API (comprehensive medical IPA coverage)
 * 4. MyMemory API (Korean meaning)
 */
export async function lookupWord(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    throw new Error('검색할 영어 단어를 입력해 주세요.');
  }

  const builtin = BUILTIN_DICTIONARY[query] || null;

  const [dictResult, wikiResult, koResult] = await Promise.allSettled([
    fetchFreeDictionary(query),
    builtin?.phonetic ? Promise.resolve(null) : fetchWiktionaryPhonetic(query),
    builtin ? Promise.resolve(builtin.meaning) : fetchKoreanMeaning(query)
  ]);

  const dict = dictResult.status === 'fulfilled' ? dictResult.value : null;
  const wiki = wikiResult.status === 'fulfilled' ? wikiResult.value : null;
  const koMeaning = koResult.status === 'fulfilled' ? koResult.value : '';

  if (!builtin && !dict && !wiki && !koMeaning) {
    throw new Error(`"${rawQuery.trim()}" 단어를 찾지 못했습니다. 철자를 확인하거나 직접 추가해 보세요.`);
  }

  // Prefer phonetic with primary stress mark ˈ
  const phoneticCandidates = [builtin?.phonetic, wiki?.phonetic, dict?.phonetic].filter(Boolean);
  const bestPhonetic =
    phoneticCandidates.find((p) => p.includes('ˈ')) || phoneticCandidates[0] || '';

  return {
    word: (dict?.word || builtin?.word || query).toLowerCase(),
    phonetic: bestPhonetic,
    audioUrl: dict?.audioUrl || '',
    meaning: builtin?.meaning || koMeaning || '',
    partOfSpeech: builtin?.partOfSpeech || dict?.partOfSpeech || wiki?.partOfSpeech || ''
  };
}

let currentAudio = null;
let playbackId = 0;

/**
 * Builds an ordered list of natural, iOS-Safari-compatible MP3 pronunciation URLs.
 * 1. Dictionary API human MP3 (when available)
 * 2. Youdao US English natural pronunciation MP3 (covers medical terms cleanly)
 * 3. Google Translate US English MP3 fallback
 */
function buildAudioCandidates(word, primaryAudioUrl) {
  const list = [];
  if (primaryAudioUrl && /\.mp3(\?|$)/i.test(primaryAudioUrl)) {
    list.push(primaryAudioUrl);
  }
  const encoded = encodeURIComponent(word.trim());
  // Natural US English MP3 (type=2 = American English)
  list.push(`https://dict.youdao.com/dictvoice?audio=${encoded}&type=2`);
  // Secondary natural MP3 fallback
  list.push(`https://translate.google.com/translate_tts?ie=UTF-8&q=${encoded}&tl=en-US&client=tw-ob`);
  return list;
}

function playSingleAudioUrl(url, token) {
  return new Promise((resolve, reject) => {
    if (token !== playbackId) {
      reject(new Error('stale'));
      return;
    }

    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = false;
    audio.referrerPolicy = 'no-referrer';
    audio.src = url;
    currentAudio = audio;

    let settled = false;
    const cleanup = () => {
      audio.onended = null;
      audio.onerror = null;
      if (currentAudio === audio) currentAudio = null;
    };

    const fail = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('audio-failed'));
    };

    audio.onended = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(true);
    };

    audio.onerror = fail;

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(fail);
      }
    } catch {
      fail();
    }
  });
}

function speakWithNaturalTTS(word, token) {
  return new Promise((resolve) => {
    if (token !== playbackId || !('speechSynthesis' in window)) {
      resolve(false);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice =
        voices.find((v) => v.lang === 'en-US' && /enhanced|premium|samantha|ava|zoe|nicky|google us/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      utterance.onend = () => resolve(true);
      utterance.onerror = () => resolve(false);
      window.speechSynthesis.speak(utterance);
    } catch {
      resolve(false);
    }
  });
}

/**
 * Plays natural pronunciation audio ONCE on iPhone Safari and desktop browsers.
 * Tries real/natural MP3 sources in order, falling back to enhanced TTS only if all MP3s fail.
 */
export async function speakWord(word, audioUrl = '') {
  if (!word) return false;

  const token = ++playbackId;

  // Stop any currently playing audio cleanly
  if (currentAudio) {
    try {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (_) {}
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }

  const candidates = buildAudioCandidates(word, audioUrl);
  for (const url of candidates) {
    if (token !== playbackId) return false;
    try {
      await playSingleAudioUrl(url, token);
      return true;
    } catch {
      // Try next natural MP3 source
    }
  }

  if (token !== playbackId) return false;
  return speakWithNaturalTTS(word, token);
}
