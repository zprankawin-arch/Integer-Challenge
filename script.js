// --- TRANSLATIONS (ENGLISH & THAI) ---
const I18N = {
  en: {
    nav_home: 'Home',
    nav_learn: 'Learn',
    nav_shop: 'Shop',
    nav_trophies: 'Trophies',
    nav_stats: 'Stats',
    nav_profile: 'Profile',
    hud_lvl: 'Lvl',
    grade_tag: 'GRADE 8 • MATHAYOM 2',
    hero_title: 'Master Positive & Negative Numbers',
    hero_subtitle: 'Sharpen your integer addition and subtraction skills through fast-paced challenges, unlock trophies, and level up!',
    welcome_back: 'WELCOME BACK',
    level_word: 'Level',
    btn_play: '▶ PLAY NOW',
    btn_howto: '📘 HOW TO PLAY',
    btn_back: '← Back',
    intro_heading: 'Integer Rules & Guide',
    intro_what_title: 'What Are Integers?',
    intro_what_desc: 'Integers are whole numbers (no fractions or decimals) that can be positive, negative, or zero.',
    intro_pos: '<strong class="text-pos">Positive (+):</strong> Numbers greater than zero (right of 0).',
    intro_zero: '<strong class="text-zero">Zero (0):</strong> Neither positive nor negative.',
    intro_neg: '<strong class="text-neg">Negative (-):</strong> Numbers less than zero (left of 0).',
    intro_rules_title: 'Addition & Subtraction Rules',
    rule1_title: '1. Adding Same Signs',
    rule1_desc: 'Add the values and keep the sign.',
    rule2_title: '2. Adding Different Signs',
    rule2_desc: 'Subtract the smaller value from the larger value, and keep the sign of the larger number.',
    rule3_title: '3. Subtracting a Negative',
    rule3_desc: 'Two minus signs together turn into addition!',
    btn_ready_diff: 'Ready? Choose Difficulty →',
    diff_heading: 'Select Difficulty',
    diff_easy_tag: 'WARM UP',
    diff_easy_title: 'Easy',
    diff_easy_desc: 'Great for building speed and sign confidence.',
    diff_easy_btn: 'Start Easy',
    diff_med_tag: 'STANDARD',
    diff_med_title: 'Medium',
    diff_med_desc: 'Two-digit integers with mixed signs.',
    diff_med_btn: 'Start Medium',
    diff_hard_tag: 'CHALLENGE',
    diff_hard_title: 'Hard',
    diff_hard_desc: 'Large integers requiring sharp mental math.',
    diff_hard_btn: 'Start Hard',
    diff_mix_tag: 'ALL-STAR',
    diff_mix_title: 'Mixed',
    diff_mix_range: 'Random Ranges',
    diff_mix_desc: 'Unpredictable mix from Easy, Medium, and Hard.',
    diff_mix_btn: 'Start Mixed',
    btn_end_run: '✕ End Run',
    pill_score: 'Score',
    pill_streak: 'Streak',
    pill_shield_on: 'Shield Active',
    mode_label: 'Mode',
    use_clue: 'Strategy Hint',
    use_5050: '50/50 Hint',
    use_freeze: '+15s Freeze',
    btn_next_q: 'Next Question →',
    res_tag: 'SESSION COMPLETE',
    res_heading: 'Run Summary',
    res_score: 'FINAL SCORE',
    res_correct: 'CORRECT',
    res_incorrect: 'INCORRECT',
    res_best: 'BEST SCORE EVER',
    btn_play_again: '↻ Play Again',
    btn_change_diff: 'Change Difficulty',
    btn_home: '🏠 Home',
    set_heading: 'Settings',
    set_lang_title: 'Language / ภาษา',
    set_lang_desc: 'Switch interface language between English and Thai.',
    set_name_title: 'Player Name',
    set_name_desc: 'Displayed on your profile and home screen.',
    btn_save: 'Save',
    set_sfx_title: 'Sound Effects (SFX)',
    set_sfx_desc: 'Chimes for correct answers, buzzers, and clicks.',
    set_music_title: 'Background Ambient Synth',
    set_music_desc: 'Soft focus loop while playing.',
    set_bg_title: 'Floating Math Background',
    set_bg_desc: 'Animate mathematical symbols behind cards.',
    set_reset_title: 'Reset All Progress',
    set_reset_desc: 'Clear coins, XP, trophies, and statistics.',
    btn_reset: 'Reset Data',
    shop_heading: 'Item & Power-Up Shop',
    shop_balance: 'Your Balance',
    shop_desc: 'Spend your earned coins on hints, time freezes, streak shields, and XP boosters!',
    shop_owned: 'Owned',
    shop_queued: 'Queued Runs',
    item_clue_title: 'Strategy Clue',
    item_clue_desc: 'Reveals a step-by-step sign or number-line rule tailored to the current equation.',
    buy_clue: 'Buy Strategy Clue',
    item_5050_title: '50/50 Eliminator',
    item_5050_desc: 'Removes two incorrect distractor choices so you can compare the remaining two integers.',
    buy_5050: 'Buy 50/50',
    item_freeze_title: 'Time Freeze (+15s)',
    item_freeze_desc: 'Adds 15 extra seconds to the question timer when you need more time to calculate.',
    buy_freeze: 'Buy Time Freeze',
    item_shield_title: 'Streak Shield',
    item_shield_desc: 'Automatically protects your streak once per run if you miss a question or run out of time.',
    buy_shield: 'Buy Streak Shield',
    item_2x_title: '2× XP Booster',
    item_2x_desc: 'Doubles all XP earned during your entire next quiz run to help you rank up twice as fast!',
    buy_2x: 'Buy 2× XP Boost',
    ach_heading: 'Achievements',
    ach_unlocked: 'UNLOCKED',
    ach_locked: 'LOCKED',
    stats_heading: 'Player Statistics',
    st_total: 'TOTAL ANSWERED',
    st_correct: 'CORRECT ANSWERS',
    st_incorrect: 'INCORRECT ANSWERS',
    st_accuracy: 'ACCURACY',
    st_streak: 'BEST STREAK',
    st_coins: 'TOTAL COINS EARNED',
    prof_heading: 'Player Profile',
    prof_coins: 'Current Coins',
    prof_best: 'Best Run Score',
    prof_trophies: 'Trophies Unlocked',
    prof_accuracy: 'Overall Accuracy'
  },
  th: {
    nav_home: 'หน้าหลัก',
    nav_learn: 'บทเรียน',
    nav_shop: 'ร้านค้า',
    nav_trophies: 'ถ้วยรางวัล',
    nav_stats: 'สถิติ',
    nav_profile: 'โปรไฟล์',
    hud_lvl: 'เลเวล',
    grade_tag: 'ม.2 • คณิตศาสตร์พื้นฐาน',
    hero_title: 'พิชิตโจทย์จำนวนเต็มบวกและจำนวนเต็มลบ',
    hero_subtitle: 'ฝึกฝนทักษะการบวกและการลบจำนวนเต็มผ่านเกมสุดท้าทาย ปลดล็อกถ้วยรางวัล และอัปเลเวล!',
    welcome_back: 'ยินดีต้อนรับกลับ',
    level_word: 'เลเวล',
    btn_play: '▶ เริ่มเล่นเลย',
    btn_howto: '📘 วิธีเล่นและกฎ',
    btn_back: '← กลับ',
    intro_heading: 'กฎและคู่มือจำนวนเต็ม',
    intro_what_title: 'จำนวนเต็มคืออะไร?',
    intro_what_desc: 'จำนวนเต็ม คือ จำนวนที่ไม่มีเศษส่วนหรือทศนิยม ประกอบด้วย จำนวนเต็มบวก จำนวนเต็มลบ และศูนย์',
    intro_pos: '<strong class="text-pos">จำนวนเต็มบวก (+):</strong> จำนวนที่มีค่ามากกว่าศูนย์ (อยู่ทางขวาของ 0)',
    intro_zero: '<strong class="text-zero">ศูนย์ (0):</strong> ไม่ใช่ทั้งจำนวนบวกและจำนวนลบ',
    intro_neg: '<strong class="text-neg">จำนวนเต็มลบ (-):</strong> จำนวนที่มีค่าน้อยกว่าศูนย์ (อยู่ทางซ้ายของ 0)',
    intro_rules_title: 'หลักการบวกและการลบจำนวนเต็ม',
    rule1_title: '1. การบวกเครื่องหมายเหมือนกัน',
    rule1_desc: 'ให้นำค่าสัมบูรณ์มาบวกกัน แล้วตอบเป็นเครื่องหมายเดิม',
    rule2_title: '2. การบวกเครื่องหมายต่างกัน',
    rule2_desc: 'ให้นำค่าสัมบูรณ์ที่มากกว่าลบด้วยค่าที่น้อยกว่า แล้วตอบตามเครื่องหมายของตัวที่มากกว่า',
    rule3_title: '3. การลบด้วยจำนวนเต็มลบ',
    rule3_desc: 'เครื่องหมายลบเจอลบ จะเปลี่ยนเป็นการบวกทันที!',
    btn_ready_diff: 'พร้อมแล้ว? เลือกระดับความยาก →',
    diff_heading: 'เลือกระดับความยาก',
    diff_easy_tag: 'อุ่นเครื่อง',
    diff_easy_title: 'ง่าย (Easy)',
    diff_easy_desc: 'เหมาะสำหรับฝึกความแม่นยำเรื่องเครื่องหมายและความเร็ว',
    diff_easy_btn: 'เริ่มโหมดง่าย',
    diff_med_tag: 'มาตรฐาน',
    diff_med_title: 'ปานกลาง (Medium)',
    diff_med_desc: 'จำนวนเต็มสองหลักพร้อมเครื่องหมายผสม',
    diff_med_btn: 'เริ่มโหมดปานกลาง',
    diff_hard_tag: 'ท้าทาย',
    diff_hard_title: 'ยาก (Hard)',
    diff_hard_desc: 'ตัวเลขขนาดใหญ่ที่ต้องใช้ทักษะการคิดเลขเร็ว',
    diff_hard_btn: 'เริ่มโหมดยาก',
    diff_mix_tag: 'รวมดาว',
    diff_mix_title: 'ผสม (Mixed)',
    diff_mix_range: 'สุ่มทุกระดับ',
    diff_mix_desc: 'สุ่มโจทย์จากทั้งระดับง่าย ปานกลาง และยาก',
    diff_mix_btn: 'เริ่มโหมดผสม',
    btn_end_run: '✕ จบรอบเล่น',
    pill_score: 'คะแนน',
    pill_streak: 'ต่อเนื่อง',
    pill_shield_on: 'มีโล่ป้องกัน',
    mode_label: 'โหมด',
    use_clue: 'คำใบ้หลักการ',
    use_5050: 'ตัดตัวเลือก 50/50',
    use_freeze: '+15 วิ แช่แข็งเวลา',
    btn_next_q: 'ข้อถัดไป →',
    res_tag: 'จบการเล่นรอบนี้',
    res_heading: 'สรุปผลการเล่น',
    res_score: 'คะแนนรวม',
    res_correct: 'ตอบถูก',
    res_incorrect: 'ตอบผิด',
    res_best: 'คะแนนสูงสุดตลอดกาล',
    btn_play_again: '↻ เล่นอีกครั้ง',
    btn_change_diff: 'เปลี่ยนระดับความยาก',
    btn_home: '🏠 หน้าหลัก',
    set_heading: 'ตั้งค่า',
    set_lang_title: 'ภาษา / Language',
    set_lang_desc: 'สลับภาษาของหน้าจอระหว่างภาษาอังกฤษและภาษาไทย',
    set_name_title: 'ชื่อผู้เล่น',
    set_name_desc: 'แสดงบนหน้าโปรไฟล์และหน้าหลักของคุณ',
    btn_save: 'บันทึก',
    set_sfx_title: 'เสียงเอฟเฟกต์ (SFX)',
    set_sfx_desc: 'เสียงเมื่อตอบถูก ตอบผิด และกดปุ่ม',
    set_music_title: 'ดนตรีประกอบเบาๆ',
    set_music_desc: 'เสียงซินธ์ช่วยสร้างสมาธิระหว่างเล่น',
    set_bg_title: 'พื้นหลังสัญลักษณ์คณิตศาสตร์',
    set_bg_desc: 'แสดงตัวเลขและเครื่องหมายลอยด้านหลัง',
    set_reset_title: 'รีเซ็ตข้อมูลทั้งหมด',
    set_reset_desc: 'ล้างเหรียญ XP ถ้วยรางวัล และสถิติทั้งหมด',
    btn_reset: 'รีเซ็ตข้อมูล',
    shop_heading: 'ร้านค้าไอเทมและตัวช่วย',
    shop_balance: 'เหรียญของคุณ',
    shop_desc: 'ใช้เหรียญที่สะสมมาซื้อคำใบ้ แช่แข็งเวลา โล่ป้องกันสตรีค และตัวคูณ XP!',
    shop_owned: 'มีอยู่',
    shop_queued: 'รอบที่รอใช้งาน',
    item_clue_title: 'คำใบ้หลักการคิด',
    item_clue_desc: 'แสดงคำอธิบายกฎเครื่องหมายหรือเส้นจำนวนสำหรับโจทย์ข้อนั้น',
    buy_clue: 'ซื้อคำใบ้หลักการ',
    item_5050_title: 'ตัวตัดช้อยส์ 50/50',
    item_5050_desc: 'ตัดตัวเลือกที่ผิดออกไป 2 ข้อ เหลือให้เปรียบเทียบเพียง 2 ตัวเลือก',
    buy_5050: 'ซื้อตัวตัด 50/50',
    item_freeze_title: 'แช่แข็งเวลา (+15 วิ)',
    item_freeze_desc: 'เพิ่มเวลาให้อีก 15 วินาทีในข้อปัจจุบันเมื่อต้องการเวลาคิดเพิ่ม',
    buy_freeze: 'ซื้อแช่แข็งเวลา',
    item_shield_title: 'โล่ป้องกันสตรีค',
    item_shield_desc: 'ป้องกันสตรีคไม่ให้รีเซ็ตอัตโนมัติ 1 ครั้งต่อรอบเมื่อตอบผิดหรือหมดเวลา',
    buy_shield: 'ซื้อโล่ป้องกันสตรีค',
    item_2x_title: 'ตัวคูณ XP 2 เท่า',
    item_2x_desc: 'รับค่าประสบการณ์ XP เพิ่มเป็น 2 เท่าตลอดการเล่นรอบถัดไป!',
    buy_2x: 'ซื้อตัวคูณ XP 2×',
    ach_heading: 'ถ้วยรางวัลความสำเร็จ',
    ach_unlocked: 'ปลดล็อกแล้ว',
    ach_locked: 'ยังไม่ปลดล็อก',
    stats_heading: 'สถิติผู้เล่น',
    st_total: 'ตอบทั้งหมด',
    st_correct: 'ตอบถูก',
    st_incorrect: 'ตอบผิด',
    st_accuracy: 'ความแม่นยำ',
    st_streak: 'ตอบถูกต่อเนื่องสูงสุด',
    st_coins: 'เหรียญที่ได้รับทั้งหมด',
    prof_heading: 'โปรไฟล์ผู้เล่น',
    prof_coins: 'เหรียญปัจจุบัน',
    prof_best: 'คะแนนสูงสุดต่อรอบ',
    prof_trophies: 'ถ้วยรางวัลที่ปลดล็อก',
    prof_accuracy: 'ความแม่นยำรวม'
  }
};

