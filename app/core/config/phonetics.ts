type Example = [word: string, ipa: string, meaning: string]

export type Phoneme = {
  symbol: string
  media: string
  tipZh: string
  tipEn: string
  contrast: string
  examples: Example[]
}

type PhonemeGroup = {
  id: 'monophthongs' | 'diphthongs' | 'plosives' | 'fricatives' | 'affricates' | 'sonorants'
  type: 'vowels' | 'consonants'
  items: Phoneme[]
}

// The audio and video files on the TypeWords CDN share the same basenames.
export const phoneticsMediaOrigin = 'https://files.typewords.cc'

const sharedLocalVideos: Partial<Record<string, string>> = {
  p: 'p-b',
  b: 'p-b',
  t: 't-d',
  d: 't-d',
  k: 'k-g',
  g: 'k-g',
  f: 'f-v',
  v: 'f-v',
  'voiceless-th': 'th',
  'voiced-th': 'th',
  s: 's-z',
  z: 's-z',
  sh: 'sh-zh',
  zh: 'sh-zh',
  ch: 'ch-j',
  j: 'ch-j',
  tr: 'tr-dr',
  dr: 'tr-dr',
  ts: 'ts-dz',
  dz: 'ts-dz',
}

export function getLocalPhoneticsVideoFile({ media }: Phoneme) {
  return `${sharedLocalVideos[media] ?? media}.mp4`
}

