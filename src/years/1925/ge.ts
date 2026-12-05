import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1925, 'germany')

export const geSources1925 = {
  geEbert: { name: '英文维基百科 · Friedrich Ebert', url: 'https://en.wikipedia.org/wiki/Friedrich_Ebert' },
  geHindenburg: { name: '英文维基百科 · Paul von Hindenburg', url: 'https://en.wikipedia.org/wiki/Paul_von_Hindenburg' },
  geRuhrExit: { name: '英文维基百科 · Occupation of the Ruhr', url: 'https://en.wikipedia.org/wiki/Occupation_of_the_Ruhr' },
  geLocarno: { name: '英文维基百科 · Locarno Treaties', url: 'https://en.wikipedia.org/wiki/Locarno_Treaties' },
}

export const geEvents1925: HistoryEvent[] = [
  record('ebert-dies-republic-loses-anchor', 2, '政治', '总统艾伯特病逝，魏玛共和国失去社民党锚点', '一个马鞍匠出身的社会民主党人，曾在革命与复辟之间苦苦撑住共和。',
    '2月28日，魏玛共和国首任总统、社会民主党人弗里德里希·艾伯特因阑尾炎术后并发症在柏林去世，享年54岁。他在1918年革命高潮中接掌帝国、镇压斯巴达克起义并主导制宪，是共和国最主要的制度支柱，却长期承受左右两翼的夹击：左翼骂他是工人阶级叛徒，右翼民族主义者则用无休止的诽谤诉讼羞辱他，去世前仍在一起侮辱案中出庭。艾伯特之死使总统职位这个本就权限巨大的位置需要直选填补，共和派各党一时找不到足以服众的共同候选人，而民族主义势力趁机推出老牌军国主义象征。魏玛宪法设计的总统紧急权力（第48条）即将落入一个并不认同共和的人手中，共和国在看似稳定的道威斯景气中，悄悄失去了最重要的政治保险。',
    'geEbert', secondaryNote, { day: 28, location: '柏林' }),
  record('hindenburg-elected-president', 4, '政治', '兴登堡当选总统，旧帝制精英重返权力中心', '坦能堡的英雄以77岁高龄入主总统府，共和国把军刀迎进了自己的心脏。',
    '艾伯特去世后的总统选举经过两轮投票，4月26日第二轮中，一战陆军元帅、坦能堡战役英雄[[hindenburg|保罗·冯·兴登堡]]以48.3%选票击败中间派候选人马克斯，成为魏玛共和国第二任民选总统。他的当选是民族主义右翼的重大胜利：总统府从此由一位自认对德皇负责、视共和体制为权宜之计的旧普鲁士军人坐镇，军官团、容克地主和重工业巨头重新获得直达国家元首的通道。兴登堡上任初期尚能按宪法惯例行事、容忍议会内阁，但他保留的第48条紧急权力和对社民党的本能排斥，使总统府逐渐成为议会民主之外的权力备份。1933年正是这位老元帅的签字把希特勒送上总理宝座，1925年的选举结果已为这一幕埋下制度伏笔。',
    'geHindenburg', secondaryNote, { day: 26, location: '柏林', actors: ['hindenburg'] }),
  record('ruhr-evacuation-completed', 7, '外交', '法比军队全部撤出鲁尔，占领时代落幕', '道威斯计划的第一笔赎金到账，德国用履约换回了工业心脏的主权。',
    '按照1924年伦敦协定的时间表，法国和比利时军队在1925年上半年分批撤离鲁尔，7月最后一批法军撤出杜塞尔多夫和杜伊斯堡，持续两年半的鲁尔占领正式结束，协约国对多特蒙德、埃森等地的军事管制和分离势力扶植一并收场。撤军是[[stresemann|施特雷泽曼]]“履约修约”路线的直接成果：德国以履行道威斯赔款计划和接受财政监督，换回了对本国工业心脏的完整主权，鲁尔的煤钢产能重新纳入德国经济体系，西部工业带迅速恢复。对法国而言，撤军意味着普恩加莱强制赔款政策的彻底失败和安全焦虑的重新抬头，其此后把防御希望更多寄托于马其诺防线和东部同盟条约。占领的和平结束为同年12月洛迦诺公约的签署创造了政治氛围，魏玛外交进入黄金五年。',
    'geRuhrExit', monthOnlyNote, { location: '鲁尔区 · 杜塞尔多夫' }),
  record('locarno-treaties-germany-reintegrated', 12, '外交', '洛迦诺公约签署，德国重返大国俱乐部', '施特雷泽曼用一纸西部边界保证换来国联席位和外交平等。',
    '12月1日，[[stresemann|施特雷泽曼]]代表德国与英、法、意、比、捷、波在伦敦签署洛迦诺公约：德法、德比边界得到集体保证、莱茵兰维持非军事化，德国承诺以和平方式解决一切争端，并据此获准加入国际联盟、获得国联行政院常任理事国席位。公约没有对德国东部边界提供同等保证，只安排德波、德捷仲裁条约，这一不对称既反映英国不愿为东欧担保，也为德国日后向东修订边界留下空间。对1925年的德国而言，洛迦诺是不折不扣的外交胜利：它以接受西部现状为代价，结束了战败国的孤立地位，重新取得与列强平等协商的大国身份，施特雷泽曼因此与白里安、张伯伦共获诺贝尔和平奖，魏玛共和国的国际声望达到顶点。',
    'geLocarno', secondaryNote, { day: 1, location: '洛迦诺 · 伦敦', actors: ['stresemann'], featured: true }),
]
