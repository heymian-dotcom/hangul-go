/* ==========================================================================
 * 한걸음 · 零基础韩语 — 40音精讲数据 (data/hangul.js)
 * 严格遵循韩国国立国语院《标准发音法》与现代首尔语音学研究
 * ========================================================================== */

window.HANGUL_GROUPS = [
  {
    id: 'basic-vowels',
    title: '基本元音',
    koTitle: '기본 모음',
    count: 10,
    badge: '第 1 步 · 先开口',
    color: 'jade',
    intro: '韩语元音由「天 ·、地 ㅡ、人 ㅣ」组合而成。单独写元音时，左边或上边会配一个不发音的占位圆圈 ㅇ（例如 ㅏ 写成 아）。先记住最核心的 6 个单元音（ㅏㅓㅗㅜㅡㅣ），再加一横就是带 y- 滑动音的 ㅑㅕㅛㅠ！'
  },
  {
    id: 'compound-vowels',
    title: '复合元音',
    koTitle: '복합 모음',
    count: 11,
    badge: '第 2 步 · 拼出完整元音',
    color: 'jade',
    intro: '复合元音不是死记硬背的“新字母”，而是把两个基本元音快速连读滑过去！比如 ㅗ(o) + ㅏ(a) 快速连读就是 ㅘ(wa)。现代首尔口语里 애/에 几乎完全同音，왜/외/웨 也几乎同音，学起来比想象中轻松得多！'
  },
  {
    id: 'basic-consonants',
    title: '基本辅音',
    koTitle: '기본 자음',
    count: 14,
    badge: '第 3 步 · 像画嘴巴一样记',
    color: 'indigo',
    intro: '世宗大王造字时直接模仿了发音器官的形状：ㄱ 像抬起的舌根、ㄴ 像抵住上牙龈的舌尖、ㅁ 像嘴巴、ㅅ 像牙齿、ㅇ 像喉咙！注意：韩语松音（ㄱㄷㅂㅈ）在词首会带轻微气流且音调偏低，在词中两元音间才浊化，千万别用中文拼音 g/d/b 硬套哦。'
  },
  {
    id: 'tense-consonants',
    title: '双辅音（紧音）',
    koTitle: '쌍자음 (된소리)',
    count: 5,
    badge: '第 4 步 · 不送气 + 喉咙绷紧',
    color: 'persimmon',
    intro: '紧音把相同辅音双写（ㄲ ㄸ ㅃ ㅆ ㅉ）。发音秘诀只有两个字：「憋气」+「高音」！声带与喉头先短暂绷紧再干脆弹出，嘴前放一张纸巾完全不会吹动，且起音明显比松音高。'
  }
];

