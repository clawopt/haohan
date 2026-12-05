import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1926, 'japan')

export const jpSources1926 = {
  jpWakatsuki: { name: '英文维基百科 · Wakatsuki Reijirō', url: 'https://en.wikipedia.org/wiki/Wakatsuki_Reijir%C5%8D' },
  jpRodo: { name: '英文维基百科 · Labour-Farmer Party', url: 'https://en.wikipedia.org/wiki/Labour-Farmer_Party' },
  jpBills26: { name: '英文维基百科 · Shōwa financial crisis', url: 'https://en.wikipedia.org/wiki/Sh%C5%8Dwa_financial_crisis' },
  jpTaisho26: { name: '英文维基百科 · Emperor Taishō', url: 'https://en.wikipedia.org/wiki/Emperor_Taish%C5%8D' },
}

export const jpEvents1926: HistoryEvent[] = [
  record('kato-dies-wakatsuki-succeeds', 1, '政治', '加藤高明病逝，若槻礼次郎受命组阁', '护宪三派内阁的缔造者死在任上，政党政治换上了更软弱的掌舵人。',
    '1月28日，宪政会总裁、首相加藤高明因猝发肺炎在东京病逝，享年66岁。他是护宪三派内阁的核心，任内通过《普通选举法》、推动宇垣裁军和协调外交，被视为大正政党政治的代表人物。内相若槻礼次郎依政党政治惯例继任首相、领导宪政会内阁，留用币原喜重郎主持外务，基本延续对华“不干涉”、对英美协调的路线。但若槓性格优柔、缺乏加藤的党内外统合力，面对政友会反扑、枢密院掣肘和震灾票据烂账时步步被动，次年昭和金融恐慌中内阁即因台湾银行救济案被枢密院否决而总辞。加藤之死因此不只是一次人事更替，它意味着大正民主最有能力的政党领袖退场，政党内阁从此进入后继者应对一连串金融与外交危机的考验期。',
    'jpWakatsuki', secondaryNote, { day: 28, location: '东京' }),
  record('labour-farmer-party-legal-left', 3, '社会', '劳动农民党成立，合法左翼获得公开舞台', '普选法打开的参政缝隙里，无产政党第一次以合法身份登上议会政治的台面。',
    '3月，在《普通选举法》通过带来的参政空间下，日本左翼势力经反复分化组合成立合法无产政党劳动农民党（労働農民党），以佃农、工会和知识阶层为基础，主张普选基础上的社会改革、减租和保障劳工权益，初时包含日本共产党影响下的左翼与社会民主主义各派。同年末，右翼分子另组社会民众党，中间派拉出日本劳农党，无产运动一分为三，劳动农民党此后日益左倾、被官宪视为共产党外围组织，1928年三一五事件后遭到取缔。政党的出现说明工业化已经把阶级议题推上日本政治议程，但治安维持法与高等警察的天罗地网决定了合法左翼的活动空间始终狭窄，工农运动从一开始就处在“合法参选与地下革命”两条路线的撕扯之中。',
    'jpRodo', monthOnlyNote, { location: '东京 · 大阪' }),
  record('earthquake-bills-law-risk-accumulates', 3, '经济', '震灾票据处理法成立，金融风险继续悬顶', '政府用国家信用为呆滞票据兜底，却没有真正切除银行资产负债表里的毒瘤。',
    '3月，第51届帝国议会通过《震灾票据处理法》，把1923年关东大地震后企业无力兑付、由银行贴现兜底的震灾票据转为政府担保、分期清理，试图解开台湾银行、朝鲜银行等特殊银行与铃木商店等大财阀之间的债务死结。但法律只争取了时间、没有恢复资产质量：台湾银行对铃木商店的不良贷款继续膨胀，普通银行的震灾敞口在延期中越滚越大，市场对银行体系的不信任并未消除。与此同时，1925年以来出口放缓、农村萧条和企业破产交织，金融体系的脆弱性持续累积。这部法律因此成为两年危机周期的中继站——1927年若槻内阁试图追加救济时，藏相片冈直温议会失言引爆挤兑，昭和金融恐慌全面爆发，震灾票据这枚1923年埋下的引信终于炸响。',
    'jpBills26', monthOnlyNote, { location: '东京' }),
  record('taisho-dies-showa-era-begins', 12, '政治', '大正天皇病逝，裕仁践祚改元昭和', '叶山御所的丧钟为大正民主收尾，一个以“昭和”为名的激变时代拉开序幕。',
    '12月25日，久病的大正天皇嘉仁在神奈川叶山御用邸病逝，享年47岁；25岁的摄政[[hirohito|裕仁]]亲王当日践祚，并即刻改元昭和，日本从大正时代跨入昭和时代。大正年间政党组阁、普选立法、市民文化和护宪舆论一度高涨，史称“大正民主”，但它始终受制于元老、枢密院、军部和宫内势力，基础并不牢固。新天皇成长于军国主义教育氛围、在位前已有长期摄政经验，军部和右翼随即把“昭和维新”“国体明征”的话语系于新皇权威之上，而翌年的金融恐慌、东方会议和田中奏折争议将迅速检验这个新时代的走向。改元在形式上只是年号更替，实质却标记了政党政治退潮、国家主义上行的历史拐点。',
    'jpTaisho26', secondaryNote, { day: 25, location: '神奈川 · 叶山御用邸', actors: ['hirohito'], featured: true }),
]
