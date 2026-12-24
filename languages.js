// Every course on the hub. path: the course's GitHub repository, which is also where its site lives
// (thebest1278.github.io/<path>/). Add a line here when a new course is published, and its icon in icons/.
// anki: the file name of the course's Anki deck on its GitHub release 'anki' (ankiMB: its rough size).
// from: the language the course is taught in, which picks its group on the hub ('en' when left out).
window.LANGUAGES = [
  { code: 'es', name: 'Spanish', native: 'Español', hello: 'Hola', color: '#006847', path: 'Learn-Spanish-Pimsleur-Style', anki: 'Learn-Spanish-by-Ear.apkg', ankiMB: 20 },
  { code: 'fr', name: 'French', native: 'Français', hello: 'Bonjour', color: '#1f4bb4', path: 'Learn-French-Pimsleur-Style', anki: 'Learn-French-by-Ear.apkg', ankiMB: 20 },
  { code: 'de', name: 'German', native: 'Deutsch', hello: 'Hallo', color: '#1a1a1a', path: 'Learn-German-Pimsleur-Style', anki: 'Learn-German-by-Ear.apkg', ankiMB: 25 },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', hello: 'Hallo', color: '#bd4500', path: 'Learn-Dutch-Pimsleur-Style', also: ['nederlands', 'flemish'], anki: 'Learn-Dutch-by-Ear.apkg', ankiMB: 25 },
  { code: 'it', name: 'Italian', native: 'Italiano', hello: 'Ciao', color: '#00813e', path: 'Learn-Italian-Pimsleur-Style', anki: 'Learn-Italian-by-Ear.apkg', ankiMB: 25 },
  { code: 'pt', name: 'Portuguese', native: 'Português', hello: 'Olá', color: '#0b7a3b', path: 'Portuguese-Learning-Pimsleur-Style', also: ['brazil', 'brazilian'], anki: 'Learn-Portuguese-by-Ear.apkg', ankiMB: 20 },
  { code: 'ru', name: 'Russian', native: 'Русский', hello: 'Привет', color: '#1c4a9c', path: 'Learn-Russian-Pimsleur-Style', anki: 'Learn-Russian-by-Ear.apkg', ankiMB: 25 },
  { code: 'pl', name: 'Polish', native: 'Polski', hello: 'Cześć', color: '#c0102c', path: 'Learn-Polish-Pimsleur-Style', also: ['polski'], anki: 'Learn-Polish-by-Ear.apkg', ankiMB: 25 },
  { code: 'hi', name: 'Hindi', native: 'हिंदी', hello: 'नमस्ते', color: '#c2410c', path: 'Learn-Hindi-Pimsleur-Style', also: ['hindustani'], anki: 'Learn-Hindi-by-Ear.apkg', ankiMB: 30 },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', hello: 'নমস্কার', color: '#006a4e', path: 'Learn-Bengali-Pimsleur-Style', also: ['bangla'], anki: 'Learn-Bengali-by-Ear.apkg', ankiMB: 25 },
  { code: 'ar', name: 'Egyptian Arabic', native: 'مَصْري', hello: 'أهْلًا', color: '#006c35', path: 'Learn-Arabic-Pimsleur-Style', rtl: true, also: ['arabic', 'egyptian', 'masri'], anki: 'Learn-Egyptian-Arabic-by-Ear.apkg', ankiMB: 30 },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', hello: 'Merhaba', color: '#c4161c', path: 'Learn-Turkish-Pimsleur-Style', also: ['turkce', 'türkçe'], anki: 'Learn-Turkish-by-Ear.apkg', ankiMB: 25 },
  { code: 'zh', name: 'Mandarin Chinese', native: '中文', hello: '你好', color: '#c8102e', path: 'Learn-Mandarin-Chinese-Pimsleur-Style', also: ['chinese', 'putonghua'], anki: 'Learn-Mandarin-by-Ear.apkg', ankiMB: 20 },
  { code: 'ja', name: 'Japanese', native: '日本語', hello: 'こんにちは', color: '#bc002d', path: 'Learn-Japanese-Pimsleur-Style', anki: 'Learn-Japanese-by-Ear.apkg', ankiMB: 25 },
  { code: 'ko', name: 'Korean', native: '한국어', hello: '안녕하세요', color: '#1d47b5', path: 'Learn-Korean-Pimsleur-Style', also: ['hangul', 'hangeul'], anki: 'Learn-Korean-by-Ear.apkg', ankiMB: 25 },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', hello: 'Halo', color: '#7a3b12', path: 'Learn-Indonesian-Pimsleur-Style', also: ['bahasa', 'bahasa-indonesia'], anki: 'Learn-Indonesian-by-Ear.apkg', ankiMB: 30 },
  { code: 'th', name: 'Thai', native: 'ไทย', hello: 'สวัสดี', color: '#b5452b', path: 'Learn-Thai-Pimsleur-Style', also: ['thailand', 'siam'], anki: 'Learn-Thai-by-Ear.apkg', ankiMB: 42 },
  { code: 'km', name: 'Khmer', native: 'ខ្មែរ', hello: 'សួស្តី', color: '#5b2a86', path: 'Learn-Khmer-Pimsleur-Style', also: ['cambodian', 'cambodia'], anki: 'Learn-Khmer-by-Ear.apkg', ankiMB: 23 },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', hello: 'Xin chào', color: '#a81658', path: 'Learn-Vietnamese-Pimsleur-Style', also: ['tieng-viet'], anki: 'Learn-Vietnamese-by-Ear.apkg', ankiMB: 33 },
  { code: 'tl', name: 'Tagalog', native: 'Tagalog', hello: 'Kumusta', color: '#0038a8', path: 'Learn-Tagalog-Pimsleur-Style', also: ['filipino', 'pilipino'], anki: 'Learn-Tagalog-by-Ear.apkg', ankiMB: 30 },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', hello: 'Γεια', color: '#0d5eaf', path: 'Learn-Greek-Pimsleur-Style', also: ['ellinika', 'greece'], anki: 'Learn-Greek-by-Ear.apkg', ankiMB: 33 },
  { code: 'ur', name: 'Urdu', native: 'اردو', hello: 'سلام', color: '#01411c', path: 'Learn-Urdu-Pimsleur-Style', rtl: true, also: ['pakistani', 'pakistan'], anki: 'Learn-Urdu-by-Ear.apkg', ankiMB: 27 },
  { code: 'fa', name: 'Persian', native: 'فارسی', hello: 'سلام', color: '#00a0a6', path: 'Learn-Persian-Farsi-Pimsleur-Style', rtl: true, also: ['farsi', 'iranian', 'iran'], anki: 'Learn-Persian-by-Ear.apkg', ankiMB: 25 },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', hello: 'Привіт', color: '#0057b7', path: 'Learn-Ukrainian-Pimsleur-Style', also: ['ukrainska', 'ukraine'], anki: 'Learn-Ukrainian-by-Ear.apkg', ankiMB: 28 },
  { code: 'he', name: 'Hebrew', native: 'עברית', hello: 'שָׁלוֹם', color: '#1f4fa3', path: 'Hebrew-Learning-Pimsleur-style', rtl: true, also: ['israel'], anki: 'Learn-Hebrew-by-Ear.apkg', ankiMB: 25 },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', hello: 'Habari', color: '#0a6d9e', path: 'Learn-Swahili-Pimsleur-Style', anki: 'Learn-Swahili-by-Ear.apkg', ankiMB: 25 },
  { code: 'rn', name: 'Kirundi', native: 'Ikirundi', hello: 'Amahoro', color: '#1eb53a', path: 'Learn-Kirundi-Pimsleur-Style', also: ['burundi', 'rundi'], anki: 'Learn-Kirundi-by-Ear.apkg', ankiMB: 15 },
  { code: 'lt', name: 'Lithuanian', native: 'Lietuvių', hello: 'Labas', color: '#006a44', path: 'Learn-Lithuanian-Pimsleur-Style' },
  // Courses for Spanish speakers (from: 'es'): shown under Español, with their names in Spanish.
  { code: 'en', from: 'es', name: 'Inglés', native: 'English', nativeLang: 'en', hello: 'Hello', color: '#a4243b', path: 'Aprende-Ingles-Estilo-Pimsleur', title: 'Aprende inglés de oído', also: ['english', 'ingles', 'inglés', 'aprende-ingles'], anki: 'Aprende-ingles-de-oido.apkg', ankiMB: 20 },
  { code: 'pt-es', from: 'es', name: 'Portugués', native: 'Português', nativeLang: 'pt', hello: 'Oi', color: '#00707a', path: 'Aprende-Portugues-Estilo-Pimsleur', title: 'Aprende portugués de oído', also: ['portugues', 'portugués', 'brasil', 'brasileño', 'aprende-portugues'], anki: 'Aprende-portugues-de-oido.apkg', ankiMB: 20 },
  { code: 'fr-es', from: 'es', name: 'Francés', native: 'Français', nativeLang: 'fr', hello: 'Bonjour', color: '#2447c5', path: 'Aprende-Frances-Estilo-Pimsleur', title: 'Aprende francés de oído', also: ['frances', 'francés', 'aprende-frances'], anki: 'Aprende-frances-de-oido.apkg', ankiMB: 22 },
];