window.HANGUL_40 = [
  /* ===================== 1. 基本元音 (10) ===================== */
  {
    id: 'v-a',
    char: 'ㅏ',
    syllable: '아',
    group: 'basic-vowels',
    type: 'vowel',
    name: '아',
    rr: 'a',
    ipa: '[a]',
    crutch: '啊（嘴自然张大）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'open', lips: '自然张大，不圆不扁', tongue: '平放口腔底部', hint: '竖线朝右伸出一短横，像太阳升起，爽快张口发「啊」' },
    guide: '嘴唇完全放松自然张大，舌头平放，发出干脆清亮的 [a]。比中文「啊」略短促清晰，不要拖音。',
    trap: '注意区分 ㅏ(朝右) 和 ㅓ(朝左)：竖线右边出头是「啊 a」，左边出头是「哦/额 eo」。',
    mnemonic: '竖线向右伸手打招呼：「啊 (a)！」',
    strokes: ['M 44 16 L 44 84', 'M 44 50 L 72 50'],
    examples: [
      { ko: '아이', pron: '아이', rr: 'a-i', zh: '小孩子' },
      { ko: '아침', pron: '아침', rr: 'a-chim', zh: '早晨 / 早餐' },
      { ko: '아이스', pron: '아이스', rr: 'a-i-seu', zh: '冰的（点咖啡高频）' }
    ]
  },
  {
    id: 'v-ya',
    char: 'ㅑ',
    syllable: '야',
    group: 'basic-vowels',
    type: 'vowel',
    name: '야',
    rr: 'ya',
    ipa: '[ja]',
    crutch: '呀（i 快速滑向 a）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'open-wide', lips: '先微扁再迅速张大', tongue: '先抬高近硬腭再快速落下', hint: '比 ㅏ 多一横 = 前面加一个轻快的 y-（i）滑动' },
    guide: '先摆出轻短的 ㅣ(i) 口型，立刻顺滑张大嘴发 ㅏ(a)，一气呵成读成「呀」，绝不能拆成「伊—啊」两个音节。',
    trap: '起音的 y 要轻而短，重心落在后面的 a 上。',
    mnemonic: 'ㅏ 多一横变两只手挥舞：「呀 (ya)！」',
    strokes: ['M 42 16 L 42 84', 'M 42 38 L 70 38', 'M 42 60 L 70 60'],
    examples: [
      { ko: '야채', pron: '야채', rr: 'ya-chae', zh: '蔬菜' },
      { ko: '야경', pron: '야경', rr: 'ya-gyeong', zh: '夜景' },
      { ko: '야시장', pron: '야시장', rr: 'ya-si-jang', zh: '夜市' }
    ]
  },
  {
    id: 'v-eo',
    char: 'ㅓ',
    syllable: '어',
    group: 'basic-vowels',
    type: 'vowel',
    name: '어',
    rr: 'eo',
    ipa: '[ʌ]',
    crutch: '张嘴不撅嘴的「哦/呃」',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'vertical-open', lips: '上下自然张开，严禁撅嘴！', tongue: '舌面后部微抬，比 ㅏ 略靠后', hint: '零基础最易错元音！下巴放松往下掉，嘴唇绝不向前拢圆' },
    guide: '嘴呈椭圆形纵向张开（比 ㅏ 略小一点），嘴唇完全放松不要向前嘟起，从喉咙靠后位置自然发声。感觉像惊讶时放松下巴轻叹一声。',
    trap: '中国学习者最容易把 ㅓ 读成中文「鹅 (e)」或圆唇的「哦 (o)」。记住：嘴唇一噘起来就变成 ㅗ 了！对着镜子练：发 ㅓ 时嘴角完全不往前收。',
    mnemonic: '一短横朝左指向喉咙深处，放松下巴发 ㅓ',
    strokes: ['M 28 50 L 56 50', 'M 56 16 L 56 84'],
    examples: [
      { ko: '어디', pron: '어디', rr: 'eo-di', zh: '哪里（问路必用）' },
      { ko: '커피', pron: '커피', rr: 'keo-pi', zh: '咖啡' },
      { ko: '버스', pron: '버스', rr: 'beo-seu', zh: '公交车' }
    ]
  },
  {
    id: 'v-yeo',
    char: 'ㅕ',
    syllable: '여',
    group: 'basic-vowels',
    type: 'vowel',
    name: '여',
    rr: 'yeo',
    ipa: '[jʌ]',
    crutch: '轻快 i 滑向 ㅓ（别撅嘴）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'vertical-open', lips: '从微扁滑向自然纵开，不撅嘴', tongue: '先靠前高抬再滑向后中位', hint: 'ㅣ(i) + ㅓ(eo) 快速连读；比 ㅛ 嘴唇扁得多' },
    guide: '先轻触 ㅣ(i)，立刻放松下巴滑向不圆唇的 ㅓ(eo)。千万不要把嘴唇撅圆，否则会串音成 ㅛ(yo)！',
    trap: '高频词 여기요（这里/服务员）里就是 ㅕ！如果撅嘴读成 요기요 就变调了。',
    mnemonic: 'ㅓ 多一横，加上 y- 滑动音就是 ㅕ',
    strokes: ['M 30 38 L 58 38', 'M 30 60 L 58 60', 'M 58 16 L 58 84'],
    examples: [
      { ko: '여기요', pron: '여기요', rr: 'yeo-gi-yo', zh: '这里 / 服务员！' },
      { ko: '여행', pron: '여행', rr: 'yeo-haeng', zh: '旅行' },
      { ko: '여권', pron: '여꿘', rr: 'yeo-kkwon', zh: '护照' }
    ]
  },
  {
    id: 'v-o',
    char: 'ㅗ',
    syllable: '오',
    group: 'basic-vowels',
    type: 'vowel',
    name: '오',
    rr: 'o',
    ipa: '[o]',
    crutch: '圆唇嘟嘴「哦」',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'round-small', lips: '明显向前嘟起拢成小圆孔', tongue: '舌根向后上方抬起', hint: '嘴唇要像吹口哨前那样明显拢圆、往前突出！' },
    guide: '双唇用力向前拢成一个紧致的小圆形（像英语 O 但更固定不滑向 u），声音圆润集中。整个发音过程嘴唇保持圆圆不动。',
    trap: '中文的「哦」嘴唇不够圆，容易滑成 uo。韩语 ㅗ 要比中文更圆更紧，从头到尾嘴型锁住！',
    mnemonic: '横线像地平线，上面立起一小竖像太阳，嘴唇画个圆「哦 (o)」',
    strokes: ['M 50 28 L 50 56', 'M 18 56 L 82 56'],
    examples: [
      { ko: '오늘', pron: '오늘', rr: 'o-neul', zh: '今天' },
      { ko: '오른쪽', pron: '오른쪽', rr: 'o-reun-jjok', zh: '右边' },
      { ko: '오빠', pron: '오빠', rr: 'o-ppa', zh: '哥哥（女生称呼）' }
    ]
  },
  {
    id: 'v-yo',
    char: 'ㅛ',
    syllable: '요',
    group: 'basic-vowels',
    type: 'vowel',
    name: '요',
    rr: 'yo',
    ipa: '[jo]',
    crutch: '哟（圆唇收尾）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'round-small', lips: '从微扁迅速向前嘟成小圆', tongue: '前高滑向后高', hint: '韩语敬语结尾最常听到的「요」就是它！' },
    guide: '由极短的 ㅣ(i) 迅速过渡到圆唇的 ㅗ(o)。韩语日常敬语几乎句句以 요 结尾（맛있어요, 좋아요），把圆唇做足听起来立刻地道！',
    trap: '收尾一定要保住圆唇，不要偷懒松成 ㅕ(yeo)。',
    mnemonic: 'ㅗ 上面多竖一根，加上 y- 变成敬语常客「요」',
    strokes: ['M 39 28 L 39 58', 'M 61 28 L 61 58', 'M 18 58 L 82 58'],
    examples: [
      { ko: '요리', pron: '요리', rr: 'yo-ri', zh: '料理 / 做菜' },
      { ko: '좋아요', pron: '조아요', rr: 'jo-a-yo', zh: '好的 / 喜欢' },
      { ko: '가요', pron: '가요', rr: 'ga-yo', zh: '去' }
    ]
  },
  {
    id: 'v-u',
    char: 'ㅜ',
    syllable: '우',
    group: 'basic-vowels',
    type: 'vowel',
    name: '우',
    rr: 'u',
    ipa: '[u]',
    crutch: '乌（比 ㅗ 嘴孔更小更凸）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'round-tiny', lips: '用力向前突出，缩成极小圆孔', tongue: '舌后部抬到最高处', hint: '比 ㅗ 嘴唇更往前凸、开口更小，像轻轻吹蜡烛' },
    guide: '双唇向前突出并收拢成很小的圆孔，发清晰饱满的「乌」音。和中文「乌」非常接近，但唇形要稍微更收紧清晰。',
    trap: '对比 ㅡ(eu)：ㅜ 一定要用力嘟嘴，ㅡ 则是拉平嘴角绝不嘟嘴。',
    mnemonic: '一短竖向下像小水滴落下：呜呜 (u) 下雨了',
    strokes: ['M 18 42 L 82 42', 'M 50 42 L 50 74'],
    examples: [
      { ko: '우유', pron: '우유', rr: 'u-yu', zh: '牛奶' },
      { ko: '우산', pron: '우산', rr: 'u-san', zh: '雨伞' },
      { ko: '우리', pron: '우리', rr: 'u-ri', zh: '我们' }
    ]
  },
  {
    id: 'v-yu',
    char: 'ㅠ',
    syllable: '유',
    group: 'basic-vowels',
    type: 'vowel',
    name: '유',
    rr: 'yu',
    ipa: '[ju]',
    crutch: '优/you（嘴嘟小圆）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'round-tiny', lips: '微扁快速收成极小圆孔', tongue: '前高滑向后高', hint: '就是英语 "you" 的发音，也是韩语哭哭颜文字 ㅠㅠ 的由来！' },
    guide: '先轻发 ㅣ(i) 再迅速嘟嘴滑向 ㅜ(u)，和英语单词 "you" 几乎一致。千万不要发成中文「鱼 (ü)」！',
    trap: '绝对不是汉语拼音的 ü（鱼）！发 ㅠ 时嘴唇先平后圆，听起来像英语 you。',
    mnemonic: '韩国人发短信哭哭都打 ㅠㅠ，像两行眼泪流下来',
    strokes: ['M 18 42 L 82 42', 'M 39 42 L 39 74', 'M 61 42 L 61 74'],
    examples: [
      { ko: '유자차', pron: '유자차', rr: 'yu-ja-cha', zh: '柚子茶' },
      { ko: '우유', pron: '우유', rr: 'u-yu', zh: '牛奶' },
      { ko: '유명해요', pron: '유명해요', rr: 'yu-myeong-hae-yo', zh: '很有名' }
    ]
  },
  {
    id: 'v-eu',
    char: 'ㅡ',
    syllable: '으',
    group: 'basic-vowels',
    type: 'vowel',
    name: '으',
    rr: 'eu',
    ipa: '[ɯ]',
    crutch: '嘴角拉平轻合牙发「嘶」去掉 s',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'flat-smile', lips: '向两边拉平，完全不圆唇', tongue: '舌头往后缩高，不碰上腭', hint: '字形就是一条平平的横线——你的嘴唇也要拉得像它一样平！' },
    guide: '上下牙齿轻合，嘴角像露齿微微笑一样向两侧拉平，绝不嘟嘴，舌根往后拉抬，发纯正的不圆唇高元音 [ɯ]。找感觉秘诀：先发「思 (si)」拉长后半截的韵母，就是它！',
    trap: '不要读成中文「鹅 (e)」！发中文「鹅」时嘴张太大了；发 ㅡ 时嘴缝很扁很窄，像一条横线。',
    mnemonic: '一字横线 ㅡ，就是扁平微笑的嘴唇形状',
    strokes: ['M 16 50 L 84 50'],
    examples: [
      { ko: '카드', pron: '카드', rr: 'ka-deu', zh: '银行卡 / 信用卡' },
      { ko: '버스', pron: '버스', rr: 'beo-seu', zh: '公交车' },
      { ko: '음식', pron: '음식', rr: 'eum-sik', zh: '食物 / 菜品' }
    ]
  },
  {
    id: 'v-i',
    char: 'ㅣ',
    syllable: '이',
    group: 'basic-vowels',
    type: 'vowel',
    name: '이',
    rr: 'i',
    ipa: '[i]',
    crutch: '衣（嘴角向两侧拉开）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'flat-front', lips: '嘴角自然向两侧展开', tongue: '舌面尽量向前上方贴近硬腭', hint: '最轻松的元音，和中文「衣」几乎一样清晰！' },
    guide: '嘴角轻向两边展开，舌面前部抬高，发出清脆明亮的 [i]。和中文「一/衣」几乎完全相同。',
    trap: '注意不要带摩擦音，声音干净利落即可。',
    mnemonic: '直立的一竖 ㅣ 像数字「1」，读音就是「一 (i)」！',
    strokes: ['M 50 16 L 50 84'],
    examples: [
      { ko: '이거', pron: '이거', rr: 'i-geo', zh: '这个（购物点单必用）' },
      { ko: '이름', pron: '이름', rr: 'i-reum', zh: '名字' },
      { ko: '이천 원', pron: '이처눤', rr: 'i-cheon-won', zh: '两千韩元' }
    ]
  },

  /* ===================== 2. 复合元音 (11) ===================== */
  {
    id: 'v-ae',
    char: 'ㅐ',
    syllable: '애',
    group: 'compound-vowels',
    type: 'vowel',
    name: '애',
    rr: 'ae',
    ipa: '[ɛ ~ e]',
    crutch: '哎（不滑向i，类似英语 bed 的 e）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'mid-open', lips: '嘴角微展，上下张开约两指宽', tongue: '舌尖抵下齿背，舌前部微抬', hint: '切记不要发成中文双元音「爱 (ai)」！嘴型从头到尾固定不动' },
    guide: '字形由 ㅏ + ㅣ 合成，但发音是单一稳定的前元音 [e/ɛ]（介于英语 apple 的 a 和 bed 的 e 之间）。现代首尔口语中，ㅐ 与 ㅔ 发音几乎完全合并为 [e]。',
    trap: '大忌：千万别读成中文「爱 (ai)」！中文「爱」结尾会往「衣」滑动，韩语 ㅐ 像切蛋糕一样干脆停住，不滑音。',
    mnemonic: 'ㅏ + ㅣ = ㅐ，外形像字母 H，读音像英语 bed 里的 e',
    strokes: ['M 36 16 L 36 84', 'M 36 50 L 56 50', 'M 64 16 L 64 84'],
    examples: [
      { ko: '맥주', pron: '맥쭈', rr: 'maek-jju', zh: '啤酒' },
      { ko: '내일', pron: '내일', rr: 'nae-il', zh: '明天' },
      { ko: '택시', pron: '택씨', rr: 'taek-ssi', zh: '出租车' }
    ]
  },
  {
    id: 'v-yae',
    char: 'ㅒ',
    syllable: '얘',
    group: 'compound-vowels',
    type: 'vowel',
    name: '얘',
    rr: 'yae',
    ipa: '[jɛ ~ je]',
    crutch: '耶（同 ㅖ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'mid-open', lips: '由微扁快速滑向自然微展', tongue: '前高滑向前中', hint: '日常高频词「얘기 (聊天/故事)」用的就是它' },
    guide: '在 ㅐ 前面加轻快的 y- 滑动音，读音像中文干脆的「耶」。现代韩语中与 ㅖ 读音基本一致，使用频率较低，记住高频词 얘기（故事/聊天）即可。',
    trap: '现代口语里 ㅒ 和 ㅖ 几乎听不出差别，主要靠拼写区分。',
    mnemonic: 'ㅑ + ㅣ = ㅒ，比 ㅐ 多一横就是加 y-',
    strokes: ['M 34 16 L 34 84', 'M 34 38 L 54 38', 'M 34 60 L 54 60', 'M 64 16 L 64 84'],
    examples: [
      { ko: '얘기', pron: '얘기', rr: 'yae-gi', zh: '聊天 / 话题' },
      { ko: '얘', pron: '얘', rr: 'yae', zh: '这孩子（口语）' }
    ]
  },
  {
    id: 'v-e',
    char: 'ㅔ',
    syllable: '에',
    group: 'compound-vowels',
    type: 'vowel',
    name: '에',
    rr: 'e',
    ipa: '[e]',
    crutch: '哎/诶（稳定不滑音，同现代 ㅐ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'mid-flat', lips: '嘴角微展，开口比 ㅐ 传统略小一毫米', tongue: '舌尖轻抵下齿，舌前部中抬', hint: '首尔母语者日常几乎把 ㅔ 和 ㅐ 读成同一个干净的 [e]！' },
    guide: '嘴唇自然微微张开，唇角微展，发出干净、稳定、不滑动的 [e]（像日语 え 或英语 met 里的 e）。实话告诉你：现代首尔人日常几乎不区分 ㅐ 和 ㅔ 的读音，不用焦虑！',
    trap: '同样不要读成中文带尾音的「诶 (ei)」，去掉尾巴的 i，只保留前半截！',
    mnemonic: 'ㅓ + ㅣ = ㅔ，在菜单里超常见（메뉴 菜单 / 에스프레소 浓缩咖啡）',
    strokes: ['M 24 50 L 46 50', 'M 46 16 L 46 84', 'M 68 16 L 68 84'],
    examples: [
      { ko: '메뉴', pron: '메뉴', rr: 'me-nyu', zh: '菜单' },
      { ko: '에어컨', pron: '에어컨', rr: 'e-eo-keon', zh: '空调' },
      { ko: '체크인', pron: '체크인', rr: 'che-keu-in', zh: '办理入住' }
    ]
  },
  {
    id: 'v-ye',
    char: 'ㅖ',
    syllable: '예',
    group: 'compound-vowels',
    type: 'vowel',
    name: '예',
    rr: 'ye',
    ipa: '[je]',
    crutch: '耶（例：예뻐요 好漂亮）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'mid-flat', lips: '轻微笑状自然过渡', tongue: '前高滑向前中', hint: '「~예요 (是……)」里天天用到的核心元音！' },
    guide: '轻短的 ㅣ(i) 快速滑向 ㅔ(e)，就是清脆的「耶」。旅游超高频句型「얼마예요? (多少钱?)」「어디예요? (在哪里?)」全都有它！',
    trap: '当 ㅖ 前面有辅音（不是 ㅇ 或 ㄹ）时，比如 시계(手表)，口语中常直接轻松读成 [시게]。',
    mnemonic: 'ㅕ + ㅣ = ㅖ，夸人「예뻐요 好漂亮！」就是它',
    strokes: ['M 24 38 L 46 38', 'M 24 60 L 46 60', 'M 46 16 L 46 84', 'M 68 16 L 68 84'],
    examples: [
      { ko: '예뻐요', pron: '예뻐요', rr: 'ye-ppeo-yo', zh: '很漂亮' },
      { ko: '예약', pron: '예약', rr: 'ye-yak', zh: '预约 / 预订' },
      { ko: '얼마예요?', pron: '얼마예요', rr: 'eol-ma-ye-yo', zh: '多少钱？' }
    ]
  },
  {
    id: 'v-wa',
    char: 'ㅘ',
    syllable: '와',
    group: 'compound-vowels',
    type: 'vowel',
    name: '와',
    rr: 'wa',
    ipa: '[wa]',
    crutch: '哇（ㅗ 迅速滑向 ㅏ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'glide-open', lips: '先小圆唇再瞬间张大', tongue: '从后高滑向低平', hint: '字形就是 ㅗ + ㅏ，按顺序连读就是「哇」！' },
    guide: '先摆出圆唇 ㅗ(o)，瞬间打开成 ㅏ(a)，连读成爽朗的「哇 (wa)」。和中文「哇」几乎一模一样，零难度！',
    trap: '两个部件别念散，合为一个音节。',
    mnemonic: 'ㅗ + ㅏ = ㅘ，看到韩剧美食惊叹一声「와! 哇！」',
    strokes: ['M 34 30 L 34 54', 'M 14 54 L 54 54', 'M 66 16 L 66 84', 'M 66 50 L 86 50'],
    examples: [
      { ko: '와이파이', pron: '와이파이', rr: 'wa-i-pa-i', zh: 'Wi-Fi 无线网' },
      { ko: '화장실', pron: '화장실', rr: 'hwa-jang-sil', zh: '洗手间（旅游NO.1高频词）' },
      { ko: '과일', pron: '과일', rr: 'gwa-il', zh: '水果' }
    ]
  },
  {
    id: 'v-wae',
    char: 'ㅙ',
    syllable: '왜',
    group: 'compound-vowels',
    type: 'vowel',
    name: 'ㅙ',
    rr: 'wae',
    ipa: '[wɛ ~ we]',
    crutch: '喂/we（ㅗ 滑向 ㅐ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'glide-mid', lips: '先拢圆再迅速展开', tongue: '后高滑向前中', hint: '韩剧最常听到的「왜요? (为什么?)」就是它！' },
    guide: '由 ㅗ(o) 快速滑向 ㅐ(ae)，发音像英语 "wet" 去掉 t，或清爽的「喂」(不拖尾音 i)。在现代首尔语里，ㅙ / ㅚ / ㅞ 三个字听起来几乎完全一样 [we]！',
    trap: '记住三胞胎同音规律：ㅙ = ㅚ = ㅞ ≈ [we]，拼写不同但耳朵听起来基本一致！',
    mnemonic: 'ㅗ + ㅐ = ㅙ，追问「왜? 为什么？」',
    strokes: ['M 32 30 L 32 54', 'M 14 54 L 50 54', 'M 60 16 L 60 84', 'M 60 50 L 72 50', 'M 80 16 L 80 84'],
    examples: [
      { ko: '왜요?', pron: '왜요', rr: 'wae-yo', zh: '为什么？' },
      { ko: '괜찮아요', pron: '괜차나요', rr: 'gwaen-cha-na-yo', zh: '没关系（必会神句！）' }
    ]
  },
  {
    id: 'v-oe',
    char: 'ㅚ',
    syllable: '외',
    group: 'compound-vowels',
    type: 'vowel',
    name: '외',
    rr: 'oe',
    ipa: '[we ~ ø]',
    crutch: '喂/we（现代口语同 ㅙ/ㅞ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'glide-mid', lips: '先拢圆再展平发 [we]', tongue: '后高滑向前中', hint: '小心拼写陷阱！虽写 ㅗ+ㅣ，现代韩国人几乎都读 [we] 而非 o-i！' },
    guide: '虽然字形是 ㅗ + ㅣ，但韩国国立国语院早已正式允许发成双元音 [we]——现代首尔母语者 99% 都直接读成 [we]（和 ㅙ、ㅞ 相同），比如 「돼요 (可以吗)」就读 [뒈요/돼요]。',
    trap: '千万不要机械拆成「哦—衣」！直接读清爽的 [we] 最地道自然。',
    mnemonic: 'ㅗ + ㅣ = ㅚ，旅游高频「카드 돼요? 可以刷卡吗？」',
    strokes: ['M 36 30 L 36 54', 'M 14 54 L 56 54', 'M 72 16 L 72 84'],
    examples: [
      { ko: '돼요', pron: '돼요', rr: 'dwae-yo', zh: '可以 / 行（돼=되+어）' },
      { ko: '외국인', pron: '외구긴', rr: 'oe-gu-gin', zh: '外国人' },
      { ko: '죄송합니다', pron: '죄송함니다', rr: 'joe-song-ham-ni-da', zh: '对不起（礼貌）' }
    ]
  },
  {
    id: 'v-wo',
    char: 'ㅝ',
    syllable: '워',
    group: 'compound-vowels',
    type: 'vowel',
    name: '워',
    rr: 'wo',
    ipa: '[wʌ]',
    crutch: '我/喔（ㅜ 迅速滑向 ㅓ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'glide-open', lips: '先小圆凸唇再迅速放松张开', tongue: '后高滑向后中', hint: '韩元「원 (won)」就是它！ㅜ + ㅓ 快速连读' },
    guide: '先嘟起小圆唇发极短的 ㅜ(u)，立刻放松嘴唇纵向张开发 ㅓ(eo)，连读就是「ウォ/wo」。韩国货币「원 (韩元)」和「더워요 (好热)」全靠它！',
    trap: '后半截是放松的 ㅓ，不要又收圆回去。',
    mnemonic: 'ㅜ + ㅓ = ㅝ，买东西天天听到的「원 韩元」！',
    strokes: ['M 14 38 L 54 38', 'M 34 38 L 34 68', 'M 52 54 L 72 54', 'M 72 16 L 72 84'],
    examples: [
      { ko: '원', pron: '원', rr: 'won', zh: '韩元（价格单位）' },
      { ko: '추워요', pron: '추워요', rr: 'chu-wo-yo', zh: '好冷' },
      { ko: '고마워요', pron: '고마워요', rr: 'go-ma-wo-yo', zh: '谢谢你（亲切）' }
    ]
  },
  {
    id: 'v-we',
    char: 'ㅞ',
    syllable: '웨',
    group: 'compound-vowels',
    type: 'vowel',
    name: 'ㅞ',
    rr: 'we',
    ipa: '[we]',
    crutch: '喂/we（ㅜ 滑向 ㅔ，同 ㅙ/ㅚ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'glide-mid', lips: '先嘟小圆再自然展开', tongue: '后高滑向前中', hint: '常见于英语外来词，比如 웨딩 (wedding)、스웨터 (毛衣)' },
    guide: '由 ㅜ(u) 快速滑向 ㅔ(e)，读成 [we]。和 ㅙ、ㅚ 几乎同音，平时主要出现在英语外来词中。',
    trap: '发音完全按 ㅙ/ㅚ 轻松读 [we] 即可，无需刻意区分。',
    mnemonic: 'ㅜ + ㅔ = ㅞ，外来词里的 we 常用它',
    strokes: ['M 12 38 L 48 38', 'M 30 38 L 30 68', 'M 48 52 L 62 52', 'M 62 16 L 62 84', 'M 80 16 L 80 84'],
    examples: [
      { ko: '스웨터', pron: '스웨터', rr: 'seu-we-teo', zh: '毛衣 (sweater)' },
      { ko: '웨이터', pron: '웨이터', rr: 'we-i-teo', zh: '服务生 (waiter)' }
    ]
  },
  {
    id: 'v-wi',
    char: 'ㅟ',
    syllable: '위',
    group: 'compound-vowels',
    type: 'vowel',
    name: 'ㅟ',
    rr: 'wi',
    ipa: '[wi]',
    crutch: '威（ㅜ 滑向 ㅣ，英语 we）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'glide-front', lips: '先嘟小圆再迅速拉开微笑', tongue: '后高迅速前移至前高', hint: '像英语 "we"，嘴唇动作从「吹蜡烛」秒变「大微笑」' },
    guide: '先嘟圆嘴发轻短的 ㅜ(u)，瞬间拉平嘴角滑向 ㅣ(i)，一气呵成读成 [wi]。类似英语 "we" 或中文「威」(但结尾更紧致清亮)。',
    trap: '绝对不要发成中文的「鱼 (ü)」！唇形要明显经历「圆 → 扁」的滑动。',
    mnemonic: 'ㅜ + ㅣ = ㅟ，合体就是英语 we',
    strokes: ['M 14 38 L 56 38', 'M 35 38 L 35 70', 'M 72 16 L 72 84'],
    examples: [
      { ko: '위', pron: '위', rr: 'wi', zh: '上面' },
      { ko: '뒤', pron: '뒤', rr: 'dwi', zh: '后面' },
      { ko: '쉬워요', pron: '쉬워요', rr: 'swi-wo-yo', zh: '很简单' }
    ]
  },
  {
    id: 'v-ui',
    char: 'ㅢ',
    syllable: '의',
    group: 'compound-vowels',
    type: 'vowel',
    name: '의',
    rr: 'ui',
    ipa: '[ɰi / i / e]',
    crutch: '扁嘴 ㅡ 滑向 ㅣ（词中常简化成 ㅣ）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'flat-smile', lips: '全程保持扁平，毫不圆唇', tongue: '从后高快速滑向前高', hint: '一字三读小规律：词首读 [의]，词中常读 [이]，表「的」读 [에]！' },
    guide: '由扁唇的 ㅡ(eu) 快速滑向 ㅣ(i)。记住最实用的三条真人口语规律：① 词首（의사 医生）读完整 [의]；② 非词首或带辅音（편의점 便利店、희망 希望）自然读 [이]（[펴니점]）；③ 作「的」助词（저의 我的）读 [에]。',
    trap: '新手常在「편의점 (便利店)」卡壳，其实韩国人都轻松读成 [펴니점]！',
    mnemonic: 'ㅡ + ㅣ = ㅢ，扁嘴一路滑到微笑',
    strokes: ['M 14 52 L 58 52', 'M 72 16 L 72 84'],
    examples: [
      { ko: '의사', pron: '의사', rr: 'ui-sa', zh: '医生（词首读 의）' },
      { ko: '편의점', pron: '펴니점', rr: 'pyeo-ni-jeom', zh: '便利店（词中简化为 이）' },
      { ko: '의자', pron: '의자', rr: 'ui-ja', zh: '椅子' }
    ]
  },

  /* ===================== 3. 基本辅音 (14) ===================== */
  {
    id: 'c-g',
    char: 'ㄱ',
    syllable: '가',
    group: 'basic-consonants',
    type: 'consonant',
    name: '기역',
    rr: 'g / k',
    ipa: '[k ~ g]',
    crutch: '词首轻气低音 k / 词中浊化 g',
    pitch: 'low',
    airflow: 2,
    mouth: { shape: 'velar', lips: '自然放松', tongue: '舌根抬起轻贴软腭再松开', hint: '舌根音！现代首尔词首带轻微气流 + 低音调，词中两元音之间变柔和 [g]' },
    guide: '舌根抬起轻触口腔后部软腭再自然放开。最关键的真相：现代首尔语里，ㄱ 在词首（如 가방、감사합니다）带轻微气流且音调较低，听起来比中文 g 更靠近轻柔的 k；放在词中两元音间（如 아가、여기）才完全浊化成柔和的 [g]！',
    trap: '别再死背「ㄱ=g」了！如果你用中文硬邦邦的 g 读 감사합니다，反而怪；放轻气流、压低起音，立刻听出韩剧味！',
    mnemonic: '形状 ㄱ 就像侧面看抬起的「舌根」',
    strokes: ['M 24 26 L 76 26 L 76 76'],
    examples: [
      { ko: '가방', pron: '가방', rr: 'ga-bang', zh: '包（词首轻气低音）' },
      { ko: '고기', pron: '고기', rr: 'go-gi', zh: '肉（前 ㄱ 轻气，后 ㄱ 浊化！）' },
      { ko: '감사합니다', pron: '감사함니다', rr: 'gam-sa-ham-ni-da', zh: '非常感谢' }
    ]
  },
  {
    id: 'c-n',
    char: 'ㄴ',
    syllable: '나',
    group: 'basic-consonants',
    type: 'consonant',
    name: '니은',
    rr: 'n',
    ipa: '[n]',
    crutch: 'n（舌尖抵上牙龈鼻音）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'alveolar', lips: '微开放松', tongue: '舌尖轻抵上齿龈，气流从鼻腔出', hint: '和中文声母 n 几乎完全一致，顺畅好发！' },
    guide: '舌尖轻轻贴住上排牙齿后面的牙龈，软腭下垂让声音从鼻腔共鸣送出。和中文「那 (na)」里的 n 几乎一样。',
    trap: '注意区分 ㄴ(n) 和 ㄹ(r/l)：ㄴ 是明显鼻音，发时捏住鼻子会发不出声音！',
    mnemonic: '形状 ㄴ 就像侧面看翘起抵住上牙龈的「舌尖」',
    strokes: ['M 26 24 L 26 76 L 78 76'],
    examples: [
      { ko: '네', pron: '네', rr: 'ne', zh: '是的 / 好的' },
      { ko: '나라', pron: '나라', rr: 'na-ra', zh: '国家' },
      { ko: '너무', pron: '너무', rr: 'neo-mu', zh: '非常 / 太……' }
    ]
  },
  {
    id: 'c-d',
    char: 'ㄷ',
    syllable: '다',
    group: 'basic-consonants',
    type: 'consonant',
    name: '디귿',
    rr: 'd / t',
    ipa: '[t ~ d]',
    crutch: '词首轻气低音 t / 词中浊化 d',
    pitch: 'low',
    airflow: 2,
    mouth: { shape: 'alveolar', lips: '自然微开', tongue: '舌尖贴上齿龈后放松松开', hint: '和 ㄱ 一样：词首微送气+低音调，词中变柔和 d（如 바다 大海）' },
    guide: '舌尖顶住上牙龈，阻挡气流后柔和松开。在词首（如 다、더）微送气且起音偏低；在词中元音之间（如 어디、바다）会柔和浊化成清晰的 [d]。',
    trap: '不要把词首 ㄷ 读得像 ㄸ 一样生硬无气，也不要像 ㅌ 一样猛喷强气流，它是三者里「最放松、音调最低」的一个。',
    mnemonic: '在 ㄴ(舌尖) 上面加一横封顶，挡住气流变成 ㄷ',
    strokes: ['M 26 24 L 74 24', 'M 26 24 L 26 76 L 76 76'],
    examples: [
      { ko: '다시', pron: '다시', rr: 'da-si', zh: '再次 / 重新' },
      { ko: '바다', pron: '바다', rr: 'ba-da', zh: '大海（词中 ㄷ 浊化成 d）' },
      { ko: '도와주세요', pron: '도와주세요', rr: 'do-wa-ju-se-yo', zh: '请帮帮我' }
    ]
  },
  {
    id: 'c-r',
    char: 'ㄹ',
    syllable: '라',
    group: 'basic-consonants',
    type: 'consonant',
    name: '리을',
    rr: 'r / l',
    ipa: '[ɾ / l]',
    crutch: '词首轻弹舌 r~l / 收音清晰 L',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'flap', lips: '自然微开，千万别翘嘴', tongue: '舌尖轻快弹一下上牙龈（绝不卷舌！）', hint: '头顶必看：做声母时像日语 ら 轻弹一下；做收音（물 水）时舌尖贴紧发 L！' },
    guide: '做声母或夹在元音之间（라면 拉面、우리 我们）时，舌尖非常轻巧地向上牙龈「弹拍一下」就松开，声音介于 r 和 l 之间。做收音（물 水、서울 首尔）或双写相连（빨리 快点）时，舌尖稳稳顶住上牙龈发清晰的 L 音！',
    trap: '大忌：千万不要卷舌发成中文的「日/热 (r)」！发 ㄹ 时舌头完全不用往后卷，只需要像轻轻打个小响指一样弹一下上牙龈。',
    mnemonic: '弯弯曲曲像拉面条「라면 (ramyeon)」，又像舌尖弹跳的轨迹',
    strokes: ['M 26 22 L 74 22 L 74 48', 'M 26 48 L 74 48', 'M 26 48 L 26 78 L 76 78'],
    examples: [
      { ko: '라면', pron: '라면', rr: 'ra-myeon', zh: '拉面（词首轻弹）' },
      { ko: '물', pron: '물', rr: 'mul', zh: '水（收音清晰 L）' },
      { ko: '빨리', pron: '빨리', rr: 'ppal-li', zh: '快点（双 ㄹ 连读 L）' }
    ]
  },
  {
    id: 'c-m',
    char: 'ㅁ',
    syllable: '마',
    group: 'basic-consonants',
    type: 'consonant',
    name: '미음',
    rr: 'm',
    ipa: '[m]',
    crutch: 'm（双唇轻闭鼻音）',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'bilabial', lips: '上下双唇轻合再自然张开', tongue: '自然平放', hint: '像汉字「口」，和中文 m 完全一样，超好记！' },
    guide: '双唇自然闭合，声音通过鼻腔共鸣，再张嘴接后面的元音。和中文「妈 (ma)」的声母 m 完全一致。',
    trap: '几乎零坑点，注意在首尔口语词首极少数时候听起来略轻，但按标准双唇鼻音 m 读绝对标准！',
    mnemonic: '四四方方就像一张嘴巴「口 (Mouth)」→ m',
    strokes: ['M 26 24 L 26 76', 'M 26 24 L 74 24 L 74 76', 'M 26 76 L 74 76'],
    examples: [
      { ko: '물', pron: '물', rr: 'mul', zh: '水' },
      { ko: '맛있어요', pron: '마시써요', rr: 'ma-si-sseo-yo', zh: '很好吃！' },
      { ko: '명동', pron: '명동', rr: 'myeong-dong', zh: '明洞' }
    ]
  },
  {
    id: 'c-b',
    char: 'ㅂ',
    syllable: '바',
    group: 'basic-consonants',
    type: 'consonant',
    name: '비읍',
    rr: 'b / p',
    ipa: '[p ~ b]',
    crutch: '词首轻气低音 p / 词中浊化 b',
    pitch: 'low',
    airflow: 2,
    mouth: { shape: 'bilabial', lips: '双唇轻合后柔和松开', tongue: '自然平放', hint: '词首微送气低音调（所以釜山 부산 听起来像 Pu-san），词中浊化成柔和 b！' },
    guide: '双唇自然闭合后轻柔放开。和 ㄱ、ㄷ 遵循完全相同的首尔松音规律：词首（부산、바보的第一个字）微送气+低音调，词中（바보的第二个字、나비）柔和浊化成 [b]。',
    trap: '听听「바보 (傻瓜)」和「부산 (釜山)」：第一个 ㅂ 偏轻柔 p，中间的 ㅂ 才是纯正 b！',
    mnemonic: '像一只装着水的杯子 (bucket) → b/p',
    strokes: ['M 28 20 L 28 80', 'M 72 20 L 72 80', 'M 28 50 L 72 50', 'M 28 78 L 72 78'],
    examples: [
      { ko: '부산', pron: '부산', rr: 'bu-san', zh: '釜山（词首轻气低音）' },
      { ko: '밥', pron: '밥', rr: 'bap', zh: '米饭' },
      { ko: '비빔밥', pron: '비빔빱', rr: 'bi-bim-ppap', zh: '石锅拌饭（词中 ㅂ 浊化）' }
    ]
  },
  {
    id: 'c-s',
    char: 'ㅅ',
    syllable: '사',
    group: 'basic-consonants',
    type: 'consonant',
    name: '시옷',
    rr: 's / sh',
    ipa: '[sʰ / ɕ]',
    crutch: '柔气 s（遇 ㅣ/y 变「西」sh）',
    pitch: 'low',
    airflow: 2,
    mouth: { shape: 'dental', lips: '微展放松', tongue: '舌尖接近上齿背，轻柔吹出气流', hint: '核心规律：사/서/소 读柔和的 s；但遇到 ㅣ/ㅑ/ㅕ/ㅛ/ㅠ（시/샤/셔/쇼/슈）自动变柔和的「西 (sh)」！' },
    guide: '舌尖轻轻靠近上下门牙内侧，留一道窄缝柔和地送出气流（比中文 s 更轻柔带一点气息）。非常重要：遇到 ㅣ、ㅑ、ㅕ、ㅛ、ㅠ 时，舌面自然抬起，시 读作柔和的「西 [ɕi]」（不是「思」）。',
    trap: '很多人把 시간(时间)、택시(出租车) 里的 시 读成「思」，其实是「西」！另外 ㅅ 比紧音 ㅆ 气流更柔和、声音更松弛。',
    mnemonic: '人字形 ㅅ 像两颗门牙的轮廓，气流从齿缝柔柔溜出',
    strokes: ['M 52 20 Q 48 56 22 78', 'M 49 46 Q 60 64 78 78'],
    examples: [
      { ko: '사랑', pron: '사랑', rr: 'sa-rang', zh: '爱（사 读柔和 s）' },
      { ko: '시간', pron: '시간', rr: 'si-gan', zh: '时间（시 读「西」）' },
      { ko: '서울', pron: '서울', rr: 'seo-ul', zh: '首尔' }
    ]
  },
  {
    id: 'c-ng',
    char: 'ㅇ',
    syllable: '아',
    group: 'basic-consonants',
    type: 'consonant',
    name: '이응',
    rr: '(无声) / ng',
    ipa: '[∅ / ŋ]',
    crutch: '在开头不发音 / 做收音读后鼻音 ng',
    pitch: 'mid',
    airflow: 1,
    mouth: { shape: 'throat', lips: '完全放松', tongue: '开头占位不参与发音；收音时舌根抵软腭发 ng', hint: '最贴心的「变形金刚」：在左边或上边只是占位符(静音)，放到字底做收音才读后鼻音 ng！' },
    guide: '① 放在音节开头（左边或上边，如 아、오、우）时完全不发音，只为了让元音凑成方块字！② 放在音节最下面做收音（如 방、명동、공항）时，发饱满的中文后鼻音 ng（像「昂」的尾音）。',
    trap: '初学者常问「아 里的 ㅇ 怎么念？」——不用念！直接念后面的 ㅏ(a) 就行。只有它在最底下时才念 ng！',
    mnemonic: '圆圆的 0 = 在开头是「零」发音；落到最底下变成大铜锣响起「嗡 ng」',
    strokes: ['M 50 22 A 28 28 0 1 0 50.1 22 Z'],
    examples: [
      { ko: '안녕', pron: '안녕', rr: 'an-nyeong', zh: '你好（前 ㅇ 无声，后 ㅇ 读 ng！）' },
      { ko: '공항', pron: '공항', rr: 'gong-hang', zh: '机场' },
      { ko: '방', pron: '방', rr: 'bang', zh: '房间' }
    ]
  },
  {
    id: 'c-j',
    char: 'ㅈ',
    syllable: '자',
    group: 'basic-consonants',
    type: 'consonant',
    name: '지읒',
    rr: 'j / ch',
    ipa: '[tɕ ~ dʑ]',
    crutch: '词首轻气低音 ch~j / 词中浊化 j',
    pitch: 'low',
    airflow: 2,
    mouth: { shape: 'palatal', lips: '自然微展，绝不撅嘴卷舌！', tongue: '舌面前部贴硬腭前部柔和松开', hint: '注意！不像中文「知」那么卷舌，舌尖放平抵下齿，靠舌面轻柔发音' },
    guide: '舌尖自然放松在下门牙后面，用舌面前部轻贴硬腭再柔和松开。遵循松音规律：词首（자、저、죄송합니다）带轻微气流且起音较低，词中元音间（아저씨、화장실）浊化为柔和的 [dʑ]。',
    trap: '不要卷舌成中文的「渣 (zha)」，也不要用舌尖硬挤成「滋 (zi)」；舌面放平发介于 j 和轻 ch 之间的柔音。',
    mnemonic: '在 ㅅ 上加一顶帽子，挡一下再放开变成 ㅈ',
    strokes: ['M 24 26 L 76 26', 'M 52 26 Q 48 56 22 78', 'M 49 48 Q 62 66 78 78'],
    examples: [
      { ko: '주세요', pron: '주세요', rr: 'ju-se-yo', zh: '请给我……（点单必背！）' },
      { ko: '지하철', pron: '지하철', rr: 'ji-ha-cheol', zh: '地铁' },
      { ko: '소주', pron: '소주', rr: 'so-ju', zh: '烧酒（词中 ㅈ 浊化）' }
    ]
  },
  {
    id: 'c-ch',
    char: 'ㅊ',
    syllable: '차',
    group: 'basic-consonants',
    type: 'consonant',
    name: '치읓',
    rr: 'ch',
    ipa: '[tɕʰ]',
    crutch: '强气流高音 q/ch（纸巾会吹动！）',
    pitch: 'high',
    airflow: 3,
    mouth: { shape: 'palatal', lips: '微展不卷舌', tongue: '舌面前部贴硬腭后猛送强气流', hint: 'ㅈ 的强送气兄弟！头顶多一个小点 = 头上喷出强气流 + 高音调' },
    guide: '发音部位和 ㅈ 完全相同（舌面贴硬腭、不卷舌），但送出一股明显强劲的气流，并且起音音调较高。把纸巾放在嘴前，发 차 时纸巾会明显飘起来！',
    trap: '同样不要卷舌成中文「叉 (cha)」，保持平舌送强气，更贴近「七 (q)」的舌位但更干脆。',
    mnemonic: 'ㅈ 头顶冒出一股小气柱 → 强送气 ㅊ（차 就是茶/车！）',
    strokes: ['M 50 14 L 50 26', 'M 24 32 L 76 32', 'M 52 32 Q 48 58 22 80', 'M 49 52 Q 62 68 78 80'],
    examples: [
      { ko: '차', pron: '차', rr: 'cha', zh: '茶 / 车' },
      { ko: '치킨', pron: '치킨', rr: 'chi-kin', zh: '炸鸡' },
      { ko: '천천히', pron: '천천히', rr: 'cheon-cheon-hi', zh: '慢慢地' }
    ]
  },
  {
    id: 'c-k',
    char: 'ㅋ',
    syllable: '카',
    group: 'basic-consonants',
    type: 'consonant',
    name: '키읔',
    rr: 'k',
    ipa: '[kʰ]',
    crutch: '强气流高音 k（像中文「卡」）',
    pitch: 'high',
    airflow: 3,
    mouth: { shape: 'velar', lips: '自然放松', tongue: '舌根紧贴软腭后猛烈送气冲开', hint: 'ㄱ 多加一横 = 强送气 + 高音调！韩语笑声 ㅋㅋㅋ 就是它' },
    guide: '和 ㄱ 一样是舌根音，但送出非常强劲的爆破气流，且首尔起音音调明显高于 ㄱ。和中文「卡 (ka)」的声母 k 非常接近！',
    trap: '记住和 ㄱ 的最大区别：ㅋ 气流极强、音调偏高；ㄱ 气流柔和、音调偏低。',
    mnemonic: 'ㄱ 中间加一横像张嘴大笑「ㅋㅋㅋ (哈哈哈)」，读音就是强气 k',
    strokes: ['M 24 24 L 76 24 L 76 76', 'M 26 50 L 74 50'],
    examples: [
      { ko: '커피', pron: '커피', rr: 'keo-pi', zh: '咖啡' },
      { ko: '카드', pron: '카드', rr: 'ka-deu', zh: '刷卡 / 卡片' },
      { ko: '케이크', pron: '케이크', rr: 'ke-i-keu', zh: '蛋糕' }
    ]
  },
  {
    id: 'c-t',
    char: 'ㅌ',
    syllable: '타',
    group: 'basic-consonants',
    type: 'consonant',
    name: '티읕',
    rr: 't',
    ipa: '[tʰ]',
    crutch: '强气流高音 t（像中文「他」）',
    pitch: 'high',
    airflow: 3,
    mouth: { shape: 'alveolar', lips: '自然微开', tongue: '舌尖紧顶上牙龈后猛送强气流', hint: 'ㄷ 中间多一横 = 强送气 + 高音调，像中文「他 (ta)」' },
    guide: '舌尖顶住上牙龈，积聚气流后猛烈送气冲开，起音音调较高。和中文声母 t 非常接近，干净有力！',
    trap: '发 타 时纸巾一定要大幅吹动；如果纸巾没动就变成紧音 따 了。',
    mnemonic: 'ㄷ 肚子多一横变大写 E 的模样，加气升级成强送气 ㅌ',
    strokes: ['M 26 24 L 76 24', 'M 26 50 L 70 50', 'M 26 24 L 26 76 L 76 76'],
    examples: [
      { ko: '택시', pron: '택씨', rr: 'taek-ssi', zh: '出租车' },
      { ko: '티머니', pron: '티머니', rr: 'ti-meo-ni', zh: 'T-money 交通卡' },
      { ko: '테이크아웃', pron: '테이크아욷', rr: 'te-i-keu-a-ut', zh: '外带 / 打包' }
    ]
  },
  {
    id: 'c-p',
    char: 'ㅍ',
    syllable: '파',
    group: 'basic-consonants',
    type: 'consonant',
    name: '피읖',
    rr: 'p',
    ipa: '[pʰ]',
    crutch: '强气流高音 p（像中文「怕」）',
    pitch: 'high',
    airflow: 3,
    mouth: { shape: 'bilabial', lips: '双唇紧闭后猛烈喷气冲开', tongue: '自然平放', hint: 'ㅂ 的强送气兄弟，起音高、喷气强！注意韩语没有 f 音，英语 f 常用 ㅍ 代替（커피 coffee）' },
    guide: '双唇紧闭后用力向外送出一股强气流，起音音调较高，和中文「怕 (pa)」的声母 p 一致。小彩蛋：韩语里没有唇齿音 f，所以外来词里的 f 全都读成 ㅍ（比如 coffee → 커피, Wi-Fi → 와이파이）。',
    trap: '千万别把 커피 读成中文「科菲 (f)」，双唇合拢发清晰的 p 才地道！',
    mnemonic: '形状像罗马数字 Ⅱ 或小门框 (Parthenon) → p',
    strokes: ['M 22 24 L 78 24', 'M 38 24 L 38 76', 'M 62 24 L 62 76', 'M 22 76 L 78 76'],
    examples: [
      { ko: '포장', pron: '포장', rr: 'po-jang', zh: '打包带走' },
      { ko: '파스타', pron: '파스타', rr: 'pa-seu-ta', zh: '意面' },
      { ko: '편의점', pron: '펴니점', rr: 'pyeo-ni-jeom', zh: '便利店' }
    ]
  },
  {
    id: 'c-h',
    char: 'ㅎ',
    syllable: '하',
    group: 'basic-consonants',
    type: 'consonant',
    name: '히읗',
    rr: 'h',
    ipa: '[h]',
    crutch: '轻柔呵气 h（像英语 hi，别刮喉咙）',
    pitch: 'high',
    airflow: 3,
    mouth: { shape: 'throat', lips: '自然张开', tongue: '舌头完全放松不摩擦软腭', hint: '像冬天哈气暖手一样轻柔，不要像中文「喝」那样刮擦喉咙！' },
    guide: '口腔完全放松，从声门轻柔地哈出一口气，类似英语 "hello / hi" 里的 h。注意：当 ㅎ 夹在两个元音之间时（如 좋아요、괜찮아요），常常会自然弱化甚至不发音！',
    trap: '中文「喝 (he)」喉咙摩擦很重；韩语 ㅎ 非常轻盈透气。记住「좋아요」直接读 [조아요] 就超自然！',
    mnemonic: '圆圆脑袋 ㅇ 戴上一顶小礼帽 (Hat) → h',
    strokes: ['M 50 14 L 50 26', 'M 22 34 L 78 34', 'M 50 44 A 20 20 0 1 0 50.1 44 Z'],
    examples: [
      { ko: '한국', pron: '한국', rr: 'han-guk', zh: '韩国' },
      { ko: '하나', pron: '하나', rr: 'ha-na', zh: '一个（点单常用）' },
      { ko: '호텔', pron: '호텔', rr: 'ho-tel', zh: '酒店' }
    ]
  },

  /* ===================== 4. 双辅音 / 紧音 (5) ===================== */
  {
    id: 'c-kk',
    char: 'ㄲ',
    syllable: '까',
    group: 'tense-consonants',
    type: 'consonant',
    name: '쌍기역',
    rr: 'kk',
    ipa: '[k͈]',
    crutch: '憋气干脆高音 g（纸巾不动！）',
    pitch: 'high',
    airflow: 0,
    mouth: { shape: 'velar', lips: '自然微开', tongue: '舌根紧抵软腭，喉咙短暂绷紧后干脆弹出，零送气', hint: '纸巾测试：嘴前纸巾一动不动！声音比 가 更脆、更高、更用力' },
    guide: '舌根用力顶住软腭，声门先短暂憋紧积力，再干脆利落地弹出，绝不带多余气流，同时起音音调较高。其实听感比松音 ㄱ 更接近中文完全不送气的「嘎」，只是喉头更紧、音调更亮！',
    trap: '千万别加气流！一吐气就变成 ㅋ 或 ㄱ 了。试着连读「가(柔低) → 카(喷气高) → 까(憋气脆高)」。',
    mnemonic: '两个 ㄱ 挤在一起肌肉绷紧 → 紧音 ㄲ',
    strokes: ['M 16 26 L 46 26 L 46 76', 'M 54 26 L 84 26 L 84 76'],
    examples: [
      { ko: '꼬치', pron: '꼬치', rr: 'kko-chi', zh: '烤串（街头小吃高频词）' },
      { ko: '깎아 주세요', pron: '까까 주세요', rr: 'kka-kka ju-se-yo', zh: '请便宜一点吧' },
      { ko: '꿀', pron: '꿀', rr: 'kkul', zh: '蜂蜜' }
    ]
  },
  {
    id: 'c-tt',
    char: 'ㄸ',
    syllable: '따',
    group: 'tense-consonants',
    type: 'consonant',
    name: '쌍디귿',
    rr: 'tt',
    ipa: '[t͈]',
    crutch: '憋气干脆高音 d（纸巾不动！）',
    pitch: 'high',
    airflow: 0,
    mouth: { shape: 'alveolar', lips: '微开', tongue: '舌尖紧抵上牙龈，喉部收紧干脆弹开，零送气', hint: '「따뜻한 热的」「떡볶이 炒年糕」都是它！不喷气、高音脆' },
    guide: '舌尖用力贴住上牙龈，憋住气流让声带短促绷紧，瞬间弹开无送气，音调明亮偏高。点热咖啡时说的「따뜻한 걸로 주세요 (请给我热的)」开头就是它！',
    trap: '对比「달(月亮-低柔) / 탈(面具-喷气高) / 딸(女儿-憋气脆高)」，三音对比练习立竿见影！',
    mnemonic: '两个 ㄷ 紧紧并排用力 → 紧音 ㄸ',
    strokes: ['M 16 24 L 46 24', 'M 16 24 L 16 76 L 46 76', 'M 54 24 L 84 24', 'M 54 24 L 54 76 L 84 76'],
    examples: [
      { ko: '떡볶이', pron: '떡뽀끼', rr: 'tteok-ppo-kki', zh: '辣炒年糕' },
      { ko: '따뜻한', pron: '따뜨탄', rr: 'tta-tteu-tan', zh: '温暖的 / 热的' },
      { ko: '딸기', pron: '딸기', rr: 'ttal-gi', zh: '草莓' }
    ]
  },
  {
    id: 'c-pp',
    char: 'ㅃ',
    syllable: '빠',
    group: 'tense-consonants',
    type: 'consonant',
    name: '쌍비읍',
    rr: 'pp',
    ipa: '[p͈]',
    crutch: '憋气干脆高音 b（纸巾不动！）',
    pitch: 'high',
    airflow: 0,
    mouth: { shape: 'bilabial', lips: '双唇用力抿紧后脆弹张开，零喷气', tongue: '自然平放', hint: '韩剧最熟的「오빠 (欧巴)」「빵 (面包)」「빨리 (快点)」全都是 ㅃ！' },
    guide: '上下嘴唇紧紧抿住蓄力，绝不向外吐气，干脆利落地弹开发声，起音音调偏高。想想韩剧里清脆的那声「오빠!」，里面那个干脆有力不漏气的 b 就是 ㅃ！',
    trap: '发 빵(面包) 时千万别喷气变成 팡，嘴唇要紧而脆。',
    mnemonic: '两个 ㅂ 紧贴发力，오빠 欧巴天天叫！',
    strokes: [
      'M 16 22 L 16 78', 'M 44 22 L 44 78', 'M 16 50 L 44 50', 'M 16 76 L 44 76',
      'M 56 22 L 56 78', 'M 84 22 L 84 78', 'M 56 50 L 84 50', 'M 56 76 L 84 76'
    ],
    examples: [
      { ko: '빵', pron: '빵', rr: 'ppang', zh: '面包' },
      { ko: '오빠', pron: '오빠', rr: 'o-ppa', zh: '哥哥 / 欧巴' },
      { ko: '예뻐요', pron: '예뻐요', rr: 'ye-ppeo-yo', zh: '好漂亮' }
    ]
  },
  {
    id: 'c-ss',
    char: 'ㅆ',
    syllable: '싸',
    group: 'tense-consonants',
    type: 'consonant',
    name: '쌍시옷',
    rr: 'ss',
    ipa: '[s͈ / ɕ͈]',
    crutch: '干脆清脆 s（比 ㅅ 更紧更亮）',
    pitch: 'high',
    airflow: 1,
    mouth: { shape: 'dental', lips: '唇角拉紧微展', tongue: '舌尖更紧贴齿背，气流集中锐利', hint: '比 ㅅ 更干净有力，没有松弛漏气感；遇 ㅣ 也变紧亮的「西」(아저씨)' },
    guide: '舌尖比发 ㅅ 时更紧贴齿背，声带与喉头微紧，气流集中干脆地挤出（没有 ㅅ 的那种轻柔呵气感），音调更高亮。发 싸요(便宜) 时清晰锐利，遇 ㅣ 如 아저씨(大叔) 读紧亮的「西」。',
    trap: '感受「사요 (买，柔和低音)」vs「싸요 (便宜，清脆高音)」的差别，逛街超实用！',
    mnemonic: '两个 ㅅ 叠出锐利锋芒 → 紧音 ㅆ',
    strokes: ['M 32 22 Q 28 56 12 78', 'M 30 48 Q 38 64 48 78', 'M 70 22 Q 66 56 50 78', 'M 68 48 Q 76 64 88 78'],
    examples: [
      { ko: '싸요', pron: '싸요', rr: 'ssa-yo', zh: '很便宜（对比 사요 买）' },
      { ko: '아저씨', pron: '아저씨', rr: 'a-jeo-ssi', zh: '大叔' },
      { ko: '비싸요', pron: '비싸요', rr: 'bi-ssa-yo', zh: '好贵' }
    ]
  },
  {
    id: 'c-jj',
    char: 'ㅉ',
    syllable: '짜',
    group: 'tense-consonants',
    type: 'consonant',
    name: '쌍지읒',
    rr: 'jj',
    ipa: '[tɕ͈]',
    crutch: '憋气清脆高音 j（不喷气不卷舌）',
    pitch: 'high',
    airflow: 0,
    mouth: { shape: 'palatal', lips: '微展不卷舌', tongue: '舌面紧贴硬腭，喉头紧缩干脆弹出，零送气', hint: '「진짜요? (真的吗?)」「짜장면 (炸酱面)」都是它！' },
    guide: '舌面前部用力紧贴硬腭，喉咙短暂憋紧，零送气干脆弹出，起音音调高。注意舌尖依然放松不卷舌！想想韩剧里惊讶地问「진짜?! (真的假的?!)」那个清脆的 jja！',
    trap: '对比「자다 (睡觉-柔低) / 차다 (冰凉-喷气高) / 짜다 (咸-憋气脆高)」。',
    mnemonic: '两个 ㅈ 紧靠一起憋足力气 → 진짜 真的！',
    strokes: [
      'M 14 26 L 46 26', 'M 32 26 Q 28 56 12 78', 'M 30 48 Q 38 64 48 78',
      'M 54 26 L 86 26', 'M 72 26 Q 68 56 52 78', 'M 70 48 Q 78 64 88 78'
    ],
    examples: [
      { ko: '진짜요?', pron: '진짜요', rr: 'jin-jja-yo', zh: '真的吗？' },
      { ko: '짜요', pron: '짜요', rr: 'jja-yo', zh: '太咸了' },
      { ko: '오른쪽', pron: '오른쪽', rr: 'o-reun-jjok', zh: '右边' }
    ]
  }
];

