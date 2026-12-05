import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1918, 'china')

export const cnSources1918 = {
  cnLoan: { name: '中文维基百科 · 西原借款', url: 'https://zh.wikipedia.org/wiki/%E8%A5%BF%E5%8E%9F%E5%80%9F%E6%AC%BE' },
  cnHufa: { name: '中文维基百科 · 护法运动', url: 'https://zh.wikipedia.org/wiki/%E8%AD%B7%E6%B3%95%E8%BF%90%E5%8A%A8' },
  cnAnfu: { name: '中文维基百科 · 安福国会', url: 'https://zh.wikipedia.org/wiki/%E5%AE%89%E7%A6%8F%E5%9B%BD%E4%BC%9A' },
  cnVictory: { name: '中文维基百科 · 第一次世界大战中的中国', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E8%88%87%E7%AC%AC%E4%B8%80%E6%AC%A1%E4%B8%96%E7%95%8C%E5%A4%A7%E6%88%B0' },
  cnFlu: { name: '中文维基百科 · 1918年流感大流行', url: 'https://zh.wikipedia.org/wiki/1918%E5%B9%B4%E6%B5%81%E6%84%9F%E5%A4%A7%E6%B5%81%E8%A1%8C' },
}

export const cnEvents1918: HistoryEvent[] = [
  record('canzhan-loan-nishihara', 1, '经济', '参战借款追加，西原借款达顶峰', '日本贷款支撑皖系参战军，路矿权益持续流失。',
    '1月，寺内内阁与[[duanqirui|段祺瑞]]政府签订参战借款合同，在既有交通银行、铁路、金矿等借款之外再提供大额资金，名义用于编练参战军、参与欧战，实际成为皖系扩充嫡系武力的军费。整个西原借款系列至此累计约1.45亿日元，日本由此取得满蒙四路、吉会铁路和山东权益的优先承诺，中国对日本的财政依附在大战末期达到顶点。',
    'cnLoan', monthOnlyNote, { location: '北京 · 东京', actors: ['duanqirui'] }),
  record('sun-resigns-generalissimo', 5, '政治', '护法军政府改组，孙中山离粤', '西南军阀排挤，第一次护法运动归于失败。',
    '5月4日，控制非常国会的政学系与桂系军阀通过《军政府组织大纲修正案》，把大元帅独任制改为七总裁合议制，架空[[sunyatsen|孙中山]]，21日孙中山愤而辞去大元帅、离穗赴沪。第一次护法运动宣告失败，孙中山在通电中痛感“南与北如一丘之貉”，广州军政府沦为西南实力派与北洋讨价还价的工具，他转而潜心著述、酝酿改组政党的新路。',
    'cnHufa', secondaryNote, { day: 21, location: '广州 · 上海', actors: ['sunyatsen'] }),
  record('anfu-parliament-xu-president', 8, '政治', '安福国会开幕，徐世昌当选总统', '皖系操纵选举，北洋法统再遭派系侵蚀。',
    '8月12日，由皖系徐树铮、王揖唐组织的安福俱乐部在操纵选举后主导的新国会（史称“安福国会”）在北京开幕，9月4日选举北洋文治派元老[[xushichang|徐世昌]]为大总统，代总统冯国璋去职、[[duanqirui|段祺瑞]]暂退幕后却仍以参战督办掌实权。安福国会的选举舞弊和派系操弄使南方护法阵营拒绝承认，南北法统分裂进一步固化。',
    'cnAnfu', secondaryNote, { day: 12, location: '北京', actors: ['xushichang', 'duanqirui'] }),
  record('victory-celebration-paris-prep', 11, '外交', '欧战停战，中国跻身战胜国之列', '北京举行盛大庆祝，举国期待和会收回利权。',
    '11月11日德国停战消息传来，北京政府下令庆祝三天、举行战胜阅兵，并在紫禁城太和殿举行中外联军阅兵式，舆论沉浸在“公理战胜强权”的乐观中。[[xushichang|徐世昌]]政府着手组建以外交总长陆徵祥为团长的巴黎和会代表团，民间团体和留学生也纷纷提出收回山东主权、废除不平等条约的诉求，战胜国身份极大抬高了国人对和会的期待。',
    'cnVictory', secondaryNote, { day: 11, location: '北京', actors: ['xushichang'] }),
  record('spanish-flu-china', 10, '社会', '西班牙流感席卷中国城乡', '全球大流行叠加战时交通，数百万国人染疫。',
    '1918年秋冬，起源于北美、经欧洲和东南亚传播的“西班牙流感”传入中国，沿海通商口岸首先爆发，随后沿铁路、轮船交通线蔓延至内地城镇与农村，北京、上海、汉口等地学校停课、店铺关门，缺医少药的乡村死亡尤重。中国感染人数以数百万计，与全球五千万至一亿的死亡潮同步，这场大流行也重创了战时本已脆弱的社会经济秩序。',
    'cnFlu', monthOnlyNote, { location: '中国通商口岸与内地' }),
]
