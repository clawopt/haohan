import type { HistoryEvent } from '../../data'
import { createRecorder, julianNote, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('russia')

export const ruSources1910 = {
  ruDuma: { name: '英文维基百科 · State Duma (Russian Empire)', url: 'https://en.wikipedia.org/wiki/State_Duma_(Russian_Empire)' },
  ruFinland: { name: '英文维基百科 · February Manifesto and Finnish autonomy', url: 'https://en.wikipedia.org/wiki/Grand_Duchy_of_Finland' },
  ruStolypin: { name: '英文维基百科 · Stolypin reform', url: 'https://en.wikipedia.org/wiki/Stolypin_reform' },
  ruConvention: { name: '英文维基百科 · Russo-Japanese Convention', url: 'https://en.wikipedia.org/wiki/Russo-Japanese_Convention' },
  ruSettlement: { name: '英文维基百科 · Stolypin migration to Siberia', url: 'https://en.wikipedia.org/wiki/Siberian_regionalism' },
  ruTolstoy: { name: '英文维基百科 · Leo Tolstoy', url: 'https://en.wikipedia.org/wiki/Leo_Tolstoy' },
  ruMourning: { name: '俄罗斯总统图书馆 · 托尔斯泰逝世与民间悼念', url: 'https://www.prlib.ru/' },
}

export const ruEvents1910: HistoryEvent[] = [
  record('duma-winter', 1, '政治', '第三届国家杜马冬季会期开议', '斯托雷平依靠十月党多数推进改革。',
    '第三届国家杜马（1907年选出）进入冬季会期，[[stolypin|斯托雷平]]政府依靠十月党人与民族党团的稳定多数，继续推动土地改革、地方自治局西扩与军备预算。沙皇[[nicholasii|尼古拉二世]]在冬宫接见议员，显示1905年革命后专制政权与保守代议机构的有限妥协。',
    'ruDuma', monthOnlyNote, { location: '彼得堡 · 塔夫利达宫', actors: ['stolypin', 'nicholasii'] }),
  record('finland-law', 2, '政治', '帝国立法强化对芬兰大公国的控制', '芬兰自治再遭削弱。',
    '帝国杜马与国务会议通过立法，把全帝国性事务的立法权集中到彼得堡，限制芬兰议会在税收、兵役与行政上的自主空间。该法延续1899年《二月宣言》以来的“俄罗斯化”路线，引发芬兰各阶层消极抵抗与秘密抵制征兵。',
    'ruFinland', monthOnlyNote, { location: '彼得堡与赫尔辛福斯', actors: ['nicholasii'] }),
  record('stolypin-land-law', 6, '经济', '斯托雷平土地占有制法通过', '村社解体与独立农庄建设提速。',
    '国家杜马6月通过关于农民土地占有的法律，巩固1906年法令的方向：允许农民带着份地退出村社、建立独立田庄与独家农场，并加强农民银行的购地贷款。[[stolypin|斯托雷平]]希望以富裕农民阶层支撑帝制稳定，但改革在欧俄各省进展不均，村社束缚仍广泛存在。',
    'ruStolypin', `俄历6月初通过，格里高利历已跨6月中下旬；${julianNote}`, {
      location: '彼得堡', actors: ['stolypin'],
    }),
  record('japan-convention', 7, '外交', '与日本签署第二次日俄协约', '以秘密条款协调满洲与蒙古利益。',
    '外交大臣伊兹沃尔斯基与日本大使本野一郎在彼得堡签署协约，公开承诺维持东亚现状与中国领土完整，秘密条款则确认南北满洲的势力分界线，并协调两国在外蒙古的立场。协约降低了俄国远东的军事压力，使圣彼得堡得以把战略重心转回巴尔干与海峡问题。',
    'ruConvention', secondaryNote, { day: 4, location: '彼得堡', actors: ['nicholasii'] }),
  record('far-east-settlement', 8, '社会', '远东移民与中东铁路经营继续扩张', '政府补贴下的西伯利亚垦殖潮。',
    '斯托雷平政府延续移民政策，向欧俄农民发放铁路补贴与土地津贴，经西伯利亚铁路迁往远东和外贝加尔的移民在1910年保持数十万人规模。中东铁路沿线的哈尔滨等城镇因移民、商贸与防疫事务快速膨胀，成为俄国在东北的经营枢纽。',
    'ruSettlement', monthOnlyNote, { location: '西伯利亚与中国东北' }),
  record('tolstoy-departure', 11, '文化', '托尔斯泰离家出走', '八十二岁作家与家庭及体制决裂。',
    '11月10日（俄历10月28日）凌晨，[[tolstoy|列夫·托尔斯泰]]在医生陪同下秘密离开亚斯纳亚·波利亚纳庄园，计划前往南方修道院或保加利亚。他在致妻子的信中表示无法再在奢侈环境中生活，要在乡野与沉默中度过余生。出走消息经电报迅速传遍欧洲。',
    'ruTolstoy', `出走与逝世日期俄历、格里历相差13天，本条统一用格里历；${julianNote}`, {
      day: 10, location: '图拉省 · 亚斯纳亚·波利亚纳', actors: ['tolstoy'],
    }),
  record('tolstoy-death', 11, '文化', '托尔斯泰病逝于阿斯塔波沃车站', '世界文坛巨擘在小站站长室辞世。',
    '出走途中[[tolstoy|托尔斯泰]]在火车上受寒转为肺炎，11月20日（俄历11月7日）在梁赞—乌拉尔铁路阿斯塔波沃车站站长室去世。沙皇政府封锁消息、禁止公共悼念，但沿途农民、学生与工人自发迎灵，亚斯纳亚·波利亚纳的葬礼成为俄国革命前规模最大的非官方集会之一。',
    'ruTolstoy', secondaryNote, { day: 20, location: '阿斯塔波沃车站', actors: ['tolstoy'] }),
  record('tolstoy-mourning', 12, '社会', '民间悼念活动与政府监控并行', '作家之死变成隐性的政治表达。',
    '12月间，彼得堡、莫斯科与外省城市的学生团体、工人小组和合作社继续举办托尔斯泰纪念会，宣读其反暴力与反专制文本。警察部门把集会登记为“可疑聚会”并加强大学监视，东正教圣主教会议则重申其破门处分，悼念与管制的张力延续到1911年。',
    'ruMourning', monthOnlyNote, { location: '俄国主要城市' }),
]