function t(key) {
  const lang = state?.settings?.lang || 'en';
  return I18N[lang]?.[key] || I18N.en[key] || key;
}

// --- STATE & PERSISTENCE ---
const STORAGE_KEY = 'integer_challenge_save_v1';

const defaultState = {
  playerName: 'Math Explorer',
  coins: 30,
  totalCoinsEarned: 30,
  xp: 0,
  level: 1,
  bestScore: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  totalIncorrect: 0,
  bestStreak: 0,
  hints: { clue: 1, fiftyFifty: 1, freeze: 1, shield: 0, doubleXp: 0 },
  unlockedAchievements: [],
  settings: { sfx: true, music: false, bgAnim: true, lang: 'en' }
};

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved
      ? {
          ...defaultState,
          ...saved,
          hints: { ...defaultState.hints, ...(saved.hints || {}) },
          settings: { ...defaultState.settings, ...(saved.settings || {}) }
        }
      : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncUI();
}

// --- WEB AUDIO SYNTHESIZER ---
let audioCtx = null;
let musicInterval = null;

function playTone(freq, type = 'sine', duration = 0.15, vol = 0.12) {
  if (!state.settings.sfx) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

const sfx = {
  click: () => playTone(520, 'triangle', 0.07, 0.08),
  correct: () => {
    playTone(523.25, 'sine', 0.12);
    setTimeout(() => playTone(659.25, 'sine', 0.12), 80);
    setTimeout(() => playTone(783.99, 'sine', 0.2), 160);
  },
  wrong: () => {
    playTone(220, 'sawtooth', 0.18, 0.1);
    setTimeout(() => playTone(175, 'sawtooth', 0.24, 0.1), 120);
  },
  buy: () => {
    playTone(880, 'sine', 0.1);
    setTimeout(() => playTone(1174.66, 'sine', 0.18), 90);
  }
};

function updateMusicLoop() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  if (!state.settings.music) return;
  const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
  let idx = 0;
  musicInterval = setInterval(() => {
    if (!state.settings.music) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = notes[idx % notes.length];
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0005, audioCtx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.55);
    idx++;
  }, 600);
}

