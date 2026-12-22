// The word under the ball in index.html, in the reader's language, while the app itself is still on its way over a slow line. The page policy
// refuses inline scripts, so this is a small file of its own. The words are the app's own; web/test/boot.test.ts keeps the two the same.
(() => {
  const words = {
    en: 'Pumping up the ball',
    es: 'Inflando el balón',
    pt: 'Enchendo a bola',
    fr: 'On gonfle le ballon',
    de: 'Ball wird aufgepumpt',
    it: 'Gonfiamo il pallone',
    nl: 'Bal oppompen',
    pl: 'Pompujemy piłkę',
    tr: 'Top şişiriliyor',
    ar: 'ننفخ الكرة',
    ru: 'Накачиваем мяч',
    uk: 'Накачуємо м’яч',
    ro: 'Umflăm mingea',
    el: 'Φουσκώνουμε την μπάλα',
    sv: 'Pumpar bollen',
    fa: 'داریم توپ را باد می‌کنیم',
    ur: 'بال میں ہوا بھری جا رہی ہے',
    hi: 'बॉल में हवा भरी जा रही है',
    bn: 'বলে হাওয়া ভরা হচ্ছে',
    id: 'Lagi pompa bola',
    vi: 'Đang bơm bóng',
    th: 'กำลังสูบลมลูกบอล',
    ja: 'ボールに空気を入れています',
    ko: '공에 바람 넣는 중',
    'zh-Hans': '正在给球打气',
    'zh-Hant': '正在幫球打氣',
    sw: 'Tunapuliza mpira',
  };
  const box = document.querySelector('.boot-word');
  if (!box) return; // the app was quicker
  let picked = null;
  try { picked = localStorage.getItem('fenom.lang'); } catch { /* private mode */ }
  // The same choice as pickLang in core/src/i18n.ts: what the player picked, then the first of the phone's languages that we speak
  const from = (tag) => {
    const [first, ...rest] = tag.toLowerCase().split(/[-_]/);
    if (first === 'zh') return !rest.includes('hans') && rest.some((p) => ['hant', 'tw', 'hk', 'mo'].includes(p)) ? 'zh-Hant' : 'zh-Hans';
    return first === 'in' ? 'id' : first;
  };
  const lang = [picked, ...(navigator.languages ?? []).map(from), 'en'].find((l) => l && Object.hasOwn(words, l));
  box.lang = lang;
  box.dir = ['ar', 'fa', 'ur'].includes(lang) ? 'rtl' : 'ltr';
  box.textContent = words[lang];
})();
