/* ------------------------------------------------------------------ *
 * VirtualLab study engine
 * A deterministic, offline language engine that powers EasyLearn,
 * NoteGen, AskMyTutor, ClassReplay and StudyMate. No external API key
 * is required, so every feature works in the classroom and offline.
 * ------------------------------------------------------------------ */

export type Mcq = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type KeyTerm = { term: string; meaning: string; bangla: string };

/* ----------------------------- glossaries ----------------------------- */

const COMPLEX_WORDS: Record<string, string> = {
  utilize: "use", utilizes: "uses", utilized: "used", utilization: "use",
  commence: "begin", commences: "begins", commencement: "start",
  terminate: "end", termination: "end", eliminate: "remove", eliminated: "removed",
  modify: "change", modified: "changed", modification: "change",
  transmit: "send", transmitted: "sent", transmission: "sending",
  receive: "get", received: "got", acquire: "get", acquired: "got",
  require: "need", requires: "needs", required: "needed", requirement: "need",
  sufficient: "enough", insufficient: "not enough", numerous: "many",
  individual: "person", individuals: "people", assist: "help", assistance: "help",
  purchase: "buy", regarding: "about", attempt: "try", cease: "stop",
  construct: "build", constructed: "built",
  examine: "look at", examined: "looked at", analyze: "study", analysed: "studied",
  comprehend: "understand", ascertain: "find out", predominantly: "mostly",
  consequently: "so", furthermore: "also", moreover: "also", nevertheless: "but",
  nonetheless: "still", however: "but", although: "even if", whereas: "while",
  thus: "so", hence: "so", therefore: "so", approximately: "about",
  substantial: "large", detrimental: "harmful", beneficial: "helpful",
  optimal: "best", minimal: "smallest", maximize: "make bigger",
  minimize: "make smaller", demonstrate: "show", demonstrates: "shows",
  illustrate: "show", indicates: "shows", reveal: "show", reveals: "shows",
  methodology: "method", simultaneous: "at the same time", simultaneously: "at the same time",
  subsequent: "later", subsequently: "later", prior: "before", initial: "first",
  final: "last", additional: "extra", initially: "at first", ultimately: "in the end",
  significant: "important", significantly: "a lot", facilitate: "help",
  implement: "do", implemented: "done", initiate: "start", initiate_: "start",
  obtain: "get", obtained: "got", produce: "make", produces: "makes",
  produced: "made", provide: "give", provides: "gives", provided: "given",
  determine: "find out", determined: "found out", establish: "show",
  demonstrate_: "show", observe: "watch", observed: "watched",
  approximately_: "about", component: "part", components: "parts",
  phenomenon: "event", phenomena: "events", characteristic: "feature",
  characteristics: "features", fundamental: "basic", essential: "needed",
  primary: "main", secondary: "second", multiple: "many", various: "different",
  numerous_: "many", considerable: "large", approximately__: "about",
  "in order to": "to", "due to the fact that": "because", "a majority of": "most",
  "in the event that": "if", "prior to": "before", "subsequent to": "after",
  "in the vicinity of": "near", "with regard to": "about", "in spite of": "even though",
  "for the purpose of": "to", "with the exception of": "except",
  "in the absence of": "without", "on a regular basis": "often",
  "at this point in time": "now", "in the near future": "soon",
  "a large number of": "many", "it is important to note that": "note that",
  "it should be noted that": "note that", "the vast majority of": "most",
  "in terms of": "about", "with respect to": "about", "in relation to": "about",
  "as a means of": "to", "in the context of": "in", "a number of": "some",
  "is able to": "can", "has the ability to": "can", "in addition": "also",
  "as a result": "so", "for instance": "for example", "in conclusion": "to finish",
  "on the other hand": "but", "in other words": "that means",
};

