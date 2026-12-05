import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'britain')

export const ukSources1915 = {
  ukGallipoli: { name: '英文维基百科 · Gallipoli campaign', url: 'https://en.wikipedia.org/wiki/Gallipoli_campaign' },
  ukCoalition: { name: '英文维基百科 · Asquith coalition ministry', url: 'https://en.wikipedia.org/wiki/Asquith_coalition_ministry' },
  ukMunitions: { name: '英文维基百科 · Ministry of Munitions', url: 'https://en.wikipedia.org/wiki/Ministry_of_Munitions' },
}

export const ukEvents1915: HistoryEvent[] = [
  record('gallipoli-landing', 4, '战役', '协约国在加里波利半岛登陆', '丘吉尔力主的侧翼冒险陷入血腥僵持。',
    '2月英法舰队强闯达达尼尔海峡遭水雷与岸炮重创后，4月25日澳新军团与英法部队在加里波利半岛登陆，企图打通海峡、援助俄国并迫使奥斯曼退出战争。但奥斯曼军在穆斯塔法·凯末尔等指挥下据守高地，联军登陆后被困滩头、反复冲锋伤亡惨重，战役演变为持续数月的堑壕僵局，成为[[churchill|丘吉尔]]政治生涯的重大挫折。',
    'ukGallipoli', secondaryNote, { day: 25, location: '奥斯曼 · 加里波利半岛', actors: ['churchill'], featured: true }),
  record('coalition-government', 5, '政治', '阿斯奎斯组建联合政府', '自由党一党内阁转为跨党战时联合内阁。',
    '5月，因加里波利失利与炮弹短缺丑闻，自由党[[asquith|阿斯奎斯]]被迫邀请保守党入阁，组建战时联合政府，[[churchill|丘吉尔]]因达达尼尔方案失势被调离海军部，[[lloydgeorge|劳合·乔治]]则出掌新设的军需部。联合政府结束了自由党的单独执政，也标志英国政治全面纳入战时总动员体制。',
    'ukCoalition', secondaryNote, { day: 25, location: '伦敦', actors: ['asquith', 'churchill', 'lloydgeorge'] }),
  record('munitions-crisis-women-labor', 7, '社会', '军需品法与妇女大规模进厂', '国家管制军工生产，女性劳动空前扩张。',
    '在前线“炮弹饥荒”的震动下，政府7月推动《军需品法》，设立军需部管制军工生产、限制罢工并新建大批国营兵工厂；随着百万男性应征入伍，大量妇女进入弹药、冶金与运输行业，“弹药女工”成为战时象征。女性的战时贡献为1918年部分女性获得选举权提供了有力的现实依据。',
    'ukMunitions', monthOnlyNote, { location: '英国各工业城市', actors: ['lloydgeorge'] }),
]
