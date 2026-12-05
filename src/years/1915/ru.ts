import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'russia')

export const ruSources1915 = {
  ruGorlice: { name: '英文维基百科 · Gorlice–Tarnów offensive', url: 'https://en.wikipedia.org/wiki/Gorlice%E2%80%93Tarn%C3%B3w_offensive' },
  ruCommander: { name: '英文维基百科 · Nicholas II (supreme commander)', url: 'https://en.wikipedia.org/wiki/Nicholas_II_of_Russia' },
  ruHardship: { name: '英文维基百科 · Russian Empire during World War I', url: 'https://en.wikipedia.org/wiki/Russian_Empire_during_World_War_I' },
}

export const ruEvents1915: HistoryEvent[] = [
  record('great-retreat', 5, '战役', '戈尔利采突破与俄军大撤退', '德奥联军撕开东线，俄军丢失波兰大片领土。',
    '5月，德奥联军在加利西亚戈尔利采—塔尔努夫方向集中重炮与毒气发动突破，俄军因弹药匮乏、指挥失灵而全线崩溃，随后展开绵延数百公里的“大撤退”，相继放弃加利西亚、华沙与整个波兰突出部，损失以百万计。惨败暴露出俄军火炮、步枪与炮弹的严重短缺，也动摇了朝野对沙皇政府的信心。',
    'ruGorlice', secondaryNote, { day: 2, location: '加利西亚 · 波兰' }),
  record('tsar-takes-command', 9, '政治', '尼古拉二世亲任俄军最高统帅', '皇帝赴前线，朝政落入皇后与拉斯普京之手。',
    '9月，[[nicholasii|尼古拉二世]]不顾大臣劝阻，亲赴莫吉廖夫大本营出任俄军最高统帅，把前线指挥与皇权绑在一起。彼得格勒的朝政由此交给皇后亚历山德拉，而她宠信的“圣徒”拉斯普京得以干预大臣任免，政府在一年多内频繁更迭，宫廷丑闻与前线失利相互叠加，极大损害了君主制的威信。',
    'ruCommander', secondaryNote, { day: 5, location: '莫吉廖夫大本营', actors: ['nicholasii'] }),
  record('wartime-refugee-hardship', 8, '社会', '难民潮与战时物资匮乏蔓延', '大撤退带来百万难民，城市供应日趋紧张。',
    '伴随东线大撤退，数百万难民从波兰、波罗的海与白俄罗斯腹地东逃，沿途疫病与饥荒蔓延；后方城市则因铁路优先军运而出现粮食、燃料和日用品短缺，反德情绪高涨（甚至把彼得堡的德国地名改俄语化）。社会苦难与官僚腐败、宫廷干政交织，为1917年二月革命积聚了广泛的不满。',
    'ruHardship', monthOnlyNote, { location: '俄国西部与后方城市' }),
]