const BANGLA_WORDS: Record<string, string> = {
  the: "", a: "", an: "", of: "এর", in: "এ", on: "উপর", at: "এ", to: "ক", for: "জন্য",
  with: "সাথে", without: "ছাড়া", and: "এবং", or: "অথবা", but: "কিন্তু", not: "না",
  is: "হয়", are: "হয়", was: "ছিল", were: "ছিল", be: "হতে", been: "হয়েছে",
  this: "এটি", that: "সেটি", these: "এগুলো", those: "সেগুলো", it: "এটি",
  we: "আমরা", you: "তুমি", they: "তারা", he: "সে", she: "সে", i: "আমি",
  can: "পারে", will: "হবে", would: "হতো", should: "উচিত", must: "অবশ্যই",
  may: "হতে পারে", might: "হতে পারে", do: "করে", does: "করে", did: "করেছিল",
  make: "তৈরি করে", makes: "তৈরি করে", made: "তৈরি হয়", produce: "উৎপন্ন করে",
  produces: "উৎপন্ন করে", produced: "উৎপন্ন হয়", use: "ব্যবহার করে",
  uses: "ব্যবহার করে", used: "ব্যবহৃত", help: "সাহায্য করে", helps: "সাহায্য করে",
  show: "দেখায়", shows: "দেখায়", mean: "অর্থ", means: "অর্থ করে", because: "কারণ",
  so: "তাই", therefore: "তাই", however: "কিন্তু", when: "যখন", while: "যখন",
  which: "যা", who: "যিনি", how: "কীভাবে", why: "কেন", what: "কী", where: "কোথায়",
  first: "প্রথমে", then: "তারপর", next: "পরবর্তী", finally: "শেষে", also: "এছাড়াও",
  more: "আরও", most: "সবচেয়ে বেশি", many: "অনেক", some: "কিছু", all: "সব",
  each: "প্রতিটি", every: "প্রতিটি", between: "মধ্যে", through: "মাধ্যমে",
  during: "সময়", about: "সম্পর্কে", into: "ভিতরে", from: "থেকে",
  by: "দ্বারা", as: "যেমন", than: "তুলনায়", very: "খুব", such: "এমন",
  energy: "শক্তি", force: "বল", motion: "গতি", speed: "গতি", velocity: "বেগ",
  acceleration: "ত্বরণ", mass: "ভর", weight: "ওজন", gravity: "মহাকর্ষ",
  friction: "ঘর্ষণ", momentum: "সংবেগ", work: "কাজ", power: "ক্ষমতা",
  heat: "তাপ", temperature: "তাপমাত্রা", pressure: "চাপ", volume: "আয়তন",
  current: "তড়িৎ প্রবাহ", voltage: "ভোল্টেজ", resistance: "প্রতিরোধ",
  circuit: "সার্কিট", resistor: "রেজিস্টর", battery: "ব্যাটারি", wire: "তার",
  electron: "ইলেকট্রন", proton: "প্রোটন", neutron: "নিউট্রন", atom: "পরমাণু",
  molecule: "অণু", element: "মৌল", compound: "যৌগ", mixture: "মিশ্রণ",
  acid: "অ্যাসিড", base: "ক্ষার", salt: "লবণ", solution: "দ্রবণ",
  titration: "টাইট্রেশন", concentration: "সांদ্রতা", reaction: "বিক্রিয়া",
  catalyst: "অনুঘটক", light: "আলো", sound: "শব্দ", wave: "তরঙ্গ",
  refraction: "প্রতিভেদন", reflection: "প্রতিফলন", lens: "লেন্স",
  mirror: "আয়না", angle: "কোণ", normal: "অভিলম্ব", medium: "মাধ্যম",
  plant: "উদ্ভিদ", cell: "কোষ", cells: "কোষ", photosynthesis: "আলোকসংশ্লেষণ",
  respiration: "শ্বসন", enzyme: "উৎসেচক", protein: "প্রোটিন", dna: "ডিএনএ",
  gene: "জিন", evolution: "বিবর্তন", ecosystem: "বাস্তুতন্ত্র",
  data: "তথ্য", experiment: "পরীক্ষা", result: "ফলাফল", results: "ফলাফল",
  conclusion: "সিদ্ধান্ত", hypothesis: "অনুমান", method: "পদ্ধতি",
  study: "অধ্যয়ন", student: "শিক্ষার্থী", students: "শিক্ষার্থীরা",
  teacher: "শিক্ষক", university: "বিশ্ববিদ্যালয়", school: "স্কুল",
  college: "কলেজ", exam: "পরীক্ষা", question: "প্রশ্ন", answer: "উত্তর",
  definition: "সংজ্ঞা", example: "উদাহরণ", important: "গুরুত্বপূর্ণ",
  difficult: "কঠিন", simple: "সহজ", process: "প্রক্রিয়া", system: "ব্যবস্থা",
  law: "নিয়ম", theory: "তত্ত্ব", value: "মান", change: "পরিবর্তন",
  increase: "বৃদ্ধি", decrease: "কমা", constant: "ধ্রুবক", proportional: "সমানুপাতিক",
  directly: "সরাসরি", inversely: "বিপরীতভাবে", graph: "লেখচিত্র",
  gradient: "ঢাল", slope: "ঢাল", table: "সারণি", unit: "একক",
  measurement: "পরিমাপ", error: "ত্রুটি", accurate: "নির্ভুল",
};

