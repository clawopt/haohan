import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1916, 'britain')

export const ukSources1916 = {
  ukConscription: { name: '英文维基百科 · Military Service Act 1916', url: 'https://en.wikipedia.org/wiki/Military_Service_Act_1916' },
  ukJutland: { name: '英文维基百科 · Battle of Jutland', url: 'https://en.wikipedia.org/wiki/Battle_of_Jutland' },
  ukSomme: { name: '英文维基百科 · Battle of the Somme', url: 'https://en.wikipedia.org/wiki/Battle_of_the_Somme' },
  ukCabinet: { name: '英文维基百科 · Lloyd George ministry', url: 'https://en.wikipedia.org/wiki/Lloyd_George_ministry' },
}

export const ukEvents1916: HistoryEvent[] = [
  record('military-service-act', 1, '军事', '征兵制法确立义务兵役', '志愿兵传统让位给全面战时人力统制。',
    '1月27日《兵役法》经国王签署生效，规定18至41岁独身男子有服兵役义务，随后扩展到已婚男性，英国延续数百年的志愿募兵传统被义务兵役取代。法案配合军需部的工业管制，把全国人力纳入战争机器，依良心拒服兵役者可申请豁免但备受歧视，标志英国社会从有限国家干预走向全面战时体制。',
    'ukConscription', secondaryNote, { day: 27, location: '伦敦' }),
  record('battle-of-jutland', 5, '战役', '日德兰大海战两败俱伤', '大舰队保住封锁，公海舰队再不敢决战。',
    '5月31日至6月1日，英国大舰队与德国公海舰队在丹麦日德兰半岛附近北海海域爆发大战中规模最大的主力舰对决，双方计有两百五十余艘战舰参战。英军损失舰船吨位和人数更多，但德军未能打破封锁、此后只能转向无限制潜艇战，英国保住了北海制海权和对德海上绞索，海战的战略胜负由战后格局而非单日伤亡决定。',
    'ukJutland', secondaryNote, { day: 31, location: '北海 · 日德兰海域', featured: true }),
  record('battle-of-somme', 7, '战役', '索姆河攻势首日伤亡近六万', '坦克首现战场，人海冲锋在机枪面前代价惊人。',
    '7月1日英法联军在索姆河发起缓解凡尔登压力的大规模攻势，英军首日即伤亡约5.7万人，整个战役持续至11月、双方伤亡合计逾百万而推进仅数公里。9月英军首次把坦克投入实战，虽数量少、故障多，却预示了机械化战争的方向。索姆河与凡尔登共同耗尽了欧洲一代青年，也动摇了英国社会对将领与战争方式的信任。',
    'ukSomme', secondaryNote, { day: 1, location: '法国 · 索姆河' }),
  record('lloyd-george-premier', 12, '政治', '劳合·乔治取代阿斯奎斯拜相', '战时内阁集权，自由党政治走向分裂。',
    '12月，[[asquith|阿斯奎斯]]因战事僵持和指挥低效失去议会信任，7日被迫辞职，[[lloydgeorge|劳合·乔治]]翌日接任首相并组建人数精简的战时内阁，集中统筹军需、航运与粮食。相位更替完成了英国战时领导的强人化，却也使自由党分裂为阿斯奎斯派与劳合·乔治派，自由党长期独大的政治格局自此让位于工党崛起。',
    'ukCabinet', secondaryNote, { day: 7, location: '伦敦', actors: ['asquith', 'lloydgeorge'] }),
]
