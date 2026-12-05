import type { Category, HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1936 年中国：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 chinaSeptember1936.ts） =====
// September 1936 in China: the shift to "press Chiang to resist Japan", the
// Beihai incident, the end of the Liangguang incident, and the Fengtai clash.
const chinaSeptember1936Sources = {
  octSeptCnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1936年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415984.html' },
  septCnBeihai: { name: '广西地情网 · 1936年“北海事件”', url: 'http://www.gxdfz.org.cn/flbg/gxzhizui/ls/201612/t20161227_35217.html' },
  septCnLiangguang: { name: '人民网 · 七、西安事变及其和平解决（两广事变）', url: 'http://dangshi.people.com.cn/n/2015/0526/c396421-27057784.html' },
  septCnFengtai: { name: '人民网 · 日军挑起两次“丰台事件”', url: 'http://dangshi.people.com.cn/n/2014/0710/c85037-25265606.html' },
  septCnXimen: { name: '人民网 · 共产党人与抗日民族统一战线（牺盟会）', url: 'http://dangshi.people.com.cn/n/2015/0617/c396365-27168758-3.html' },
}

type SourceIdSep = keyof typeof chinaSeptember1936Sources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdSep,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep36-cn-${id}`, year: 1936, month: 9, country: 'china', day,
    date: `1936年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaSeptember1936Events: HistoryEvent[] = [
  recordSep('bi-chiang-resist', 1, '政治', '中共中央发出《关于逼蒋抗日问题的指示》', '陕北 · 保安',
    '中共中央放弃“抗日反蒋”口号，确定“逼蒋抗日”的总方针。',
    '9月1日，中共中央向党内发出《关于逼蒋抗日问题的指示》，指出在日本继续进攻、全国民族革命运动继续发展的条件下，蒋军全部或大部有参加抗日的可能，“我们的总方针应是逼蒋抗日”。9月17日，中共中央又发出相关指示，进一步说明放弃反蒋口号的必要性。\n\n方针转变是中共统一战线政策的重要节点，不等于国共合作当天形成；此后的谈判、西安事变与1937年合作在后续展开。具体文件文本、党内传达与谈判安排须据党史档案。本条只记9月1日指示。',
    [], ['cpc-central'], 'octSeptCnCpc', {
      topicIds: ['united-front'],
      evidenceNote: '中国共产党新闻网大事记与人民网资料记9月1日中共中央发出《关于逼蒋抗日问题的指示》、总方针改为“逼蒋抗日”；文件全文与传达记录未逐条核对。',
    }),
  recordSep('beihai-incident', 3, '外交', '北海事件发生', '广东 · 北海（今广西）',
    '日本间谍中野顺三在北海被刺杀，日本借机派舰施压。',
    '9月3日，在北海以“丸一药行”老板身份活动的日本间谍中野顺三被当地抗日力量刺杀，时称“北海事件”或“九三事件”。事件发生后，日本政府向南京国民政府提出交涉，并于9月10日命驻上海、青岛的驱逐舰南下北海，形成军事压力。中方将事件作为治安案件处理，展开外交交涉。\n\n北海事件是1936年中日冲突加剧的节点，具体策划、交涉与日舰行动须据中日双方档案。本条只记事件发生。',
    [], ['nanjing-government'], 'septCnBeihai', {
      evidenceNote: '广西地情网与中新网资料记9月3日北海事件、9月10日日本海军派舰南下；刺杀策划与交涉细节未逐条核对。',
    }),
  recordSep('liangguang-settled', 14, '政治', '两广事变平息', '广西 · 南宁',
    '李宗仁、白崇禧通电服从中央，两广事变和平解决。',
    '9月14日，李宗仁、白崇禧通电服从中央，两广事变平息。此前蒋介石调集军队围困广西，经居正、程潜等调停，国民政府于9月6日收回原任命，改任李宗仁为广西绥靖公署主任、白崇禧为军事委员会委员；李、白随后通电服从中央。\n\n两广事变以和平方式结束，避免了国民党内部大规模内战，也为抗日统一战线的形成减少了一重障碍。具体谈判、任命与通电文本须据档案。本条只记事变平息。',
    [], ['nanjing-government'], 'septCnLiangguang', {
      topicIds: ['united-front'],
      evidenceNote: '人民网党史资料记9月6日国民政府收回成命、14日李宗仁白崇禧通电服从中央、事变平息；谈判与通电原文未逐条核对。',
    }),
  recordSep('fengtai-incident', 18, '军事', '第二次丰台事件', '北平 · 丰台',
    '日军包围第二十九军驻丰台兵营，迫使中国军队移防。',
    '9月18日，日军外出演习部队在丰台正阳街与中国第二十九军第三十七师孙香亭连相遇，双方发生冲突，连长孙香亭被日军扣留。日军随后包围第二十九军驻丰台兵营，双方对峙一夜。最终第二十九军高层妥协，将驻军移防至丰台东南的赵王庄、新林庄，此次冲突被称为“第二次丰台事件”。\n\n丰台事件是卢沟桥事变前日军在华北步步进逼的重要节点，具体兵力、交涉与移防命令须据战史档案。本条只记事件与移防结果。',
    [], ['nanjing-government'], 'septCnFengtai', {
      evidenceNote: '人民网与央视资料记9月18日第二次丰台事件、日军包围第二十九军兵营、中国军队移防；交涉细节与部队番号未逐条核对。',
    }),
  recordSep('ximen-founded', 18, '政治', '山西牺牲救国同盟会在太原成立', '山西 · 太原',
    '山西牺牲救国同盟会成立，阎锡山任会长，成为山西抗日统一战线的重要组织。',
    '9月18日，山西牺牲救国同盟会（简称牺盟会）在太原成立，阎锡山任会长。牺盟会由山西地方当局与进步青年、中共地下党员合作推动，以抗日救亡为宗旨，此后举办训练班并组建山西新军。11月，薄一波等到太原接办并改组牺盟会。\n\n牺盟会是山西特殊形式的统一战线组织，不等于山西政权当天完全转向抗日；其发展、与阎锡山的关系及新军建设须据山西党史档案。本条只记成立。',
    [], [], 'septCnXimen', {
      topicIds: ['united-front'],
      evidenceNote: '人民网与太原市党史资料记9月18日牺盟会在太原成立、阎锡山任会长；成立文件与组织细节未逐条核对。',
    }),
]

// ===== 10 月（原 chinaOctober1936.ts） =====
// October 1936 in China: the three Red Armies meet, Lu Xun dies in Shanghai,
// and the Fourth Front Army crosses the Yellow River at Hubokou.
const chinaOctober1936Sources = {
  oct36CnShih: { name: '共产党员网 · 百年瞬间：红军三大主力胜利会师', url: 'https://www.12371.cn/2021/10/09/VIDE1633740241787329.shtml' },
  oct36CnDsw: { name: '中共中央党史和文献研究院 · 党史百年·天天读：10月9日', url: 'https://www.dswxyjy.org.cn/GB/434461/434471/434551/index.html' },
  oct36CnLuXun: { name: '人民网 · 揭秘鲁迅后事：灵桌上放着笔纸和墨水', url: 'http://culture.people.com.cn/n1/2016/1103/c22219-28831135.html' },
  oct36CnFuneral: { name: '上海市民政局 · 鲁迅先生丧仪一幕', url: 'https://mzj.sh.gov.cn/lnb-wsws/20221027/43b6ad55da214f6e95a41787ee55cd40.html' },
  oct36CnRiver: { name: '靖远县人民政府 · 虎豹口渡河', url: 'https://www.jingyuan.gov.cn/jyhg/gmyz/art/2023/art_2b58ec5cee9647c984b2ba880ee07415.html' },
}

type SourceIdOct = keyof typeof chinaOctober1936Sources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdOct,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct36-cn-${id}`, year: 1936, month: 10, country: 'china', day,
    date: `1936年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaOctober1936Events: HistoryEvent[] = [
  recordOct('huining-meeting', 9, '军事', '红一、红四方面军在会宁会师', '甘肃 · 会宁',
    '红军总部和红四方面军总指挥部到达会宁，与红一方面军会师。',
    '10月9日，朱德、张国焘、徐向前、陈昌浩率红军总部和红四方面军总指挥部到达甘肃会宁，与红一方面军会师。此时红二方面军仍在长征途中，三大主力会合的大势已经形成。\n\n会宁会师是红军三大主力会师的第一步，不等于三大主力当天全部会合；红二方面军于10月22日在将台堡与红一方面军会师。具体部队番号、行军路线与会师仪式须据战史档案。本条只记会宁会师。',
    ['zhu'], ['cpc-central'], 'oct36CnShih', {
      references: ['oct36CnDsw'],
      evidenceNote: '共产党员网与中央党史和文献研究院资料记10月9日红军总部和红四方面军总指挥部到会宁、与红一方面军会师；部队番号与行军细节未逐条核对。',
    }),
  recordOct('luxun-dies', 19, '文化', '鲁迅在上海逝世', '上海',
    '文学家、思想家鲁迅在上海病逝，年55岁。',
    '10月19日清晨5时25分，鲁迅在上海大陆新村寓所病逝，年55岁。当天下午遗体移至万国殡仪馆，20日至21日各界民众前往瞻仰遗容，22日安葬于上海万国公墓。\n\n鲁迅逝世是1936年中国文化界的重大事件，葬礼成为各界救亡力量的公开表达。具体病情、临终情形与治丧安排须据日记、书信与报刊；本条只记逝世。',
    [], [], 'oct36CnLuXun', {
      evidenceNote: '人民网与上海市民政局资料记10月19日鲁迅在上海逝世、遗体移至万国殡仪馆；病情与临终记录未逐条核对。',
    }),
  recordOct('jiangtaibao-meeting', 22, '军事', '红一、红二方面军在将台堡会师', '甘肃 · 隆德 · 将台堡（今宁夏西吉）',
    '红二方面军到达将台堡，与红一方面军会师，红军三大主力胜利会师。',
    '10月22日，红二方面军到达甘肃隆德将台堡（今属宁夏西吉），与红一方面军会师。至此，红一、红二、红四方面军三大主力全部会合，红军长征胜利结束。\n\n将台堡会师是三大主力会师的完成节点，不等于长征中的所有部队与人员当天均已集中；后续整编、作战与西路军行动在此后展开。具体部队、路线与会师经过须据战史档案。本条只记将台堡会师。',
    [], ['cpc-central'], 'oct36CnDsw', {
      references: ['oct36CnShih'],
      evidenceNote: '中央党史和文献研究院与共产党员网资料记10月22日红二方面军在将台堡与红一方面军会师、三大主力会师完成；部队与路线细节未逐条核对。',
    }),
  recordOct('luxun-funeral', 22, '社会', '上海各界为鲁迅送葬', '上海',
    '鲁迅葬仪在上海举行，各界民众送葬至万国公墓。',
    '10月22日下午，鲁迅葬仪在上海举行。送葬队伍从胶州路万国殡仪馆出发，前往西郊万国公墓，沿途民众肃立致哀。蔡元培主持追悼会，沈钧儒致悼词，宋庆龄等发表演讲；灵柩上覆盖“民族魂”旗帜。\n\n葬仪是鲁迅逝世的公共环节，也显示1936年上海文化界与救亡运动的广泛动员。具体送葬人数、路线与演讲内容在不同记述中略有差异；本条只记葬仪与安葬。',
    [], [], 'oct36CnFuneral', {
      references: ['oct36CnLuXun'],
      evidenceNote: '上海市民政局与人民网资料记10月22日鲁迅葬仪、送葬至万国公墓及追悼会；送葬人数与路线细节未逐条核对。',
    }),
  recordOct('hubokou-crossing', 24, '军事', '红四方面军强渡黄河', '甘肃 · 靖远 · 虎豹口',
    '红四方面军红三十军在靖远虎豹口强渡黄河，开始执行宁夏战役计划。',
    '10月24日晚，红四方面军红三十军在甘肃靖远虎豹口强渡黄河。政委李先念等指挥部队以木船和筏子渡河，突破对岸守军防线。随后红九军和红四方面军总指挥部等部陆续渡河，共一万七千余人进入河西。\n\n渡河是宁夏战役计划的组成部分，也拉开了红军在河西走廊作战的序幕；西路军军政委员会在11月成立，渡河部队此后称西路军。具体渡河时间、兵力与会战经过须据战史档案。本条只记虎豹口强渡。',
    [], ['cpc-central'], 'oct36CnRiver', {
      evidenceNote: '靖远县人民政府与甘肃省红色纪念馆资料记10月24日晚红三十军在虎豹口强渡黄河、后续一万七千余人渡河；具体战斗细节与兵力数字未逐条核对。',
    }),
]

// ===== 11 月（原 chinaNovember1936.ts） =====
// November 1936 in China: the Suiyuan campaign, the battle of Shanchengbao,
// the arrest of the "Seven Gentlemen", and the Shanghai mill strike.
const chinaNovember1936Sources = {
  nov36CnChronology: { name: '中国共产党新闻网 · 中国共产党大事记·1936年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415984.html' },
  nov36CnShanchengbao: { name: '中国共产党新闻网 · 红军长征的最后一战：山城堡战役', url: 'https://cpc.people.com.cn/n1/2023/0306/c443712-32637598.html' },
  nov36CnSuijiang: { name: '人民网 · “全国抗战之先声”——纪念绥远抗战80周年', url: 'http://dangshi.people.com.cn/n1/2016/1201/c85037-28918020.html' },
  nov36CnDong: { name: '中国共产党新闻网 · 董其武将军的抗日岁月', url: 'http://cpc.people.com.cn/n1/2025/0910/c443712-40560621.html' },
  nov36CnQi: { name: '人民网 · 资料中心：11月23日“七君子事件”', url: 'http://cpc.people.com.cn/BIG5/64162/64165/72301/72328/index.html' },
  nov36CnStrike: { name: '上海市普陀区人民政府 · 怒潮澎湃昌化桥（上海日商纱厂工人反日大罢工纪念地）', url: 'https://www.shpt.gov.cn/xfdt-bmshsjpz/20230918/914804.html' },
}

type SourceIdNov = keyof typeof chinaNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdNov,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `nov36-cn-${id}`, year: 1936, month: 11, country: 'china', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaNovember1936Events: HistoryEvent[] = [
  recordNov('mill-strike', 8, '社会', '上海日商纱厂工人举行反日大罢工', '上海',
    '上海沪东、沪西日商纱厂工人相继罢工，参加者达四万余人。',
    '11月，在中共纱厂工作委员会的领导下，上海沪东、沪西日商纱厂工人先后罢工。11月8日，内外棉等七家纱厂约一万五千名工人率先罢工，随后大康、上海、公大等厂工人陆续加入，全市参加罢工人数达四万余人，是五卅运动以来日商纱厂规模最大的一次反日大罢工。\n\n罢工把工人经济诉求与抗日救亡联系起来，形成年底上海抗日救亡运动的重要一环。各厂罢工并非同日开始，结束时间与具体协议须据工运档案；本条以11月8日作为大规模罢工展开的节点。',
    [], [], 'nov36CnStrike', {
      evidenceNote: '上海市普陀区政府纪念地资料与工运史料记1936年11月上海日商纱厂四万余人罢工、11月8日七厂一万五千人先行罢工；各厂起止与协议未逐条核对。',
    }),
  recordNov('honggeertu-battle', 13, '战役', '红格尔图战役', '绥远 · 红格尔图',
    '傅作义部在红格尔图击退日伪军进攻，取得绥远抗战首胜。',
    '11月13日起，日伪军向绥远红格尔图发动进攻。傅作义部署彭毓斌、董其武等部坚守并反击，至18日凌晨发起总攻，击退日伪军。红格尔图之战是绥远抗战的首战，为随后收复百灵庙创造了条件。\n\n战斗属于绥远抗战的一部分，具体兵力、伤亡与日伪军番号在不同记述中略有差异；本条采用11月13日至18日的作战范围。',
    [], [], 'nov36CnSuijiang', {
      references: ['nov36CnDong'],
      precision: 'range', endDay: 18, date: '1936年11月13日—18日',
      evidenceNote: '人民网纪念绥远抗战80周年文章与董其武传记资料记11月13日起红格尔图作战、18日凌晨总攻；兵力与伤亡数字未逐条核对。',
    }),
  recordNov('shanchengbao-battle', 21, '军事', '山城堡战役', '甘肃 · 环县 · 山城堡',
    '红军三大主力会师后联合作战，在山城堡歼灭国民党军胡宗南部一部。',
    '11月21日下午至22日中午，红一、红二、红四方面军三大主力在甘肃环县山城堡地区联合作战，对国民党军胡宗南部实施歼灭性打击，全歼其一个多旅。战役由彭德怀等指挥，是红军会师后的首次重大军事胜利，也被视为长征的最后一战。\n\n山城堡战役发生在西安事变前不到一个月，军事上的胜利与随后停止内战、共同抗日的政治转折相互衔接。具体参战部队、伤亡与缴获数字在不同战史中略有差异；本条采用11月21日至22日的作战范围。',
    ['peng'], ['cpc-central'], 'nov36CnShanchengbao', {
      precision: 'range', endDay: 22, date: '1936年11月21日—22日',
      references: ['nov36CnChronology'],
      evidenceNote: '中国共产党新闻网与新华网资料记11月21日下午至22日中午山城堡战役、歼灭胡宗南部一个多旅；参战部队与伤亡数字未逐条核对。',
    }),
  recordNov('seven-gentlemen-arrest', 23, '政治', '“七君子”在上海被捕', '上海',
    '全国各界救国联合会领导人沈钧儒、章乃器等七人被国民党当局逮捕。',
    '11月23日凌晨，国民党当局以“危害民国”等罪名在上海逮捕全国各界救国联合会领导人沈钧儒、章乃器、邹韬奋、李公朴、王造时、沙千里、史良七人，时称“七君子事件”。七人随后被押往江苏高等法院第二分院，1937年4月被正式起诉。\n\n逮捕发生在抗日救亡运动高涨与国共谈判并行的背景下，激起全国舆论抗议，也成为1937年救国会与国民党当局冲突的焦点。具体罪名、审讯与保释交涉须据司法档案；本条只记逮捕。',
    [], ['nanjing-government'], 'nov36CnQi', {
      topicIds: ['united-front'],
      evidenceNote: '人民网资料中心“11月23日”条目记1936年11月23日七君子在上海被捕；起诉书与审讯记录未逐条核对。',
    }),
  recordNov('bailingmiao-victory', 24, '战役', '百灵庙大捷', '绥远 · 百灵庙',
    '傅作义部收复百灵庙，歼灭日伪军一部。',
    '11月23日夜，傅作义部冒着严寒秘密向百灵庙进发，24日零时发起总攻，激战至上午收复百灵庙，毙伤俘日伪军一千三百余人，缴获枪炮、电台与物资。百灵庙是绥北交通、宗教与军事要地，收复后挫败了日军西侵绥远的计划。\n\n百灵庙大捷是绥远抗战的关键胜利，与红格尔图之战共同构成“全国抗战之先声”。具体参战部队、伤亡与缴获数字在不同记述中略有差异；本条只记收复日期与结果。',
    [], [], 'nov36CnSuijiang', {
      references: ['nov36CnDong'],
      evidenceNote: '人民网纪念绥远抗战80周年文章与中国军网资料记11月24日收复百灵庙、毙伤俘日伪军一千三百余人；具体数字与作战细节未逐条核对。',
    }),
]

// ===== 12 月（原 chinaDecember1936.ts） =====
// December 1936: after the Xi'an Incident, the CCP delegation arrives, the
// Song siblings mediate, and Chiang is released.
const chinaDecember1936Sources = {
  dec36CnZhou: { name: '中共中央党史和文献研究院 · 西安事变', url: 'https://www.dswxyjy.org.cn/n/2014/0107/c244520-24045602.html' },
  dec36CnSong: { name: '人民网 · 解密：张学良到底为什么送蒋介石回南京', url: 'http://dangshi.people.com.cn/n/2013/0315/c85037-20802800.html' },
  dec36CnTalks: { name: '中国共产党新闻网 · 西安事变及其和平解决', url: 'https://cpc.people.com.cn/GB/64107/65708/65722/4445224.html' },
  dec36CnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1936年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415984.html' },
  dec36CnJapan: { name: '人民网 · 日本对西安事变的“迅速反应”', url: 'http://dangshi.people.com.cn/n/2014/0605/c85037-25108728.html' },
}

type SourceIdDec = keyof typeof chinaDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdDec,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `dec36-cn-${id}`, year: 1936, month: 12, country: 'china', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaDecember1936Events: HistoryEvent[] = [
  recordDec('zhou-arrives-xian', 17, '政治', '周恩来等飞抵西安', '陕西 · 西安',
    '中共中央代表周恩来、秦邦宪、叶剑英等飞抵西安，与张学良、杨虎城会商和平解决。',
    '12月17日，周恩来、秦邦宪、叶剑英等作为中共中央代表乘张学良专机飞抵西安。周恩来到达后分别与张学良、杨虎城会谈，分析处置蒋介石的两种前途，力促事变和平解决。\n\n中共代表团的到达是西安事变转向和平解决的关键节点。周恩来的斡旋不等于南京与西安当天达成协议；三方谈判、宋子文宋美龄到西安与蒋介石获释在此后数日。具体会谈内容与军事部署须据档案。',
    ['zhouenlai', 'bogu', 'yejianying'], ['cpc-central'], 'dec36CnZhou', {
      topicIds: ['xian-incident'],
      references: ['dec36CnTalks'],
      evidenceNote: '中央党史和文献研究院与人民网资料记12月17日周恩来等飞抵西安、与张杨会谈；会谈记录与专机行程未逐条核对。',
    }),
  recordDec('song-siblings-xian', 22, '政治', '宋子文、宋美龄到达西安', '陕西 · 西安',
    '南京方面宋子文、宋美龄到达西安，参与营救蒋介石的谈判。',
    '12月22日，宋子文、宋美龄从南京到达西安。两人作为蒋介石的亲属与南京方面的代表，与张学良、杨虎城及中共代表周恩来等接触，推动和平解决。\n\n宋氏兄妹到西安是南京与西安直接谈判的节点，不等于蒋介石当天已获释；谈判在12月23日至24日进行，达成六项协议后蒋介石才被释放。具体会谈、协议与各方让步须据档案。',
    ['chiang'], ['nanjing-government'], 'dec36CnSong', {
      topicIds: ['xian-incident'],
      evidenceNote: '人民网文章记12月22日宋子文、宋美龄到达西安并参与谈判；会谈记录与协议文本未逐条核对。',
    }),
  recordDec('six-agreements', 24, '政治', '西安三方谈判达成六项协议', '陕西 · 西安',
    '张学良、杨虎城与南京方面及中共代表谈判，达成停止内战、一致抗日等六项协议。',
    '12月23日至24日，张学良、杨虎城与南京方面代表宋子文、宋美龄及中共代表周恩来在西安谈判，达成六项协议，内容包括停止内战、一致抗日、释放政治犯、保障民主权利等。蒋介石口头承诺“决不打内战”“一定要抗日”。\n\n六项协议是西安事变和平解决的核心成果，但协议主要是口头与政治承诺，不是正式签署的条约；具体条款、执行与后续国共谈判须据档案。本条以12月24日作为协议达成的节点。',
    ['zhouenlai', 'chiang', 'yanghucheng'], ['cpc-central', 'nanjing-government'], 'dec36CnSong', {
      topicIds: ['xian-incident', 'united-front'],
      precision: 'range', endDay: 24, date: '1936年12月23日—24日',
      evidenceNote: '人民网与党史资料记12月23日至24日谈判、六项协议及蒋介石口头承诺；协议原文与谈判记录未逐条核对。',
    }),
  recordDec('chiang-released', 25, '政治', '蒋介石获释，张学良送其回南京', '陕西 · 西安 → 河南 · 洛阳',
    '西安各方释放蒋介石，张学良陪同蒋介石飞离西安前往南京。',
    '12月25日，在蒋介石承诺停止内战、一致抗日后，西安各方同意释放蒋介石。张学良陪同蒋介石乘飞机离开西安，经洛阳前往南京。\n\n蒋介石获释是西安事变和平解决的标志性节点，但张学良到南京后即被扣留，东北军与十七路军的善后仍在继续。具体起飞时间、随行人员与南京方面的接待须据档案；本条只记获释与离西安。',
    ['chiang', 'zhangxueliang', 'yanghucheng'], ['nanjing-government', 'northeast-army'], 'dec36CnSong', {
      topicIds: ['xian-incident'],
      evidenceNote: '人民网文章记12月25日蒋介石获释、张学良送其回南京；起飞时间与随行人员未逐条核对。',
    }),
  recordDec('zhang-detained', 26, '政治', '张学良在南京被扣留', '江苏 · 南京',
    '张学良送蒋介石到南京后被扣留，随后受军事审判。',
    '12月26日，张学良送蒋介石抵达南京后即被扣留。南京方面随后组织高等军法会审，以“首谋伙党，对于上官为暴行胁迫”等罪名判处张学良有期徒刑十年。\n\n张学良被扣是西安事变善后的重要转折，表明蒋介石并未真正兑现全部承诺；东北军与十七路军的善后、国共谈判在此后继续。具体审判、特赦与长期软禁须据档案；本条只记抵达南京后被扣。',
    ['zhangxueliang', 'chiang'], ['nanjing-government'], 'dec36CnSong', {
      topicIds: ['xian-incident'],
      evidenceNote: '人民网与党史资料记12月26日张学良抵南京后被扣、随后受审；审判记录与特赦文件未逐条核对。',
    }),
  recordDec('japan-reaction', 15, '外交', '日本关东军要求南京政府“反共防共”', '中国 · 北平 / 日本 · 东京',
    '日本关东军公开要求南京政府实行反共防共，并表示不惜给予援助。',
    '12月15日，日本关东军公开要求南京国民政府实行“反共防共”，并表示日本方面将“不惜给予援助”。日本驻华使馆助理武官今井武夫在北平对记者称，日本愿在“扑灭容共主义”上给予支援。\n\n日本的态度是西安事变国际反应的一部分：日本反对张杨联共抗日，希望南京继续内战。日本的外交表态不等于南京政府接受其要求；具体交涉与日本军部会议须据日本档案。本条只记关东军公开表态。',
    [], ['japan'], 'dec36CnJapan', {
      topicIds: ['xian-incident'],
      evidenceNote: '人民网《日本对西安事变的“迅速反应”》记12月15日关东军公开要求反共防共；日本档案与军部会议记录未逐条核对。',
    }),
]

// ===== 西安事变起始日内联条目（原 xian.ts） =====
const xianEvents: HistoryEvent[] = [
  legacyEvent(1936, 'china', 12, '1936年12月12日', '西安事变发生', '张学良、杨虎城发动兵谏，提出停止内战、一致抗日等主张。',
    '1936年12月12日，[[zhangxueliang|张学良]]、[[yanghucheng|杨虎城]]扣留了来西安督促“剿共”的[[chiang|蒋介石]]，并通电全国，提出停止内战、一致抗日等八项主张。事变此后进入政治交涉和谈判阶段。\n\n本条记录事变发生的起始日。1937年关于西安善后的文电、调停与驻防交涉在各自发生的年份另行收录，不把善后日期改写为事变发生日。',
    '政治', ['zhangxueliang', 'yanghucheng', 'chiang'], 'xianOrigin', {
      id: 'xian-incident-1936-12-12', day: 12, precision: 'day', location: '西安、临潼',
      topicIds: ['xian-incident', 'united-front'], featured: true,
      evidenceNote: '所引纪录片解说全文明确记载1936年12月12日事变发生及通电主张；为机构网站转载的历史解说，不宣称已逐项校读同期原始文电。',
    }),
]

export const cnSources1936: Record<string, { name: string; url: string }> = {
  ...chinaSeptember1936Sources,
  ...chinaOctober1936Sources,
  ...chinaNovember1936Sources,
  ...chinaDecember1936Sources,
}

export const cnEvents1936: HistoryEvent[] = [
  ...chinaSeptember1936Events,
  ...chinaOctober1936Events,
  ...chinaNovember1936Events,
  ...chinaDecember1936Events,
  ...xianEvents,
]
