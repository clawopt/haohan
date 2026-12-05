import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'russia')

export const ruSources1914 = {
  ruMobilization: { name: '英文维基百科 · Russian entry into World War I', url: 'https://en.wikipedia.org/wiki/Russian_entry_into_World_War_I' },
  ruTannenberg: { name: '英文维基百科 · Battle of Tannenberg', url: 'https://en.wikipedia.org/wiki/Battle_of_Tannenberg' },
  ruPolitics: { name: '英文维基百科 · Russian Empire during World War I', url: 'https://en.wikipedia.org/wiki/Russian_Empire_during_World_War_I' },
}

export const ruEvents1914: HistoryEvent[] = [
  record('mobilization-and-war', 8, '军事', '俄国总动员并对德奥宣战', '为支援塞尔维亚启动动员，被德国视为开战理由。',
    '七月危机中俄国率先支持塞尔维亚，7月30日下令全国总动员，德国随即以动员为由于8月1日对俄宣战、奥匈随后交战。俄军提前攻入东普鲁士以缓解法国压力，并把首都圣彼得堡改名为更具俄语色彩的彼得格勒。仓促动员暴露了后勤与指挥的短板，却体现了俄国履行法俄同盟义务的决心。',
    'ruMobilization', secondaryNote, { day: 1, location: '彼得格勒 · 东普鲁士', actors: ['nicholasii'] }),
  record('patriotic-truce', 8, '政治', '杜马“爱国休战”与战时禁酒', '各党暂时支持政府，沙皇体制获得短暂团结。',
    '8月开战之际，国家杜马各党派（除布尔什维克外）宣布暂停对政府的攻击、支持战争拨款，形成短暂的“爱国休战”；政府同时颁布战时伏特加禁酒令以保障军粮与军纪。然而官僚的无能、宫廷佞臣的影响和前线失利很快侵蚀了这种团结，杜马中的自由派在1915年后重新成为批评沙皇的中心。',
    'ruPolitics', monthOnlyNote, { location: '彼得格勒' }),
  record('tannenberg-disaster', 8, '战役', '坦能堡战役俄军惨败', '两个集团军被各个击破，萨姆索诺夫自杀。',
    '8月26日至30日，反攻东普鲁士的俄军两个集团军在坦能堡被[[hindenburg|兴登堡]]与鲁登道夫指挥的德军合围，通信被截获、协同失灵，第二集团军几乎全军覆没、司令萨姆索诺夫自杀，俄军被迫撤出东普鲁士。坦能堡虽未阻止俄军在加里西亚对奥匈的进展，却成为俄国战时军事无能的象征，并造就了兴登堡的神话。',
    'ruTannenberg', secondaryNote, { day: 26, location: '东普鲁士 · 坦能堡', actors: ['hindenburg'], featured: true }),
]
