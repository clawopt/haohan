import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1923, 'italy')

export const itSources1923 = {
  itMVSN: { name: '英文维基百科 · Voluntary Militia for National Security', url: 'https://en.wikipedia.org/wiki/Voluntary_Militia_for_National_Security' },
  itCorfu: { name: '英文维基百科 · Corfu Incident', url: 'https://en.wikipedia.org/wiki/Corfu_incident' },
  itAcerbo: { name: '英文维基百科 · Acerbo Law', url: 'https://en.wikipedia.org/wiki/Acerbo_Law' },
  itDeStefani: { name: '英文维基百科 · Alberto de’ Stefani', url: 'https://en.wikipedia.org/wiki/Alberto_de%27_Stefani' },
}

export const itEvents1923: HistoryEvent[] = [
  record('mvsn-fascist-militia-nationalized', 1, '军事', '黑衫军改编为国家安全志愿民兵', '街头党卫队被收编为国家武装，法西斯暴力获得合法编制。',
    '1月14日，[[mussolini|墨索里尼]]政府发布法令，把各地法西斯战斗队整合为“国家安全志愿民兵”（MVSN），由国王名义统率、实际听命于法西斯党领袖，成员约20万人，宣誓效忠国家而非政党的文字只是遮羞布。此举一方面把进军罗马以来无法无天的黑衫队纳入正规纪律和薪饷体系、约束了地方头目私斗，另一方面让法西斯党拥有了独立于皇家陆军之外的常备武装，民兵骨干随后被派往各地镇压工会和反法西斯团体。党派武装国家化是独裁体制的关键一步：意大利从此同时存在两套武装，国王和旧精英对政权的约束力被进一步掏空。',
    'itMVSN', secondaryNote, { day: 14, location: '罗马', actors: ['mussolini'] }),
  record('corfu-incident', 8, '外交', '科孚事件，意大利炮轰并占领希腊岛屿', '墨索里尼以海军巨炮试探国联，竟赢得赔款全身而退。',
    '8月27日，划定希阿边界的国际委员会中的意大利代表特利尼将军一行在希腊境内遇害，[[mussolini|墨索里尼]]拒绝希腊的调查和道歉建议、发出限24小时答复的最后通牒，31日即派军舰炮轰并出兵占领科孚岛，造成多名平民和难民儿童死亡。希腊向国际联盟申诉，意大利却以退出国联相威胁，最终在大使会议调停下迫使希腊支付5000万里拉赔款、道歉并为死者举行荣誉葬礼，意军9月27日撤出科孚。事件是对国联集体安全机制的第一次重大考验：侵略方未受任何制裁反而获利，极大鼓舞了墨索里尼的冒险倾向，也让欧洲小国看清了国联在大国意志面前的虚弱。',
    'itCorfu', secondaryNote, { day: 31, location: '希腊 · 科孚岛 · 罗马', actors: ['mussolini'] }),
  record('acerbo-law-passed', 11, '政治', '《阿切尔博法》通过，选举多数奖制度落地', '议会自己投票通过了埋葬议会民主的选举法。',
    '11月18日，意大利议会在黑衫队在场外的武力恫吓下通过法西斯党人阿切尔博起草的新选举法：得票最多且超过25%门槛的政党可独占众议院三分之二议席，其余政党按比例分配剩下三分之一。[[mussolini|墨索里尼]]靠混合内阁中的自由派、人民党议员倒戈，再辅以对反对派的公开威胁，使法案以压倒性票数过关。自由派政客幻想此法能稳定政府、把法西斯重新纳入宪政轨道，实际上却为1924年大选法西斯合法攫取绝对多数铺平道路；马泰奥蒂在辩论中激烈反对此法，半年后即遭法西斯打手暗杀，议会民主的棺木已被亲手钉牢。',
    'itAcerbo', secondaryNote, { day: 18, location: '罗马 · 众议院', actors: ['mussolini'], featured: true }),
  record('de-stefani-liberalization-economy', 3, '经济', '德·斯特凡尼推行自由放任经济改革', '减税、私有化与放松管制换来了法西斯政权初期的景气。',
    '1923年，墨索里尼内阁的财政大臣阿尔贝托·德·斯特凡尼推行一系列自由主义色彩浓厚的改革：削减直接税和战时超额利润税、取消部分价格与外汇管制、把国营电话网络和部分官营企业私有化、放松企业设立限制并压缩政府开支。配合1921—1922年衰退后的自然复苏，意大利工业产出和出口回升、预算趋向平衡，中产阶级和工业家对政权的经济治理信心增强。但这套自由放任路线与法西斯党的行会国家意识形态存在根本张力，1925年德·斯特凡尼在通胀压力下被解职，政策随即转向国家干预和社团主义，1923年的“经济自由化”成为法西斯统治史上一段耐人寻味的插曲。',
    'itDeStefani', monthOnlyNote, { location: '罗马 · 意大利全境' }),
]
