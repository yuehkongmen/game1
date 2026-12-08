// All story text: prologue, three chapters, battle barks and endings. A line is { s: speaker, t: text, shot }.
// {hook} / {spells} / {attack} are replaced with keyboard or touch wording at play time.

export const SPEAKERS = {
  narrator: { name: '旁白', icon: '📜', color: '#e8dcc0' },
  moss: { name: '苔蘚爺爺', icon: '🌿', color: '#9fe07a' },
  boss: { name: '針織大魔王', icon: '🧶', color: '#ff8f8f' },
  you: { name: '你', icon: '⚔️', color: '#7fe3ff' },
};

export const HINTS = {
  desk: {
    hook: '把準心對準建築，按「右鍵」或 Q／E 射出鉤索',
    spells: '按 5 到 9（或滾輪）',
    attack: '左鍵',
  },
  touch: {
    hook: '把準心對準建築，按住「左鉤／右鉤」',
    spells: '點下面的 ✨🔥⚡🌪️🌸 圖示',
    attack: '攻擊鈕',
  },
};

export const PROLOGUE = [
  { s: 'narrator', shot: 'sky', t: '很久很久以前——大概是上禮拜二——這座草原小鎮一年四季都是夏天。' },
  { s: 'narrator', shot: 'meadow', t: '居民每天曬太陽、吃剉冰、在草地上打滾。生活非常美好。' },
  { s: 'narrator', shot: 'boss', t: '直到某天，一個身高 32 公尺、穿著高領毛衣的巨人走進了小鎮。' },
  { s: 'boss', shot: 'bossClose', t: '……這裡好冷喔。' },
  { s: 'narrator', shot: 'meadow', t: '當天氣溫 34 度。' },
  { s: 'boss', shot: 'bossClose', t: '本王宣布！從今天起，每個人、每棵樹、每根草，都要穿上本王親手織的高領毛衣！' },
  { s: 'narrator', shot: 'wide', t: '小鎮就這樣陷入了史上最悶熱的危機。織完一整天的大魔王，現在正在午睡。' },
  { s: 'moss', shot: 'moss', t: '咳咳……年輕人，終於等到你了。你就是傳說中的……呃……你叫什麼來著？' },
  { s: 'you', shot: 'hero', t: '我是今天剛報到的新兵。' },
  { s: 'moss', shot: 'moss', t: '太好了！第一天上班就去打魔王，這就叫做新人訓練。' },
  { s: 'moss', shot: 'moss', t: '我是這片草原的守護者——苔蘚爺爺。趁他睡覺，先教你立體機動裝置，掉下來會痛的那種。' },
];

export const CHAPTERS = [
  {
    no: 1,
    title: '草原甦醒',
    intro: [
      { s: 'moss', shot: 'moss', t: '{hook}，就能盪起來。' },
      { s: 'moss', shot: 'rings', t: '穿過天上那三個光圈，再飛到 30 公尺高，最後去補給站喝口水。' },
      { s: 'you', shot: 'hero', t: '這些跟打魔王有什麼關係？' },
      { s: 'moss', shot: 'moss', t: '沒有關係，但我想看。' },
    ],
    outro: [
      { s: 'moss', shot: 'moss', t: '不錯嘛！你盪來盪去的樣子，跟我年輕時一模一樣。' },
      { s: 'you', shot: 'hero', t: '爺爺年輕時也有立體機動裝置？' },
      { s: 'moss', shot: 'moss', t: '沒有，我是苔蘚。我只是覺得很像。' },
    ],
  },
  {
    no: 2,
    title: '小小魔法',
    intro: [
      { s: 'moss', shot: 'moss', t: '光靠刀子砍毛衣，砍到退休都砍不完。我來教你草原的魔法。' },
      { s: 'moss', shot: 'moss', t: '{spells}換成法術。{attack}點一下是快速施法，按住可以集氣，威力更大。' },
      { s: 'moss', shot: 'balls', t: '先用魔法打破那三顆毛線球。那是大魔王的備用毛線，打破了他就沒得織。' },
      { s: 'you', shot: 'hero', t: '那他現在身上那件呢？' },
      { s: 'moss', shot: 'moss', t: '那件等一下再說。' },
    ],
    outro: [
      { s: 'boss', shot: 'bossClose', t: '……吵死了！是誰在本王的草原上放煙火！' },
      { s: 'moss', shot: 'moss', t: '糟糕，他醒了。' },
      { s: 'boss', shot: 'bossClose', t: '本王的備用毛線呢！？那可是限量款的！' },
      { s: 'moss', shot: 'moss', t: '好了，剩下的交給你了。我先回去當苔蘚了。' },
      { s: 'you', shot: 'hero', t: '等等，爺爺你不一起打嗎！？' },
      { s: 'moss', shot: 'moss', t: '我是苔蘚。' },
    ],
  },
  {
    no: 3,
    title: '針織大魔王',
    intro: [
      { s: 'boss', shot: 'bossClose', t: '小不點，你也想要一件高領毛衣嗎？本王可以幫你織，附贈毛球。' },
      { s: 'you', shot: 'hero', t: '現在是夏天。' },
      { s: 'boss', shot: 'bossClose', t: '夏天也是會冷的！冷氣房很冷的！' },
      { s: 'moss', shot: 'boss', t: '（遠方傳來）記住！他的弱點是後頸上的洗標！' },
      { s: 'you', shot: 'hero', t: '洗標？' },
      { s: 'moss', shot: 'boss', t: '上面寫著「請勿用魔法烘乾」。所以——用魔法烘乾它！先砍腳踝讓他跪下，後頸就打得到了！' },
    ],
    outro: [],
  },
];

