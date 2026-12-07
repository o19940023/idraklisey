/**
 * İdrak Meet — 4-Dilli (AZ / TR / RU / EN) Çat Moderasiya Filtri
 *
 * Qayda:
 * - Qısa qısaltmalar (aq, amk, mk, oç, sg, ass, wtf və s.) YALNIZ tam müstəqil söz kimi bloklanır
 *   (məs: "alaq", "qalaq", "class", "analiz", "başqa" kimi normal sözlər HEÇ VAXT bloklanmır).
 * - Tədris cümlələri (məs: "Dövlət İmtahan Mərkəzi", "Azərbaycan Prezidenti") bloklanmır;
 *   yalnız təhqir, çağırış, terrorizm, ekstremizm, zorakılıq və qanunsuz ifadələr bloklanır.
 */

// 1. YALNIZ tam müstəqil söz olduqda bloklanan qısa sözlər (false-positive olmasın deyə)
const EXACT_WORDS = new Set([
  // AZ / TR qısa söyüş & qısaltmalar
  'aq', 'amk', 'amq', 'mk', 'mq', 'oc', 'oç', 'sg', 'sk', 'skm', 'sktr', 'siktir',
  'got', 'göt', 'gotu', 'götü', 'gotun', 'götün', 'gotune', 'götünə', 'gotune',
  'sik', 'siki', 'sikim', 'sikəm', 'sikem', 'sikerem', 'sikerim', 'sikeyim',
  'pic', 'piç', 'am', 'ami', 'amciq', 'amcik', 'amcık', 'pox', 'bok', 'pust', 'puşt',
  'ibne', 'ibnə', 'gavat', 'qavat', 'cullut', 'petux', 'cindir', 'cındır', 'qehbe', 'qəhbə',
  'ogras', 'oğraş', 'qanciq', 'qancıq', 'fahise', 'fahişə', 'kahpe', 'orospu', 'oruspu',
  'pezevenk', 'yavsak', 'yavşak', 'yarrak', 'yarak', 'dalyarak', 'gijdillaq', 'gijdıllaq',
  'qudurmus', 'alcaq', 'alçaq', 'serefsiz', 'şərəfsiz', 'namussuz', 'vicdansiz', 'vicdansız',
  'itoglu', 'itoğlu', 'ananisikim', 'anani', 'ananı', 'bacini', 'bacını', 'var yoxunu',
  // EN
  'ass', 'asses', 'wtf', 'stfu', 'fck', 'fuk', 'fk', 'fuck', 'shit', 'bitch', 'dick',
  'cock', 'pussy', 'cunt', 'whore', 'slut', 'bastard', 'faggot', 'fag', 'nigger', 'nigga', 'retard',
  // RU (Kiril + Latın translit)
  'бля', 'блять', 'блядь', 'блят', 'хуй', 'хуя', 'хуе', 'хуи', 'хую', 'нахуй', 'похуй',
  'пизда', 'пиздец', 'пизд', 'сука', 'сучка', 'суки', 'мудак', 'мудила', 'пидор', 'пидар',
  'пидорас', 'гандон', 'гондон', 'шлюха', 'ублюдок', 'мразь', 'долбоеб', 'долбоёб', 'херня',
  'ебать', 'ебан', 'ебал', 'ебу', 'еблан', 'заебал', 'заебись', 'уебок', 'уёбок', 'выеб',
  'blya', 'blyat', 'blyad', 'suka', 'cyka', 'huy', 'khuy', 'nahuy', 'pohuy', 'pizda',
  'pizdec', 'pizdets', 'ebat', 'yebat', 'pidor', 'pidar', 'mudak', 'gandon', 'shlyuha', 'dolboeb',
]);

