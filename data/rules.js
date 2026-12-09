/* ==========================================================================
 * 한걸음 · 零基础韩语 — 收音(받침)、5大核心音变 & 拼读工坊数据 (data/rules.js)
 * ========================================================================== */

window.BATCHIM_7 = [
  {
    id: 'bat-g',
    rep: 'ㄱ',
    ipa: '[k̚]',
    groupChars: 'ㄱ · ㅋ · ㄲ (及 ㄳ · ㄺ)',
    sample: '악',
    rr: '-k',
    type: '塞音 · 憋住不吐气',
    color: 'persimmon',
    how: '发完元音后，舌根突然顶住软腭「卡住截断声音」，千万不要松开吐出 k 的气流！就像中文里说「啊！」突然被憋住。',
    tip: '所有 3 个塞音收音（ㄱ / ㄷ / ㅂ）都有一个黄金口诀：「只闭口摆位，绝不张口爆破」！',
    words: [
      { ko: '한국', pron: '한국', rr: 'han-guk', zh: '韩国' },
      { ko: '약국', pron: '약꾹', rr: 'yak-kkuk', zh: '药店' },
      { ko: '부엌', pron: '부억', rr: 'bu-eok', zh: '厨房（ㅋ 收音也读 ㄱ）' }
    ]
  },
  {
    id: 'bat-n',
    rep: 'ㄴ',
    ipa: '[n]',
    groupChars: 'ㄴ (及 ㄵ · ㄶ)',
    sample: '안',
    rr: '-n',
    type: '鼻音 · 前鼻音',
    color: 'jade',
    how: '和中文前鼻音 -n（如「安 an」）完全一样！舌尖稳稳顶住上牙龈，声音从鼻腔柔和送出。',
    tip: '对照后鼻音 ㅇ(ng)：ㄴ 嘴不张大、舌尖顶前；ㅇ 舌根抬后、鼻腔更宽厚。',
    words: [
      { ko: '안내', pron: '안내', rr: 'an-nae', zh: '指南 / 问询处' },
      { ko: '부산', pron: '부산', rr: 'bu-san', zh: '釜山' },
      { ko: '만원', pron: '마눤', rr: 'ma-nwon', zh: '一万韩元' }
    ]
  },
  {
    id: 'bat-d',
    rep: 'ㄷ',
    ipa: '[t̚]',
    groupChars: 'ㄷ · ㅅ · ㅆ · ㅈ · ㅊ · ㅌ · ㅎ',
    sample: '앋',
    rr: '-t',
    type: '塞音 · 憋住不吐气',
    color: 'persimmon',
    how: '发完元音后，舌尖迅速顶死上牙龈「刹车截断」，绝不松口吐气！看起来字母最多（7个），其实在字尾单独收音时全都合并成这 1 个动作！',
    tip: '大发现：맛(味道)、옷(衣服)、낮(白天)、꽃(花) 虽然底下的字母不同，单独读收音完全一样都是舌尖急停 [t̚]！',
    words: [
      { ko: '옷', pron: '옫', rr: 'ot', zh: '衣服（ㅅ 收音读 ㄷ）' },
      { ko: '꽃', pron: '꼳', rr: 'kkot', zh: '花（ㅊ 收音读 ㄷ）' },
      { ko: '맛집', pron: '맏찝', rr: 'mat-jjip', zh: '网红美食店' }
    ]
  },
  {
    id: 'bat-l',
    rep: 'ㄹ',
    ipa: '[l]',
    groupChars: 'ㄹ (及 ㄼ · ㄽ · ㄾ · ㅀ)',
    sample: '알',
    rr: '-l',
    type: '边音 · 清晰轻 L',
    color: 'indigo',
    how: '发完元音后，舌尖轻轻贴住上牙龈不动，气流从舌头两侧流出来，发出清晰的英语尾音 L（像 "ball / Seoul" 的收尾）。千万别卷舌！',
    tip: '中文普通话没有 -l 收音，新手常把 물(水) 吞成「木」或「木儿」。记住最后舌尖一定要顶到上牙龈！',
    words: [
      { ko: '물', pron: '물', rr: 'mul', zh: '水' },
      { ko: '서울', pron: '서울', rr: 'seo-ul', zh: '首尔' },
      { ko: '호텔', pron: '호텔', rr: 'ho-tel', zh: '酒店' }
    ]
  },
  {
    id: 'bat-m',
    rep: 'ㅁ',
    ipa: '[m]',
    groupChars: 'ㅁ (及 ㄻ)',
    sample: '암',
    rr: '-m',
    type: '鼻音 · 闭唇鼻音',
    color: 'jade',
    how: '发完元音后，上下嘴唇轻轻闭拢，用鼻腔哼出短短的「嗯 m」收尾（类似粤语「心 sam」或英语 "ham / Kim" 的尾音）。',
    tip: '检查方法：读完 김밥(紫菜包饭) 的「김」和 감(感) 的时候，上下嘴唇必须稳稳闭在一起！',
    words: [
      { ko: '김밥', pron: '김빱', rr: 'gim-ppap', zh: '紫菜包饭' },
      { ko: '이름', pron: '이름', rr: 'i-reum', zh: '名字' },
      { ko: '감기', pron: '감기', rr: 'gam-gi', zh: '感冒' }
    ]
  },
  {
    id: 'bat-b',
    rep: 'ㅂ',
    ipa: '[p̚]',
    groupChars: 'ㅂ · ㅍ (及 ㅄ · ㄿ)',
    sample: '압',
    rr: '-p',
    type: '塞音 · 憋住不吐气',
    color: 'persimmon',
    how: '发完元音后，双唇干脆利落地闭紧「咔嚓截断声音」，千万别再张嘴吐出 p 的气！（对比 ㅁ：ㅁ 闭唇后鼻腔继续共鸣，ㅂ 闭唇瞬间声音立刻归零。）',
    tip: '实战检验：读 밥(米饭) 和 집(家)，说完最后那一刻双唇紧紧抿住、没有声音也没有气流出来就对了！',
    words: [
      { ko: '밥', pron: '밥', rr: 'bap', zh: '米饭' },
      { ko: '집', pron: '집', rr: 'jip', zh: '家 / 店铺' },
      { ko: '앞', pron: '압', rr: 'ap', zh: '前面（ㅍ 收音读 ㅂ）' }
    ]
  },
  {
    id: 'bat-ng',
    rep: 'ㅇ',
    ipa: '[ŋ]',
    groupChars: 'ㅇ',
    sample: '앙',
    rr: '-ng',
    type: '鼻音 · 后鼻音',
    color: 'jade',
    how: '和中文后鼻音 -ng（如「昂 ang、房 fang」）完全一样！舌根抬起贴近软腭，鼻腔饱满共鸣。',
    tip: '记住 ㅇ 的双重身份：在字头占位静音，在字底才是后鼻音 ng！',
    words: [
      { ko: '공항', pron: '공항', rr: 'gong-hang', zh: '机场' },
      { ko: '명동', pron: '명동', rr: 'myeong-dong', zh: '明洞' },
      { ko: '화장실', pron: '화장실', rr: 'hwa-jang-sil', zh: '洗手间' }
    ]
  }
];

