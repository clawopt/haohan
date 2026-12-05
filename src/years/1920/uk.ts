import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1920, 'britain')

export const ukSources1920 = {
  ukIreland: { name: '英文维基百科 · Irish War of Independence', url: 'https://en.wikipedia.org/wiki/Irish_War_of_Independence' },
  ukPalestine: { name: '英文维基百科 · Mandatory Palestine', url: 'https://en.wikipedia.org/wiki/Mandatory_Palestine' },
  ukCoal: { name: "英文维基百科 · 1920 United Kingdom miners' strike", url: "https://en.wikipedia.org/wiki/1920_United_Kingdom_miners%27_strike" },
}

export const ukEvents1920: HistoryEvent[] = [
  record('palestine-civil-administration', 7, '外交', '巴勒斯坦文官政府成立，英国开启委任统治', '贝尔福宣言的承诺与阿拉伯民族主义迎头相撞。',
    '7月1日，英国以国联委任统治预备身份在巴勒斯坦建立文官政府，犹太裔政治家赫伯特·塞缪尔出任首任高级专员，结束了战时军管。新当局一边按《贝尔福宣言》鼓励犹太移民购置土地、建立犹太民族之家，一边面对占人口九成的阿拉伯基督徒与穆斯林的抗议，同年4月耶路撒冷已发生阿拉伯人袭击犹太社区的纳比·穆萨骚乱。英国试图以“双重承诺”调和两个民族的诉求，结果使巴勒斯坦在此后二十多年间成为帝国最棘手的托管地。',
    'ukPalestine', secondaryNote, { day: 1, location: '巴勒斯坦 · 耶路撒冷' }),
  record('ireland-bloody-sunday', 11, '军事', '爱尔兰独立战争的“血腥星期日”', '黑棕部队的反恐暴行把殖民压迫推向道德破产。',
    '11月21日清晨，爱尔兰共和军在都柏林定点刺杀14名英国情报人员（“开罗帮”）；当天下午，配备黑棕制服的皇家爱尔兰警队辅助部队闯入克罗克公园盖尔式足球赛现场，向看台和平观众开枪，打死14人、打伤数十人，另有共和军在押人员当夜遭处决，史称“血腥星期日”。英国以招募一战退伍兵组成的“黑棕部队”实施报复性治安战，反而把爱尔兰中间派推向新芬党，战争的国际舆论彻底倒向爱尔兰，最终迫使英国在次年谈判承认爱尔兰自由邦。',
    'ukIreland', secondaryNote, { day: 21, location: '爱尔兰都柏林 · 克罗克公园' }),
  record('miners-national-strike', 10, '社会', '煤矿工人全国大罢工，三重同盟险成总罢工', '复员潮与国有化落空点燃煤矿劳资对决。',
    '10月18日，矿工联合会因矿主拒绝国有化、要求降低工资并实行地区差价，发动覆盖南威尔士、约克郡和苏格兰煤田的全国罢工，铁路工会和运输工会组成的“三重同盟”一度威胁协同行动。政府紧急动用《紧急权力法》、调军队护运煤炭并居中调解，11月3日罢工以临时工资协议收场，三重同盟最终没有落地。罢工虽未达成国有化目标，却展示了产业工会的联合威慑力，成为1926年总罢工的一次预演。',
    'ukCoal', secondaryNote, { day: 18, location: '南威尔士 · 约克郡 · 苏格兰煤田' }),
]