// --- ACHIEVEMENTS ---
const ACHIEVEMENTS = [
  {
    id: 'first_win',
    title: { en: 'First Step', th: 'ก้าวแรกแห่งชัยชนะ' },
    desc: { en: 'Answer 1 question correctly.', th: 'ตอบคำถามถูกต้องครบ 1 ข้อ' },
    check: s => s.totalCorrect >= 1
  },
  {
    id: 'streak_5',
    title: { en: 'On Fire!', th: 'ร้อนแรงไม่หยุด!' },
    desc: { en: 'Reach a streak of 5 correct answers.', th: 'ตอบถูกต่อเนื่อง 5 ข้อติดกัน' },
    check: s => s.bestStreak >= 5
  },
  {
    id: 'streak_10',
    title: { en: 'Unstoppable', th: 'ไร้เทียมทาน' },
    desc: { en: 'Reach a streak of 10 correct answers.', th: 'ตอบถูกต่อเนื่อง 10 ข้อติดกัน' },
    check: s => s.bestStreak >= 10
  },
  {
    id: 'solved_25',
    title: { en: 'Math Athlete', th: 'นักกีฬาคณิตศาสตร์' },
    desc: { en: 'Complete 25 total questions.', th: 'ตอบคำถามครบทั้งหมด 25 ข้อ' },
    check: s => s.totalAnswered >= 25
  },
  {
    id: 'correct_50',
    title: { en: 'Integer Master', th: 'ปรมาจารย์จำนวนเต็ม' },
    desc: { en: 'Get 50 correct answers.', th: 'ตอบคำถามถูกต้องครบ 50 ข้อ' },
    check: s => s.totalCorrect >= 50
  },
  {
    id: 'rich_200',
    title: { en: 'Coin Collector', th: 'นักสะสมเหรียญ' },
    desc: { en: 'Earn 200 total coins.', th: 'สะสมเหรียญครบ 200 เหรียญ' },
    check: s => s.totalCoinsEarned >= 200
  }
];

