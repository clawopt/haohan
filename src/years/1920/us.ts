import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1920, 'usa')

export const usSources1920 = {
  us19th: { name: '英文维基百科 · Nineteenth Amendment', url: 'https://en.wikipedia.org/wiki/Nineteenth_Amendment_to_the_United_States_Constitution' },
  usPalmer: { name: '英文维基百科 · Palmer Raids', url: 'https://en.wikipedia.org/wiki/Palmer_Raids' },
  usElection: { name: '英文维基百科 · 1920 United States presidential election', url: 'https://en.wikipedia.org/wiki/1920_United_States_presidential_election' },
  usDepression: { name: '英文维基百科 · Depression of 1920–1921', url: 'https://en.wikipedia.org/wiki/Depression_of_1920%E2%80%931921' },
}

export const usEvents1920: HistoryEvent[] = [
  record('palmer-raids-red-scare', 1, '政治', '帕尔默突袭，红色恐慌席卷全国', '以反布尔什维克为名的大规模外侨逮捕冲击公民自由。',
    '1月2日夜间，司法部长帕尔默下令联邦探员在三十三个城市同时行动，未经充分法律程序逮捕涉嫌共产党、无政府主义的外侨约一万人，随后数百名俄裔、意裔激进分子被批量驱逐出境，其中包括著名无政府主义者戈德曼。此前无政府主义者向政要邮寄炸弹、华尔街爆炸案等恐怖事件制造了恐慌氛围，突袭得到舆论广泛支持，但也因践踏正当程序遭到最高法院法官和自由派律师批评。红色恐慌在年内退潮，却开创了以国家安全名义压制左翼的先例。',
    'usPalmer', secondaryNote, { day: 2, location: '纽约 · 芝加哥等33城' }),
  record('nineteenth-amendment-suffrage', 8, '社会', '第十九修正案生效，女性赢得全国选举权', '七十余年妇女参政运动写入宪法。',
    '8月18日，田纳西州成为第36个批准州，宪法第十九修正案达到四分之三州门槛正式生效，规定合众国公民的选举权不得因性别被联邦或各州拒绝或剥夺。11月总统选举中约2600万女性首次在全国范围投票，妇女参政论者七十余年的请愿、游行与绝食终成正果。修正案虽未立刻消除黑人女性在南方面临的人头税和文化测试障碍，却重塑了美国政党的动员方式，也成为后来平等权利修正案运动的起点。',
    'us19th', secondaryNote, { day: 18, location: '华盛顿 · 田纳西' }),
  record('postwar-depression-begins', 6, '经济', '战时景气退潮，1920—1921年衰退开始', '美联储首次紧缩实验遇上物价与就业的剧烈出清。',
    '年中起，随着战时军费订单取消、欧洲农业与工业恢复，美国农产品和工业品价格急跌，美联储为压制1919年以来的通胀大幅提高贴现率，信贷骤然收紧，企业倒闭、银行停业数量激增，失业率从不足2%飙升至两位数，农产品价格腰斩重创中西部农民。这场衰退持续到1921年，是美联储成立后第一次以货币政策主动应对的经济周期；快速出清后汽车、家电和广播引领的“柯立芝繁荣”随即展开，但农业的萧条贯穿整个二十年代。',
    'usDepression', monthOnlyNote, { location: '美国中西部与工业城市' }),
  record('harding-landslide-election', 11, '政治', '哈定压倒性胜选，呼唤“回归常态”', '威尔逊主义被选民集体否决，孤立主义回潮。',
    '11月2日总统大选，共和党候选人[[harding|哈定]]以“回归常态”为号召，在俄亥俄州门廊竞选、回避国际联盟争议，对民主党候选人考克斯取得60.3%普选票和404对127选举人票的历史性压倒优势，这也是女性首次参加的总统选举。选民以选票告别威尔逊的进步主义改革和国际联盟之争，哈定上台后推动减税、提高保护性关税、限制移民并召开华盛顿海军会议，共和党主导的二十年代保守治理格局就此确立。',
    'usElection', secondaryNote, { day: 2, location: '美国全国', actors: ['harding'], featured: true }),
]