const SCIENCE_GLOSSARY: Record<string, string> = {
  photosynthesis: "উদ্ভিদ আলো, পানি ও কার্বন ডাই-অক্সাইড থেকে গ্লুকোজ ও অক্সিজেন তৈরি করে — এটিকে আলোকসংশ্লেষণ বলে।",
  "ohm's law": "একটি পরিবাহীর মধ্য দিয়ে প্রবাহিত তড়িৎ প্রবাহ প্রয়োগকৃত ভোল্টেজের সমানুপাতিক: V = IR।",
  "snell's law": "দুটি মাধ্যমের সীমানায় আলোর প্রতিসরণের নিয়ম: n₁ sin i = n₂ sin r।",
  titration: "মান জানা দ্রবণ দিয়ে অজানা দ্রবণের ঘনত্ব নির্ণয়ের পদ্ধতি; সমতুল্য বিন্দুতে C_aV_a = C_bV_b।",
  "newton's laws": "নিউটনের তিনটি গতিসূত্র বল, ভর ও ত্বরণের সম্পর্ক ব্যাখ্যা করে (F = ma)।",
  "activation energy": "বিক্রিয়া শুরু হতে যে ন্যূনতম শক্তি প্রয়োজন; তাপমাত্রা বাড়লে এই শক্তি অর্জনকারী অণুর সংখ্যা বাড়ে।",
  refraction: "আলো এক মাধ্যম থেকে অন্য মাধ্যমে গেলে গতির পরিবর্তনের কারণে পথ বেঁকে যায়।",
  "cell division": "কোষ বিভাজনের মাধ্যমে নতুন কোষ তৈরি হয়; মাইটোসিসে দেহকোষ ও মিয়োসিসে যৌন কোষ তৈরি হয়।",
  "kirchhoff's laws": "KCL বলে সংযোগস্থলে প্রবেশকারী তড়িৎ প্রবাহ = প্রস্থানকারী তড়িৎ প্রবাহ; KVL বলে বদ্ধ লুপে ভোল্টেজের যোগফল শূন্য।",
  "quadratic equation": "ax² + bx + c = 0 এর মূল x = (−b ± √(b² − 4ac)) / 2a দ্বারা পাওয়া যায়।",
  "chemical bonding": "পরমাণু ইলেকট্রন ভাগ করে (আয়নিক/সমযোজী) যুক্ত হয়ে অণু গঠন করে।",
  "first law of thermodynamics": "শক্তি নিঃশর্তে সৃষ্টি বা ধ্বংস হয় না; ΔU = Q − W।",
  "mean median mode": "গড় = সব মানের যোগফল ÷ সংখ্যা; মধ্যক = মাঝের মান; প্রচলিত = সবচেয়ে বেশি বার আসা মান।",
  "for loop": "কোডের একটি অংশ নির্দিষ্ট সংখ্যক বার পুনরাবৃত্তি করার নিয়ন্ত্রণ কাঠামো।",
};

/* ----------------------------- utilities ----------------------------- */

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const STOP_WORDS = new Set(
  "the a an and or but of in on at to for with from by is are was were be been being this that these those it its as if then than so such can could will would should may might must do does did have has had not no also more most very much many some any all each every into over under about between through during before after while which who whom whose what when where why how".split(
    " ",
  ),
);