function checkAchievements() {
  const lang = state.settings.lang || 'en';
  let newlyUnlocked = false;
  ACHIEVEMENTS.forEach(ach => {
    if (!state.unlockedAchievements.includes(ach.id) && ach.check(state)) {
      state.unlockedAchievements.push(ach.id);
      const label = lang === 'th' ? 'ปลดล็อกถ้วยรางวัล' : 'Trophy Unlocked';
      showToast(`🏆 ${label}: ${ach.title[lang]}!`);
      newlyUnlocked = true;
    }
  });
  if (newlyUnlocked) renderAchievements();
}

// --- NAVIGATION ---
function navigateTo(viewName) {
  sfx.click();
  if (quiz.timerId && viewName !== 'quiz') {
    clearInterval(quiz.timerId);
    quiz.timerId = null;
  }

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`sec-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === viewName);
  });

  syncUI();
}

document.addEventListener('click', e => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    navigateTo(navBtn.dataset.nav);
  }
});

// --- FLOATING MATH BACKGROUND ---
function initMathBackground() {
  const container = document.getElementById('math-bg');
  container.innerHTML = '';
  if (!state.settings.bgAnim) return;

  const symbols = ['+', '-', '±', '0', '-5', '+8', '-12', '=', '(-3)', '+10', '-7'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('span');
    el.className = 'floating-symbol';
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${Math.random() * 96}%`;
    el.style.fontSize = `${1.1 + Math.random() * 1.6}rem`;
    el.style.animationDuration = `${12 + Math.random() * 16}s`;
    el.style.animationDelay = `${-Math.random() * 20}s`;
    container.appendChild(el);
  }
}

// --- INTEGER QUESTION GENERATOR ---
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatTerm(num, isSecond) {
  if (isSecond && num < 0) return `(${num})`;
  return `${num}`;
}

