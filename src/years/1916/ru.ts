import type { HistoryEvent } from '../../data'
import { createRecorder, julianNote, monthOnlyNote } from '../factory'

const record = createRecorder(1916, 'russia')

export const ruSources1916 = {
  ruBrusilov: { name: '英文维基百科 · Brusilov offensive', url: 'https://en.wikipedia.org/wiki/Brusilov_offensive' },
  ruRasputin: { name: '英文维基百科 · Grigori Rasputin', url: 'https://en.wikipedia.org/wiki/Grigori_Rasputin' },
  ruEconomy: { name: '英文维基百科 · Russian Empire during World War I', url: 'https://en.wikipedia.org/wiki/Russian_Empire_during_World_War_I' },
}

export const ruEvents1916: HistoryEvent[] = [
  record('brusilov-offensive', 6, '战役', '布鲁西洛夫攻势重创奥匈', '多点同时突破的新战法打出俄军最辉煌一役。',
    '6月4日（俄历5月22日），[[brusilov|布鲁西洛夫]]指挥西南方面军四个集团军在数百公里宽正面同时发起进攻，放弃单路主攻、以多点渗透撕裂奥匈防线，至9月累计推进百余公里、俘敌逾四十万。胜利虽迫使德国从西线抽调兵力、救了意大利，俄军自身也付出上百万伤亡，且因后勤枯竭和其他方面军配合不力未能转化为战略胜势。',
    'ruBrusilov', julianNote, { day: 4, location: '加利西亚 · 沃伦', actors: ['brusilov'], featured: true }),
  record('rasputin-murder', 12, '政治', '拉斯普京被贵族刺杀', '宫廷神话破灭，沙皇制度的合法性加速流失。',
    '12月30日（俄历12月17日），尤苏波夫亲王、德米特里大公等贵族在彼得格勒设局刺杀“圣徒”拉斯普京，企图清除皇后身边的祸根、挽救君主制。然而暗杀非但没有重建宫廷权威，反而把皇室的腐败与失能彻底暴露于公众，[[nicholasii|尼古拉二世]]仍在前线、皇后依旧拒绝改革，统治集团内部的自我修补失败，距二月革命只剩不到两个月。',
    'ruRasputin', julianNote, { day: 30, location: '彼得格勒', actors: ['nicholasii'] }),
  record('home-front-collapse', 10, '社会', '后方粮荒与交通瘫痪加剧', '军需优先的铁路调度让城市陷入面包短缺。',
    '1916年秋冬，铁路车皮被军运占满，粮食产区的谷物无法运抵城市，彼得格勒、莫斯科接连出现面包排队和价格飞涨，燃料、金属与日用品全面匮乏，工厂因原料中断而停工。征兵抽走农村壮劳力又使播种面积收缩，前线伤亡消息与后方饥困相互激荡，工人罢工和主妇抢购风潮明显增多，社会忍耐已逼近临界点。',
    'ruEconomy', monthOnlyNote, { location: '彼得格勒 · 莫斯科及后方城市' }),
]