export const phonemeGroups: PhonemeGroup[] = [
  {
    id: 'monophthongs',
    type: 'vowels',
    items: [
      {
        symbol: 'iː',
        media: 'long-i',
        tipZh: '舌前部抬高，嘴唇略向两侧拉开，保持这个位置发长音。',
        tipEn: 'Raise the front of your tongue and spread your lips slightly. Hold that position.',
        contrast: 'ɪ',
        examples: [
          ['seat', 'siːt', '座位'],
          ['meet', 'miːt', '见面'],
          ['sheep', 'ʃiːp', '绵羊'],
        ],
      },
      {
        symbol: 'ɪ',
        media: 'short-i',
        tipZh: '舌前部比 /iː/ 略低，嘴唇放松，声音短促。',
        tipEn: 'Lower and relax the tongue slightly from /iː/. Keep the sound short.',
        contrast: 'iː',
        examples: [
          ['sit', 'sɪt', '坐'],
          ['ship', 'ʃɪp', '船'],
          ['milk', 'mɪlk', '牛奶'],
        ],
      },
      {
        symbol: 'e',
        media: 'short-e',
        tipZh: '嘴微张，舌前部抬到中间高度，保持口型发一个短音。',
        tipEn: 'Open your mouth slightly and keep the front of the tongue at mid height for a short, steady sound.',
        contrast: 'æ',
        examples: [
          ['bed', 'bed', '床'],
          ['pen', 'pen', '钢笔'],
          ['ten', 'ten', '十'],
        ],
      },
      {
        symbol: 'æ',
        media: 'short-ae',
        tipZh: '放低下巴，舌头靠前，保持嘴巴比发 /e/ 时张得更大。',
        tipEn: 'Drop your jaw and keep your tongue forward. Open wider than you do for /e/.',
        contrast: 'e',
        examples: [
          ['bad', 'bæd', '坏的'],
          ['pan', 'pæn', '平底锅'],
          ['cat', 'kæt', '猫'],
        ],
      },
      {
        symbol: 'ɜː',
        media: 'long-er',
        tipZh: '舌身停在口腔中部，嘴唇自然放松，把声音保持得长而稳定。',
        tipEn: 'Keep your tongue in the middle of your mouth, relax your lips and hold the sound steadily.',
        contrast: 'ə',
        examples: [
          ['bird', 'bɜːd', '鸟'],
          ['turn', 'tɜːn', '转动'],
          ['first', 'fɜːst', '第一'],
        ],
      },
      {
        symbol: 'ə',
        media: 'schwa',
        tipZh: '舌头和下巴都放松，在非重读音节里轻轻带过。',
        tipEn: 'Relax the tongue and jaw. Make this sound brief and light in an unstressed syllable.',
        contrast: 'ɜː',
        examples: [
          ['ago', 'əˈɡəʊ', '以前'],
          ['sofa', 'ˈsəʊfə', '沙发'],
          ['around', 'əˈraʊnd', '周围'],
        ],
      },
      {
        symbol: 'ʌ',
        media: 'short-uh',
        tipZh: '下巴自然下沉，舌身居中偏低，嘴唇保持不圆。',
        tipEn: 'Let your jaw drop naturally, with the tongue low and central and the lips unrounded.',
        contrast: 'æ',
        examples: [
          ['cut', 'kʌt', '切'],
          ['luck', 'lʌk', '运气'],
          ['sun', 'sʌn', '太阳'],
        ],
      },
      {
        symbol: 'uː',
        media: 'long-u',
        tipZh: '抬高舌身并收圆嘴唇，保持这个口型发长音。',
        tipEn: 'Raise the body of the tongue, round your lips and hold the vowel.',
        contrast: 'ʊ',
        examples: [
          ['food', 'fuːd', '食物'],
          ['pool', 'puːl', '水池'],
          ['moon', 'muːn', '月亮'],
        ],
      },
      {
        symbol: 'ʊ',
        media: 'short-u',
        tipZh: '舌位比 /uː/ 略低，嘴唇轻微收圆，发音短而放松。',
        tipEn: 'Use a slightly lower tongue position than in /uː/, with relaxed lip rounding and a shorter sound.',
        contrast: 'uː',
        examples: [
          ['foot', 'fʊt', '脚'],
          ['pull', 'pʊl', '拉'],
          ['book', 'bʊk', '书'],
        ],
      },
      {
        symbol: 'ɔː',
        media: 'long-aw',
        tipZh: '舌后部略抬，嘴唇收圆，保持口型发长音。',
        tipEn: 'Raise the back of your tongue slightly and round your lips. Hold the vowel.',
        contrast: 'ɒ',
        examples: [
          ['law', 'lɔː', '法律'],
          ['fork', 'fɔːk', '叉子'],
          ['walk', 'wɔːk', '走路'],
        ],
      },
      {
        symbol: 'ɒ',
        media: 'short-o',
        tipZh: '下巴放低，舌头靠后，嘴唇略圆，发短音。',
        tipEn: 'Lower your jaw, keep the tongue back and round your lips slightly for a short vowel.',
        contrast: 'ɔː',
        examples: [
          ['hot', 'hɒt', '热的'],
          ['pot', 'pɒt', '锅'],
          ['lot', 'lɒt', '许多'],
        ],
      },
      {
        symbol: 'ɑː',
        media: 'long-a',
        tipZh: '嘴巴张开，舌头低而靠后，嘴唇自然放松，声音拉长。',
        tipEn: 'Open your mouth wide, keep the tongue low and back, and sustain the sound with relaxed lips.',
        contrast: 'ʌ',
        examples: [
          ['heart', 'hɑːt', '心脏'],
          ['start', 'stɑːt', '开始'],
          ['park', 'pɑːk', '公园'],
        ],
      },
    ],
  },
  {
    id: 'diphthongs',
    type: 'vowels',
    items: [
      {
        symbol: 'eɪ',
        media: 'diphthong-ei',
        tipZh: '从 /e/ 起步，舌前部向 /ɪ/ 的位置抬起，下巴随之收拢。',
        tipEn: 'Start at /e/ and raise the front of your tongue towards /ɪ/ as your jaw closes slightly.',
        contrast: 'e',
        examples: [
          ['late', 'leɪt', '迟的'],
          ['rain', 'reɪn', '雨'],
          ['cake', 'keɪk', '蛋糕'],
        ],
      },
      {
        symbol: 'aɪ',
        media: 'diphthong-ai',
        tipZh: '从较开的位置起声，下巴抬起，舌前部向 /ɪ/ 滑动。',
        tipEn: 'Start with an open mouth, then raise your jaw and glide the front of your tongue towards /ɪ/.',
        contrast: 'eɪ',
        examples: [
          ['light', 'laɪt', '光'],
          ['ride', 'raɪd', '骑乘'],
          ['sky', 'skaɪ', '天空'],
        ],
      },
      {
        symbol: 'ɔɪ',
        media: 'diphthong-oi',
        tipZh: '从圆唇、舌头靠后的位置开始，移向靠前的 /ɪ/，同时放松圆唇。',
        tipEn: 'Start with rounded lips and the tongue back. Move towards /ɪ/ and let the lips unround.',
        contrast: 'aɪ',
        examples: [
          ['coin', 'kɔɪn', '硬币'],
          ['noise', 'nɔɪz', '噪音'],
          ['oil', 'ɔɪl', '油'],
        ],
      },
      {
        symbol: 'əʊ',
        media: 'diphthong-oh',
        tipZh: '从舌身居中的位置起声，向 /ʊ/ 滑动，嘴唇逐渐收圆。',
        tipEn: 'Start with the tongue in the middle and glide towards /ʊ/, gradually rounding your lips.',
        contrast: 'ɔː',
        examples: [
          ['coat', 'kəʊt', '外套'],
          ['boat', 'bəʊt', '小船'],
          ['nose', 'nəʊz', '鼻子'],
        ],
      },
      {
        symbol: 'aʊ',
        media: 'diphthong-au',
        tipZh: '先张开嘴，再抬高舌身并收圆嘴唇，朝 /ʊ/ 滑动。',
        tipEn: 'Begin with your mouth open, then raise the tongue and round your lips towards /ʊ/.',
        contrast: 'əʊ',
        examples: [
          ['cow', 'kaʊ', '奶牛'],
          ['loud', 'laʊd', '响亮的'],
          ['town', 'taʊn', '城镇'],
        ],
      },
      {
        symbol: 'ɪə',
        media: 'diphthong-ia',
        tipZh: '从 /ɪ/ 起声，舌头向口腔中部放松，滑向 /ə/。',
        tipEn: 'Start at /ɪ/ and relax the tongue towards the centre of your mouth for /ə/.',
        contrast: 'eə',
        examples: [
          ['near', 'nɪə', '附近'],
          ['fear', 'fɪə', '害怕'],
          ['dear', 'dɪə', '亲爱的'],
        ],
      },
      {
        symbol: 'eə',
        media: 'diphthong-ea',
        tipZh: '先让舌前部停在半开的位置，再放松到 /ə/。',
        tipEn: 'Start with a mid-open front vowel and let the tongue relax towards /ə/.',
        contrast: 'ɪə',
        examples: [
          ['bear', 'beə', '熊'],
          ['hair', 'heə', '头发'],
          ['stairs', 'steəz', '楼梯'],
        ],
      },
      {
        symbol: 'ʊə',
        media: 'diphthong-ua',
        tipZh: '从轻微圆唇的 /ʊ/ 开始，嘴唇放松，舌身滑向 /ə/。',
        tipEn: 'Start from a loosely rounded /ʊ/, then relax your lips and glide towards /ə/.',
        contrast: 'ɔː',
        examples: [
          ['pure', 'pjʊə', '纯净的'],
          ['cure', 'kjʊə', '治愈'],
          ['tour', 'tʊə', '游览'],
        ],
      },
    ],
  },
  {
    id: 'plosives',
    type: 'consonants',
    items: [
      {
        symbol: 'p',
        media: 'p',
        tipZh: '先闭合双唇积气，再突然打开。重读音节开头常能感到一股气。',
        tipEn:
          'Seal your lips and release the air suddenly. At the start of a stressed syllable, you often feel a puff of air.',
        contrast: 'b',
        examples: [
          ['pie', 'paɪ', '馅饼'],
          ['pack', 'pæk', '打包'],
          ['cap', 'kæp', '帽子'],
        ],
      },
      {
        symbol: 'b',
        media: 'b',
        tipZh: '双唇闭合后迅速打开，松开时让声带开始振动。',
        tipEn: 'Close your lips briefly and release them, bringing in your voice around the release.',
        contrast: 'p',
        examples: [
          ['buy', 'baɪ', '买'],
          ['back', 'bæk', '背部'],
          ['cab', 'kæb', '出租车'],
        ],
      },
      {
        symbol: 't',
        media: 't',
        tipZh: '舌尖碰上齿龈挡住气流，随后迅速移开。',
        tipEn: 'Press the tip of your tongue against the ridge behind your upper teeth, then release it quickly.',
        contrast: 'd',
        examples: [
          ['tie', 'taɪ', '领带'],
          ['tin', 'tɪn', '罐头'],
          ['bet', 'bet', '打赌'],
        ],
      },
      {
        symbol: 'd',
        media: 'd',
        tipZh: '和 /t/ 一样用舌尖抵住上齿龈，释放时带上声音。',
        tipEn: 'Use the same tongue position as for /t/ and bring in your voice around the release.',
        contrast: 't',
        examples: [
          ['die', 'daɪ', '死亡'],
          ['den', 'den', '兽穴'],
          ['bed', 'bed', '床'],
        ],
      },
      {
        symbol: 'k',
        media: 'k',
        tipZh: '舌后部贴住软腭，先完全挡住气流，再快速放开。',
        tipEn: 'Seal the airflow by raising the back of your tongue to the soft palate, then release it quickly.',
        contrast: 'ɡ',
        examples: [
          ['coat', 'kəʊt', '外套'],
          ['cold', 'kəʊld', '冷的'],
          ['back', 'bæk', '背部'],
        ],
      },
      {
        symbol: 'ɡ',
        media: 'g',
        tipZh: '舌后部贴住软腭再松开，释放时带上声音。',
        tipEn: 'Touch the back of your tongue to the soft palate and bring in your voice around the release.',
        contrast: 'k',
        examples: [
          ['goat', 'ɡəʊt', '山羊'],
          ['gold', 'ɡəʊld', '黄金'],
          ['bag', 'bæɡ', '包'],
        ],
      },
    ],
  },
  {
    id: 'fricatives',
    type: 'consonants',
    items: [
      {
        symbol: 'f',
        media: 'f',
        tipZh: '上门牙轻碰下唇，让气流持续从缝隙通过。',
        tipEn: 'Rest your upper teeth lightly on your lower lip and send a steady stream of air through the gap.',
        contrast: 'v',
        examples: [
          ['fan', 'fæn', '风扇'],
          ['fine', 'faɪn', '好的'],
          ['safe', 'seɪf', '安全的'],
        ],
      },
      {
        symbol: 'v',
        media: 'v',
        tipZh: '上牙轻碰下唇，在保持摩擦的同时让声带振动。',
        tipEn: 'Rest your upper teeth on your lower lip and use your voice while air moves through the gap.',
        contrast: 'f',
        examples: [
          ['van', 'væn', '面包车'],
          ['vine', 'vaɪn', '藤蔓'],
          ['save', 'seɪv', '保存'],
        ],
      },
      {
        symbol: 'θ',
        media: 'voiceless-th',
        tipZh: '舌尖轻触上门牙边缘或略伸到牙齿之间，持续送气。',
        tipEn: 'Place the tongue tip lightly at the edge of your upper teeth or between them and let the air flow.',
        contrast: 's',
        examples: [
          ['thin', 'θɪn', '薄的'],
          ['thank', 'θæŋk', '感谢'],
          ['teeth', 'tiːθ', '牙齿'],
        ],
      },
      {
        symbol: 'ð',
        media: 'voiced-th',
        tipZh: '舌尖位置和 /θ/ 相同，气流通过时带上声带振动。',
        tipEn: 'Keep the tongue in the same position as for /θ/ and add voicing while the air flows.',
        contrast: 'θ',
        examples: [
          ['then', 'ðen', '然后'],
          ['there', 'ðeə', '那里'],
          ['other', 'ˈʌðə', '其他的'],
        ],
      },
      {
        symbol: 's',
        media: 's',
        tipZh: '舌尖靠近上齿龈，让气流通过舌中央的窄缝。',
        tipEn:
          'Bring the tongue close to the ridge behind the upper teeth and send air through a narrow channel down the middle.',
        contrast: 'z',
        examples: [
          ['sip', 'sɪp', '啜饮'],
          ['seal', 'siːl', '海豹'],
          ['ice', 'aɪs', '冰'],
        ],
      },
      {
        symbol: 'z',
        media: 'z',
        tipZh: '保持 /s/ 的舌位和气流，加上声带振动。',
        tipEn: 'Keep the tongue position and airflow of /s/ and add voicing.',
        contrast: 's',
        examples: [
          ['zip', 'zɪp', '拉链'],
          ['zone', 'zəʊn', '区域'],
          ['eyes', 'aɪz', '眼睛'],
        ],
      },
      {
        symbol: 'ʃ',
        media: 'sh',
        tipZh: '把舌前部抬到上齿龈后方，嘴唇可略收圆，让气流持续通过。',
        tipEn: 'Raise the front of your tongue just behind the ridge, round your lips slightly and let the air flow.',
        contrast: 's',
        examples: [
          ['ship', 'ʃɪp', '船'],
          ['shoe', 'ʃuː', '鞋'],
          ['wash', 'wɒʃ', '洗'],
        ],
      },
      {
        symbol: 'ʒ',
        media: 'zh',
        tipZh: '舌位与 /ʃ/ 相同，发摩擦音时让声带振动。',
        tipEn: 'Use the tongue position of /ʃ/ and add voicing during the friction.',
        contrast: 'ʃ',
        examples: [
          ['vision', 'ˈvɪʒən', '视力'],
          ['leisure', 'ˈleʒə', '休闲'],
          ['beige', 'beɪʒ', '米色'],
        ],
      },
      {
        symbol: 'h',
        media: 'h',
        tipZh: '从喉部轻轻呼气，嘴巴提前摆成后一个元音的口型。',
        tipEn: 'Breathe out gently through the throat and shape your mouth for the vowel that follows.',
        contrast: 'f',
        examples: [
          ['heat', 'hiːt', '热'],
          ['hill', 'hɪl', '小山'],
          ['hello', 'həˈləʊ', '你好'],
        ],
      },
      {
        symbol: 'r',
        media: 'r',
        tipZh: '把舌尖略抬或把舌身拱起，舌尖悬空，接着滑进后面的元音。',
        tipEn:
          'Lift the tongue tip slightly or bunch the tongue, keeping the tip off the roof of the mouth as you move into the vowel.',
        contrast: 'l',
        examples: [
          ['right', 'raɪt', '右边'],
          ['rice', 'raɪs', '米饭'],
          ['road', 'rəʊd', '道路'],
        ],
      },
    ],
  },
  {
    id: 'affricates',
    type: 'consonants',
    items: [
      {
        symbol: 'tʃ',
        media: 'ch',
        tipZh: '舌前部先短暂挡住气流，随后紧接着放出 /ʃ/ 的摩擦声。',
        tipEn: 'Block the airflow briefly with the front of your tongue, then release directly into /ʃ/ friction.',
        contrast: 'ʃ',
        examples: [
          ['chip', 'tʃɪp', '薯片'],
          ['cheap', 'tʃiːp', '便宜的'],
          ['catch', 'kætʃ', '抓住'],
        ],
      },
      {
        symbol: 'dʒ',
        media: 'j',
        tipZh: '先在上齿龈后方短暂闭塞，松开时接上有声的 /ʒ/。',
        tipEn: 'Make a brief closure behind the ridge, then release into voiced /ʒ/ friction.',
        contrast: 'tʃ',
        examples: [
          ['jeep', 'dʒiːp', '吉普车'],
          ['jam', 'dʒæm', '果酱'],
          ['age', 'eɪdʒ', '年龄'],
        ],
      },
      {
        symbol: 'tr',
        media: 'tr',
        tipZh: '从短促的 /t/ 迅速过渡到 /r/，两个音之间保持连贯。',
        tipEn: 'Move directly from a short /t/ into /r/, keeping them together.',
        contrast: 'dr',
        examples: [
          ['train', 'treɪn', '火车'],
          ['trip', 'trɪp', '旅行'],
          ['true', 'truː', '真实的'],
        ],
      },
      {
        symbol: 'dr',
        media: 'dr',
        tipZh: '舌尖释放 /d/ 后立刻改成 /r/ 的舌位，保持声音连贯。',
        tipEn: 'Release /d/ straight into the tongue position for /r/, keeping the transition smooth.',
        contrast: 'tr',
        examples: [
          ['drain', 'dreɪn', '排水'],
          ['drip', 'drɪp', '滴落'],
          ['drive', 'draɪv', '驾驶'],
        ],
      },
      {
        symbol: 'ts',
        media: 'ts',
        tipZh: '发完 /t/，沿着舌中央的窄缝直接放出 /s/。',
        tipEn: 'Release the closure for /t/ directly into the narrow air channel for /s/.',
        contrast: 'dz',
        examples: [
          ['cats', 'kæts', '猫（复数）'],
          ['hats', 'hæts', '帽子（复数）'],
          ['lights', 'laɪts', '灯（复数）'],
        ],
      },
      {
        symbol: 'dz',
        media: 'dz',
        tipZh: '发完 /d/ 直接接上带振动的 /z/。',
        tipEn: 'Release /d/ straight into a voiced /z/.',
        contrast: 'ts',
        examples: [
          ['beds', 'bedz', '床（复数）'],
          ['hands', 'hændz', '手（复数）'],
          ['roads', 'rəʊdz', '道路（复数）'],
        ],
      },
    ],
  },
  {
    id: 'sonorants',
    type: 'consonants',
    items: [
      {
        symbol: 'm',
        media: 'm',
        tipZh: '双唇闭合，声带振动，气流从鼻腔出去。',
        tipEn: 'Close your lips and use your voice, letting the air escape through your nose.',
        contrast: 'n',
        examples: [
          ['map', 'mæp', '地图'],
          ['me', 'miː', '我'],
          ['seem', 'siːm', '似乎'],
        ],
      },
      {
        symbol: 'n',
        media: 'n',
        tipZh: '舌尖抵住上齿龈，让有声气流从鼻腔出去。',
        tipEn:
          'Rest the tip of your tongue against the ridge behind your upper teeth and let voiced air pass through your nose.',
        contrast: 'ŋ',
        examples: [
          ['net', 'net', '网'],
          ['no', 'nəʊ', '不'],
          ['sin', 'sɪn', '罪'],
        ],
      },
      {
        symbol: 'ŋ',
        media: 'ng',
        tipZh: '用舌后部贴住软腭，气流走鼻腔。练习 sing 时在鼻音处收住。',
        tipEn:
          'Raise the back of your tongue to the soft palate and let air out through your nose. In sing, finish on the nasal sound.',
        contrast: 'n',
        examples: [
          ['sing', 'sɪŋ', '唱歌'],
          ['ring', 'rɪŋ', '戒指'],
          ['long', 'lɒŋ', '长的'],
        ],
      },
      {
        symbol: 'l',
        media: 'l',
        tipZh: '舌尖抵住上齿龈，让气流从舌头一侧或两侧流出。',
        tipEn: 'Touch the ridge with the tongue tip and let the air flow around one or both sides of the tongue.',
        contrast: 'r',
        examples: [
          ['light', 'laɪt', '光'],
          ['lice', 'laɪs', '虱子'],
          ['leaf', 'liːf', '叶子'],
        ],
      },
      {
        symbol: 'w',
        media: 'w',
        tipZh: '先收圆双唇，再迅速打开并滑入后面的元音。',
        tipEn: 'Round your lips, then quickly open them as you glide into the following vowel.',
        contrast: 'v',
        examples: [
          ['west', 'west', '西方'],
          ['wet', 'wet', '湿的'],
          ['win', 'wɪn', '赢'],
        ],
      },
      {
        symbol: 'j',
        media: 'y',
        tipZh: '舌前部靠近硬腭，像从 /iː/ 的位置迅速滑到后面的元音。',
        tipEn:
          'Raise the front of the tongue towards the hard palate, then glide quickly from that /iː/-like position into the next vowel.',
        contrast: 'dʒ',
        examples: [
          ['yes', 'jes', '是的'],
          ['yet', 'jet', '尚未'],
          ['young', 'jʌŋ', '年轻的'],
        ],
      },
    ],
  },
]