window.SOUND_RULES = [
  {
    id: 'rule-liaison',
    num: '01',
    name: '连音化',
    koName: '연음화',
    badge: '最常用 · 90%句子都有',
    formula: '前字收音（ㅇ除外） + 后字无声 ㅇ → 收音直接滑过去当后字声母！',
    summary: '前一个字的收音碰到后面「ㅇ + 元音」开头时，不用急刹车，直接顺滑借给后面当声母来读！这是韩语听起来流畅丝滑的头号秘密。',
    note: '唯一例外：收音 ㅇ(ng) 永远待在原地，绝不往后连读！（例：강아지 仍读 [강아지]）',
    examples: [
      { ko: '한국어', pron: '한구거', rr: 'han-gu-geo', zh: '韩语', explain: '국 的 ㄱ 滑给 어 → 구거' },
      { ko: '화장실이', pron: '화장시리', rr: 'hwa-jang-si-ri', zh: '洗手间(主语)', explain: '실 的 ㄹ 滑给 이 → 시리' },
      { ko: '먹어요', pron: '머거요', rr: 'meo-geo-yo', zh: '吃', explain: '먹 的 ㄱ 滑给 어 → 머거' },
      { ko: '있어요', pron: '이써요', rr: 'i-sseo-yo', zh: '有 / 在', explain: '있 的 ㅆ 滑给 어 → 이써' }
    ]
  },
  {
    id: 'rule-nasal',
    num: '02',
    name: '鼻音化',
    koName: '비음화',
    badge: '必懂 · 谢谢/对不起全靠它',
    formula: '收音 ㅂ/ㄱ/ㄷ + 后面 ㄴ/ㅁ → 分别柔和变成 ㅁ/ㅇ/ㄴ',
    summary: '为什么「감사합니다」听起来不是 hab-ni-da 而是 ham-ni-da？因为闭塞的 ㅂ 紧挨着鼻音 ㄴ 时，直接顺口同化成同样闭唇的鼻音 ㅁ，嘴唇省力又好听！',
    note: '三组对应死记一条口诀：ㅂ→ㅁ（双唇），ㄱ→ㅇ（舌根），ㄷ→ㄴ（舌尖），部位完全不变！',
    examples: [
      { ko: '감사합니다', pron: '감사함니다', rr: 'gam-sa-ham-ni-da', zh: '谢谢', explain: '합(ㅂ) + 니(ㄴ) → 함니' },
      { ko: '죄송합니다', pron: '죄송함니다', rr: 'joe-song-ham-ni-da', zh: '对不起', explain: '합(ㅂ) + 니(ㄴ) → 함니' },
      { ko: '한국말', pron: '한궁말', rr: 'han-gung-mal', zh: '韩国话', explain: '국(ㄱ) + 말(ㅁ) → 궁말' },
      { ko: '작년', pron: '장년', rr: 'jang-nyeon', zh: '去年', explain: '작(ㄱ) + 년(ㄴ) → 장년' }
    ]
  },
  {
    id: 'rule-aspiration',
    num: '03',
    name: '送气音化',
    koName: '거센소리되기',
    badge: '超实用 · 遇到 ㅎ 会合体',
    formula: 'ㅎ + ㄱ/ㄷ/ㅂ/ㅈ（前后顺序不限）→ 合并成 ㅋ/ㅌ/ㅍ/ㅊ',
    summary: '充满气息的 ㅎ 一旦碰到松音 ㄱ、ㄷ、ㅂ、ㅈ，就会把气流灌进去，瞬间合体升级为对应的强送气音 ㅋ、ㅌ、ㅍ、ㅊ！',
    note: '口诀：ㅎ + ㄱ=ㅋ，ㅎ + ㄷ=ㅌ，ㅎ + ㅂ=ㅍ，ㅎ + ㅈ=ㅊ。',
    examples: [
      { ko: '어떻게', pron: '어떠케', rr: 'eo-tteo-ke', zh: '怎么办 / 怎么', explain: '떻(ㅎ) + 게(ㄱ) → 떠케' },
      { ko: '좋다', pron: '조타', rr: 'jo-ta', zh: '好', explain: '좋(ㅎ) + 다(ㄷ) → 조타' },
      { ko: '축하해요', pron: '추카해요', rr: 'chu-ka-hae-yo', zh: '祝贺你', explain: '축(ㄱ) + 하(ㅎ) → 추카' },
      { ko: '맵지 않게', pron: '맵찌 안케', rr: 'maep-jji an-ke', zh: '不要太辣', explain: '않(ㅎ) + 게(ㄱ) → 안케' }
    ]
  },
  {
    id: 'rule-hdrop',
    num: '04',
    name: 'ㅎ 弱化脱落',
    koName: 'ㅎ 탈락',
    badge: '口语流畅秘诀',
    formula: '收音 ㅎ（含 ㄶ/ㅀ）+ 元音 ㅇ → ㅎ 直接消失，剩下部分连读！',
    summary: '收音 ㅎ 碰到后面的元音时，就像一缕轻烟直接飘散了！这就是为什么「좋아요」读 [조아요]，「괜찮아요」读 [괜차나요]！',
    note: '复合收音 ㄶ/ㅀ 中的 ㅎ 消失后，留下的 ㄴ/ㄹ 顺手往后连音（많이 → 마니）。',
    examples: [
      { ko: '좋아요', pron: '조아요', rr: 'jo-a-yo', zh: '好的 / 喜欢', explain: '좋 的 ㅎ 消失 → 조아요' },
      { ko: '괜찮아요', pron: '괜차나요', rr: 'gwaen-cha-na-yo', zh: '没关系', explain: '찮 的 ㅎ 消失，ㄴ 连音 → 차나요' },
      { ko: '많이', pron: '마니', rr: 'ma-ni', zh: '很多', explain: '많 的 ㅎ 消失，ㄴ 连音 → 마니' },
      { ko: '싫어요', pron: '시러요', rr: 'si-reo-yo', zh: '不喜欢 / 不要', explain: '싫 的 ㅎ 消失，ㄹ 连音 → 시러요' }
    ]
  },
  {
    id: 'rule-tense',
    num: '05',
    name: '紧音化',
    koName: '된소리되기',
    badge: '点餐地名超高频',
    formula: '收音 ㄱ/ㄷ/ㅂ + 后字松音 ㄱ/ㄷ/ㅂ/ㅅ/ㅈ → 后字自动变紧音 ㄲ/ㄸ/ㅃ/ㅆ/ㅉ',
    summary: '前一个字以急停塞音（ㄱ/ㄷ/ㅂ）收尾，声带紧绷的惯性会顺势让紧随其后的松音变成清脆的紧音！所以「食堂 식당」读 [식땅]，「紫菜包饭 김밥」也常读 [김빱]！',
    note: '学会这条规则，读菜单上的 식당[식땅]、국밥[국빱]、택시[택씨]、맥주[맥쭈] 立刻像首尔本地人！',
    examples: [
      { ko: '식당', pron: '식땅', rr: 'sik-ttang', zh: '餐厅 / 食堂', explain: '식(ㄱ) + 당(ㄷ) → 식땅' },
      { ko: '국밥', pron: '국빱', rr: 'guk-ppap', zh: '汤饭（韩国国民美食）', explain: '국(ㄱ) + 밥(ㅂ) → 국빱' },
      { ko: '맥주', pron: '맥쭈', rr: 'maek-jju', zh: '啤酒', explain: '맥(ㄱ) + 주(ㅈ) → 맥쭈' },
      { ko: '약국', pron: '약꾹', rr: 'yak-kkuk', zh: '药店', explain: '약(ㄱ) + 국(ㄱ) → 약꾹' }
    ]
  }
];

