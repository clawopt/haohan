import type { HistoryEvent } from '../../data'
import { createRecorder, julianNote, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'russia')

export const ruSources1912 = {
  ruLena: { name: '英文维基百科 · Lena River massacre', url: 'https://en.wikipedia.org/wiki/Lena_River_massacre' },
  ruDuma: { name: '英文维基百科 · 1912 Russian legislative election', url: 'https://en.wikipedia.org/wiki/1912_Russian_legislative_election' },
  ruMongol: { name: '英文维基百科 · Russo-Mongolian Agreement', url: 'https://en.wikipedia.org/wiki/Mongolia%E2%80%93Russia_relations' },
}

export const ruEvents1912: HistoryEvent[] = [
  record('lena-massacre', 4, '社会', '勒拿金矿大屠杀', '军队向罢工矿工开枪，革命情绪重新高涨。',
    '4月17日（俄历4月4日），西伯利亚勒拿河畔英资金矿的罢工工人前往纳杰日达据点请愿时遭军队射击，官方承认死伤者达数百人。惨案震动全国，[[stolypin|斯托雷平]]死后政治高压与工人困苦叠加，各地罢工与抗议迅速蔓延，布尔什维克等革命力量借机关重新活跃，成为革命落潮后再起的转折点。',
    'ruLena', julianNote, { day: 17, location: '西伯利亚 · 勒拿金矿' }),
  record('fourth-duma-election', 11, '政治', '第四届国家杜马选举', '政府操弄选举，工人代表仍重返议会。',
    '11月间举行第四届国家杜马选举，[[kokovtsov|科科夫佐夫]]政府借助地主与资本家长期把持的选举法压缩反对派席位，黑帮与温和党仍占多数，但社会民主工党（含布尔什维克与孟什维克）利用合法讲坛重新获得议席。杜马成为批评政府、联络工人运动的公开阵地，至1917年二月革命时发挥关键作用。',
    'ruDuma', monthOnlyNote, { location: '圣彼得堡', actors: ['kokovtsov'] }),
  record('russo-mongol-agreement', 11, '外交', '俄国与外蒙签订《俄蒙协约》', '以外交条约把外蒙变为受保护的缓冲带。',
    '11月3日，俄国驻库伦领事与外蒙当局签订《俄蒙协约》，俄国承诺扶助外蒙“自治”、阻止中国军队入境，同时为俄商取得免税贸易、领事裁判与驻军等特权。条约配合1911年以来对外蒙独立的支持，把外蒙纳入俄国战略缓冲，北京政府拒绝承认并提出交涉，中俄随后就外蒙地位展开长期谈判。',
    'ruMongol', secondaryNote, { day: 3, location: '外蒙古 · 库伦' }),
]
