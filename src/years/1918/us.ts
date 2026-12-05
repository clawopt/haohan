import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1918, 'usa')

export const usSources1918 = {
  us14points: { name: '英文维基百科 · Fourteen Points', url: 'https://en.wikipedia.org/wiki/Fourteen_Points' },
  usStmihiel: { name: '英文维基百科 · Battle of Saint-Mihiel', url: 'https://en.wikipedia.org/wiki/Battle_of_Saint-Mihiel' },
  usFlu: { name: '英文维基百科 · 1918 influenza pandemic', url: 'https://en.wikipedia.org/wiki/Spanish_flu' },
}

export const usEvents1918: HistoryEvent[] = [
  record('fourteen-points', 1, '外交', '威尔逊提出“十四点”和平纲领', '以公开外交、民族自决和国联重塑战后世界。',
    '1月8日，[[wilson|威尔逊]]向国会发表演说，提出处理战后世界的十四点原则，内容包括公开外交、公海自由、裁减军备、公正处理殖民地、按民族自决调整欧洲边界，并在最后一点倡议建立普遍性的国际联盟。纲领吸收了进步主义理想和对战争根源的反思，一度成为全球反战与弱小民族的希望旗帜，也使美国站上国际道义制高点；但英法对战败国处置和帝国利益各有盘算，十四点在凡尔赛谈判中被大幅打折。',
    'us14points', secondaryNote, { day: 8, location: '华盛顿 · 国会山', actors: ['wilson'], featured: true }),
  record('saint-mihiel-offensive', 9, '战役', '圣米耶尔战役，美军首次独立主攻', '百万美军成建制投入，宣告新军事强国登场。',
    '9月12日至16日，潘兴指挥美国第一集团军约55万人在法国圣米耶尔突出部发起独立主攻，配合法军和坦克、航空兵力，四天内清除这个僵持四年的德军突出部、俘敌1.5万人。这是美军历史上首次独立组织的大规模攻势，证明跨大西洋投送的百万军队已能独当一面；随后的默兹—阿尔贡攻势持续到停战，美军的参战规模和工业补给成为压垮同盟国的决定性砝码。',
    'usStmihiel', secondaryNote, { day: 12, location: '法国 · 圣米耶尔' }),
  record('spanish-flu-usa', 10, '社会', '西班牙流感重创美国本土与军营', '大流行在停战前后夺去的美国人超过战场阵亡。',
    '1918年秋，H1N1流感第二波致命高峰席卷美国，波士顿、费城等地军营和城市相继爆发，紧急兴建的野战医院人满为患，费城9月的自由公债游行后一周内死亡逾千人，多座城市强制关闭教堂、剧院和学校。全美约67.5万人死于这场大流行、远超五万余战场死亡，战时动员和军营密集居住加速了病毒传播，流感也随美军赴欧扩散到全球，深刻改变了战后的人口与社会结构。',
    'usFlu', monthOnlyNote, { location: '美国本土与海外军营' }),
]
