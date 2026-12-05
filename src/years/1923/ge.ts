import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1923, 'germany')

export const geSources1923 = {
  geRuhrOcc: { name: '英文维基百科 · Occupation of the Ruhr', url: 'https://en.wikipedia.org/wiki/Occupation_of_the_Ruhr' },
  geStresemann: { name: '英文维基百科 · Gustav Stresemann', url: 'https://en.wikipedia.org/wiki/Gustav_Stresemann' },
  geHamburg: { name: '英文维基百科 · Hamburg Uprising', url: 'https://en.wikipedia.org/wiki/Hamburg_Uprising' },
  gePutsch: { name: '英文维基百科 · Beer Hall Putsch', url: 'https://en.wikipedia.org/wiki/Beer_Hall_Putsch' },
  geRentenmark: { name: '英文维基百科 · Rentenmark', url: 'https://en.wikipedia.org/wiki/Rentenmark' },
}

export const geEvents1923: HistoryEvent[] = [
  record('ruhr-occupation-passive-resistance', 1, '军事', '法比军队占领鲁尔，德国宣布消极抵抗', '凡尔赛体系最危险的军事摊牌，把魏玛推向崩溃边缘。',
    '1月11日，法国和比利时以德国拖欠煤炭、木材等实物赔款为由，派出约10万军队开进鲁尔工业区，控制工厂、矿山和铁路，驱逐拒不服从的德国官员。库诺政府宣布“消极抵抗”：命令鲁尔工人停工、拒绝占领当局一切命令，政府以印钞补贴停工企业和工人工资。鲁尔是德国工业的心脏，占领使其煤钢产量骤降、赔款实物来源断绝，而天量补贴直接引爆人类史上最极端的恶性通胀，马克到年底跌到1美元兑4.2万亿马克。军事占领没有为法国换来财政安全，反而把德国全社会推向对凡尔赛秩序的同仇敌忾，极端势力在民族屈辱中获得了前所未有的动员空间。',
    'geRuhrOcc', secondaryNote, { day: 11, location: '鲁尔区 · 埃森 · 杜塞尔多夫', featured: true }),
  record('stresemann-grand-coalition-ends-resistance', 8, '政治', '施特雷泽曼组阁并停止消极抵抗', '大联合政府以屈辱的现实主义为币制改革止血。',
    '8月13日，人民党领袖[[stresemann|施特雷泽曼]]组成由社会民主党、中央党、民主党和人民党参加的大联合政府并兼任外长，接手鲁尔危机与通胀崩溃的双重烂摊子。9月26日政府正式宣布停止消极抵抗、恢复实物赔款交付，这一“投降式决断”激怒了民族主义右翼，巴伐利亚当局随即宣布紧急状态、柏林也宣布军事独裁授权，政治极化达到共和国成立以来的顶点。但停止抵抗为财政收口和币制改革扫清了前提，施特雷泽曼内阁虽在11月垮台，他本人却留任外长，从此开辟以履约换修约的理性外交路线，魏玛共和国获得了最后一段稳定窗口期。',
    'geStresemann', secondaryNote, { day: 13, location: '柏林', actors: ['stresemann'] }),
  record('hamburg-uprising', 10, '社会', '汉堡起义失败，德国“红色十月”落幕', '共产国际世界革命战略在西欧遭遇决定性挫折。',
    '10月23日至25日，德国共产党在共产国际“德国十月”指令下于汉堡发动武装起义，数百名工人冲击17处警察哨所、夺取武器并在工人街区修筑街垒，指望以此引爆全国革命。但社会民主党主导的全国工会和大部分工人并未响应，汉堡警察迅速增援、逐条街道围剿，起义者在寡不敌众下撤退，领导层流亡莫斯科，全国数千名共产党人被捕。起义失败标志着战后欧洲革命浪潮的终结，俄共内部据此认定短期内无法指望西方革命成功，转而强化“一国社会主义”路线；德国左翼的内耗与失血，则让街头暴力的主动权逐渐落入右翼民兵之手。',
    'geHamburg', secondaryNote, { day: 23, location: '汉堡 · 巴姆贝克工人区' }),
  record('beer-hall-putsch', 11, '政治', '啤酒馆暴动，希特勒第一次夺权失败', '一场滑稽的未遂政变，却把纳粹头目送进全国舆论中心。',
    '11月8日晚，[[hitler|希特勒]]率冲锋队闯入慕尼黑贝格布劳凯勒啤酒馆，扣押正在讲演的巴伐利亚三巨头，宣布发动“民族革命”、组建临时政府，次日又与鲁登道夫率约2000名纳粹党徒向市中心进军，试图先控制巴伐利亚再进军柏林。军警在统帅堂附近开枪拦阻，16名纳粹分子和4名警察死亡，希特勒两天后被捕、次年被判五年监禁（实际服刑约九个月），在兰茨贝格监狱口授《我的奋斗》。暴动失败让希特勒认识到无法以政变推翻共和国，出狱后转而走“合法革命”的选举路线，纳粹运动从巴伐利亚边缘小团体变为全国知名的政治力量。',
    'gePutsch', secondaryNote, { day: 8, location: '慕尼黑 · 贝格布劳凯勒啤酒馆', actors: ['hitler'], featured: true }),
  record('rentenmark-currency-reform', 11, '经济', '地产抵押马克发行，恶性通胀戛然而止', '以土地为锚的新货币和铁腕信贷纪律救活了马克。',
    '11月15日，在财政专家沙赫特主持下，德国发行以全国土地和工业资产为抵押担保的新货币“地产抵押马克”（Rentenmark），以1新马克兑1万亿旧马克的比率收兑废纸般的纸马克，同时严格限制帝国银行对政府的信贷敞口、叫停赤字货币化。新货币没有黄金储备、全靠制度纪律和公众信任支撑，却奇迹般地稳住了物价，恶性通胀在数周内终结，市场秩序、储蓄意愿和税收基础逐步恢复。改革保住了魏玛共和国的经济命脉，却让中产阶层对纸币和民主制度的信任永久受损，1924年道威斯计划随后为这套新秩序接上了美国资本的输血管。',
    'geRentenmark', secondaryNote, { day: 15, location: '柏林' }),
]