/* ==========================================================================
 * 拼读工坊 Unicode 编码表 (Hangul Syllable Composer)
 * ========================================================================== */
window.HANGUL_COMPOSER = {
  // Exact Unicode order of 19 Initials (초성)
  initials: [
    { ch: 'ㄱ', rr: 'g', idx: 0, kind: 'basic' },
    { ch: 'ㄲ', rr: 'kk', idx: 1, kind: 'tense' },
    { ch: 'ㄴ', rr: 'n', idx: 2, kind: 'basic' },
    { ch: 'ㄷ', rr: 'd', idx: 3, kind: 'basic' },
    { ch: 'ㄸ', rr: 'tt', idx: 4, kind: 'tense' },
    { ch: 'ㄹ', rr: 'r', idx: 5, kind: 'basic' },
    { ch: 'ㅁ', rr: 'm', idx: 6, kind: 'basic' },
    { ch: 'ㅂ', rr: 'b', idx: 7, kind: 'basic' },
    { ch: 'ㅃ', rr: 'pp', idx: 8, kind: 'tense' },
    { ch: 'ㅅ', rr: 's', idx: 9, kind: 'basic' },
    { ch: 'ㅆ', rr: 'ss', idx: 10, kind: 'tense' },
    { ch: 'ㅇ', rr: '', idx: 11, kind: 'basic' },
    { ch: 'ㅈ', rr: 'j', idx: 12, kind: 'basic' },
    { ch: 'ㅉ', rr: 'jj', idx: 13, kind: 'tense' },
    { ch: 'ㅊ', rr: 'ch', idx: 14, kind: 'basic' },
    { ch: 'ㅋ', rr: 'k', idx: 15, kind: 'basic' },
    { ch: 'ㅌ', rr: 't', idx: 16, kind: 'basic' },
    { ch: 'ㅍ', rr: 'p', idx: 17, kind: 'basic' },
    { ch: 'ㅎ', rr: 'h', idx: 18, kind: 'basic' }
  ],
  // Exact Unicode order of 21 Medials (중성)
  medials: [
    { ch: 'ㅏ', rr: 'a', idx: 0, layout: 'right' },
    { ch: 'ㅐ', rr: 'ae', idx: 1, layout: 'right' },
    { ch: 'ㅑ', rr: 'ya', idx: 2, layout: 'right' },
    { ch: 'ㅒ', rr: 'yae', idx: 3, layout: 'right' },
    { ch: 'ㅓ', rr: 'eo', idx: 4, layout: 'right' },
    { ch: 'ㅔ', rr: 'e', idx: 5, layout: 'right' },
    { ch: 'ㅕ', rr: 'yeo', idx: 6, layout: 'right' },
    { ch: 'ㅖ', rr: 'ye', idx: 7, layout: 'right' },
    { ch: 'ㅗ', rr: 'o', idx: 8, layout: 'below' },
    { ch: 'ㅘ', rr: 'wa', idx: 9, layout: 'wrap' },
    { ch: 'ㅙ', rr: 'wae', idx: 10, layout: 'wrap' },
    { ch: 'ㅚ', rr: 'oe', idx: 11, layout: 'wrap' },
    { ch: 'ㅛ', rr: 'yo', idx: 12, layout: 'below' },
    { ch: 'ㅜ', rr: 'u', idx: 13, layout: 'below' },
    { ch: 'ㅝ', rr: 'wo', idx: 14, layout: 'wrap' },
    { ch: 'ㅞ', rr: 'we', idx: 15, layout: 'wrap' },
    { ch: 'ㅟ', rr: 'wi', idx: 16, layout: 'wrap' },
    { ch: 'ㅠ', rr: 'yu', idx: 17, layout: 'below' },
    { ch: 'ㅡ', rr: 'eu', idx: 18, layout: 'below' },
    { ch: 'ㅢ', rr: 'ui', idx: 19, layout: 'wrap' },
    { ch: 'ㅣ', rr: 'i', idx: 20, layout: 'right' }
  ],
  // 0 (no batchim) + 7 representative final consonants with their exact Unicode 종성 indices
  finals: [
    { ch: '无', label: '无收音', rr: '', idx: 0 },
    { ch: 'ㄱ', label: 'ㄱ [k̚]', rr: 'k', idx: 1 },
    { ch: 'ㄴ', label: 'ㄴ [n]', rr: 'n', idx: 4 },
    { ch: 'ㄷ', label: 'ㄷ [t̚]', rr: 't', idx: 7 },
    { ch: 'ㄹ', label: 'ㄹ [l]', rr: 'l', idx: 8 },
    { ch: 'ㅁ', label: 'ㅁ [m]', rr: 'm', idx: 16 },
    { ch: 'ㅂ', label: 'ㅂ [p̚]', rr: 'p', idx: 17 },
    { ch: 'ㅇ', label: 'ㅇ [ŋ]', rr: 'ng', idx: 21 }
  ],
  // Core 14 basic consonants × 10 basic vowels (가나다라 table — all 140 pre-generated as neural MP3s!)
  matrixRows: ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],
  matrixCols: ['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ']
};