function generateQuestion(difficulty) {
  let effectiveDiff = difficulty;
  if (difficulty === 'mixed') {
    const modes = ['easy', 'medium', 'hard'];
    effectiveDiff = modes[randInt(0, 2)];
  }

  const limits = { easy: 10, medium: 25, hard: 100 };
  const maxVal = limits[effectiveDiff] || 10;

  let a = randInt(-maxVal, maxVal);
  let b = randInt(-maxVal, maxVal);
  if (a === 0 && b === 0) b = randInt(1, maxVal);

  const op = Math.random() < 0.5 ? '+' : '-';
  const answer = op === '+' ? a + b : a - b;
  const text = `${formatTerm(a, false)} ${op} ${formatTerm(b, true)} = ?`;

  const candidates = new Set([
    op === '+' ? a - b : a + b,
    -answer,
    answer + 1,
    answer - 1,
    answer + 2,
    answer - 2,
    Math.abs(a) + Math.abs(b),
    -(Math.abs(a) + Math.abs(b))
  ]);
  candidates.delete(answer);

  const distractors = Array.from(candidates);
  while (distractors.length < 3) {
    const fallback = answer + randInt(-6, 6);
    if (fallback !== answer && !distractors.includes(fallback)) {
      distractors.push(fallback);
    }
  }

  const choices = [answer, ...distractors.sort(() => Math.random() - 0.5).slice(0, 3)];
  choices.sort(() => Math.random() - 0.5);

  let hintEn = '';
  let hintTh = '';
  if (op === '-' && b < 0) {
    hintEn = `Subtracting a negative (${b}) is the same as adding positive ${Math.abs(b)}.`;
    hintTh = `การลบด้วยจำนวนลบ (${b}) มีค่าเท่ากับการบวกด้วยจำนวนบวก ${Math.abs(b)}`;
  } else if (op === '+' && ((a < 0 && b < 0) || (a > 0 && b > 0))) {
    hintEn = `Both numbers have the same sign! Add their values together and keep that sign.`;
    hintTh = `ทั้งสองจำนวนมีเครื่องหมายเหมือนกัน! ให้นำค่ามารวมกันแล้วใช้เครื่องหมายเดิม`;
  } else if (op === '+') {
    hintEn = `Different signs! Find the difference between ${Math.abs(a)} and ${Math.abs(b)}, then keep the sign of the larger value.`;
    hintTh = `เครื่องหมายต่างกัน! หาผลต่างระหว่าง ${Math.abs(a)} กับ ${Math.abs(b)} แล้วตอบตามเครื่องหมายของตัวที่มากกว่า`;
  } else {
    hintEn = `Start at ${a} on the number line and move ${Math.abs(b)} units to the ${b > 0 ? 'left' : 'right'}.`;
    hintTh = `เริ่มที่ ${a} บนเส้นจำนวน แล้วเลื่อนไปทาง${b > 0 ? 'ซ้าย' : 'ขวา'} ${Math.abs(b)} หน่วย`;
  }

  return { text, answer, choices, hint: { en: hintEn, th: hintTh } };
}

// --- QUIZ ENGINE ---
const quiz = {
  difficulty: 'easy',
  questionNum: 0,
  score: 0,
  streak: 0,
  sessionCoins: 0,
  sessionXp: 0,
  correctCount: 0,
  incorrectCount: 0,
  currentQ: null,
  answered: false,
  timeLeft: 30,
  timerId: null,
  usedClueThisQ: false,
  used5050ThisQ: false,
  usedFreezeThisQ: false,
  shieldActive: false,
  doubleXpActive: false
};

document.querySelectorAll('.diff-card').forEach(card => {
  card.addEventListener('click', () => startQuiz(card.dataset.diff));
});

function startQuiz(diff) {
  quiz.difficulty = diff;
  quiz.questionNum = 0;
  quiz.score = 0;
  quiz.streak = 0;
  quiz.sessionCoins = 0;
  quiz.sessionXp = 0;
  quiz.correctCount = 0;
  quiz.incorrectCount = 0;
  quiz.shieldActive = false;
  quiz.doubleXpActive = false;

  if (state.hints.shield > 0) {
    state.hints.shield--;
    quiz.shieldActive = true;
  }
  if (state.hints.doubleXp > 0) {
    state.hints.doubleXp--;
    quiz.doubleXpActive = true;
  }
  saveState();

  document.getElementById('q-mode-label').textContent = diff.toUpperCase();
  document.getElementById('pill-shield').classList.toggle('hidden', !quiz.shieldActive);
  document.getElementById('pill-2x').classList.toggle('hidden', !quiz.doubleXpActive);

  navigateTo('quiz');
  loadNextQuestion();
}

function loadNextQuestion() {
  quiz.questionNum++;
  quiz.answered = false;
  quiz.usedClueThisQ = false;
  quiz.used5050ThisQ = false;
  quiz.usedFreezeThisQ = false;
  quiz.currentQ = generateQuestion(quiz.difficulty);

  document.getElementById('q-number').textContent = quiz.questionNum;
  document.getElementById('q-score').textContent = quiz.score;
  document.getElementById('q-streak').textContent = quiz.streak;
  document.getElementById('q-coins').textContent = state.coins;
  document.getElementById('question-display').textContent = quiz.currentQ.text;

  const hintBanner = document.getElementById('hint-banner');
  hintBanner.classList.add('hidden');
  hintBanner.textContent = '';

  const feedback = document.getElementById('feedback-msg');
  feedback.textContent = '';
  feedback.className = 'feedback-msg';

  document.getElementById('btn-next-q').classList.add('hidden');
  updateHintButtons();

  const choicesGrid = document.getElementById('choices-grid');
  choicesGrid.innerHTML = '';

  quiz.currentQ.choices.forEach(val => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = val;
    btn.dataset.value = val;
    btn.addEventListener('click', () => handleAnswer(val, btn));
    choicesGrid.appendChild(btn);
  });

  startQuestionTimer();
}

