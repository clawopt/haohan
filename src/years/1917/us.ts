import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'usa')

export const usSources1917 = {
  usBreak: { name: '英文维基百科 · United States in World War I', url: 'https://en.wikipedia.org/wiki/United_States_in_World_War_I' },
  usDraft: { name: '英文维基百科 · Selective Service Act of 1917', url: 'https://en.wikipedia.org/wiki/Selective_Service_Act_of_1917' },
  usWIB: { name: '英文维基百科 · War Industries Board', url: 'https://en.wikipedia.org/wiki/War_Industries_Board' },
}

export const usEvents1917: HistoryEvent[] = [
  record('break-relations-germany', 2, '外交', '美国与德国断交', '潜艇战重启后中立国策走到尽头。',
    '2月3日，德国宣布恢复无限制潜艇战并接连击沉载有美国人的商船后，[[wilson|威尔逊]]政府宣布与德国断绝外交关系，撤回大使、驱逐德国驻美外交官。威尔逊仍试图保住和平幻想，要求武装商船并观望德方行动，但随着齐默尔曼电报3月曝光、多艘美国商船在3月中下旬被潜艇击沉，国会中的孤立主义防线瓦解，断交成为两个多月后正式宣战的前奏。',
    'usBreak', secondaryNote, { day: 3, location: '华盛顿', actors: ['wilson'] }),
  record('declare-war-selective-service', 4, '军事', '对德宣战并建立征兵制', '美国远征军开始跨大西洋投放百万大军。',
    '4月6日，国会通过参战决议、美国正式对德宣战（12月对奥匈宣战），威尔逊把战争定义为“为民主世界而战”。5月18日《选征兵役法》生效，把1916年国防法搭建的预备体系转为全面义务征兵，21至30岁男性登记、后扩展年龄段，整个战争期间约280万人应征入伍，潘兴率美国远征军陆续赴欧，协约国由此获得决定性的人力与工业后备。',
    'usDraft', secondaryNote, { day: 6, location: '华盛顿', actors: ['wilson'], featured: true }),
  record('war-industries-board', 7, '经济', '战时工业委员会统筹总动员', '国家之手深度介入生产、价格与运输。',
    '7月设立的战时工业委员会在1918年改组后成为美国经济总动员的中枢，统一分配钢铁、煤炭和铁路车皮，核定军需价格、协调工厂转产，配合食品管理局、燃料管理局和战时劳工委员会，把自由放任的美国经济改造为计划色彩浓厚的战时体制。联邦政府支出和税收规模空前扩张，自由公债向全民销售，国家能力与工业产能的跃升在战后永久改变了美国的全球经济地位。',
    'usWIB', monthOnlyNote, { location: '华盛顿 · 美国工业城市' }),
]