export const ENDINGS = {
  win: [
    { s: 'boss', t: '本王的……毛衣……縮水了……' },
    { s: 'narrator', t: '一陣蒸氣散去，原地只剩下一件 S 號的高領毛衣。' },
    { s: 'moss', t: '嗯，剛好拿來當我的棉被。' },
    { s: 'you', t: '現在是夏天。' },
    { s: 'narrator', t: '就這樣，草原恢復了永遠的夏天，剉冰攤也重新開張了。' },
  ],
  winNightmare: [
    { s: 'narrator', t: '而在遠方，似乎有人看見了這場戰鬥，正準備寄出一封神祕的邀請函……' },
  ],
  winEnd: [{ s: 'narrator', t: '——完——（大概）' }],
  lose: [
    { s: 'boss', t: '哈哈哈！穿上吧！這是本王的愛心！' },
    { s: 'narrator', t: '你被織成了一件高領毛衣。很暖。非常暖。暖到中暑。' },
    { s: 'moss', t: '沒關係，年輕人。先砍腳踝讓他跪下，再打後頸的洗標。' },
    { s: 'moss', t: '還有，記得用 🌸 補血。爺爺先去吃剉冰了。' },
  ],
};

// In-battle one-liners: [speaker, text]. Events with several entries take turns.
export const BARKS = {
  battleStart: [['boss', '織針就位——開織！']],
  phase2: [
    ['boss', '可惡……你逼本王使出……雙倍毛線！'],
    ['moss', '他生氣了！毛線的速度變快了！'],
  ],
  // played in pairs: the second line answers the first
  stagger: [
    ['boss', '腳、腳踝脫線了！'],
    ['moss', '就是現在！快打後頸的洗標！'],
    ['boss', '等等，本王只是在綁鞋帶！'],
    ['moss', '他跪下了！後頸！後頸！'],
  ],
  napeCrit: [
    ['moss', '洗標：請勿用魔法烘乾——已烘乾。'],
    ['boss', '啊啊！那是本王的洗標！'],
    ['you', '對不起，我只是照著洗標做。'],
  ],
  fire: [['boss', '燙燙燙！羊毛會縮水的啦！']],
  thunder: [['boss', '本王的毛衣起靜電了啦！頭髮都豎起來了！']],
  wind: [['boss', '喂！不要在本王頭上飛來飛去！']],
  bloom: [['boss', '你在治療？犯規！本王也要！……本王不會。']],
  lowHp: [['moss', '撐住！用 🌸 花之癒，或去綠色補給站！']],
  bossLow: [
    ['boss', '等等！我們談談！本王織一條圍巾給你，免費的！'],
    ['you', '現在是夏天。'],
  ],
  // tutorial chapters (the boss is asleep)
  ringPass: [['moss', '漂亮！'], ['moss', '好球！……這樣說對嗎？'], ['moss', '最後一個！']],
  high: [['moss', '好高！爺爺有懼高症，不要叫我看。']],
  snore: [['boss', '（打呼）Zzz……織……再織一圈……Zzz……']],
  hitSleeping: [['moss', '噓！他在睡覺，現在打他沒用，先練習！']],
  ballBreak: [['moss', '好！毛線的仇，毛線來報！……好像不太對。'], ['moss', '再一顆！'], ['moss', '全破！大魔王醒來會哭的。']],
  sleepFire: [['boss', '（夢話）……誰在烤棉花糖……']],
};