export function extractKeyTerms(text: string, limit = 8): string[] {
  const counts = new Map<string, number>();
  const words = text.toLowerCase().match(/[a-z][a-z'-]{3,}/g) ?? [];
  for (const raw of words) {
    const word = raw.replace(/'s$/, "");
    if (STOP_WORDS.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  const known = Object.keys(SCIENCE_GLOSSARY).filter((key) =>
    text.toLowerCase().includes(key),
  );
  const ranked = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .map(([word]) => word);
  const merged = [...known, ...ranked].filter(
    (value, index, arr) => arr.findIndex((v) => v === value) === index,
  );
  return merged.slice(0, limit);
}

export function summarize(text: string, maxSentences = 4): string {
  const sentences = splitSentences(text);
  if (sentences.length <= maxSentences) return sentences.join(" ");
  const freq = new Map<string, number>();
  for (const word of text.toLowerCase().match(/[a-z][a-z'-]{3,}/g) ?? []) {
    if (STOP_WORDS.has(word)) continue;
    freq.set(word, (freq.get(word) ?? 0) + 1);
  }
  const scored = sentences.map((sentence, index) => {
    const words = sentence.toLowerCase().match(/[a-z][a-z'-]{3,}/g) ?? [];
    const score = words.reduce((sum, w) => sum + (freq.get(w) ?? 0), 0) / Math.sqrt(words.length || 1);
    return { sentence, index, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxSentences)
    .sort((a, b) => a.index - b.index)
    .map((s) => s.sentence)
    .join(" ");
}

export function simplifyText(input: string): string {
  let text = ` ${input} `;
  for (const [complex, simple] of Object.entries(COMPLEX_WORDS)) {
    if (complex.endsWith("_")) continue;
    text = text.replace(new RegExp(`\\b${escapeRegExp(complex)}\\b`, "gi"), simple);
  }
  let sentences = splitSentences(text);
  const expanded: string[] = [];
  for (const sentence of sentences) {
    const words = sentence.split(" ");
    if (words.length > 26) {
      const chunks = sentence.split(/;\s+|,\s+(?:and|but|which|while|because)\s+/i);
      if (chunks.length > 1) {
        expanded.push(...chunks.map((c) => c.trim().replace(/[,;]$/, "") + "."));
        continue;
      }
    }
    expanded.push(sentence);
  }
  return expanded
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function toBangla(sentence: string): string {
  const words = sentence.toLowerCase().match(/[a-z][a-z'-]*|[^a-z\s]+/g) ?? [];
  const parts = words.map((word) => {
    const clean = word.replace(/[^a-z'-]/g, "");
    if (!clean) return "";
    if (clean in BANGLA_WORDS) return BANGLA_WORDS[clean];
    if (clean.endsWith("s") && clean.slice(0, -1) in BANGLA_WORDS) return BANGLA_WORDS[clean.slice(0, -1)];
    return clean;
  });
  return parts.filter(Boolean).join(" ").replace(/\s+([।,.?!])/g, "$1").trim();
}

export function detectConcept(text: string): { id: string; title: string } | null {
  const lower = text.toLowerCase();
  let best: { id: string; title: string; hits: number } | null = null;
  for (const [key, value] of Object.entries(SCIENCE_GLOSSARY)) {
    const hits = lower.includes(key) ? key.split(" ").length + 1 : 0;
    if (hits > 0 && (!best || hits > best.hits)) best = { id: key, title: key, hits };
  }
  return best ? { id: best.id, title: best.title } : null;
}

export function banglaExplanation(text: string, level = "college"): string {
  const concept = detectConcept(text);
  const levelLine =
    level === "school"
      ? "স্কুল পর্যায়ের জন্য সহজ ভাষায় ব্যাখ্যা:"
      : level === "university"
        ? "বিশ্ববিদ্যালয় পর্যায়ের বিশ্লেষণ:"
        : "কলেজ পর্যায়ের ব্যাখ্যা:";
  const conceptLine = concept ? SCIENCE_GLOSSARY[concept.id] : "";
  const sentences = splitSentences(text).slice(0, 3);
  const gloss = sentences.map((s) => toBangla(s)).filter(Boolean).join(" ");
  return [
    levelLine,
    conceptLine,
    gloss ? `শব্দে শব্দে অর্থ: ${gloss}` : "",
    "মূল শব্দগুলো: " +
      extractKeyTerms(text, 5)
        .map((term) => `${term} = ${BANGLA_WORDS[term] ?? SCIENCE_GLOSSARY[term]?.split(" ")[0] ?? "গুরুত্বপূর্ণ শব্দ"}`)
        .join(", "),
  ]
    .filter(Boolean)
    .join("\n");
}

export function wordMeanings(text: string, limit = 8): KeyTerm[] {
  const terms = extractKeyTerms(text, limit * 2);
  const seen = new Set<string>();
  const result: KeyTerm[] = [];
  for (const term of terms) {
    if (seen.has(term)) continue;
    seen.add(term);
    const bangla = BANGLA_WORDS[term] ?? SCIENCE_GLOSSARY[term]?.split(" ")[0] ?? "—";
    const meaning =
      SCIENCE_GLOSSARY[term] ??
      `${term} — this word appears ${(text.toLowerCase().match(new RegExp(`\\b${escapeRegExp(term)}\\b`, "g")) ?? []).length} time(s) in the passage. It is a key term for this topic.`;
    result.push({ term, meaning, bangla });
    if (result.length >= limit) break;
  }
  return result;
}

export function generateMcqs(text: string, count = 4): Mcq[] {
  const sentences = splitSentences(text).filter((s) => s.split(/\s+/).length >= 6);
  const pool = extractKeyTerms(text, 10);
  const rand = mulberry(text.length * 7919 + 13);
  const mcqs: Mcq[] = [];
  for (const sentence of sentences) {
    if (mcqs.length >= count) break;
    const term = pool.find((t) => new RegExp(`\\b${escapeRegExp(t)}\\b`, "i").test(sentence));
    if (!term) continue;
    const distractors = pool.filter((t) => t.toLowerCase() !== term.toLowerCase());
    if (distractors.length < 3) continue;
    const picked: string[] = [];
    while (picked.length < 3 && distractors.length > 0) {
      const index = Math.floor(rand() * distractors.length);
      picked.push(distractors.splice(index, 1)[0]);
    }
    const options = [term, ...picked].sort(() => rand() - 0.5);
    mcqs.push({
      question: sentence.replace(new RegExp(`\\b${escapeRegExp(term)}\\b`, "i"), "_____"),
      options,
      answerIndex: options.indexOf(term),
      explanation: `The missing word is "${term}". Original sentence: ${sentence}`,
    });
  }
  return mcqs;
}

export function extractFormulas(text: string): { label: string; expression: string }[] {
  const found: { label: string; expression: string }[] = [];
  const patterns = [
    { label: "Relationship", regex: /([A-Za-z][A-Za-z0-9_²³√π\s+\-*/^=().]{2,40}=[A-Za-z0-9_²³√π\s+\-*/^=().]{1,40})/g },
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern.regex)) {
      const expression = match[1].trim();
      if (expression.length < 4 || found.some((f) => f.expression === expression)) continue;
      found.push({ label: pattern.label, expression });
      if (found.length >= 6) break;
    }
  }
  const named = Object.entries(SCIENCE_GLOSSARY)
    .filter(([key]) => text.toLowerCase().includes(key))
    .slice(0, 4)
    .map(([key]) => ({ label: key, expression: SCIENCE_GLOSSARY[key] }));
  return [...found, ...named].slice(0, 6);
}

/* ----------------------------- tools ----------------------------- */

export type SimplifyResult = {
  simplified: string;
  summary: string;
  bangla: string;
  wordMeanings: KeyTerm[];
  examples: string[];
  steps: { title: string; detail: string }[];
  mcqs: Mcq[];
  stats: { words: number; sentences: number; reduction: number };
};

export function runSimplify(input: string, level: string): SimplifyResult {
  const original = input.trim();
  const simplified = simplifyText(original);
  const originalWords = original.split(/\s+/).filter(Boolean).length;
  const simpleWords = simplified.split(/\s+/).filter(Boolean).length;
  const sentences = splitSentences(simplified);
  const keyTerms = extractKeyTerms(simplified, 4);
  const examples = keyTerms.map(
    (term) => `Example: In your own words, explain how "${term}" appears in this passage.`,
  );
  return {
    simplified,
    summary: summarize(simplified, 3),
    bangla: banglaExplanation(simplified, level),
    wordMeanings: wordMeanings(simplified, 8),
    examples: [
      ...examples.slice(0, 2),
      `Real-life example: ${keyTerms[0] ? `${keyTerms[0]} is used in everyday technology and experiments.` : "the idea can be seen in everyday laboratory work."}`,
    ],
    steps: sentences.slice(0, 5).map((sentence, index) => ({
      title: `Step ${index + 1}`,
      detail: sentence,
    })),
    mcqs: generateMcqs(simplified, 4),
    stats: {
      words: originalWords,
      sentences: splitSentences(original).length,
      reduction: originalWords ? Math.max(0, Math.round(((originalWords - simpleWords) / originalWords) * 100)) : 0,
    },
  };
}

export type NoteResult = {
  title: string;
  summary: string;
  content: string[];
  importantPoints: string[];
  formulas: { label: string; expression: string }[];
  examTopics: string[];
  mcqs: Mcq[];
  shortQuestions: string[];
};

export function runNotes(input: string, subject: string, chapter: string, depth: "short" | "detailed"): NoteResult {
  const text = input.trim();
  const sentences = splitSentences(text);
  const keyTerms = extractKeyTerms(text, 8);
  const concept = detectConcept(text);
  const content =
    depth === "short"
      ? sentences.slice(0, 5)
      : [...sentences.slice(0, 10), `Summary: ${summarize(text, 3)}`];
  const importantPoints = [
    ...keyTerms.map((term) => `${term}: ${SCIENCE_GLOSSARY[term] ?? `key term of ${chapter || subject}`}`),
    ...sentences.slice(0, 3).map((s) => `Remember: ${s}`),
  ].slice(0, 8);
  const examTopics = [
    ...keyTerms.slice(0, 4).map((t) => `Define ${t}`),
    `Explain the main idea of ${chapter || subject}`,
    `State the formula and its units`,
    `Numerical problem based on ${keyTerms[0] ?? "the topic"}`,
  ];
  const shortQuestions = [
    `Define ${keyTerms[0] ?? "the main concept"} in one sentence.`,
    `Why is ${keyTerms[1] ?? "the process"} important?`,
    `Write the formula related to ${keyTerms[2] ?? "this topic"} and explain each symbol.`,
    `Give one real-life example of ${keyTerms[3] ?? "the concept"}.`,
  ];
  return {
    title: `${chapter || subject || "Study"} — ${depth === "short" ? "Short" : "Detailed"} Notes`,
    summary: summarize(text, 3),
    content,
    importantPoints,
    formulas: extractFormulas(text),
    examTopics,
    mcqs: generateMcqs(text, 5),
    shortQuestions,
  };
}

export type DoubtResult = {
  concept: string;
  answer: string;
  steps: { title: string; detail: string }[];
  formulas: { label: string; expression: string }[];
  examples: string[];
  bangla: string;
  practice: Mcq[];
  followUps: string[];
};

export function runDoubt(question: string, level: string, language: string): DoubtResult {
  const concept = detectConcept(question);
  const keyTerms = extractKeyTerms(question, 5);
  const gloss = concept ? SCIENCE_GLOSSARY[concept.id] : "";
  const subjectGuess = keyTerms[0] ?? "this topic";
  const steps = [
    {
      title: "1. Understand what is asked",
      detail: `The question is about ${keyTerms.slice(0, 3).join(", ") || "a core idea"}. Write down what is given and what you must find before using any formula.`,
    },
    {
      title: "2. Recall the key idea",
      detail: gloss || `${subjectGuess} is best understood by linking the definition to a simple everyday example, then checking the units of every quantity.`,
    },
    {
      title: "3. Break it into small parts",
      detail: `Split the problem into: (a) identify the known values, (b) choose the relationship that connects them, (c) substitute carefully, (d) check the answer makes physical sense.`,
    },
    {
      title: "4. Apply and calculate",
      detail: `Use the relationship for ${subjectGuess} and keep the units consistent. If the answer is very large or very small, re-check the powers of ten.`,
    },
    {
      title: "5. Check and explain",
      detail: `Finish by writing one sentence in your own words explaining why the answer is correct. This is exactly what an examiner looks for.`,
    },
  ];
  const formulas = extractFormulas(question);
  if (concept) {
    formulas.unshift({ label: concept.id, expression: gloss });
  }
  const practice: Mcq[] = [
    {
      question: `Which statement best describes ${subjectGuess}?`,
      options: [
        `The main idea explained by ${subjectGuess}`,
        "An unrelated laboratory technique",
        "A unit of measurement only",
        "A historical event",
      ],
      answerIndex: 0,
      explanation: `${subjectGuess} is the central idea of the question.`,
    },
    ...generateMcqs(
      `${gloss} ${question} ${question}`,
      2,
    ),
  ];
  return {
    concept: concept?.id ?? "general",
    answer: [
      `Short answer: ${gloss || `${subjectGuess} is explained by connecting the definition to the given data and applying the correct relationship step by step.`}`,
      `Because you asked at ${level} level, here is the full reasoning rather than just the final answer.`,
    ].join("\n\n"),
    steps,
    formulas,
    examples: [
      `Everyday example: think of ${subjectGuess} as a rule you can test with a simple experiment or a small calculation.`,
      `Exam example: "Explain ${subjectGuess} with a diagram and one numerical illustration."`,
    ],
    bangla:
      language === "bangla"
        ? banglaExplanation(question, level)
        : `বাংলায় সংক্ষেপে: ${gloss || `${subjectGuess} সম্পর্কে প্রশ্নটি ধাপে ধাপে বোঝানো হয়েছে।`}`,
    practice,
    followUps: [
      `Can you give a numerical example of ${subjectGuess}?`,
      `What are the common mistakes students make in ${subjectGuess}?`,
      `How does ${subjectGuess} connect to the previous chapter?`,
    ],
  };
}

export type RecoveryResult = {
  summary: string;
  keyPoints: string[];
  importantTopics: string[];
  notes: string[];
  mcqs: Mcq[];
  importantQuestions: string[];
  videoScript: { time: string; narration: string }[];
};

export function runRecovery(input: string, subject: string): RecoveryResult {
  const text = input.trim();
  const sentences = splitSentences(text);
  const keyTerms = extractKeyTerms(text, 8);
  const summary = summarize(text, 4);
  const keyPoints = sentences.slice(0, 6);
  const importantTopics = keyTerms.map((t) => `${t}${SCIENCE_GLOSSARY[t] ? ` — ${SCIENCE_GLOSSARY[t]}` : ""}`);
  const notes = [
    `Topic: ${subject}`,
    `Definition: ${sentences[0] ?? "See the lecture recording."}`,
    ...keyTerms.slice(0, 5).map((t) => `• ${t}: ${SCIENCE_GLOSSARY[t] ?? "key term from this lecture"}`),
    `Conclusion: ${summarize(text, 1)}`,
  ];
  const mcqs = generateMcqs(text, 5);
  const importantQuestions = [
    ...keyTerms.slice(0, 3).map((t) => `Define ${t} and give one example.`),
    ...sentences.slice(0, 2).map((s) => `Explain: ${s.replace(/\.$/, "")}?`),
    `Derive or state the main relationship discussed in this lecture.`,
  ];
  const narration = sentences.slice(0, 6);
  const videoScript = narration.map((line, index) => ({
    time: `${index * 45}s`,
    narration: line,
  }));
  return { summary, keyPoints, importantTopics, notes, mcqs, importantQuestions, videoScript };
}

export type DocumentResult = {
  summary: string;
  slideNotes: { heading: string; simple: string; bangla: string }[];
  keyTerms: KeyTerm[];
  formulas: { label: string; expression: string }[];
  mcqs: Mcq[];
  shortQuestions: string[];
  audioScript: { time: string; narration: string }[];
};

export function runDocument(input: string): DocumentResult {
  const text = input.trim();
  const paragraphs = text
    .split(/\n\s*\n|\r\n\s*\r\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length > 40)
    .slice(0, 8);
  const chunks = paragraphs.length > 0 ? paragraphs : splitSentences(text).slice(0, 8);
  const slideNotes = chunks.map((chunk, index) => {
    const headingWords = chunk.split(" ").slice(0, 7).join(" ");
    const simple = simplifyText(chunk);
    return {
      heading: `${index + 1}. ${headingWords}${headingWords.endsWith(".") ? "" : "…"}`,
      simple,
      bangla: banglaExplanation(simple, "college"),
    };
  });
  const summary = summarize(text, 4);
  const keyTerms = wordMeanings(text, 10);
  const mcqs = generateMcqs(text, 5);
  const shortQuestions = [
    ...keyTerms.slice(0, 3).map((k) => `Explain ${k.term} in your own words.`),
    `Summarise the main argument of this document in three sentences.`,
  ];
  const narration = splitSentences(text).slice(0, 6);
  return {
    summary,
    slideNotes,
    keyTerms,
    formulas: extractFormulas(text),
    mcqs,
    shortQuestions,
    audioScript: narration.map((line, index) => ({ time: `${index * 40}s`, narration: line })),
  };
}

export function mcqScore(answers: (number | null)[], key: number[]): { score: number; total: number } {
  const total = key.length;
  const score = answers.reduce<number>((sum, answer, index) => (answer === key[index] ? sum + 1 : sum), 0);
  return { score, total };
}

/* ------------------------------------------------------------------ *
 * Extra AI helpers exposed through the public /api/ai endpoint        *
 * ------------------------------------------------------------------ */

export type Flashcard = { front: string; back: string; bangla: string };

export function runFlashcards(text: string, count = 8): Flashcard[] {
  const cards: Flashcard[] = [];
  const terms = extractKeyTerms(text, count * 3);
  for (const term of terms) {
    if (cards.length >= count) break;
    const meaning = SCIENCE_GLOSSARY[term] ?? `A key term from the passage: ${term}.`;
    cards.push({
      front: `Define: ${term}`,
      back: meaning,
      bangla: BANGLA_WORDS[term] ?? toBangla(meaning).slice(0, 140),
    });
  }
  const sentences = splitSentences(text);
  for (const sentence of sentences) {
    if (cards.length >= count) break;
    cards.push({
      front: simplifyText(sentence).slice(0, 160),
      back: sentence,
      bangla: toBangla(sentence).slice(0, 160),
    });
  }
  return cards.slice(0, count);
}

export type VivaItem = { q: string; a: string };

export function runViva(text: string, count = 5): VivaItem[] {
  const items: VivaItem[] = [];
  const terms = extractKeyTerms(text, count * 3);
  const sentences = splitSentences(text);
  for (const term of terms) {
    if (items.length >= count) break;
    const evidence = sentences.find((sentence) => sentence.toLowerCase().includes(term));
    items.push({
      q: `What is ${term}?`,
      a: SCIENCE_GLOSSARY[term] ?? `${term} is a key concept here. In the passage: ${evidence ?? "see the original text."}`.slice(0, 400),
    });
  }
  for (const sentence of sentences) {
    if (items.length >= count) break;
    items.push({
      q: `Explain this idea in your own words: "${simplifyText(sentence).slice(0, 90)}"`,
      a: sentence,
    });
  }
  return items.slice(0, count);
}

export type StudyPlanDay = { day: number; focus: string; tasks: string[]; minutes: number };

export type StudyPlan = {
  title: string;
  subject: string;
  examInDays: number;
  level: string;
  overview: string;
  days: StudyPlanDay[];
  tips: string[];
};

export function runStudyPlan(subject: string, daysUntilExam: number, level = "college", hoursPerDay = 2): StudyPlan {
  const totalDays = Math.max(1, Math.min(90, Math.round(daysUntilExam) || 7));
  const minutes = Math.max(30, Math.min(600, Math.round(hoursPerDay * 60)));
  const phases = [
    "Understand the core definitions and concepts",
    "Learn every formula and derivation",
    "Solve numerical problems step by step",
    "Revise your notes and key points",
    "Attempt MCQs and previous-year questions",
    "Take a full mock test and review mistakes",
  ];
  const days: StudyPlanDay[] = [];
  for (let day = 1; day <= totalDays; day += 1) {
    const phase = phases[Math.min(phases.length - 1, Math.floor(((day - 1) / totalDays) * phases.length))];
    days.push({
      day,
      focus: `${subject} — ${phase}`,
      tasks: [
        `Study ${subject} for ${Math.round(minutes * 0.6)} min (${phase.toLowerCase()})`,
        `Solve 5 practice questions on ${subject.toLowerCase()}`,
        "Write a 5-point summary of today's topic",
        day % 7 === 0 ? "Take a timed mock test and review every mistake" : "Bookmark 2 important questions in QuestionVault",
      ],
      minutes,
    });
  }
  return {
    title: `${totalDays}-day ${subject} exam plan`,
    subject,
    examInDays: totalDays,
    level,
    overview:
      `This plan spreads ${subject} over ${totalDays} day(s) at about ${hoursPerDay} h/day. ` +
      `It moves from understanding → formulas → problem solving → revision → mock tests, so you finish with a full practice exam before the real one.`,
    days,
    tips: [
      "Study at the same time every day to build a habit.",
      "Teach the topic out loud to yourself — if you get stuck, that is what to revise.",
      "Sleep well the night before the exam; memory consolidates during sleep.",
      "Use the Virtual Lab to visualise experiments instead of only reading them.",
      "On the last day, only revise your summaries and bookmarked questions.",
    ],
  };
}

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type ChatResult = DoubtResult & { contextNote?: string };

export function runChat(messages: ChatMessage[], level: string, language: string): ChatResult {
  const lastUser = [...messages].reverse().find((message) => message.role === "user");
  const question = lastUser?.content.trim() || "Hello, can you help me study?";
  const history = messages
    .slice(-8)
    .map((message) => `${message.role === "user" ? "Student" : "Tutor"}: ${message.content}`)
    .join("\n");
  const base = runDoubt(question, level, language);
  return {
    ...base,
    contextNote: history ? `Conversation so far:\n${history}` : undefined,
  };
}
