import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'russia')

export const ruSources1921 = {
  ruKronstadt: { name: '英文维基百科 · Kronstadt rebellion', url: 'https://en.wikipedia.org/wiki/Kronstadt_rebellion' },
  ruNEP: { name: '英文维基百科 · New Economic Policy', url: 'https://en.wikipedia.org/wiki/New_Economic_Policy' },
  ruTrade: { name: '英文维基百科 · Anglo-Soviet Trade Agreement', url: 'https://en.wikipedia.org/wiki/Anglo-Soviet_Trade_Agreement' },
  ruFamine: { name: '英文维基百科 · Russian famine of 1921–1922', url: 'https://en.wikipedia.org/wiki/Russian_famine_of_1921%E2%80%931922' },
}

export const ruEvents1921: HistoryEvent[] = [
  record('anglo-soviet-trade-agreement', 3, '外交', '英苏贸易协定签署，苏俄获西方事实承认', '封锁打开缺口，两种制度开始和平共处的尝试。',
    '3月16日，苏俄与英国在伦敦签署贸易协定，双方互设商务代表处、放弃反政府宣传并恢复通商，这是苏俄与西方大国签订的第一个重要双边协定，标志着经济封锁和外交孤立被打开缺口。随后意大利、德国、法国等相继与苏俄订立类似协定，列宁把它视为“均势”下与资本主义世界长期共处的开端；协定也为次年热那亚会议和《拉巴洛条约》的德苏建交铺平了道路。',
    'ruTrade', secondaryNote, { day: 16, location: '伦敦 · 莫斯科' }),
  record('kronstadt-rebellion-crushed', 3, '战役', '喀琅施塔得兵变被红军冰上强攻镇压', '水兵的“没有布尔什维克的苏维埃”敲响战时共产主义丧钟。',
    '3月1日，曾是十月革命先锋的喀琅施塔得海军基地水兵发动兵变，提出自由选举苏维埃、取消余粮征集和战时特权、恢复自由贸易等要求，得到彼得格勒工人同情。政府宣布兵变是反革命叛乱，[[trotsky|托洛茨基]]和图哈切夫斯基调集红军，趁芬兰湾冰面尚未解冻发起强攻，18日攻陷基地，数千人战死或被处决、余部逃亡芬兰。兵变暴露出工农联盟的彻底危机，成为布尔什维克放弃战时共产主义、转向新经济政策的直接催化剂。',
    'ruKronstadt', secondaryNote, { day: 18, location: '芬兰湾 · 喀琅施塔得', actors: ['trotsky'] }),
  record('nep-tenth-congress', 3, '经济', '十大决定改行新经济政策，粮食税取代余粮征集', '一次以退却保存革命成果的战略性转弯。',
    '3月8日至16日，俄共（布）第十次代表大会在莫斯科召开，[[lenin|列宁]]力排党内“工人反对派”的异议，通过以粮食税（prodnalog）取代余粮收集制的决议，农民纳税后的余粮可自由买卖，同时允许私人零售贸易、中小企业租让和外资特许经营，并禁止党内派别活动。新经济政策（NEP）使农村经济迅速复苏、饥荒缓解，却也带来耐普曼商人崛起和贫富分化，这场“喘息时期”一直延续到1928年第一个五年计划。',
    'ruNEP', secondaryNote, { day: 15, location: '莫斯科', actors: ['lenin'] }),
  record('great-famine-ara-relief', 8, '社会', '伏尔加大饥荒蔓延，美国援粮入境赈灾', '旱灾、余粮征集余波与内战破坏叠加的人道灾难。',
    '1921年夏秋，伏尔加河流域、乌克兰和南俄遭遇特大旱灾，叠加连年余粮征集和内战对农业的破坏，粮食绝收、饥民以树皮草根为食甚至出现人相食，受影响人口约三千万、饿死约五百万。苏维埃政府一方面组织公共食堂和征调赈粮，一方面破例允许美国救济署（ARA，胡佛主导）等国际机构入境，约千万人靠海外赈粮存活。饥荒深刻改变了党内对农民政策的争论，也为新经济政策的延续提供了现实理由。',
    'ruFamine', monthOnlyNote, { location: '伏尔加河流域 · 乌克兰 · 南俄' }),
]
