import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'germany')

export const geSources1912 = {
  geElection: { name: '英文维基百科 · 1912 German federal election', url: 'https://en.wikipedia.org/wiki/1912_German_federal_election' },
  geNavy: { name: '英文维基百科 · Naval Laws of the German Empire', url: 'https://en.wikipedia.org/wiki/Naval_Laws' },
  geWarCouncil: { name: '英文维基百科 · German Imperial War Council of 8 December 1912', url: 'https://en.wikipedia.org/wiki/German_Imperial_War_Council_of_8_December_1912' },
}

export const geEvents1912: HistoryEvent[] = [
  record('reichstag-election', 1, '政治', '帝国议会选举，社民党成为最大党', '工人政党得票领先，却被隔绝于执政联盟之外。',
    '1月举行的帝国议会选举第二轮投票于25日结束，社会民主党获得约三分之一普选票、成为议会第一大党，但普鲁士三级选举制与帝国宪法使其无法入阁执政。[[bethmann|贝特曼]]宰相依靠中间与保守派维持政府，选举结果凸显帝国政治体制与工业化社会结构之间的深刻裂痕。',
    'geElection', secondaryNote, { day: 25, location: '柏林', actors: ['bethmann'] }),
  record('naval-law-amendment', 5, '军事', '海军法修正案扩充主力舰队', '对英造舰竞赛继续升级，财政压力加大。',
    '5月间帝国议会通过海军法修正案，进一步提高现役战列舰数量与替换节奏，推进蒂尔皮茨的“风险舰队”计划。法案使英德无畏舰竞赛白热化，英国随即以更高造舰节奏回应并把海军主力向本土集中，两大工业国的军备开支相互攀升，挤压各自的财政与社会改革空间。',
    'geNavy', monthOnlyNote, { location: '柏林' }),
  record('imperial-war-council', 12, '军事', '柏林“战争会议”讨论对俄战备', '军方与皇帝评估预防性战争，动员时间表收紧。',
    '12月8日，[[wilhelmii|威廉二世]]在柏林召集军方首脑举行“战争会议”，讨论巴尔干战争激化背景下对俄国及协约国的军事时间表，陆军将领主张加速扩军、海军则承认尚无力挑战英国制海权。会议虽未形成开战决定，却反映最高层已把预防性战争纳入现实考量，成为1914年七月危机决策氛围的重要前奏。',
    'geWarCouncil', secondaryNote, { day: 8, location: '柏林', actors: ['wilhelmii'] }),
]
