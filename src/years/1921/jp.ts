import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'japan')

export const jpSources1921 = {
  jpHaraDeath: { name: '日文维基百科 · 原敬暗殺事件', url: 'https://ja.wikipedia.org/wiki/%E5%8E%9F%E6%95%AC%E6%9A%97%E6%AE%BA%E4%BA%8B%E4%BB%B6' },
  jpTakahashi: { name: '日文维基百科 · 高橋是清', url: 'https://ja.wikipedia.org/wiki/%E9%AB%98%E6%A9%8B%E6%98%AF%E6%B8%85' },
  jpWashington: { name: '日文维基百科 · ワシントン会議', url: 'https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E4%BC%9A%E8%AD%B0' },
}

export const jpEvents1921: HistoryEvent[] = [
  record('hara-assassinated-tokyo-station', 11, '政治', '原敬东京站遇刺，平民宰相时代落幕', '右翼青年的匕首终结了日本首个真正政党内阁的灵魂。',
    '11月4日，[[hara|原敬]]在东京车站准备搭乘列车出席关西政友会活动时，被右翼团体成员、铁路青年工人中冈艮一短刀刺中胸口当场身亡，成为日本第一位在任内被刺杀的首相。刺客不满原敬的政党政治、西伯利亚干涉拖延和对美协调外交。原敬之死使政友会失去最老练的操盘手，[[takahashi|高桥是清]]以大藏大臣接任首相，政党内阁虽形式上延续，但藩阀、枢密院与军部的制约重新走强，大正民主的上升曲线就此见顶。',
    'jpHaraDeath', secondaryNote, { day: 4, location: '东京车站', actors: ['hara', 'takahashi'], featured: true }),
  record('washington-naval-treaty', 11, '外交', '华盛顿会议接受主力舰5:5:3比例', '海军扩张刹车换来日英同盟的废止与大国协调。',
    '11月12日华盛顿会议开幕，在美国压力下，日本最终接受美、英、日主力舰吨位5:5:3的比例限制，并签署《四国条约》以体面方式废止1902年以来的英日同盟，会议还促成日本在会外与中国签约、承诺归还山东权益并从胶州湾撤军。日本海军内部“条约派”与“舰队派”由此结怨，国内民族主义舆论把妥协斥为外交屈辱，日美在太平洋的军备竞赛只是被暂时冻结而非真正化解。',
    'jpWashington', secondaryNote, { day: 12, location: '华盛顿' }),
  record('chronic-depression-bank-mergers', 6, '经济', '慢性萧条深化，银行兼并与农村困顿加剧', '战后恐慌的余波催生金融集中化与地方银行退场。',
    '1921年日本经济仍未走出战后恐慌：出口疲软、物价低迷，缫丝和纺织企业开工不足，地方银行因不良贷款接连停业，政府推动银行合并以强化抗风险能力，金融资源向三井、三菱等财阀系大银行集中。农村蚕茧价格下跌、北海道和东北农家负债沉重，“农村贫困”成为此后十年反复出现的社会议题，也为军部少壮军官鼓吹“昭和维新”、攻击政党财阀政治提供了持续的情绪燃料。',
    'jpTakahashi', monthOnlyNote, { location: '东京 · 东北 · 北海道农村' }),
]
