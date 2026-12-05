import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1922, 'russia')

export const ruSources1922 = {
  ruGPU: { name: '英文维基百科 · State Political Directorate', url: 'https://en.wikipedia.org/wiki/State_Political_Directorate' },
  ruStalin: { name: '英文维基百科 · Joseph Stalin', url: 'https://en.wikipedia.org/wiki/Joseph_Stalin' },
  ruRapallo: { name: '英文维基百科 · Treaty of Rapallo (1922)', url: 'https://en.wikipedia.org/wiki/Treaty_of_Rapallo_(1922)' },
  ruUSSR: { name: '英文维基百科 · Treaty on the Creation of the USSR', url: 'https://en.wikipedia.org/wiki/Treaty_on_the_Creation_of_the_USSR' },
}

export const ruEvents1922: HistoryEvent[] = [
  record('cheka-reorganized-gpu', 2, '政治', '契卡改组为国家政治保卫局（GPU）', '内战结束后恐怖机器换上常规治安的外衣。',
    '2月6日，全俄中央执行委员会决定撤销在内战中令人生畏的全俄肃反委员会（契卡），其职能划归内务人民委员部下属的国家政治保卫局（GPU），名义上把非常时期的革命恐怖纳入法制轨道、限制了不经审判的处决权。改组并非镇压的终结：GPU仍掌管集中营、边境管控和政治案件侦查，后继机构在此后几十年间不断膨胀。契卡创始人捷尔任斯基继续主导秘密警察系统，布尔什维克把战时非常手段制度化，成为苏联政治控制的长期遗产。',
    'ruGPU', secondaryNote, { day: 6, location: '莫斯科' }),
  record('stalin-general-secretary', 4, '政治', '斯大林出任中央委员会总书记', '一个起初被视为事务性的职位，日后成为权力枢纽。',
    '4月3日，俄共（布）十届一中全会决定设立总书记职务并选举[[stalin|斯大林]]担任，当时这一职位主要负责人事任免、档案和中央机关日常运转，被老布尔什维克视为事务性工作。斯大林借此掌握干部任命权，在各部门和地方党委安插追随者；同年5月[[lenin|列宁]]第一次中风后逐步退出政务，斯大林与托洛茨基、季诺维也夫、加米涅夫的联盟和斗争随即展开，接班之争在列宁病榻旁已经拉开。',
    'ruStalin', secondaryNote, { day: 3, location: '莫斯科', actors: ['stalin', 'lenin'] }),
  record('genoa-rapallo-treaty-germany', 4, '外交', '热那亚会议与《拉巴洛条约》，德苏建交', '两个被凡尔赛体系排斥的大国在夹缝中联手突围。',
    '4月10日协约国在热那亚召开欧洲经济会议、首次邀请苏俄和德国参加，意在谈判债务与恢复通商；苏俄拒绝承认沙俄外债，谈判陷入僵局。16日，苏俄外长契切林与德国外长[[rathenau|拉特瑙]]在近郊拉巴洛秘密签约：两国相互放弃战争赔偿、立即建立外交关系并给予最惠国待遇。条约使苏俄突破外交孤立、德国摆脱战败国的单边处境，也令英法主导的凡尔赛体系第一次出现裂痕，德苏秘密军事合作随后在条约掩护下展开。',
    'ruRapallo', secondaryNote, { day: 16, location: '热那亚 · 拉巴洛' }),
  record('ussr-founded', 12, '政治', '苏维埃社会主义共和国联盟正式成立', '四个加盟共和国以条约方式组建成联邦制新国家。',
    '12月30日，俄罗斯、乌克兰、白俄罗斯和外高加索联邦四个苏维埃社会主义共和国的代表在莫斯科举行第一次苏维埃代表大会，通过《苏维埃社会主义共和国联盟成立条约》和联盟宣言，正式组建苏联。联邦宪法名义上保障各加盟共和国的主权和退出权，实际权力高度集中于布尔什维克党中央；新国家继承了旧帝国的绝大部分疆域，也把多民族治理、计划经济和世界革命战略整合进同一个国家框架，直到1991年解体。',
    'ruUSSR', secondaryNote, { day: 30, location: '莫斯科', featured: true }),
]