/* ==========================================================================
 * 易混音专攻对比台 (Confusable Sounds Lab)
 * 专治中国零基础学习者最容易听混、读混的发音难点
 * ========================================================================== */
window.CONFUSABLE_LAB = {
  trinary: [
    {
      id: 'tri-g',
      title: '舌根三兄弟：ㄱ · ㅋ · ㄲ',
      desc: '位置全在舌根，差别只看「气流」和「起音高低」',
      items: [
        { char: 'ㄱ', syl: '가', role: '松音', airflow: '柔弱气流 💨', pitch: '低音调 ↓', note: '柔和放松，词首微气', word: '가방', wordZh: '包' },
        { char: 'ㅋ', syl: '카', role: '送气音', airflow: '强力喷气 💨💨💨', pitch: '高音调 ↑', note: '纸巾大幅吹动', word: '카드', wordZh: '卡' },
        { char: 'ㄲ', syl: '까', role: '紧音', airflow: '憋气无风 🔒', pitch: '高音调 ↑', note: '喉紧干脆，纸巾不动', word: '까치', wordZh: '喜鹊' }
      ]
    },
    {
      id: 'tri-d',
      title: '舌尖三兄弟：ㄷ · ㅌ · ㄸ',
      desc: '听一听「月亮 / 面具 / 女儿」如何靠这三个音秒区分！',
      items: [
        { char: 'ㄷ', syl: '다', role: '松音', airflow: '柔弱气流 💨', pitch: '低音调 ↓', note: '柔和低音', word: '달', wordZh: '月亮' },
        { char: 'ㅌ', syl: '타', role: '送气音', airflow: '强力喷气 💨💨💨', pitch: '高音调 ↑', note: '强喷气流', word: '탈', wordZh: '面具' },
        { char: 'ㄸ', syl: '따', role: '紧音', airflow: '憋气无风 🔒', pitch: '高音调 ↑', note: '喉紧脆响', word: '딸', wordZh: '女儿' }
      ]
    },
    {
      id: 'tri-b',
      title: '双唇三兄弟：ㅂ · ㅍ · ㅃ',
      desc: '感受「松软低音 / 喷气高音 / 抿唇憋气脆高」',
      items: [
        { char: 'ㅂ', syl: '바', role: '松音', airflow: '柔弱气流 💨', pitch: '低音调 ↓', note: '轻柔放松', word: '불', wordZh: '火' },
        { char: 'ㅍ', syl: '파', role: '送气音', airflow: '强力喷气 💨💨💨', pitch: '高音调 ↑', note: '猛喷气流', word: '풀', wordZh: '草' },
        { char: 'ㅃ', syl: '빠', role: '紧音', airflow: '憋气无风 🔒', pitch: '高音调 ↑', note: '紧抿脆弹', word: '뿔', wordZh: '角' }
      ]
    },
    {
      id: 'tri-j',
      title: '舌面三兄弟：ㅈ · ㅊ · ㅉ',
      desc: '吃饭超实用对比：「睡觉 / 冰凉 / 太咸了」！',
      items: [
        { char: 'ㅈ', syl: '자', role: '松音', airflow: '柔弱气流 💨', pitch: '低音调 ↓', note: '平舌低柔', word: '자요', wordZh: '睡觉' },
        { char: 'ㅊ', syl: '차', role: '送气音', airflow: '强力喷气 💨💨💨', pitch: '高音调 ↑', note: '平舌强气', word: '차요', wordZh: '冰凉' },
        { char: 'ㅉ', syl: '짜', role: '紧音', airflow: '憋气无风 🔒', pitch: '高音调 ↑', note: '平舌脆紧', word: '짜요', wordZh: '太咸了' }
      ]
    },
    {
      id: 'tri-s',
      title: '齿音两姐妹：ㅅ · ㅆ',
      desc: '逛街必会区分：「买 (사요)」vs「便宜 (싸요)」',
      items: [
        { char: 'ㅅ', syl: '사', role: '松音', airflow: '柔和微气 💨', pitch: '低音调 ↓', note: '气息柔松', word: '사요', wordZh: '买' },
        { char: 'ㅆ', syl: '싸', role: '紧音', airflow: '集中锐利 ⚡', pitch: '高音调 ↑', note: '紧脆明亮', word: '싸요', wordZh: '便宜' }
      ]
    }
  ],
  vowels: [
    {
      id: 'vp-eo-o',
      title: '头号易混：ㅓ (어) vs ㅗ (오)',
      tip: '千万别用嘴唇读 ㅓ！点咖啡读错会把「커피 咖啡」说成「코피 鼻血」😂',
      left: { char: 'ㅓ', syl: '어', label: '放松纵开 · 不撅嘴', word: '커피', wordZh: '咖啡' },
      right: { char: 'ㅗ', syl: '오', label: '用力嘟成小圆唇', word: '코피', wordZh: '鼻血' }
    },
    {
      id: 'vp-eu-u',
      title: '扁圆对决：ㅡ (으) vs ㅜ (우)',
      tip: 'ㅡ 嘴角向两侧拉平像一条横线；ㅜ 嘴唇向前嘟成吹蜡烛的小圆孔。',
      left: { char: 'ㅡ', syl: '으', label: '嘴角拉平 · 不嘟嘴', word: '크다', wordZh: '大' },
      right: { char: 'ㅜ', syl: '우', label: '向前凸出小圆孔', word: '구두', wordZh: '皮鞋' }
    },
    {
      id: 'vp-ae-e',
      title: '首尔真相：ㅐ (애) vs ㅔ (에)',
      tip: '放心！现代首尔母语者几乎把 ㅐ 和 ㅔ 读成完全一样的 [e]，听不出来不是你的错，靠单词拼写记就行！',
      left: { char: 'ㅐ', syl: '애', label: '现代口语 [e]', word: '개', wordZh: '小狗' },
      right: { char: 'ㅔ', syl: '에', label: '现代口语 [e]', word: '게', wordZh: '螃蟹' }
    },
    {
      id: 'vp-voicing',
      title: '松音变身术：词首 vs 词中',
      tip: '听听同一个字母在词首和词中的真实声音变化！词首微送气低音，夹在元音中间自然浊化成柔和的 g/d/b！',
      left: { char: 'ㄱ·ㄱ', syl: '고기', label: '前轻气 k，后浊化 g', word: '고기', wordZh: '肉' },
      right: { char: 'ㅂ·ㅂ', syl: '바보', label: '前轻气 p，后浊化 b', word: '바보', wordZh: '傻瓜' }
    }
  ]
};
