import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1924, 'russia')

export const ruSources1924 = {
  ruLeninDeath: { name: '英文维基百科 · Death and state funeral of Vladimir Lenin', url: 'https://en.wikipedia.org/wiki/Death_and_state_funeral_of_Vladimir_Lenin' },
  ruConstitution24: { name: '英文维基百科 · 1924 Soviet Constitution', url: 'https://en.wikipedia.org/wiki/1924_Soviet_Constitution' },
  ruRecognition: { name: '英文维基百科 · Foreign relations of the Soviet Union', url: 'https://en.wikipedia.org/wiki/Foreign_relations_of_the_Soviet_Union' },
  ruLessons: { name: '英文维基百科 · Lessons of October', url: 'https://en.wikipedia.org/wiki/Lessons_of_October' },
}

export const ruEvents1924: HistoryEvent[] = [
  record('lenin-dies', 1, '政治', '列宁逝世，苏联进入接班决战期', '零下三十度里百万人送葬，领袖遗产成为各派争夺的护身符。',
    '1月21日，[[lenin|列宁]]在莫斯科近郊高尔基村的别墅中因脑动脉硬化引发第四次中风，于傍晚逝世，享年53岁。消息传出后苏联全境停工哀悼，27日灵柩移入红场新建的列宁墓，百万民众在零下30摄氏度的严寒中排队送别，大批老布尔什维克和国际代表守灵，彼得格勒随即在26日更名为列宁格勒。列宁没有留下制度化的接班安排，其口授遗嘱又被三驾马车封锁在小范围内，他的去世意味着党内争论失去了最后的仲裁权威，[[stalin|斯大林]]、托洛茨基、季诺维也夫和加米涅夫之间的权力斗争从此从暗斗走向公开，世界革命与一国社会主义的路线之争也将随之激化。',
    'ruLeninDeath', secondaryNote, { day: 21, location: '莫斯科 · 高尔基村', actors: ['lenin'], featured: true }),
  record('constitution-ratified-petrograd-renamed', 1, '政治', '1924年苏联宪法批准，联邦体制法律化', '联盟中央的集权通过苏维埃形式写入根本大法。',
    '1月31日，苏联第二次苏维埃代表大会正式批准1923年7月全俄中央执行委员会通过的《苏维埃社会主义共和国联盟根本法》，即1924年苏联宪法。宪法把联盟条约升格为根本大法，设立联盟苏维埃和民族苏维埃两院制的中央执行委员会，明确外交、军事、外贸和经济计划权归联盟中央，同时保留各加盟共和国名义上的主权与自由退出权。配合此前彼得格勒更名列宁格勒，新国家的符号和制度建设同步完成；实际政治权力仍高度集中于俄共（布）中央，联邦制更多承担多民族帝国的整合功能，这一框架将一直运行到1936年斯大林宪法颁布。',
    'ruConstitution24', secondaryNote, { day: 31, location: '莫斯科' }),
  record('diplomatic-recognition-wave', 2, '外交', '列强建交潮到来，苏联打破外交孤立', '英国带头承认、意法跟进，日本也在次年撤出北库页岛后建交。',
    '1924年苏联迎来成立后的第一次外交承认浪潮：2月1日英国麦克唐纳工党政府率先给予法律承认，7日意大利跟进，挪威、奥地利、希腊、瑞典、丹麦、法国（10月28日）等十余国相继建交，亚洲的中国北洋政府也在5月31日签署《中苏解决悬案大纲协定》、正式建交，日本则在1925年1月签订北京条约、撤出北库页岛后与苏联建交。承认潮的背景是欧洲各国需要苏联市场和粮食订单，也反映拉巴洛路线后苏联已成为无法回避的大国；苏联借此获得关税主权、贸易最惠国待遇和外汇渠道，新经济政策的外部环境大幅改善，但意识形态输出与国家利益之间的张力并未因此消失。',
    'ruRecognition', monthOnlyNote, { location: '莫斯科 · 伦敦 · 巴黎 · 罗马' }),
  record('lessons-of-october-trotsky-attacked', 11, '政治', '《十月的教训》发表，托洛茨基与三驾马车决裂', '一篇历史评论引爆全党论战，红军缔造者被打成“偏离列宁主义”。',
    '11月，托洛茨基为其1917年著作重印本写下长篇序言《十月的教训》，系统论述十月革命的策略并尖锐批评季诺维也夫、加米涅夫当年反对武装起义的“右倾”，还不点名批评党内官僚化和一国保守倾向。三驾马车随即组织全党反攻：《真理报》连篇累牍发表批判文章，季诺维也夫、加米涅夫要求将托洛茨基开除出党，[[stalin|斯大林]]则以更审慎的节奏先解除其军事职务。1925年1月托洛茨基被免去陆海军人民委员、失去红军领导权，保留政治局委员的空衔。这场论战以“托洛茨基主义”罪名告终，标志着党内异见空间急剧收窄，斯大林借组织机器各个击破对手的夺权模式首次完整演练。',
    'ruLessons', monthOnlyNote, { location: '莫斯科' }),
]
