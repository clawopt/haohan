import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1920, 'russia')

export const ruSources1920 = {
  ruPolishWar: { name: '英文维基百科 · Polish–Soviet War', url: 'https://en.wikipedia.org/wiki/Polish%E2%80%93Soviet_War' },
  ruWrangel: { name: '英文维基百科 · Siege of Perekop (1920)', url: 'https://en.wikipedia.org/wiki/Siege_of_Perekop_(1920)' },
  ruFER: { name: '英文维基百科 · Far Eastern Republic', url: 'https://en.wikipedia.org/wiki/Far_Eastern_Republic' },
  ruComintern2: { name: '英文维基百科 · 2nd World Congress of the Comintern', url: 'https://en.wikipedia.org/wiki/2nd_World_Congress_of_the_Comintern' },
  ruGoelro: { name: '英文维基百科 · GOELRO plan', url: 'https://en.wikipedia.org/wiki/GOELRO_plan' },
}

export const ruEvents1920: HistoryEvent[] = [
  record('far-eastern-republic-buffer', 4, '政治', '远东共和国成立，苏俄设置缓冲国', '以名义独立的民主国家挡住日本干涉军。',
    '4月6日，在[[lenin|列宁]]政府主导下，外贝加尔地区成立名义上独立的远东共和国，首都上乌金斯克（后迁赤塔），实行多党议会制、保留私人贸易，苏俄通过布尔什维克党团实际影响其决策。设置这个缓冲国的直接目的，是避免与占领海参崴、北库页岛的日本干涉军正面冲突，并以外交谈判推动日军逐步撤出。缓冲策略奏效：1922年日军撤出远东后，远东共和国即并入苏俄，演变为后来的远东边疆区。',
    'ruFER', secondaryNote, { day: 6, location: '上乌金斯克（今乌兰乌德）' }),
  record('comintern-21-conditions', 7, '政治', '共产国际二大通过“二十一条”入会条件', '世界革命组织从松散联盟收紧为民主集中制的支部体系。',
    '7月19日共产国际第二次代表大会在彼得格勒开幕、后移师莫斯科，[[lenin|列宁]]主持并提出《共产主义运动中的“左派”幼稚病》作为思想文件，大会通过加入共产国际的“二十一条”：要求各成员党改名为共产党、执行严格的民主集中制、清除改良主义者、支持殖民地解放运动并服从莫斯科的纪律。二大还设立东方民族与殖民地问题委员会，马林等代表随后被派往中国，直接介入了中国共产党的筹建，国际共运的组织形态就此定型。',
    'ruComintern2', secondaryNote, { day: 19, location: '彼得格勒 · 莫斯科', actors: ['lenin'] }),
  record('battle-of-warsaw-defeat', 8, '战役', '华沙战役兵败，苏俄世界革命西进受挫', '波兰的“维斯瓦河奇迹”终结了输出革命的第一波尝试。',
    '苏波战争4月由波兰进攻基辅引爆，红军图哈切夫斯基部反攻后一路推进到华沙城下，[[lenin|列宁]]和[[trotsky|托洛茨基]]一度期待波兰工人起义响应。8月13日波军在毕苏斯基指挥下发起侧翼反击，红军两个方面军协同失灵、补给线拉长，激战两周后被击溃并损失十余万战俘，史称“维斯瓦河奇迹”。10月双方停战、次年3月签订《里加和约》，苏俄割让西白俄罗斯和西乌克兰，输出革命到中欧的战略首次遭到决定性失败。',
    'ruPolishWar', secondaryNote, { day: 13, location: '波兰华沙 · 维斯瓦河', actors: ['lenin', 'trotsky'] }),
  record('perekop-crimea-wrangel-end', 11, '战役', '彼列科普强攻，弗兰格尔白军覆灭', '克里米亚陷落标志俄国内战主战场终结。',
    '11月7日至14日，[[trotsky|托洛茨基]]和伏龙芝指挥红军南方方面军强攻克里米亚半岛咽喉彼列科普地峡，冒着严寒突破白军坚固的土木工事和铁丝网防线，邓尼金的继任者弗兰格尔男爵率最后一支有组织的白卫军残部约14万人乘船撤离克里米亚、流亡君士坦丁堡。至此协约国支持的各路白卫主力全部被消灭，内战军事阶段基本结束；红军随后在克里米亚展开大规模肃反，余粮征集制的高压又把农村矛盾推向1921年的总爆发。',
    'ruWrangel', secondaryNote, { day: 14, location: '克里米亚 · 彼列科普地峡', actors: ['trotsky'] }),
  record('goelro-electrification-plan', 12, '经济', '全俄苏维埃八大通过国家电气化计划', '战时共产主义废墟上的第一个长期经济蓝图。',
    '12月22日开幕的第八次全俄苏维埃代表大会审议通过俄罗斯国家电气化委员会计划（GOELRO），规划在十至十五年内建设三十座区域电站、修复运输并恢复工业，[[lenin|列宁]]称之为“第二个党纲”——“共产主义就是苏维埃政权加全国电气化”。这是苏俄第一个以现代技术改造落后面貌的系统性计划，开启了计划经济与工程师治国的传统，也预示着内战结束后工作重心将从军事动员转向经济恢复，为次年新经济政策的转向铺了台阶。',
    'ruGoelro', secondaryNote, { day: 22, location: '莫斯科' }),
]