function startQuestionTimer() {
  if (quiz.timerId) clearInterval(quiz.timerId);
  quiz.timeLeft = 30;
  updateTimerUI();

  quiz.timerId = setInterval(() => {
    quiz.timeLeft--;
    updateTimerUI();
    if (quiz.timeLeft <= 0) {
      clearInterval(quiz.timerId);
      quiz.timerId = null;
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerUI() {
  const pct = Math.min(100, Math.max(0, (quiz.timeLeft / 30) * 100));
  document.getElementById('timer-text').textContent = quiz.timeLeft + 's';
  const bar = document.getElementById('timer-bar');
  bar.style.width = pct + '%';
  bar.classList.toggle('danger', quiz.timeLeft <= 8);
}

function handleAnswer(selectedVal, clickedBtn) {
  if (quiz.answered) return;
  quiz.answered = true;
  clearInterval(quiz.timerId);
  quiz.timerId = null;

  const lang = state.settings.lang || 'en';
  const isCorrect = selectedVal === quiz.currentQ.answer;
  const allBtns = document.querySelectorAll('.choice-btn');
  allBtns.forEach(b => {
    b.disabled = true;
    if (Number(b.dataset.value) === quiz.currentQ.answer) {
      b.classList.add('correct');
    }
  });

  state.totalAnswered++;
  const feedback = document.getElementById('feedback-msg');

  if (isCorrect) {
    sfx.correct();
    quiz.score += 10;
    quiz.streak += 1;
    quiz.correctCount += 1;
    quiz.sessionCoins += 5;
    const baseXp = 15 + Math.min(quiz.streak * 2, 20);
    const xpGain = quiz.doubleXpActive ? baseXp * 2 : baseXp;
    quiz.sessionXp += xpGain;

    state.coins += 5;
    state.totalCoinsEarned += 5;
    state.totalCorrect += 1;
    if (quiz.streak > state.bestStreak) state.bestStreak = quiz.streak;
    if (quiz.score > state.bestScore) state.bestScore = quiz.score;

    addXp(xpGain);
    feedback.textContent = lang === 'th'
      ? `✅ ถูกต้อง! +10 คะแนน, +5 เหรียญ, +${xpGain} XP`
      : `✅ Correct! +10 pts, +5 coins, +${xpGain} XP`;
    feedback.classList.add('text-pos');
  } else {
    sfx.wrong();
    clickedBtn.classList.add('wrong');
    quiz.incorrectCount += 1;
    state.totalIncorrect += 1;

    if (quiz.shieldActive && quiz.streak > 0) {
      quiz.shieldActive = false;
      document.getElementById('pill-shield').classList.add('hidden');
      feedback.textContent = lang === 'th'
        ? `🛡️ ผิด! คำตอบคือ ${quiz.currentQ.answer} (โล่ป้องกันสตรีคทำงาน!)`
        : `🛡️ Incorrect! Answer was ${quiz.currentQ.answer} (Streak Shield saved your streak!)`;
    } else {
      quiz.streak = 0;
      feedback.textContent = lang === 'th'
        ? `❌ ผิด! คำตอบที่ถูกคือ ${quiz.currentQ.answer} (รีเซ็ตสตรีค)`
        : `❌ Incorrect! The answer was ${quiz.currentQ.answer}. Streak reset.`;
    }
    feedback.classList.add('text-neg');
  }

  document.getElementById('q-score').textContent = quiz.score;
  document.getElementById('q-streak').textContent = quiz.streak;
  document.getElementById('q-coins').textContent = state.coins;
  document.getElementById('btn-next-q').classList.remove('hidden');

  updateHintButtons();
  checkAchievements();
  saveState();
}

function handleTimeOut() {
  if (quiz.answered) return;
  quiz.answered = true;
  sfx.wrong();
  const lang = state.settings.lang || 'en';

  document.querySelectorAll('.choice-btn').forEach(b => {
    b.disabled = true;
    if (Number(b.dataset.value) === quiz.currentQ.answer) b.classList.add('correct');
  });

  quiz.incorrectCount += 1;
  state.totalAnswered += 1;
  state.totalIncorrect += 1;

  const feedback = document.getElementById('feedback-msg');
  if (quiz.shieldActive && quiz.streak > 0) {
    quiz.shieldActive = false;
    document.getElementById('pill-shield').classList.add('hidden');
    feedback.textContent = lang === 'th'
      ? `🛡️ หมดเวลา! คำตอบคือ ${quiz.currentQ.answer} (โล่ป้องกันสตรีคทำงาน!)`
      : `🛡️ Time's up! Answer was ${quiz.currentQ.answer} (Streak Shield saved your streak!)`;
  } else {
    quiz.streak = 0;
    feedback.textContent = lang === 'th'
      ? `⏰ หมดเวลา! คำตอบที่ถูกคือ ${quiz.currentQ.answer}`
      : `⏰ Time's up! The correct answer was ${quiz.currentQ.answer}.`;
  }
  feedback.classList.add('text-neg');

  document.getElementById('q-streak').textContent = quiz.streak;
  document.getElementById('btn-next-q').classList.remove('hidden');
  updateHintButtons();
  saveState();
}

document.getElementById('btn-next-q').addEventListener('click', () => {
  sfx.click();
  loadNextQuestion();
});

document.getElementById('btn-quit-quiz').addEventListener('click', endQuizSession);
document.getElementById('btn-restart-run').addEventListener('click', () => startQuiz(quiz.difficulty));

function endQuizSession() {
  if (quiz.timerId) clearInterval(quiz.timerId);
  const lang = state.settings.lang || 'en';
  document.getElementById('res-score').textContent = quiz.score;
  document.getElementById('res-correct').textContent = quiz.correctCount;
  document.getElementById('res-incorrect').textContent = quiz.incorrectCount;
  document.getElementById('res-best').textContent = state.bestScore;
  document.getElementById('res-coins-earned').textContent = lang === 'th'
    ? `ได้รับ +${quiz.sessionCoins} เหรียญ และ +${quiz.sessionXp} XP ในรอบนี้!`
    : `+${quiz.sessionCoins} Coins & +${quiz.sessionXp} XP earned this run!`;
  navigateTo('results');
}

// --- HINTS IN QUIZ ---
function updateHintButtons() {
  const clueBtn = document.getElementById('btn-use-clue');
  const fiftyBtn = document.getElementById('btn-use-5050');
  const freezeBtn = document.getElementById('btn-use-freeze');

  document.getElementById('inv-clue').textContent = state.hints.clue;
  document.getElementById('inv-5050').textContent = state.hints.fiftyFifty;
  document.getElementById('inv-freeze').textContent = state.hints.freeze;

  clueBtn.disabled = state.hints.clue <= 0 || quiz.usedClueThisQ || quiz.answered;
  fiftyBtn.disabled = state.hints.fiftyFifty <= 0 || quiz.used5050ThisQ || quiz.answered;
  freezeBtn.disabled = state.hints.freeze <= 0 || quiz.usedFreezeThisQ || quiz.answered;
}

document.getElementById('btn-use-clue').addEventListener('click', () => {
  if (state.hints.clue <= 0 || quiz.usedClueThisQ || quiz.answered) return;
  sfx.buy();
  state.hints.clue--;
  quiz.usedClueThisQ = true;
  const lang = state.settings.lang || 'en';
  const banner = document.getElementById('hint-banner');
  banner.textContent = '💡 ' + quiz.currentQ.hint[lang];
  banner.classList.remove('hidden');
  updateHintButtons();
  saveState();
});

document.getElementById('btn-use-5050').addEventListener('click', () => {
  if (state.hints.fiftyFifty <= 0 || quiz.used5050ThisQ || quiz.answered) return;
  sfx.buy();
  state.hints.fiftyFifty--;
  quiz.used5050ThisQ = true;

  const wrongBtns = Array.from(document.querySelectorAll('.choice-btn'))
    .filter(b => Number(b.dataset.value) !== quiz.currentQ.answer);
  wrongBtns.sort(() => Math.random() - 0.5).slice(0, 2).forEach(b => {
    b.classList.add('eliminated');
    b.disabled = true;
  });

  updateHintButtons();
  saveState();
});

document.getElementById('btn-use-freeze').addEventListener('click', () => {
  if (state.hints.freeze <= 0 || quiz.usedFreezeThisQ || quiz.answered) return;
  sfx.buy();
  state.hints.freeze--;
  quiz.usedFreezeThisQ = true;
  quiz.timeLeft += 15;
  updateTimerUI();
  const lang = state.settings.lang || 'en';
  showToast(lang === 'th' ? '❄️ เพิ่มเวลาอีก 15 วินาที!' : '❄️ Added +15 seconds!');
  updateHintButtons();
  saveState();
});

// --- XP & LEVELING ---
function xpNeededForLevel(lvl) {
  return lvl * 100;
}

function addXp(amount) {
  const lang = state.settings.lang || 'en';
  state.xp += amount;
  while (state.xp >= xpNeededForLevel(state.level)) {
    state.xp -= xpNeededForLevel(state.level);
    state.level++;
    showToast(lang === 'th'
      ? `⚡ เลเวลอัป! คุณถึงเลเวล ${state.level} แล้ว!`
      : `⚡ Level Up! You reached Level ${state.level}!`);
  }
}

function getRankTitle(lvl) {
  const lang = state.settings.lang || 'en';
  if (lang === 'th') {
    if (lvl >= 10) return 'ปรมาจารย์แห่งจำนวนเต็ม';
    if (lvl >= 6) return 'นักวางกลยุทธ์สมการ';
    if (lvl >= 3) return 'นักสำรวจเส้นจำนวน';
    return 'นักคำนวณฝึกหัด';
  }
  if (lvl >= 10) return 'Grandmaster of Integers';
  if (lvl >= 6) return 'Equation Tactician';
  if (lvl >= 3) return 'Number Line Navigator';
  return 'Novice Calculator';
}

// --- SHOP ---
function buyShopItem(cost, key, nameEn, nameTh) {
  const lang = state.settings.lang || 'en';
  if (state.coins < cost) {
    return showToast(lang === 'th' ? `เหรียญไม่พอ! ต้องใช้ ${cost} 🪙` : `Not enough coins! Need ${cost} 🪙`);
  }
  sfx.buy();
  state.coins -= cost;
  state.hints[key]++;
  showToast(lang === 'th' ? `ซื้อ ${nameTh} สำเร็จ!` : `Purchased 1 ${nameEn}!`);
  saveState();
}

document.getElementById('buy-clue').addEventListener('click', () =>
  buyShopItem(15, 'clue', 'Strategy Clue', 'คำใบ้หลักการคิด')
);
document.getElementById('buy-5050').addEventListener('click', () =>
  buyShopItem(25, 'fiftyFifty', '50/50 Eliminator', 'ตัวตัดช้อยส์ 50/50')
);
document.getElementById('buy-freeze').addEventListener('click', () =>
  buyShopItem(20, 'freeze', 'Time Freeze (+15s)', 'แช่แข็งเวลา (+15 วิ)')
);
document.getElementById('buy-shield').addEventListener('click', () =>
  buyShopItem(35, 'shield', 'Streak Shield', 'โล่ป้องกันสตรีค')
);
document.getElementById('buy-2x').addEventListener('click', () =>
  buyShopItem(40, 'doubleXp', '2× XP Booster', 'ตัวคูณ XP 2 เท่า')
);

// --- LANGUAGE SWITCHING ---
function setLanguage(lang) {
  sfx.click();
  state.settings.lang = lang;
  saveState();
}

document.getElementById('btn-lang-en').addEventListener('click', () => setLanguage('en'));
document.getElementById('btn-lang-th').addEventListener('click', () => setLanguage('th'));
document.getElementById('quick-lang-btn').addEventListener('click', () => {
  setLanguage(state.settings.lang === 'th' ? 'en' : 'th');
});

function applyTranslations() {
  const lang = state.settings.lang || 'en';
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    el.innerHTML = t(key);
  });

  document.getElementById('btn-lang-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-lang-th').classList.toggle('active', lang === 'th');
  document.getElementById('quick-lang-btn').textContent = lang === 'th' ? '🌐 ไทย' : '🌐 EN';
}

// --- SETTINGS ---
document.getElementById('btn-save-name').addEventListener('click', () => {
  const val = document.getElementById('input-player-name').value.trim();
  if (!val) return;
  sfx.click();
  state.playerName = val;
  const lang = state.settings.lang || 'en';
  showToast(lang === 'th' ? 'อัปเดตชื่อผู้เล่นแล้ว!' : 'Player name updated!');
  saveState();
});

document.getElementById('toggle-sfx').addEventListener('change', e => {
  state.settings.sfx = e.target.checked;
  saveState();
});

document.getElementById('toggle-music').addEventListener('change', e => {
  state.settings.music = e.target.checked;
  updateMusicLoop();
  saveState();
});

document.getElementById('toggle-bg-anim').addEventListener('change', e => {
  state.settings.bgAnim = e.target.checked;
  initMathBackground();
  saveState();
});

document.getElementById('btn-reset-data').addEventListener('click', () => {
  const lang = state.settings.lang || 'en';
  const promptText = lang === 'th'
    ? 'รีเซ็ตเหรียญ XP ถ้วยรางวัล และสถิติทั้งหมดหรือไม่?'
    : 'Reset all coins, XP, trophies, and stats?';
  if (!confirm(promptText)) return;
  const currentLang = state.settings.lang;
  state = structuredClone(defaultState);
  state.settings.lang = currentLang;
  saveState();
  initMathBackground();
  updateMusicLoop();
  showToast(lang === 'th' ? 'รีเซ็ตข้อมูลเรียบร้อยแล้ว' : 'Progress reset.');
});

// --- UI SYNC & RENDERING ---
function renderAchievements() {
  const lang = state.settings.lang || 'en';
  const grid = document.getElementById('achievements-grid');
  grid.innerHTML = '';
  ACHIEVEMENTS.forEach(ach => {
    const unlocked = state.unlockedAchievements.includes(ach.id);
    const card = document.createElement('div');
    card.className = 'card ach-card' + (unlocked ? ' unlocked' : '');

    const title = document.createElement('h3');
    title.textContent = (unlocked ? '🏆 ' : '🔒 ') + ach.title[lang];

    const desc = document.createElement('p');
    desc.style.color = 'var(--text-muted)';
    desc.style.marginTop = '6px';
    desc.textContent = ach.desc[lang];

    const status = document.createElement('span');
    status.className = 'ach-status';
    status.textContent = unlocked ? t('ach_unlocked') : t('ach_locked');

    card.append(title, desc, status);
    grid.appendChild(card);
  });
}

function syncUI() {
  const lang = state.settings.lang || 'en';
  const nextXp = xpNeededForLevel(state.level);
  const xpPct = Math.min(100, Math.round((state.xp / nextXp) * 100));
  const accuracy = state.totalAnswered > 0
    ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
    : 0;

  document.getElementById('hud-coins').textContent = state.coins;
  document.getElementById('hud-level').textContent = state.level;

  document.getElementById('home-player-name').textContent = state.playerName;
  document.getElementById('home-level').textContent = state.level;
  document.getElementById('home-xp').textContent = state.xp;
  document.getElementById('home-xp-next').textContent = nextXp;
  document.getElementById('home-xp-bar').style.width = xpPct + '%';

  const boostBanner = document.getElementById('home-boost-banner');
  boostBanner.classList.toggle('hidden', state.hints.doubleXp <= 0);
  boostBanner.textContent = lang === 'th'
    ? `⚡ พร้อมใช้งานตัวคูณ XP 2× (${state.hints.doubleXp} รอบ)`
    : `⚡ 2× XP Boost Ready (${state.hints.doubleXp} queued)!`;

  document.getElementById('shop-coins').textContent = state.coins;
  document.getElementById('shop-owned-clue').textContent = state.hints.clue;
  document.getElementById('shop-owned-5050').textContent = state.hints.fiftyFifty;
  document.getElementById('shop-owned-freeze').textContent = state.hints.freeze;
  document.getElementById('shop-owned-shield').textContent = state.hints.shield;
  document.getElementById('shop-owned-2x').textContent = state.hints.doubleXp;

  document.getElementById('st-total').textContent = state.totalAnswered;
  document.getElementById('st-correct').textContent = state.totalCorrect;
  document.getElementById('st-incorrect').textContent = state.totalIncorrect;
  document.getElementById('st-accuracy').textContent = accuracy + '%';
  document.getElementById('st-streak').textContent = state.bestStreak;
  document.getElementById('st-coins').textContent = state.totalCoinsEarned;

  document.getElementById('prof-name').textContent = state.playerName;
  document.getElementById('prof-rank').textContent = getRankTitle(state.level);
  document.getElementById('prof-level').textContent = state.level;
  document.getElementById('prof-xp').textContent = state.xp;
  document.getElementById('prof-xp-next').textContent = nextXp;
  document.getElementById('prof-xp-bar').style.width = xpPct + '%';
  document.getElementById('prof-coins').textContent = state.coins;
  document.getElementById('prof-best-score').textContent = state.bestScore;
  document.getElementById('prof-trophies').textContent = state.unlockedAchievements.length + ' / ' + ACHIEVEMENTS.length;
  document.getElementById('prof-accuracy').textContent = accuracy + '%';

  document.getElementById('input-player-name').value = state.playerName;
  document.getElementById('toggle-sfx').checked = state.settings.sfx;
  document.getElementById('toggle-music').checked = state.settings.music;
  document.getElementById('toggle-bg-anim').checked = state.settings.bgAnim;

  applyTranslations();
  renderAchievements();
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// --- INIT ---
initMathBackground();
syncUI();