// 2. Uzun birmənalı köklər (şəkilçili formaları da tutur: siktirgit, fucking, пиздец və s.)
const ROOT_PATTERNS: RegExp[] = [
  // AZ / TR
  /(?:^|[^\p{L}\p{N}])(?:siktir|sikdir|hassiktir|orospu|oruspu|pezevenk|yav[sş]ak|amc[ıi]k|amc[ıi]q|g[öo]tver[eə]n|gijd[ıi]llaq|o[ğg]ra[sş]|q[əe]hb[əe]|fahi[sş][əe]|dalyarak|yarrak|c[ıi]nd[ıi]r|sikeyim|sikerim|sik[əe]r[əe]m)/iu,
  // EN
  /(?:^|[^\p{L}\p{N}])(?:motherfuck|fuck(?:ing|ed|er|s|off)?|bullshit|shitt?y|bitch(?:es|ing)?|asshole|dickhead|cocksuck|whore|nigger|faggot)/iu,
  // RU (Kiril)
  /(?:^|[^\p{L}\p{N}])(?:бляд|блять|пизд|хуйн|хуе[вс]|нахуй|похуй|ебат|ебан|ебал|еблан|заеб|уеб|уёб|пидор|пидар|гандон|долбо[её]б|ублюд|шлюх)/iu,
  // Terrorizm / Ekstremizm / Zorakılıq / İntihar
  /(?:^|[^\p{L}\p{N}])(?:terror(?:izm|ist|çu)?|ekstremiz|separatiz|bomba\s+qoy|partlat|silahl[ıi]\s+[üu]syan|d[öo]vl[əe]t\s+[çc]evrili[sş]i|özünü\s+öldür|ozunu\s+oldur|intihar\s+et)/iu,
  // Dövlət / Prezident / Bayraq əleyhinə təhqir və ya qanunsuz çağırış kombinasiyaları
  /(?:prezident|d[öo]vl[əe]t|h[öo]kum[əe]t|bayraq|hakimiyy[əe]t).{0,25}(?:istefa|r[əe]dd\s+ol|[öo]l[üu]m|yand[ıi]r|da[ğg][ıi]t|devir|l[əe]n[əe]t|al[çc]aq|[şs][əe]r[əe]fsiz|s[öo]y|sik|o[ğg]ra[sş]|satq[ıi]n|xain)/iu,
  /(?:istefa|r[əe]dd\s+ol|[öo]l[üu]m|yand[ıi]r|devir|l[əe]n[əe]t|xain|satq[ıi]n).{0,25}(?:prezident|d[öo]vl[əe]t|h[öo]kum[əe]t|bayraq|hakimiyy[əe]t)/iu,
];

function normalizeToken(raw: string): string {
  // Replace common leetspeak & strip inner punctuation/symbols used to bypass filters (e.g. f.u.c.k -> fuck)
  return raw
    .toLowerCase()
    .replace(/[@4]/g, 'a')
    .replace(/[3]/g, 'e')
    .replace(/[1!|]/g, 'i')
    .replace(/[0]/g, 'o')
    .replace(/[5$]/g, 's')
    .replace(/[7]/g, 't')
    .replace(/[._*\-]+/g, '')
    .replace(/(.)\1{2,}/g, '$1$1');
}

function collapseDoubles(s: string): string {
  return s.replace(/(.)\1+/g, '$1');
}

export function isChatMessageBlocked(text: string): boolean {
  const input = (text || '').trim();
  if (!input) return false;

  // 1. Check phrase/root regexes on original text
  for (const re of ROOT_PATTERNS) {
    if (re.test(input)) return true;
  }

  // 2. Tokenize by whitespace to preserve word boundaries (so "alaq" is NEVER split into "al" + "aq")
  const tokens = input.split(/\s+/);
  for (const rawTok of tokens) {
    // Strip leading/trailing punctuation only
    const clean = rawTok.replace(/^[^\p{L}\p{N}@$*._-]+|[^\p{L}\p{N}@$*._-]+$/gu, '');
    if (!clean) continue;

    const lower = clean.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (EXACT_WORDS.has(lower)) return true;

    const norm = normalizeToken(clean);
    if (EXACT_WORDS.has(norm) || EXACT_WORDS.has(collapseDoubles(norm))) {
      // Extra guard: if original token had digits/symbols like "a.q" or "f*ck" or matched exact normalized word
      // Only allow short 2-3 char exact matches if original token length <= 5 (prevents weird accidental collisions)
      if (norm.length >= 4 || clean.length <= 5) {
        return true;
      }
    }

    // Check root patterns on normalized token too (catches s1kt1r, f*ck1ng, p1zdec)
    if (norm.length >= 4) {
      for (const re of ROOT_PATTERNS) {
        if (re.test(norm)) return true;
      }
    }
  }

  // 3. Catch spaced-out single-letter evasion like "s i k t i r" or "f u c k" (4+ single letters)
  const spacedMatch = input.match(/(?:^|\s)(?:[\p{L}]\s+){3,}[\p{L}](?=$|\s)/gu);
  if (spacedMatch) {
    for (const seq of spacedMatch) {
      const joined = normalizeToken(seq.replace(/\s+/g, ''));
      if (EXACT_WORDS.has(joined) || ROOT_PATTERNS.some((re) => re.test(joined))) {
        return true;
      }
    }
  }

  return false;
}
