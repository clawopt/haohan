import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'russia')

export const ruSources1913 = {
  ruTercentenary: { name: '英文维基百科 · Romanov Tercentenary', url: 'https://en.wikipedia.org/wiki/Romanov_Tercentenary' },
  ruEconomy: { name: '英文维基百科 · Economy of the Russian Empire', url: 'https://en.wikipedia.org/wiki/Economy_of_the_Russian_Empire' },
  ruPravda: { name: '英文维基百科 · Pravda', url: 'https://en.wikipedia.org/wiki/Pravda' },
  ruBalkan: { name: '英文维基百科 · Second Balkan War', url: 'https://en.wikipedia.org/wiki/Second_Balkan_War' },
}

export const ruEvents1913: HistoryEvent[] = [
  record('romanov-tercentenary', 2, '政治', '罗曼诺夫王朝三百周年庆典', '皇室以盛大巡幸强化忠君，却难掩社会裂痕。',
    '2月起，[[nicholasii|尼古拉二世]]皇室以圣彼得堡庆典和沿伏尔加河、赴古都莫斯科的巡幸纪念罗曼诺夫王朝建国三百周年，官方大肆宣传君权神授与王朝正统。盛大仪式暂时凝聚了保皇情绪，但勒拿惨案后的工人罢工、杜马反对派与农村贫困并未消弭，庆典的浮华与社会现实形成强烈反差。',
    'ruTercentenary', secondaryNote, { day: 21, location: '圣彼得堡 · 莫斯科', actors: ['nicholasii'] }),
  record('prewar-economic-peak', 6, '经济', '战前工业增长达到历史峰值', '铁路与重工业高速扩张，结构性矛盾并存。',
    '1913年成为沙俄经济的战前高点：生铁、钢、煤炭与石油产量大幅增长，西伯利亚铁路网延伸、外国资本大量流入，农业仍是国民经济主体。但工业集中于少数城市与西欧资本控制之下，农村人口过剩、技术落后，繁荣并未转化为社会稳定，战争一旦爆发即暴露出脆弱的财政与后勤。',
    'ruEconomy', monthOnlyNote, { location: '俄罗斯帝国' }),
  record('worker-press-movement', 7, '社会', '《真理报》与罢工运动持续壮大', '布尔什维克利用合法报刊联络工人群众。',
    '继1912年创刊后，布尔什维克机关报《真理报》在1913年屡遭查禁又改名续刊，成为联系工厂基层、宣传主张的合法阵地；与此同时，勒拿惨案后全国罢工人数显著回升，彼得堡、巴库等地工人以经济诉求掩护政治抗议，革命组织在群众中重新扎根，为1917年的爆发积蓄力量。',
    'ruPravda', monthOnlyNote, { location: '彼得堡 · 巴库' }),
  record('balkan-diplomacy', 7, '外交', '俄国在第二次巴尔干战争中力挺塞尔维亚', '以泛斯拉夫名义扩张影响，与奥匈对立加深。',
    '第二次巴尔干战争期间，俄国通过伦敦大使会议支持塞尔维亚与希腊、压制保加利亚，并推动列强承认独立的阿尔巴尼亚以阻断塞尔维亚出海口、同时缓和奥匈动武。圣彼得堡以泛斯拉夫保护者自居巩固在巴尔干的影响力，但俄奥围绕塞尔维亚的结构性对抗进一步固化，成为次年七月危机的重要前因。',
    'ruBalkan', monthOnlyNote, { location: '圣彼得堡 · 伦敦' }),
]
