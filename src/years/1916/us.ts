import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1916, 'usa')

export const usSources1916 = {
  usSussex: { name: '英文维基百科 · Sussex pledge', url: 'https://en.wikipedia.org/wiki/Sussex_pledge' },
  usDefense: { name: '英文维基百科 · National Defense Act of 1916', url: 'https://en.wikipedia.org/wiki/National_Defense_Act_of_1916' },
  usElection: { name: '英文维基百科 · 1916 United States presidential election', url: 'https://en.wikipedia.org/wiki/1916_United_States_presidential_election' },
}

export const usEvents1916: HistoryEvent[] = [
  record('sussex-incident-pledge', 3, '外交', '苏塞克斯号事件逼德国承诺潜艇规则', '威尔逊以断交为威胁约束无差别潜艇战。',
    '3月24日，法国海峡客轮“苏塞克斯”号在英吉利海峡被德国潜艇鱼雷击中、多名乘客伤亡，其中含美国人。[[wilson|威尔逊]]政府威胁与德国断交，柏林被迫于5月作出“苏塞克斯承诺”，保证潜艇在袭击客船前先行上浮、检查并救助船员旅客。承诺暂时缓和了美德关系，却束缚了德国潜艇战的效能，为1917年军方强行恢复无限制潜艇战、美国以此为借口参战埋下因果。',
    'usSussex', secondaryNote, { day: 24, location: '英吉利海峡 · 华盛顿', actors: ['wilson'] }),
  record('national-defense-act', 6, '军事', '国防法启动扩军与联邦后备体系', '中立国策下开始系统性备战。',
    '6月3日国会通过《国防法》，把和平时期正规军规模在五年内扩充至约22万人，整合各州国民警卫队并建立预备役军官训练团（ROTC），同时扩大联邦对军工和战略物资的协调权。这是美国在仍保持中立时推出的最大规模备战立法，配合次年的《选征兵役法》，为参战时的大规模动员搭好了制度框架。',
    'usDefense', secondaryNote, { day: 3, location: '华盛顿' }),
  record('wilson-reelected', 11, '政治', '威尔逊以“远离战争”口号连任', '险胜背后是摇摆不定的中立民意。',
    '11月7日总统大选，民主党[[wilson|威尔逊]]以“他使我们远离战争”为主要诉求，击败强调备战和对德强硬的共和党候选人休斯，在加利福尼亚以微弱选举人票险胜。连任结果反映选民对和平的强烈偏好，但仅仅五个月后，无限制潜艇战恢复和齐默尔曼电报就把美国推入战争，竞选中的和平承诺迅速被战略现实改写。',
    'usElection', secondaryNote, { day: 7, location: '美国', actors: ['wilson'] }),
]
