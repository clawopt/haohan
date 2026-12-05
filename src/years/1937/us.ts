import type { Category, HistoryEvent, CountryId, Entity } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年美国：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月（原 usaJanuary1937.ts） =====
// A dated meeting, letter, launch or announcement is a separate act. An
// appointment log does not establish what was decided, and a catalogue image
// displayed beside a day is not necessarily a document from that day.
const dayLogJan = (day: number) => {
  const suffix = day >= 11 && day <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] ?? 'th')
  return {
    name: `罗斯福总统图书馆 · 1937年1月${day}日白宫活动日志`,
    url: `https://www.fdrlibrary.marist.edu/daybyday/daylog/january-${day}${suffix}-1937/`,
  }
}
const paulingDayJan = (day: number) => ({
  name: `俄勒冈州立大学特藏 · 保林1937年1月${day}日科研档案`,
  url: `https://scarc.library.oregonstate.edu/coll/pauling/calendar/1937/01/${day}.html`,
})

const usaJanuarySources = {
  janUsSocialSecurityAct: { name: '美国社会保障署 · 1935年《社会保障法》原文', url: 'https://www.ssa.gov/history/35act.html#TITLE%20VIII' },
  janUsSocialSecurityHistory: { name: '美国社会保障署 · 制度历史常见问题', url: 'https://www.ssa.gov/history/hfaq.html' },
  janUsRoseBowl: { name: '匹兹堡大学图书馆 · 1937年玫瑰碗比赛馆藏著录', url: 'https://historicpittsburgh.org/islandora/object/pitt:FTBL15.UA' },
  janUsRoseBowlGuide: { name: '华盛顿大学体育部 · 1924—1944年玫瑰碗赛史', url: 'https://washington_ftp.sidearmsports.com/old_site/pdf/m-footbl/04-mg-hist-bowls.pdf' },
  janUsLog2: dayLogJan(2),
  janUsLog7: dayLogJan(7),
  janUsLog9: dayLogJan(9),
  janUsLog10: dayLogJan(10),
  janUsLog13: dayLogJan(13),
  janUsLog15: dayLogJan(15),
  janUsLog21: dayLogJan(21),
  janUsLog22: dayLogJan(22),
  janUsLog24: dayLogJan(24),
  janUsLog28: dayLogJan(28),
  janUsLog30: dayLogJan(30),
  janUsPauling: { name: '俄勒冈州立大学特藏 · 保林1937年1月逐日科研通信目录与转录', url: 'https://scarc.library.oregonstate.edu/coll/pauling/calendar/1937/01/index.html' },
  janUsPauling3: paulingDayJan(3),
  janUsPauling11: paulingDayJan(11),
  janUsPauling14: paulingDayJan(14),
  janUsPauling21: paulingDayJan(21),
  janUsPauling27: paulingDayJan(27),
  janUsPauling29: paulingDayJan(29),
  janUsDeJonge: { name: '《美国最高法院判例集》299 U.S. 353 · DeJonge v. Oregon（Justia转录）', url: 'https://supreme.justia.com/cases/federal/us/299/353/' },
  janUsDeJongeLibrary: { name: '罗斯福总统图书馆 · 1937年1月德容格案说明', url: 'https://www.fdrlibrary.marist.edu/daybyday/event/january-1937/' },
  janUsFlintTimeline: { name: '匹兹堡大学 Voices Across Time · 弗林特罢工教学资料（据Sidney Fine等研究）', url: 'https://voices.pitt.edu/LessonPlans/documents/LaborUnionsFlint.pdf' },
  janUsFlintHistory: { name: 'Stephen W. Sears · 弗林特静坐罢工史（American Heritage，1982年）', url: 'https://www.americanheritage.com/shut-goddam-plant' },
  janUsFlintDiary: { name: '弗林特工人Francis O’Rourke · 1936—1937年罢工日记（网络转录）', url: 'https://flintsitdown.com/' },
  janUsCongress: { name: '美国参议院历史办公室 · 第75届国会开会与党团领导', url: 'https://www.senate.gov/about/parties-leadership/republican-leader-front-and-center.htm' },
  janUsCongressStatute: { name: '美国政府出版局 · 第75届国会第一会期法律卷首与联合决议', url: 'https://www.govinfo.gov/content/pkg/STATUTE-50/pdf/STATUTE-50-Pg3.pdf' },
  janUsEternalRoad: { name: '库尔特·魏尔基金会 ·《永恒之路》首演与作品说明', url: 'https://mail.kwf.org/pages/ww-eternal-road.html' },
  janUsEternalRoadHistory: { name: 'Broadway World ·《永恒之路》1937年演出档案', url: 'https://melbourne.broadwayworld.com/shows/The-Eternal-Road-312520.html' },
  janUsBudget: { name: '圣路易斯联储FRASER · 美国政府1938财政年度预算原件与OCR', url: 'https://fraser.stlouisfed.org/title/budget-united-states-government-54/fiscal-year-ending-june-30-1938-18985/fulltext' },
  janUsBudgetChronology: { name: '圣路易斯联储FRASER ·《Commercial and Financial Chronicle》1937年2月5日：1月回顾', url: 'https://fraser.stlouisfed.org/files/docs/publications/cfc/bankquotation/cfc_19370205_bq.pdf' },
  janUsSpainPassports: { name: '新西兰国家图书馆 ·《Timaru Herald》1937年1月12日华盛顿11日电', url: 'https://paperspast.natlib.govt.nz/newspapers/THD19370112.2.49' },
  janUsBrownlow: { name: '美国参议院委员会 · Harold C. Relyea关于布朗洛报告的历史证词（2009年）', url: 'https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/TestimonyBioRelyea20091022.pdf' },
  janUsBrownlowCrs: { name: '美国国会研究处 · 总统顾问的任命、问责与国会监督（R40856）', url: 'https://d27r7ebsgu0es2.cloudfront.net/files/20140331_R40856_05686625491529087e0b03f06937db599a9da8f1.pdf' },
  janUsHenley: { name: '美国海军历史与遗产司令部 ·《美国海军战舰辞典》Henley II', url: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/h/henley-ii.html' },
  janUsHenleyPhotos: { name: 'NavSource · Henley DD-391建造与服役资料', url: 'https://www.navsource.net/archives/05/391.htm' },
  janUsAirCrash: { name: '加州上诉法院 · Johnson v. Western Air Express（1941年判决，FindLaw转录）', url: 'https://caselaw.findlaw.com/court/ca-court-of-appeal/1788595.html' },
  janUsAirCrashLocal: { name: '圣克拉丽塔KHTS地方史 · 1937年1月12日纽霍尔空难', url: 'https://www.hometownstation.com/santa-clarita-news/community-news/today-in-scv-history/today-in-scv-history-january-12-1937-plane-crash-near-newhall-results-in-5-dead-8-injured-578006' },
  janUsDownes: { name: '美国海军历史与遗产司令部 ·《美国海军战舰辞典》Downes II', url: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/d/downes-ii.html' },
  janUsDownesCovers: { name: 'Naval Cover Museum · Downes DD-375服役与纪念封', url: 'https://www.navalcovermuseum.org/wiki/DOWNES_DD_375' },
  janUsBlackLegionDate: { name: '电影评论家Derek Winnert ·《黑色军团》首映与发行纪日', url: 'https://www.derekwinnert.com/black-legion-1937-humphrey-bogart-erin-obrien-moore-dick-foran-ann-sheridan-robert-barrat-john-litel/' },
  janUsBlackLegionAfi: { name: '美国电影学会AFI ·《黑色军团》作品与保存说明', url: 'https://silver.afi.com/movies/detail/0100003975/' },
  janUsEdison: { name: '罗斯福总统图书馆 · 1937年1月18日查尔斯·爱迪生任命说明', url: 'https://www.fdrlibrary.marist.edu/daybyday/resource/january-1937-2/' },
  janUsFloodWeather: { name: '美国国家气象局威尔明顿办公室 · 1937年俄亥俄河洪水日期与河尺记录', url: 'https://www.weather.gov/iln/1937OhioRiverFlood' },
  janUsZion: { name: '美国政府出版局 · 1937年1月22日第2221号公告：锡安国家纪念地', url: 'https://www.govinfo.gov/content/pkg/STATUTE-50/pdf/STATUTE-50-Pg1809.pdf' },
  janUsFloodAppealStart: { name: '美国政府出版局 · 1937年1月23日第2222号洪灾募捐公告（1809号PDF第2页）', url: 'https://www.govinfo.gov/content/pkg/STATUTE-50/pdf/STATUTE-50-Pg1809.pdf#page=2' },
  janUsFloodAppeal: { name: '美国政府出版局 · 第2222号公告续文及1937年1月23日签署页', url: 'https://www.govinfo.gov/content/pkg/STATUTE-50/pdf/STATUTE-50-Pg1811.pdf' },
  janUsGuidingLight: { name: '美国电视学院口述历史档案 ·《指路明灯》广播首播日期', url: 'https://interviews.televisionacademy.com/news/guiding-light-celebrates-its-70th-anniversary' },
  janUsGuidingLightCbs: { name: 'CBS官方新闻稿 ·《指路明灯》1937年广播起源（2009年回顾）', url: 'https://www.paramountpressexpress.com/cbs-entertainment/releases/?view=21414' },
}

type SourceIdJan = keyof typeof usaJanuarySources
function recordJan(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJan, evidenceNote: string,
  references: SourceIdJan[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jan37-us-${id}`, year: 1937, month: 1, day, country: 'usa',
    date: `1937年1月${day}日`, precision: 'day', archive: true,
    category, title, location, summary, detail, source, evidenceNote, references,
    entities: [...new Set(['usa', ...actors])], factions: [], topicIds: [],
  }
}
const logEvidenceJan = '单一馆藏来源：已核对总统图书馆的逐日转录；该页提供原始日志扫描，本次未逐页校读扫描。日志可支持会见、参加者与记载时间，不能据访客身份补写谈话内容或政策结果。'
const catalogueEvidenceJan = '单一馆藏来源：已核对俄勒冈州立大学活动目录及档案号，未复核本条书信或笔记全文。日期为目录著录的写信或笔记日期，不等于收信日、论文发表日或研究成果完成日。'

const usaJanuaryEvents: HistoryEvent[] = [
  recordJan('payroll-tax', 1, '经济', '社会保障养老保险工资税进入实施期', '美国 · 全国',
    '1935年法律规定的养老保险工资税从1937年开始适用，社会保障制度进入征收阶段。',
    '1935年《社会保障法》第八编规定，养老保险有关的雇员工资税与雇主税从1937年开始适用；此前完成立法、登记和社会保障号码的发放，并不意味着已经开始征税。\n\n1月1日是工资税适用期的起点，不表示所有雇主都在这一天实际缴款。社会保障署的制度史确认首次征税在1937年1月；按月领取的持续性退休待遇到1940年才开始，不能写成1937年1月1日全国开始领取养老金。',
    'janUsSocialSecurityAct', '法律原文与社会保障署制度史相互核对：采用工资税法定适用期起点；不把法定起点、工资扣缴、财政入账和养老金支付混为一日。',
    ['janUsSocialSecurityHistory'], ['us-social-security']),
  recordJan('rose-bowl', 1, '文化', '匹兹堡大学在玫瑰碗赛击败华盛顿大学', '美国 · 加州帕萨迪纳',
    '大学橄榄球新年赛事中，匹兹堡队以21比0获胜。',
    '1937年1月1日，匹兹堡大学与华盛顿大学在帕萨迪纳玫瑰碗进行大学橄榄球比赛，匹兹堡队以21比0获胜。大学体育是这一时期美国公众文化与校园生活的一部分。\n\n日期和比分见匹兹堡大学图书馆比赛影像的馆藏著录，华盛顿大学体育部的赛史也记录同样比分。本条只记比赛结果，不据现代简介中“全国冠军”的说法推导当年存在统一冠军赛制。',
    'janUsRoseBowl', '馆藏著录与参赛大学赛史交叉核对：未观看原始比赛影像；图书馆详情页有访问验证，因此比赛细节不据影像补写。',
    ['janUsRoseBowlGuide']),
  recordJan('budget-meeting', 2, '经济', '罗斯福会见摩根索与代理预算局长贝尔', '美国 · 华盛顿白宫',
    '白宫日志记录财政部长和代理预算局长共同到访，随后一周发布预算咨文。',
    '总统图书馆1月2日的转录记载，12:15至13:18，罗斯福在白宫接见财政部长亨利·摩根索和代理预算局长丹尼尔·贝尔。速记员日志、预约日志与侍从日志均被列为依据。\n\n这场会见发生在1月8日预算咨文之前，但转录没有记载具体谈话，不能写成当天已确定某一预算总额、削减方案或国会表决。该页另一场参议员伯德的会见被馆方注明可能未发生，未收入本条。',
    'janUsLog2', logEvidenceJan, [], ['roosevelt']),
  recordJan('brockway-nomination', 3, '文化', '保林向美国化学会提名布罗克韦获奖', '美国 · 加州帕萨迪纳 → 华盛顿',
    '保林致函学会秘书，寄出七份提名材料，推荐分子结构研究者。',
    '1937年1月3日，林纳斯·保林致信美国化学会秘书C. L. Parsons，表示得知学会奖项将继续举办，并附上七份对Lawrence O. Brockway的提名材料，供提名委员会使用。\n\n俄勒冈州立大学提供信件全文转录，署日、收信人与提名行为可直接核对。本条记录提出提名，不把它写成学会已经评奖或布罗克韦当天获奖；学术奖励、人才培养与科研共同体的往来归入文化。',
    'janUsPauling3', '单一原始文献转录：已读署1937年1月3日的信件全文；档案号LP Correspondence，Box 31.11。写信日与提名评审、获奖日分开。',
    [], ['us-caltech']),
  recordJan('dejonge', 4, '政治', '最高法院在德容格案中保护和平集会权', '美国 · 华盛顿最高法院',
    '法院撤销俄勒冈州的定罪，认定不能仅因集会由共产党组织而处罚合法参加者。',
    '美国最高法院于1937年1月4日裁决DeJonge v. Oregon（299 U.S. 353）。德容格因参加并协助主持一场共产党组织的和平会议，被按俄勒冈州“犯罪工团主义”法定罪；最高法院撤销了州法院判决。\n\n判决强调言论与和平集会是受第十四修正案正当程序条款保障的基本权利，不能仅因组织者的身份处罚一场没有违法倡议的会议。法院仍允许依法追究暴力、犯罪或违法共谋，不能把本案概括成所有活动均获豁免。',
    'janUsDeJonge', '判决原文转录与总统图书馆历史说明相互核对：使用裁决日1月4日，庭辩日在1936年12月9日，二者分开。',
    ['janUsDeJongeLibrary'], ['us-supreme-court']),
  recordJan('flint-demands', 4, '经济', '汽车工人工会向通用汽车提交八项诉求', '美国 · 密歇根州',
    '工会领导人霍默·马丁提出谈判要求，州长墨菲开始介入罢工。',
    '匹兹堡大学整理的弗林特罢工年表记载，1月4日，汽车工人工会领导人霍默·马丁向通用汽车管理层提交八项诉求，新任密歇根州长弗兰克·墨菲开始处理争端。\n\n这些诉求属于1936年12月已开始的静坐罢工的谈判进展，不是1月4日才发动罢工。所读年表未逐项转录八项要求，本条不自拟清单，也不把提交要求写成企业已经同意。',
    'janUsFlintTimeline', '单一研究整理来源：已读大学教学年表，所据研究包括Sidney Fine《Sit-Down》；未逐项复核原始诉求书。',
    [], ['uaw']),
  recordJan('congress-opens', 5, '政治', '第75届美国国会第一会期召开', '美国 · 华盛顿国会大厦',
    '新一届国会开始工作，民主党在参议院占据显著优势。',
    '第75届美国国会第一会期于1937年1月5日在华盛顿开会。《美国法规大全》第50卷卷首直接记载这一日期；参议院历史办公室也以该日为新会期开幕日。\n\n参议院共和党领袖查尔斯·麦克纳里在这一天取得前排中央通道旁的座席，与民主党领袖相对。席位变化反映党团领导制度的发展，但不能将后来形成的优先发言安排全部归于当天。',
    'janUsCongress', '参议院历史办公室与法律卷首交叉核对开会日；会期结束日为8月21日，不作为1月事件。',
    ['janUsCongressStatute'], ['us-congress']),
  recordJan('budget-press', 7, '经济', '罗斯福举行以预算为题的记者会', '美国 · 华盛顿白宫',
    '日志将下午4点的第334次记者会明确标作“Budget”。',
    '总统图书馆的1月7日日志记载，罗斯福于16:00举行第334次记者会，条目直接标注主题“Budget”。这与1月8日提交国会的正式预算咨文是两个不同活动。\n\n本条依据日志收录记者会及主题，不从预约信息补出记者问答、支出总额或新的承诺。当天若干上午预约与离开白宫的时刻存在冲突，不影响下午记者会的日期，但也不据此重建完整分钟级行程。',
    'janUsLog7', logEvidenceJan, [], ['roosevelt']),
  recordJan('naacp-meeting', 7, '社会', '罗斯福接见全国有色人种协进会会长', '美国 · 华盛顿白宫',
    '日志列出NAACP会长斯平加恩的到访，具体交谈内容未载。',
    '1月7日白宫日志在12:15至12:30列出全国有色人种协进会（NAACP）会长斯平加恩的会见。该组织参与美国非裔群体的民权工作，这一条是可以定日的组织与总统接触记录。\n\n馆方英文转录的人名拼写为“Joseph E. Springarn”；本条不据此另建人物档案。日志未载谈话，不能推断当天通过了反私刑法案、作出新的种族政策承诺，或解决了某一具体案件。',
    'janUsLog7', `${logEvidenceJan} 馆方人名转录保留拼写疑点，不据此扩写个人资料。`, [], ['roosevelt']),
  recordJan('eternal-road', 7, '文化', '魏尔的《永恒之路》在纽约首演', '美国 · 纽约曼哈顿歌剧院',
    '马克斯·莱因哈特执导的圣经题材大型舞台作品首次公演。',
    '库尔特·魏尔基金会的作品档案将《永恒之路》（The Eternal Road）的首次演出记为1937年1月7日，地点为纽约曼哈顿歌剧院，导演为马克斯·莱因哈特，指挥为Isaac van Grove。\n\n作品由弗朗茨·韦尔费尔撰写戏剧文本，以受迫害群体在会堂中的处境串联圣经故事，首次以英文改编版演出。它是发生在美国的文化演出，不因创作者来自欧洲而移到德国列，也不把后来的复演算作此次首演。',
    'janUsEternalRoad', '基金会作品档案与百老汇演出资料交叉核对：使用首演日，不采用筹备、排练或剧本写作日期。',
    ['janUsEternalRoadHistory']),
  recordJan('budget-message', 8, '经济', '罗斯福向国会提交1938财政年度预算', '美国 · 华盛顿',
    '预算咨文预期经济复苏，并以继续救济与实现收支平衡为政策目标。',
    '罗斯福于1937年1月8日向新一届国会提交截至1938年6月30日的联邦预算。《Commercial and Financial Chronicle》的当月回顾明确记载提交日，FRASER保存政府预算原件与文字识别版本。\n\n咨文主张在经济与就业改善的条件下减少部分紧急支出，同时明确不能让仍需救济的家庭挨饿。这里的“平衡”是预算预测和政策目标，不是当天已经实现的财政结果；1938财政年度也不是1938年1月发布的文件。',
    'janUsBudget', '政府预算正文与同期财经月度回顾相互核对；FRASER文本为OCR，未以OCR中的模糊数字编写精确收支表。',
    ['janUsBudgetChronology'], ['roosevelt']),
  recordJan('flint-conference', 8, '经济', '墨菲召集通用汽车与工会会谈未果', '美国 · 密歇根州',
    '州长尝试调解静坐罢工，双方尚未达成解决方案。',
    '匹兹堡大学的罢工年表记载，1月8日，墨菲州长召集通用汽车与汽车工人工会双方举行会议，结果未能推动达成协议。\n\n这场调解发生在1月11日厂门冲突之前。它与1月4日提出诉求、1月15日提出暂时休战以及2月最终解决分别处理，不把后来的成功谈判提前，也不补写未取得原文的双方发言。',
    'janUsFlintTimeline', '单一研究整理来源：年表直接记1月8日会议未果；未读当日会议记录。',
    [], ['uaw']),
  recordJan('naval-reserve', 9, '军事', '罗斯福接见海军预备役军官委员会', '美国 · 华盛顿白宫',
    '多名海军预备役军官参加白宫会见，日志给出成员名单。',
    '1月9日白宫日志记载，12:30至12:45，罗斯福接见Naval Reserve Officers Committee，名单包括L. W. Hesselman、B. A. Evers、Albert Soiland等军官。\n\n本条记录军方组织的到访，列入军事。日志没有提供建议书、军事预算决定或舰队调动，因此不把这次接见写成扩军政策已经获准，更不认定为一次作战。',
    'janUsLog9', logEvidenceJan, [], ['roosevelt', 'us-navy']),
  recordJan('congress-leaders', 10, '政治', '罗斯福与国会领袖及行政管理专家举行长会', '美国 · 华盛顿白宫',
    '副总统、两院领导和布朗洛委员会人员共同到会，日志记录两小时多的会议。',
    '1月10日16:00至18:10，白宫会议的参加者包括副总统加纳、参议员鲁宾逊与哈里森、众议长班克黑德、雷伯恩，以及布朗洛、梅里亚姆、古利克等行政管理专家。\n\n这一参加名单与随后12日向国会公布的行政管理报告有背景联系，但当日日志只证明会议和出席人员。本条不把会议写成国会已经接受行政改组，也不把12日正式公布报告的事件提前到10日。',
    'janUsLog10', logEvidenceJan, [], ['roosevelt', 'us-congress']),
  recordJan('spain-passports', 11, '外交', '美国国务院限制赴西班牙参战者使用护照', '美国 · 华盛顿',
    '国务院宣布赴西班牙内战任一方参战的美国人不能获得美国护照保护。',
    '《Timaru Herald》1月12日刊登的华盛顿1月11日电，报告美国国务院宣布：希望在西班牙内战任一方作战的美国人，必须在没有美国护照保护的情况下行动。报道还说明，当时签证已有严格限制，记者与个别确有公务需要者存在例外。\n\n本条记国务院宣布日1月11日，而非新西兰报纸的刊出日12日。它不等同于1月8日武器禁运法律，也不能概括为所有赴西班牙美国公民的国籍或护照在同一天一律被取消。',
    'janUsSpainPassports', '单一同期电讯来源：已核对报道的华盛顿11日署日与12日刊出日；未取得国务院当日公告原件，不扩大例外或法律适用范围。'),
  recordJan('kepler-manuscript', 11, '文化', '保林提交开普勒体系平均值研究稿件', '美国 · 加州帕萨迪纳 → 学术期刊编辑',
    '保林致E. B. Wilson，推荐Pasternack的数学研究稿进入《国家科学院院刊》发表流程。',
    '大学特藏的1月11日活动目录记载，保林致E. B. Wilson，提交Pasternack的“On the Mean Value of rˢ for Keplerian Systems”稿件，供《国家科学院院刊》发表。\n\n这是量子力学与数学研究中的论文提交活动。日期属于书信或投稿记录，不表示论文当天已经印行，也不将该通信描述为保林本人当天完成了新的物理发现。',
    'janUsPauling11', catalogueEvidenceJan, [], ['us-caltech']),
  recordJan('brownlow-report', 12, '政治', '布朗洛委员会行政管理报告向国会公布', '美国 · 华盛顿',
    '报告提出加强总统辅助人员与行政机构协调，改革尚需立法推进。',
    '1937年1月12日，总统行政管理委员会的报告向国会公布。由布朗洛、梅里亚姆和古利克组成的委员会提出“总统需要帮助”，建议配置少数直接辅助总统的行政助手，并整合行政管理。\n\n参议院听证中的历史证词与国会研究处报告均给出公布日。报告并未使总统行政办公室当天成立；后者是在1939年法律和改组措施后建立。2月提出的最高法院扩员方案也是另一项事件，不移入1月。',
    'janUsBrownlow', '参议院历史证词与国会研究处报告相互核对，但两者均有Relyea的研究背景，不算完全独立的两套史料；本次未全文校读1937年委员会报告。',
    ['janUsBrownlowCrs'], ['roosevelt']),
  recordJan('henley-launched', 12, '军事', '亨利号驱逐舰在马雷岛下水', '美国 · 加州瓦列霍马雷岛海军船厂',
    'DD-391完成下水，正式服役尚在同年8月。',
    '美国海军战舰辞典记载，亨利号（USS Henley，DD-391）于1937年1月12日在马雷岛海军船厂下水，由Beryl Henley Joslin主持命名。\n\n下水是舰艇建造阶段的节点，不等于交付作战。海军舰史与NavSource均将正式服役记为8月14日；本条只收录1月的建造活动，不把1938年加入战斗舰队或1941年珍珠港行动提前。',
    'janUsHenley', '美国海军官方舰史与NavSource交叉核对下水日；下水、服役和编入舰队分开。',
    ['janUsHenleyPhotos'], ['us-navy']),
  recordJan('national-guard-flint', 12, '军事', '密歇根州国民警卫队进入弗林特维持秩序', '美国 · 密歇根州弗林特',
    '厂门冲突次日，墨菲调入州兵并继续推动劳资谈判。',
    '1月11日费希尔二号厂冲突后，墨菲州长在12日派国民警卫队恢复秩序，并邀请工会与通用汽车领导到州府谈判。大学年表和工人Francis O’Rourke当天日记都记录了州兵的到来。\n\n日记表达工人希望州警和州兵保护他们的态度，属于当事人的看法。部队进入并不等于当天强攻或驱逐占厂工人。本条按军事力量部署归入军事，既不改写成战役，也不把2月罢工的解决当作当天结果。',
    'janUsFlintTimeline', '研究年表与同期工人日记转录交叉核对；日记网站不是档案机构，未复核手稿，感受与实际军令分开。',
    ['janUsFlintDiary'], ['uaw']),
  recordJan('newhall-air-crash', 12, '社会', '西部航空快运七号班机在纽霍尔附近失事', '美国 · 加州洛斯皮内托斯峰',
    '盐湖城至伯班克的波音247客机撞山，机上旅客与机组发生伤亡。',
    '1937年1月12日，西部航空快运由盐湖城经拉斯维加斯飞往伯班克的七号班机，在纽霍尔附近的洛斯皮内托斯峰失事。1941年加州上诉法院判决追述这次事故，明确载有航班日期、路线、十名旅客和三名机组成员。\n\n法院正文讨论无线电导航、仪表进近与偏离航线的证据。事故造成包括纪录片作者马丁·约翰逊在内的人员死亡或受伤，但后来的诉讼日期不等于空难日期；也不把诉讼中的争议归纳为仅由天气造成。',
    'janUsAirCrash', '判决事实叙述与地方史报道交叉核对事故日；1941年6月30日是判决日，1937年1月12日才是事故日。',
    ['janUsAirCrashLocal']),
  recordJan('lewis-white-house', 13, '经济', '罗斯福晚间会见工会领袖约翰·刘易斯', '美国 · 华盛顿白宫',
    '白宫侍从日志列出刘易斯于晚间到访，处于汽车罢工持续期间。',
    '1月13日白宫活动日志在20:25记载约翰·刘易斯到访。这是劳工领袖与总统的一次可定日接触，也与当月汽车工业的劳资冲突同时发生。\n\n转录没有提供会谈结束时间或谈话记录，不能据此断言罗斯福已承诺支持某项罢工策略、批准工会诉求，或当天解决了弗林特争端。',
    'janUsLog13', logEvidenceJan, [], ['roosevelt']),
  recordJan('eastman-research-plan', 14, '文化', '伊斯特曼致保林讨论盐类研究计划', '美国 · 科研通信',
    '大学档案记录一封讨论研究方向并征询意见的信件。',
    '俄勒冈州立大学1月14日活动目录列出Ermon D. Eastman致保林的信，讨论氨及相关盐类的研究计划，请求意见，并提出随后会面的可能。\n\n目录中的化学名称存在不清楚的转录，本条不据此补写精确化学式、实验方案或结论。1月14日只记通信，信中提到的后续会面也不能认定已经发生。',
    'janUsPauling14', `${catalogueEvidenceJan} 化学名称的目录转录不清，保留概括，不补写配方。`, [], ['us-caltech']),
  recordJan('inaugural-drafting', 15, '政治', '罗斯福与顾问起草第二次就职演说', '美国 · 华盛顿白宫',
    '日志明确记载返回白宫后，与罗森曼和科科伦处理就职演说。',
    '总统图书馆1月15日白宫侍从日志记载，罗斯福12:30返回白宫，与Samuel I. Rosenman和Thomas Corcoran处理就职演说，随后共同午餐。\n\n本条的“起草”依据日志直接写出的工作内容，区别于只列访客姓名的预约记录。1月20日是正式就职与发表演说的日期，不能把起草过程的所有句子、作者分工或定稿时间推到15日。',
    'janUsLog15', '单一馆藏转录：日志直接标注“work on Inaugural Address”，可支持起草工作；未取得当日草稿，不补写具体措辞或署名贡献。',
    [], ['roosevelt']),
  recordJan('downes-commissioned', 15, '军事', '唐斯号驱逐舰正式服役', '美国 · 弗吉尼亚州诺福克',
    'DD-375由C. H. Roper指挥，进入海军服役阶段。',
    '海军官方舰史记载，唐斯号（USS Downes，DD-375）在1936年4月下水后，于1937年1月15日正式服役，首任舰长为C. H. Roper。\n\n本条记录commissioned这一服役节点。该舰后来在珍珠港重创、修复及参加太平洋作战，均不属于1937年1月；也不采用舰史旧版中的级别误写来扩充本条技术参数。',
    'janUsDownes', '海军官方舰史与Naval Cover Museum交叉核对服役日；不把此前下水或之后的作战记录算作同日事件。',
    ['janUsDownesCovers'], ['us-navy']),
  recordJan('flint-truce', 15, '经济', '墨菲宣布弗林特罢工暂时休战安排', '美国 · 密歇根州',
    '工会撤厂与企业暂不复产成为谈判条件，休战尚未解决代表权争端。',
    'Stephen W. Sears的罢工研究记载，1月15日墨菲宣布休战安排：工会同意撤出费希尔一号、二号厂，通用汽车同意在善意谈判期间不恢复生产。\n\n这是一项拟执行的暂时安排，不等于当天所有工人已经离厂。企业邀弗林特联盟参加谈判引发争议，安排未带来最终解决。2月11日才是之后达成协议、结束罢工的节点。',
    'janUsFlintHistory', '单一历史研究来源：已读Sears对1月15日休战的叙述；未复核原协议，不将同意撤厂改写成已经完成撤厂。',
    [], ['uaw']),
  recordJan('black-legion-premiere', 17, '文化', '反排外电影《黑色军团》在纽约首映', '美国 · 纽约',
    '鲍嘉主演的社会问题影片描写工人被暴力排外组织吸引的过程。',
    '《黑色军团》（Black Legion）由阿奇·梅奥执导、亨弗莱·鲍嘉主演，描写一名工人因失去晋升机会而加入针对移民的暴力组织。美国电影学会将其列为华纳的“社会问题电影”。\n\n电影评论家Derek Winnert记纽约首映为1937年1月17日，美国发行日为1月30日。本条只录一次首映，不再把同一影片发行另算一条；影片借鉴现实组织，也不能把虚构情节当作当天发生的刑事案件。',
    'janUsBlackLegionDate', '单一纪日来源：首映日采用专业影评的明确记载，AFI可核对作品、主题与保存信息，但没有在该页确认首映日期。本次未复核1937年首映广告。',
    ['janUsBlackLegionAfi']),
  recordJan('edison-navy', 18, '军事', '罗斯福任命查尔斯·爱迪生为海军助理部长', '美国 · 华盛顿',
    '托马斯·爱迪生之子进入海军部领导层。',
    '总统图书馆的专题资料记载，1937年1月18日，罗斯福任命查尔斯·爱迪生担任Assistant Secretary of the Navy，即海军助理部长。查尔斯·爱迪生此前管理托马斯·爱迪生公司。\n\n这不是任命他为海军部长；他在1939年后担任代理和正式海军部长，是此后的经历。本条记录海军行政人事，不推断当天发布了新的舰艇采购、扩军或作战命令。',
    'janUsEdison', '单一官方历史来源：总统图书馆明确给出1月18日和助理部长职务；任命、后来代理部长与正式部长分开。',
    [], ['roosevelt', 'us-navy']),
  recordJan('cincinnati-flood-stage', 18, '社会', '辛辛那提俄亥俄河水位超过洪水警戒线', '美国 · 俄亥俄州辛辛那提',
    '持续降雨使当地河尺越过52英尺洪水标准，水位仍继续上涨。',
    '国家气象局的气象与河流分析记载，辛辛那提河尺于1937年1月18日超过52英尺的洪水标准。当地10日水位尚为36.6英尺，13至24日的集中降雨导致水位迅速上升。\n\n52英尺是该站的河尺读数与洪水标准，不是整个流域的水深。18日是辛辛那提进入洪水状态的节点，不是所有地区开始降雨的日期，也不是26日出现峰值的日期。',
    'janUsFloodWeather', '单一官方水文来源：已读国家气象局分析正文，采用辛辛那提站的警戒水位越线日；不统一不同城市的河尺基准。'),
  recordJan('murphy-white-house', 21, '经济', '罗斯福接见密歇根州长墨菲', '美国 · 华盛顿白宫',
    '白宫记录一个小时的会见，弗林特罢工仍未结束。',
    '1月21日白宫转录记载，罗斯福从办公室返回后，于16:20至17:20会见密歇根州长弗兰克·墨菲。墨菲正在参与弗林特劳资争端的调解，这次会见可以独立确定日期。\n\n日志没有提供谈话内容，因此只记录会见，不把它写成总统已指示军队驱逐工人、通用汽车已承认工会，或双方当天签署了协议。',
    'janUsLog21', logEvidenceJan, [], ['roosevelt']),
  recordJan('wurster-research', 21, '文化', '保林实验室笔记记录乌尔斯特红的制备研究', '美国 · 加州理工学院',
    'Fred Stitt的实验工作进入研究笔记14号的日期目录。',
    '大学特藏1月21日活动目录列出保林研究笔记14号第011—012页，内容为Fred Stitt对Wurster’s red（乌尔斯特红）的制备与研究。\n\n这提供一项可定日的实验室工作记录，但未取得本条笔记全文，不能补写产率、磁性数据或新发现。页面旁的配图实际是一封1月23日的信，不能把配图当作21日实验的证据。',
    'janUsPauling21', `${catalogueEvidenceJan} 依据RNB 14第011—012页的活动著录；相邻展示的1月23日书信不作为本条依据。`, [], ['us-caltech']),
  recordJan('zion-monument', 22, '社会', '罗斯福划设锡安国家纪念地保护地质景观', '美国 · 犹他州',
    '第2221号公告保留约49,150英亩土地，交国家公园管理局管理。',
    '1937年1月22日，罗斯福签署第2221号公告，将犹他州具有火山及地质科学价值的约49,150英亩公共土地划为Zion National Monument，由国家公园管理局负责管理。\n\n这一纪念地与1919年已成立的锡安国家公园需要区分，不能说1937年才创建锡安国家公园。公告保留既有有效权利，并禁止未经授权的破坏、移除景观和占用土地。',
    'janUsZion', '原始公告：已读《法规大全》第50卷1809—1810页的公告正文与1月22日签署日期；纪念地、国家公园与之后的合并分开。',
    [], ['roosevelt']),
  recordJan('brazilian-visit', 22, '外交', '罗斯福接待巴西前外长马塞多·苏亚雷斯', '美国 · 华盛顿白宫',
    '赫尔、华莱士和韦尔斯等参加白宫午宴与随后到办公室的活动。',
    '1月22日白宫日志记录，13:05至14:20，罗斯福接待巴西前外交部长José Carlos de Macedo Soares，参加者包括国务卿赫尔、农业部长华莱士、商务部长罗珀、韦尔斯及巴西使馆人员，随后与来宾前往办公室。\n\n本条记录正式外交接触的日期与参加者。日志不能支持当天签订新贸易协定、成立同盟或交换了某项确定承诺；“前外长”也与当日职务区分。',
    'janUsLog22', logEvidenceJan, [], ['roosevelt']),
  recordJan('red-cross-appeal', 23, '社会', '罗斯福发布洪灾救济募捐公告', '美国 · 华盛顿 → 俄亥俄河与密西西比河流域',
    '总统要求联邦机构配合红十字会，呼吁公众提供紧急救济资金。',
    '1937年1月23日，第2222号总统公告称洪水已迫使27万人离开家园，要求联邦各机构充分配合美国红十字会，并呼吁尽快筹集至少200万美元，为灾民提供食物、住所、燃料、医疗和衣物。\n\n27万人是公告发布时的灾情判断，不是最终受灾总数；200万美元是当时的最低募捐目标，不代表已经募集或全部拨付。2月1日救济物资免税进口公告是另一措施，未移入1月。',
    'janUsFloodAppeal', '原始公告：已读1809—1811页相关文本与23日签署页，数字按当时公告语境使用；起页列于补充来源。',
    ['janUsFloodAppealStart'], ['roosevelt', 'us-red-cross']),
  recordJan('runciman-conference', 24, '外交', '罗斯福与赫尔、英国朗西曼举行会谈', '美国 · 华盛顿白宫',
    '晚间外交会议持续至22:40，区别于此前的到访与社交接待。',
    '1月24日白宫日志记载，20:55至22:40，罗斯福与国务卿赫尔及英国的Walter Runciman举行会议。相邻条目另列此前19:45开始的洪灾会议，两个活动的参加者与性质不同。\n\n本条依据明确标为conference的记录，收录晚间会谈。没有会谈文本，不推断已签署英美协议，也不把23日朗西曼抵达白宫或茶会日期当作这场会议的日期。',
    'janUsLog24', logEvidenceJan, [], ['roosevelt']),
  recordJan('cincinnati-old-record', 24, '社会', '辛辛那提洪水超过1884年旧纪录', '美国 · 俄亥俄州辛辛那提',
    '河尺达到73.4英尺，超过此前71.1英尺的历史高位。',
    '国家气象局的历史分析记载，1月24日辛辛那提水位达到73.4英尺，已经超过1884年2月的71.1英尺旧纪录。此时强降雨尚在继续，水位随后又上涨。\n\n这条记录的是超过既有纪录的阶段，与18日越过洪水标准、26日达到80英尺峰值分开。各城市受灾和撤离情况不能仅从一个测站水位推算。',
    'janUsFloodWeather', '单一官方水文来源：国家气象局正文明确记载24日73.4英尺；采用测站读数，不称为统一淹水深度。'),
  recordJan('guiding-light', 25, '文化', '广播剧《指路明灯》在NBC首播', '美国 · NBC广播网',
    'Irna Phillips创作的十五分钟连续剧开始播出，后来才转入电视。',
    '1937年1月25日，《指路明灯》（The Guiding Light）作为十五分钟广播连续剧在NBC首播。美国电视学院档案和CBS官方回顾均明确记载这一日期与广播形式。\n\n节目由Irna Phillips创作，之后转到CBS广播并于1952年进入电视。1937年的这条记录是广播节目首播，不能描述成美国电视台已经播出了同名电视剧。',
    'janUsGuidingLight', '美国电视学院与CBS官方回顾交叉核对；1937年广播首播与1952年电视首播分开。',
    ['janUsGuidingLightCbs']),
  recordJan('portsmouth-crest', 27, '社会', '朴次茅斯俄亥俄河水位达到纪录峰值', '美国 · 俄亥俄州朴次茅斯',
    '国家气象局测站表记该日峰值为74.23英尺。',
    '国家气象局汇总的俄亥俄河峰值表，列出朴次茅斯于1937年1月27日达到74.23英尺的纪录水位，同日梅斯维尔也出现纪录峰值。\n\n27日属于朴次茅斯这一测站的洪峰纪日，不与26日辛辛那提的80英尺共用同一个时点。不同河尺的读数不用于直接比较哪个城市的街道淹水更深。',
    'janUsFloodWeather', '单一官方测站表：已核对Location及Record Crest Stage/Date列，使用朴次茅斯1/27/1937的74.23英尺。'),
  recordJan('vitamin-c-proposal', 27, '文化', '布赫曼向保林提出维生素C研究资助方案', '美国 · 科研通信 → 加州理工学院',
    '信件征询能否在机构继续研究，并提到一笔拟提供的初始资助。',
    '大学特藏1月27日目录记载，Edwin R. Buchman致保林，询问加州理工学院或相关机构是否可接纳他继续维生素C研究，并表示有资助者愿向接纳机构提供2,500美元初始资助。\n\n这里记录的是研究者提出的方案和信中的资助意向，不能写成资金当天已经到账，或加州理工学院已经批准项目。保林的回复在2月，本条不把回复内容或后来的研究成果提前。',
    'janUsPauling27', `${catalogueEvidenceJan} 所列2,500美元为信中提出的资助意向，未核实到账或合同。`, [], ['us-caltech']),
  recordJan('flood-conference', 28, '社会', '罗斯福在白宫继续召开洪灾会议', '美国 · 华盛顿白宫',
    '当日日志明确列出下午的“Flood Conference”，救援协调仍在进行。',
    '1月28日白宫日志明确列出14:00至14:30的洪灾会议。它发生在辛辛那提及朴次茅斯先后达到峰值之后，说明联邦层面的灾情协调没有随单一城市的水位峰值立即结束。\n\n转录没有给出会议纪要、拨款或救援调度清单，因此只收录会议事实，不补写批准工程、派出多少人或当天救出多少灾民。相邻日期也有洪灾会议，未把每次无具体新内容的重复会议全部列入。',
    'janUsLog28', logEvidenceJan, [], ['roosevelt']),
  recordJan('stitt-recommendation', 29, '文化', '保林致哈佛推荐研究员弗雷德·斯蒂特', '美国 · 加州帕萨迪纳 → 马萨诸塞州波士顿',
    '推荐信详述斯蒂特参与血红蛋白磁性研究和量子力学教学的工作。',
    '1月29日保林致哈佛大学L. J. Henderson，支持Fred Stitt进入Society of Fellows。原信转录说明，斯蒂特当时在洛克菲勒基金资助下参与保林主持的血红蛋白及其衍生物磁性研究，并协助研究生量子力学课程。\n\n这是研究人员推荐与实验室工作状况的原始记录。信中对能力的评价属于保林的判断，不能认定斯蒂特当天已经获选，也不能将所述研究背景写成29日才开始的新项目。',
    'janUsPauling29', '单一原始文献转录：已读1月29日致Henderson的信件全文，档案号H Correspondence，Box 165.2；推荐、评价与之后选任分开。',
    [], ['us-caltech']),
  recordJan('birthday-balls-broadcast', 30, '社会', '罗斯福向慈善生日舞会发表广播讲话', '美国 · 华盛顿白宫',
    '总统从外交接待室向生日舞会听众广播，影星与其他来宾在场。',
    '1月30日白宫日志记载，罗斯福在外交接待室进行面向Birthday Balls的生日广播，现场有电影演员等来宾，并拍摄照片与影片。这属于公开慈善活动的广播记录。\n\n侍从日志写22:25，预约和速记员日志写23:24，三者对时刻存在差别，但都属于30日。本条保留时刻分歧，不认定一分钟级准确时间，也不把1938年成立的全国小儿麻痹症基金会提前到1937年。',
    'janUsLog30', '单一馆藏中的时间分歧：广播在1月30日无日期争议，USH记22:25，TU/STE记23:24；未据差别调整日期，也不补写募款数字。',
    [], ['roosevelt']),
]

const organizationJan = (id: string, name: string, lifespan: string, subtitle: string, description: string, source: SourceIdJan): Entity => ({
  id, name, type: '机构', lifespan, subtitle, description, milestones: [], sources: [source],
})
const usaJanuaryEntities: Entity[] = [
  organizationJan('us-social-security', '美国社会保障制度', '1935年立法—至今（多次修订）', '养老保险与社会救济',
    '本条以机构类型展示美国联邦社会保障制度。1935年法律包含养老、失业及州救助安排；养老保险工资税自1937年开始，持续按月退休待遇自1940年开始。实施节点与后来的制度名称、修法分开。', 'janUsSocialSecurityAct'),
  organizationJan('us-caltech', '加州理工学院', '1891年创办—至今；1920年采用现名', '美国 · 科研与高等教育',
    '林纳斯·保林等研究者在此从事物理化学与分子结构研究。1937年1月通信、实验笔记和推荐信由俄勒冈州立大学保林特藏保存；本长卷采用定日的活动记录，不把计划、投稿或研究意向等同于成果发表。', 'janUsPauling'),
  organizationJan('us-supreme-court', '美国最高法院', '1789年设立—至今', '联邦最高司法机关',
    '1937年1月4日在DeJonge v. Oregon案中撤销俄勒冈州的定罪，讨论和平集会及言论自由受到第十四修正案保障的问题。裁决日与此前庭辩、州内案件日期分开。', 'janUsDeJonge'),
  organizationJan('us-congress', '美国国会', '1789年—至今', '参议院与众议院',
    '第75届国会第一会期于1937年1月5日开会。会议、法案提出、两院通过与总统签署是不同节点；本长卷不从会议出席日志推断立法已经完成。', 'janUsCongress'),
  organizationJan('us-navy', '美国海军', '1775年建立；1794年重建常备海军—至今', '舰艇建造、服役与行政管理',
    '1937年1月记录海军预备役委员会到访、亨利号下水、唐斯号服役及查尔斯·爱迪生进入海军部。下水、服役和作战不是同一阶段，行政人事或礼仪活动不自动成为战役。', 'janUsHenley'),
  organizationJan('us-red-cross', '美国红十字会', '1881年成立—至今', '灾害救济组织',
    '1937年俄亥俄河与密西西比河洪灾中参与灾民救济，罗斯福1月23日公告要求联邦机构配合并呼吁公众捐款。公告的募款目标和当时灾情估计，不等于最终筹款与受灾统计。', 'janUsFloodAppeal'),
]

// ===== 1 月内联条目（原 january1937.ts usa 块，共 8 条） =====
const janInlineUsSources = {
  ...usaJanuarySources,
  janFdr: { name: '罗斯福总统图书馆 · 第二次就职演说原稿与实物', url: 'https://www.fdrlibrary.org/inaugurations' },
  janFdrDay: { name: '罗斯福总统图书馆 · 1937年1月6日白宫活动日志', url: 'https://www.fdrlibrary.marist.edu/daybyday/daylog/january-6th-1937/' },
  janFlint: { name: '史密森尼学会杂志 · 1937年弗林特静坐罢工', url: 'https://www.smithsonianmag.com/history/organized-labor-took-huge-step-forward-when-GM-workers-sat-down-unison-1937-180988089/' },
  janFlood: { name: '美国国家气象局 · 1937年1月26日俄亥俄河洪水', url: 'https://www.weather.gov/abr/This_Day_in_Weather_History_Jan_26' },
  janHughes: { name: '美联社 · 历史上的今天：1937年1月19日休斯创横贯大陆飞行纪录', url: 'https://apnews.com/today-in-history/january-19' },
  janUSSpain: { name: '美国政府出版局 · 第75届国会第一号联合决议（1937年1月8日）', url: 'https://www.govinfo.gov/content/pkg/STATUTE-50/pdf/STATUTE-50-Pg3.pdf' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineUsSources,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jan37-${id}`, year: 1937, month: 1, country: 'china', day,
    date: day ? `1937年1月${day}日` : '1937年1月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: day ? '日期指本条所记活动的发生日；史料未提供的小时、对话和个人行程不作补写。' : '所引资料只记到月份，确切日期未定；展示时放在月中附近，不据此认定发生日。',
    ...extra,
  }
}
const aJanInline = (actor: string, text: string) => ({ actor, text })
const overseasJanInline = (country: CountryId, item: HistoryEvent): HistoryEvent => ({
  ...item, country, entities: [...new Set([country, ...item.entities.filter(id => id !== 'china')])],
})
const janInlineUsEvents: HistoryEvent[] = [
  overseasJanInline('usa', recordJanInline('fdr-morning', 6, '政治', '罗斯福上午会见众议员雷伯恩等人', '美国 · 华盛顿',
    '白宫日志列出10:45起的连续会见，上午接待议员与其他访客。',
    '罗斯福总统图书馆的活动日志记录：10:45—11:00会见众议员山姆·雷伯恩，11:00—11:15会见爱德华·马克姆将军，11:15—11:30会见参议员约翰·奥弗顿、艾伦·埃伦德，11:30—11:45会见爱德华·法林。\n\n日志证明会见的时间与人员，没有给出每场谈话内容。本条不把访客职务推断成具体议案或政策决定。日期与时刻均为华盛顿当地记录，未换算为中国时区。',
    ['roosevelt'], [], 'janFdrDay', {
      date: '1937年1月6日', actions: [aJanInline('roosevelt', '按日志在上午连续接见议员、军方人员及访客。')],
      evidenceNote: '总统图书馆转录速记员和预约日志，并提供原扫描；会见内容未记，使用当地日期。',
    })),
  overseasJanInline('usa', recordJanInline('fdr-congress', 6, '政治', '罗斯福到国会联席会议发表演说', '美国 · 国会大厦',
    '白宫日志记下午2:00—2:55在国会活动，随后回白宫。',
    '1月6日白宫活动日志记载，罗斯福下午2:00—2:55在国会大厦向参众两院联席会议发表演说，由麦金泰尔、厄利、詹姆斯·罗斯福等陪同前往。\n\n本条根据日志确认出席、演说与时间；需要了解完整讲话内容，应另读当日演说原稿。不能从日志标题补出具体立法通过结果。',
    ['roosevelt'], [], 'janFdrDay', {
      date: '1937年1月6日', actions: [aJanInline('roosevelt', '前往国会大厦，在联席会议演说。')],
      evidenceNote: '白宫日志的华盛顿当地日期；具体讲话政策内容未以此日志推断。',
    })),
  overseasJanInline('usa', recordJanInline('fdr-afternoon', 6, '政治', '罗斯福下午与布朗洛、古利克会谈', '美国 · 白宫',
    '日志记15:00—16:20接见二人，会议内容未在日志展开。',
    '从国会返回后，罗斯福短暂会见哈里·霍普金斯，随后在15:00—16:20与路易斯·布朗洛、卢瑟·古利克会面。\n\n访客日志是“谁在什么时间见了谁”的原始线索。虽然两人与行政改革工作有关，但本条未取得当天会谈记录，不将它写成已通过某一改革方案。',
    ['roosevelt'], [], 'janFdrDay', {
      date: '1937年1月6日', evidenceNote: '会面事实与时刻见白宫日志；会谈议题和决议未由本资料确定。',
    })),
  overseasJanInline('usa', recordJanInline('fdr-inauguration', 20, '政治', '罗斯福第二次宣誓就职', '美国 · 华盛顿',
    '举行第二任期就职典礼，留下演说阅读稿与入场券。',
    '罗斯福20日在华盛顿举行第二次总统就职典礼。总统图书馆保留了当日就职演说阅读稿、典礼入场券及相关实物。\n\n这是首次按1月20日这一新宪法日期举行的美国总统就职典礼。本条使用美国当地日期，与中国同日的高台战事并列时，仅表示当地日历上的同日，不代表同一绝对时刻。',
    ['roosevelt'], [], 'janFdr', {
      date: '1937年1月20日', evidenceNote: '总统图书馆的演说原稿与典礼实物给出日期；使用当地日历，未作全球统一时区换算。',
    })),
  overseasJanInline('usa', recordJanInline('us-flint', 11, '经济', '弗林特静坐罢工演成“奔跑的公牛之战”', '美国 · 密歇根州弗林特',
    '通用汽车工人占据工厂进入第12天，警察断暖并冲击厂门，十余名工人受伤。',
    '1936年12月30日开始的弗林特静坐罢工，在1937年1月11日进入最紧张的冲突。通用汽车方面与警察先切断费希尔二号厂（Fisher Body No. 2）的暖气，随后冲击厂门、投掷催泪瓦斯并开枪；工人用消防水龙和门闩反击，冲突持续数小时。当地记载称十余名工人受伤，事件被称为“奔跑的公牛之战”。\n\n冲突没有立即结束罢工。罢工持续到2月11日，通用汽车承认美国汽车工人联合会（UAW）代表其工人。本条只记录1月11日的冲突，不把此后的谈判结果提前到当天。',
    [], ['uaw'], 'janFlint', {
      actions: [aJanInline('uaw', '在费希尔二号厂维持静坐，遭断暖、催泪瓦斯和枪击后继续守住厂门。')],
      evidenceNote: '史密森尼学会杂志与密歇根州地方史资料记1月11日；受伤人数各报不同，本条采用“十余名工人受伤”的概括表述。',
    })),
  overseasJanInline('usa', recordJanInline('us-spain-embargo', 8, '外交', '罗斯福签署禁止向西班牙输出武器的联合决议', '美国 · 华盛顿',
    '第75届国会第一号联合决议生效，内战双方的军火供应均被切断。',
    '1937年1月8日，罗斯福签署第75届国会第一号联合决议，规定在西班牙内战持续期间，从美国任何地方向西班牙输出武器、弹药和战争工具均属违法。此前美国已实行“道义禁运”，但1月8日的联合决议把它变成法律义务。\n\n禁运适用于内战双方，没有区分共和国政府与国民军；石油、汽油等物资不在该决议范围内。装载军火的“马尔坎塔布里克”号在此前已经离开纽约，说明法律生效与海上运输并不同步。',
    ['roosevelt'], [], 'janUSSpain', {
      date: '1937年1月8日',
      actions: [aJanInline('roosevelt', '签署联合决议，使对西班牙的武器禁运具有法律效力。')],
      evidenceNote: '《美国法规大全》第50卷第3页收录该联合决议；联邦公报1939年公告追述其日期为1937年1月8日。',
    })),
  overseasJanInline('usa', recordJanInline('us-hughes', 19, '文化', '霍华德·休斯刷新横贯大陆飞行纪录', '美国 · 加州伯班克 → 新泽西纽瓦克',
    '驾驶H-1竞速机用7小时28分25秒飞越美国，平均时速约327英里。',
    '1937年1月，霍华德·休斯驾驶H-1竞速机从加州伯班克飞往新泽西纽瓦克，用时7小时28分25秒，平均时速约327英里，打破此前的横贯大陆速度纪录。这一纪录保持到1946年。\n\n日期在不同资料中记为1月18日或19日：飞行跨越夜间，起飞与降落的当地日历日期不同。本条采用美联社“1月19日”的纪日，并在说明中保留差异，不把起飞、降落写成同一时刻。',
    [], [], 'janHughes', {
      date: '1937年1月19日',
      evidenceNote: '美联社“历史上的今天”记1月19日；史密森尼学会文章记1月18日。差异可能来自起飞与降落跨日及当地时间记账，未据此改写飞行时长。',
    })),
  overseasJanInline('usa', recordJanInline('us-flood', 26, '社会', '俄亥俄河洪水在辛辛那提达到80英尺', '美国 · 俄亥俄州辛辛那提',
    '连续降雨造成流域性洪水，辛辛那提水位创历史纪录，路易斯维尔次日也达到峰值。',
    '1937年1月下旬，俄亥俄河流域的持续降雨造成大范围洪水。国家气象局记载，辛辛那提的水位在1月26日达到80英尺，为该市有记录以来的最高水位；路易斯维尔在1月27日达到57英尺，比原纪录高10英尺，约七成城区被淹。\n\n80英尺是辛辛那提河尺的读数，不是整个流域的统一水深。各地水位、受灾人数和损失估计差异很大，本条不采用单一损失数字，也不把洪水写成一天内发生的事件。',
    [], [], 'janFlood', { date: '1937年1月26日' })),
]
// ===== 2 月（原 usaFebruary1937.ts） =====
// February 1937 in the United States: the court-reorganization fight opens,
// the Flint sit-down strike ends, and science, infrastructure and disaster
// records mark the month.
const usaFebruarySources = {
  febUsCourtArchives: { name: '美国国家档案馆 · 分权与1937年司法改组计划', url: 'https://www.archives.gov/education/lessons/separation-powers' },
  febUsCourtSsa: { name: '美国社会保障署 · 罗斯福1937年2月5日司法改组咨文', url: 'https://www.ssa.gov/history/court.html' },
  febUsCourtMiller: { name: '米勒中心 · 罗斯福总统任期大事', url: 'https://millercenter.org/president/franklin-d-roosevelt/key-events' },
  febUsFlintMichigan: { name: '密歇根州政府 · 1937年2月11日弗林特静坐罢工协议纪念公告', url: 'https://www.michigan.gov/whitmer/news/proclamations/2023/02/11/february-11-2023-white-shirt-day' },
  febUsFlintVcu: { name: '弗吉尼亚联邦大学社会工作史项目 · 弗林特静坐罢工（1936—1937）', url: 'https://socialwelfare.library.vcu.edu/eras/great-depression/flint-sit-strike-1936-1937/' },
  febUsPatent: { name: 'Google Patents · 卡罗瑟斯尼龙专利US2071250A（1937年2月16日授权）', url: 'https://patents.google.com/patent/US2071250A/en' },
  febUsGoldenGate: { name: '金门大桥公路与交通区 · 大桥建设与1937年2月17日事故', url: 'https://www.goldengate.org/bridge/history-research/bridge-construction/construction/' },
  febUsWyoming: { name: 'Navysite · 美国战列舰“怀俄明”号舰史', url: 'https://www.navysite.de/bb/bb32.htm' },
  febUsWyomingNews: { name: 'Papers Past ·《Nelson Evening Mail》1937年2月22日：怀俄明号爆炸', url: 'https://paperspast.natlib.govt.nz/newspapers/NEM19370222.2.88' },
  febUsChildLabor: { name: '美国政府出版局 ·《1937年各州劳工立法》童工修正案批准统计', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-10213_00_00-005-0448-0000/pdf/SERIALSET-10213_00_00-005-0448-0000.pdf' },
  febUsPauling: { name: '俄勒冈州立大学特藏 · 保林1937年2月2日科研档案', url: 'https://scarc.library.oregonstate.edu/coll/pauling/calendar/1937/02/2.html' },
  febUsEarhart: { name: 'Wikipedia · February 1937（1937年2月11日环球飞行宣布）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febUsEarhartPurdue: { name: '普渡大学 · 阿梅莉亚·埃尔哈特与“飞行实验室”', url: 'https://www.purdue.edu/retirees/history/PURA%20Historic%20Purdue%20Characters%20Project/Amelia%20Earhart%20Historical%20Character%20Project.html' },
}

type SourceIdFeb = keyof typeof usaFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdFeb, evidenceNote: string,
  references: SourceIdFeb[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `feb37-us-${id}`, year: 1937, month: 2, country: 'usa', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaFebruaryEvents: HistoryEvent[] = [
  recordFeb('pauling-manuscript', 2, '文化', '保林提交铁血红蛋白磁性研究稿件', '美国 · 加州帕萨迪纳 → 华盛顿',
    '保林与科里尔、斯蒂特合作的论文稿件提交《美国化学会会志》。',
    '2月2日，林纳斯·保林致信《美国化学会会志》编辑Arthur B. Lamb，提交Coryell、Stitt与保林合著的论文，主题为铁血红蛋白及其部分衍生物的磁性与结构。\n\n这是论文进入发表流程的投稿日，不等于论文当天已经刊出或结论已被学界接受。俄勒冈州立大学保林特藏保存了信件记录与档案号。',
    'febUsPauling',
    '单一馆藏目录：已核对保林日程与信件著录，未复核论文全文与期刊出版日期；投稿、审稿、刊出分开。',
    [], ['us-caltech']),
  recordFeb('court-packing', 5, '政治', '罗斯福向国会提出司法改组计划', '美国 · 华盛顿',
    '罗斯福提议在年长法官不退休时增补联邦法官，被反对者称为“填塞法院计划”。',
    '2月5日，罗斯福向国会提交司法改组咨文，建议当联邦法官年满70岁仍不退休时，总统可以增补相应法官；若适用于最高法院，最多可增加六名大法官。\n\n支持者称这是提高司法效率的改革，反对者则认为总统试图通过任命新法官使最高法院接受新政立法，因此称之为“填塞法院计划”。计划引发激烈争论，最终未按原方案通过。本条记录咨文提交，不把后来的国会否决写成当天已经发生。',
    'febUsCourtSsa',
    '社会保障署历史页明确2月5日特别咨文及“年满70岁未退休即增补”条款；国家档案馆与米勒中心用于核对计划性质与结果。具体法案文本与表决日程未逐条展开。',
    ['febUsCourtArchives', 'febUsCourtMiller'], ['roosevelt', 'us-congress', 'us-supreme-court']),
  recordFeb('flint-settlement', 11, '经济', '通用汽车承认汽车工人工会，弗林特静坐罢工结束', '美国 · 密歇根州弗林特',
    '持续44天的静坐罢工以通用汽车承认UAW谈判代表权结束。',
    '2月11日，通用汽车与汽车工人工会（UAW）达成协议，承认工会作为其雇员的谈判代表，持续44天的弗林特静坐罢工随之结束。\n\n协议是1936年12月底开始的静坐罢工的直接结果，涉及代表权、工资与工作条件等问题。承认谈判权不等于所有具体诉求当天全部落实；后续合同谈判与工人返厂仍在进行。',
    'febUsFlintMichigan',
    '密歇根州政府公告与弗吉尼亚联邦大学社会工作史项目均记2月11日协议与44天罢工；公告为纪念性文本，具体合同条款未逐条核对。',
    ['febUsFlintVcu'], ['uaw']),
  recordFeb('earhart-announcement', 11, '文化', '阿梅莉亚·埃尔哈特宣布环球飞行计划', '美国',
    '埃尔哈特宣布将尝试尽可能沿赤道环球飞行。',
    '2月11日，飞行员阿梅莉亚·埃尔哈特宣布将尝试尽可能沿赤道完成环球飞行。普渡大学此前为她购置了洛克希德“ Electra”飞机作为“飞行实验室”，并支持她的飞行计划。\n\n宣布飞行计划不等于当天已经起飞。埃尔哈特与领航员弗雷德·努南于1937年稍后开始航程，7月2日在太平洋上空失踪。本条只记计划公布。',
    'febUsEarhart',
    '日期取自维基百科1937年2月事件页；普渡大学资料支持飞机与环球飞行背景，但未单独证明2月11日宣布。原始新闻稿未核，保留二手来源说明。',
    ['febUsEarhartPurdue'], []),
  recordFeb('nylon-patent', 16, '文化', '卡罗瑟斯获得尼龙专利', '美国 · 华盛顿',
    '杜邦公司的卡罗瑟斯获得合成聚合物纤维专利，后以尼龙之名投产。',
    '2月16日，美国化学家华莱士·卡罗瑟斯代表杜邦公司获得美国专利第2,071,250号，专利名称为“线性缩聚聚合物”，涉及后来以尼龙之名销售的合成纤维。\n\n专利授权是法律与技术人员节点，不等于尼龙当天已经大规模上市。杜邦此后推进中试与生产，尼龙丝袜等产品在1939年后才进入市场。',
    'febUsPatent',
    '美国专利原文页给出专利号、授权日2月16日与发明人；专利内容与商业化时间分别理解。',
    [], []),
  recordFeb('golden-gate-collapse', 17, '社会', '金门大桥脚手架坠落，十名工人死亡', '美国 · 加州旧金山',
    '施工脚手架连同安全网坠入海中，十二人中十人遇难。',
    '2月17日，金门大桥施工中的一段脚手架在拆除作业时坠落，连同下方的安全网一起掉入海中。脚手架上的十二名工人随之坠落，两人获救，十人死亡。\n\n金门大桥建设期间共有十一名工人死亡，其中这次事故占十人。事故暴露了大桥高空作业的风险，也成为美国工程安全史的重要案例。',
    'febUsGoldenGate',
    '金门大桥官方建设史列出2月17日事故、十名遇难者姓名与“脚手架穿透安全网”经过；未读当年的工程事故调查报告。',
    [], []),
  recordFeb('wyoming-explosion', 18, '军事', '战列舰“怀俄明”号演习中炮弹爆炸', '美国 · 加州圣克莱门特岛附近',
    '一枚五英寸炮弹在装填时提前爆炸，六名海军陆战队员死亡。',
    '2月18日，美国战列舰“怀俄明”号在圣克莱门特岛附近参加多军种演习时，一枚五英寸炮弹在装填过程中提前爆炸，造成六名海军陆战队员死亡、多人受伤。舰只随后驶往圣佩德罗，将伤员转交医疗船。\n\n“怀俄明”号当时已主要用作训练舰。爆炸是训练事故，不属于与外国军队的交战；具体事故原因与责任调查未在所引资料中展开。',
    'febUsWyoming',
    'Navysite舰史记六名陆战队员死亡、十一人受伤；同期《Nelson Evening Mail》报道记六死十伤。伤员数字存在差异，正文不取唯一数。',
    ['febUsWyomingNews'], ['us-navy']),
  recordFeb('child-labor-kansas', 25, '政治', '堪萨斯批准联邦童工修正案', '美国 · 堪萨斯州',
    '堪萨斯成为第28个批准童工修正案的州，但批准州数仍未达到生效门槛。',
    '2月25日，堪萨斯州批准1924年提出的联邦童工修正案，成为第28个批准该修正案的州。\n\n该修正案旨在授权国会限制童工劳动，但需要四分之三的州批准才能生效。28个州仍未达到当时48个州中的36州门槛，修正案最终未能生效。本条记录州批准行为，不把批准写成修正案已经施行。',
    'febUsChildLabor',
    '美国劳工部《1937年各州劳工立法》列出堪萨斯等四州在1937年批准及累计28州；批准日期2月25日取自所引文件与同期记录。',
    [], []),
]

// ===== 3 月（原 usaMarch1937.ts） =====
// March 1937 in the United States: steel and automobile unions win recognition,
// the court-reorganization fight continues, and disasters and firsts mark the
// month.
const usaMarchSources = {
  marUsMarch: { name: 'Wikipedia · March 1937', url: 'https://en.wikipedia.org/wiki/March_1937' },
  marUsYear: { name: 'Wikipedia · 1937 in the United States', url: 'https://en.wikipedia.org/wiki/1937_in_the_United_States' },
  marUsSteel: { name: 'Wikipedia · Steel Workers Organizing Committee', url: 'https://en.wikipedia.org/wiki/Steel_Workers_Organizing_Committee' },
  marUsFdr: { name: '罗斯福总统图书馆 · 炉边谈话', url: 'https://www.fdrlibrary.org/fireside-chats' },
  marUsBlood: { name: '库克县卫生局 · 世界首家血库成立75周年', url: 'https://cookcountyhealth.org/press_releases/cchhs-celebrates-75th-anniversary-worlds-blood-bank/' },
  marUsNewLondon: { name: 'Wikipedia · New London School explosion', url: 'https://en.wikipedia.org/wiki/New_London_School_explosion' },
  marUsEarhart: { name: 'Wikipedia · Amelia Earhart', url: 'https://en.wikipedia.org/wiki/Amelia_Earhart' },
  marUsHastie: { name: 'Wikipedia · William Henry Hastie', url: 'https://en.wikipedia.org/wiki/William_Henry_Hastie' },
  marUsWestCoast: { name: 'Justia · West Coast Hotel Co. v. Parrish, 300 U.S. 379 (1937)', url: 'https://supreme.justia.com/cases/federal/us/300/379/' },
}

type SourceIdMar = keyof typeof usaMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMar, evidenceNote: string,
  references: SourceIdMar[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `mar37-us-${id}`, year: 1937, month: 3, country: 'usa', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaMarchEvents: HistoryEvent[] = [
  recordMar('steel-agreement', 2, '经济', '钢铁工人工会与美国钢铁公司签订集体谈判协议', '美国 · 匹兹堡',
    '钢铁工人组织委员会与美钢达成协议，工会获得谈判代表权。',
    '3月2日，钢铁工人组织委员会（SWOC）与摩根财团控制的美国钢铁公司签订集体谈判协议，公司承认工会作为其雇员的谈判代表。这是1937年美国劳工运动的重要突破，随后其他钢铁企业也陆续与工会谈判。\n\n协议承认代表权，不等于所有工资、工时与工作条件当天已全部确定；具体合同条款仍需继续谈判。美钢的让步与同年稍后“小钢”企业的顽固抵抗形成对比。',
    'marUsSteel',
    'SWOC与美钢条目明确3月2日签订集体谈判协议；协议全文与具体条款未逐条核对，其他钢铁企业的谈判不写入本条。',
    ['marUsYear'], []),
  recordMar('fireside-chat-court', 9, '政治', '罗斯福发表关于司法改组计划的炉边谈话', '美国 · 华盛顿',
    '罗斯福通过广播向公众解释司法改组计划，争取支持。',
    '3月9日，罗斯福总统发表炉边谈话，为2月5日提交国会的司法改组计划辩护。他批评最高法院阻碍新政立法，主张在年长法官不退休时增补联邦法官，使司法体系“跟上时代”。\n\n炉边谈话是总统直接动员公众的广播活动，不等于国会当天通过法案。司法改组计划在国会遭到强烈反对，最终未按原方案通过；本条只记录这次谈话及其动员作用。',
    'marUsMarch',
    '1937年3月事件汇编记3月9日炉边谈话；罗斯福图书馆用于核对炉边谈话形式与年代，谈话全文未逐字校读。',
    ['marUsFdr'], ['roosevelt']),
  recordMar('first-blood-bank', 15, '社会', '芝加哥库克县医院开设美国首家血库', '美国 · 芝加哥',
    '范图斯医生在库克县医院建立可储存血液的“血库”。',
    '3月15日，伯纳德·范图斯医生在芝加哥库克县医院建立美国首家血库，最初称为“血液保存实验室”。血库使血液可以短期保存并按需输用，减少了过去临时寻找供血者的风险。\n\n这是输血医学的制度与技术节点，不等于输血当天已经安全无风险。血型、保存期限与交叉配血技术在此前后逐步完善；血库首年完成的输血数量见院方资料。',
    'marUsBlood',
    '库克县卫生局资料明确3月15日、范图斯医生与“世界首家血库”表述；早期血库的保存技术与首年输血量见同一资料，未核对当时病历。',
    [], []),
  recordMar('atherton-report', 17, '政治', '阿瑟顿报告揭露旧金山警察腐败', '美国 · 旧金山',
    '私人调查员阿瑟顿公布报告，详细记录旧金山警察与卖淫、赌博网络的关系。',
    '3月17日，私人调查员埃德温·阿瑟顿关于旧金山风化与警察腐败的报告公布。报告详细描述警察向卖淫、赌博场所收取保护费，以及市政机构与犯罪网络的关系。\n\n报告引发旧金山政治震动，并推动后续调查与改革。报告中的具体指控属于调查结论，须与法院判决和行政处理区分；本条只记报告公布及其内容性质。',
    'marUsYear',
    '1937年美国条目记3月17日阿瑟顿报告公布；报告原文与旧金山市政档案未逐页核对。',
    [], []),
  recordMar('new-london-explosion', 18, '社会', '新伦敦学校天然气爆炸', '美国 · 得克萨斯州新伦敦',
    '学校积聚的天然气爆炸，至少295名学生与教师死亡。',
    '3月18日，得克萨斯州新伦敦学校发生天然气爆炸。学校校舍下方积聚的天然气被点燃，建筑几乎被完全摧毁，至少295名学生和教师死亡。这是美国历史上死亡人数最多的学校灾难。\n\n爆炸促使得州及美国各地加强对天然气加臭、管道安全与学校建筑安全的监管。事故原因与责任在后续调查中有详细记录；本条只记灾难本身与死亡人数范围。',
    'marUsNewLondon',
    '新伦敦学校爆炸条目记3月18日、至少295人死亡；伤亡统计在不同资料中有差异，本条取“至少295人”的谨慎表述。',
    ['marUsMarch'], []),
  recordMar('earhart-honolulu-crash', 20, '文化', '埃尔哈特环球飞行首段在檀香山失败', '美国 · 夏威夷檀香山',
    '埃尔哈特在檀香山起飞时飞机失事起火，她与两名乘客未受伤。',
    '3月20日，阿梅莉亚·埃尔哈特在夏威夷檀香山尝试起飞继续环球飞行时，飞机失事并起火。埃尔哈特与两名乘客逃出，未受重伤。此前她于3月17日从加州奥克兰出发，开始首次环球飞行尝试。\n\n这次失败使首次尝试中止，飞机后来被运回美国修理。埃尔哈特于同年6月再次出发，7月2日在太平洋上空失踪；本条只记3月20日的起飞失败。',
    'marUsMarch',
    '1937年3月事件汇编记3月20日檀香山起飞失败与起火；埃尔哈特条目用于核对首次尝试的时间线，事故调查原文未读。',
    ['marUsEarhart'], []),
  recordMar('chrysler-strike', 24, '经济', '克莱斯勒六万工人结束静坐罢工', '美国 · 密歇根州底特律',
    '持续17天的克莱斯勒罢工在达成临时协议后结束。',
    '3月24日，约六万名克莱斯勒汽车公司工人结束持续17天的静坐罢工。罢工工人与公司在工会代表权与工作条件上达成临时协议，具体合同仍在谈判中。\n\n克莱斯勒罢工是1937年汽车工业工会化浪潮的一部分，发生在通用汽车弗林特罢工之后。临时协议不等于最终合同已经签订；工人返厂与后续谈判须分别理解。',
    'marUsMarch',
    '1937年3月事件汇编记3月24日六万克莱斯勒工人结束17天罢工与临时协议；合同条款与最终签订日期未核对。',
    [], ['uaw']),
  recordMar('hastie-appointment', 26, '政治', '威廉·哈斯蒂被任命为联邦法官', '美国 · 华盛顿',
    '哈斯蒂成为首位被任命为联邦法官的非裔美国人。',
    '3月26日，威廉·亨利·哈斯蒂被任命为联邦法官，成为美国历史上首位担任联邦法官的非裔美国人。他当时担任内政部法律顾问，后来在民权诉讼与法学教育中继续发挥作用。\n\n这一任命是种族隔离时代联邦司法体系中的突破，但不等于司法系统已经实现平等。哈斯蒂的任期、后续案件与当时种族隔离制度须分别理解。',
    'marUsYear',
    '1937年美国条目记3月26日哈斯蒂成为首位非裔联邦法官；任命文件与参议院确认记录未逐条核对。',
    ['marUsHastie'], []),
  recordMar('west-coast-hotel', 29, '经济', '最高法院支持华盛顿州最低工资法', '美国 · 华盛顿',
    '最高法院在西海岸酒店诉帕里什案中以5比4支持州最低工资法。',
    '3月29日，美国最高法院以5比4判决西海岸酒店公司诉帕里什案，支持华盛顿州为妇女和未成年人规定最低工资的法律。判决推翻了1923年阿德金斯案中否定最低工资法的先例。\n\n该判决被视为最高法院转向支持新政经济立法的标志之一，与罗斯福司法改组计划的压力同时出现。判决支持州最低工资立法，不等于所有行业的工资与工时当天已经统一；具体适用范围须据判决与州法。',
    'marUsWestCoast',
    'Justia判决页记3月29日、5比4与多数意见由休斯撰写；判决全文未逐页校读，阿德金斯案的关系见判决正文。',
    [], ['us-supreme-court']),
]

// ===== 4 月（原 usaApril1937.ts） =====
// April 1937 in the United States: the Supreme Court upholds the Wagner Act,
// social security begins paying out, and labor, animation and engineering
// mark the month.
const usaAprilSources = {
  aprUsApril: { name: 'Wikipedia · April 1937', url: 'https://en.wikipedia.org/wiki/April_1937' },
  aprUsYear: { name: 'Wikipedia · 1937 in the United States', url: 'https://en.wikipedia.org/wiki/1937_in_the_United_States' },
  aprUsHershey: { name: 'Wikipedia · Pennsylvania chocolate workers’ strike, 1937', url: 'https://en.wikipedia.org/wiki/Pennsylvania_chocolate_workers%27_strike%2C_1937' },
  aprUsNlrb: { name: 'Justia · NLRB v. Jones & Laughlin Steel Corp., 301 U.S. 1 (1937)', url: 'https://supreme.justia.com/cases/federal/us/301/1/' },
  aprUsBabes: { name: 'Wikipedia · Babes in Arms', url: 'https://en.wikipedia.org/wiki/Babes_in_Arms' },
  aprUsDaffy: { name: 'Wikipedia · Porky’s Duck Hunt', url: 'https://en.wikipedia.org/wiki/Porky%27s_Duck_Hunt' },
  aprUsGoldenGate: { name: '金门大桥公路与交通区 · 大桥建设史', url: 'https://www.goldengate.org/bridge/history-research/bridge-construction/construction/' },
  aprUsRemington: { name: 'Wikipedia · Remington Rand strike of 1936–37', url: 'https://en.wikipedia.org/wiki/Remington_Rand_strike_of_1936%E2%80%9337' },
  aprUsSsa: { name: '美国社会保障署 · 社会保障金首次发放', url: 'https://www.ssa.gov/history/1930.html' },
  aprUsCarothers: { name: 'Wikipedia · Wallace Carothers', url: 'https://en.wikipedia.org/wiki/Wallace_Carothers' },
}

type SourceIdApr = keyof typeof usaAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdApr, evidenceNote: string,
  references: SourceIdApr[] = [], actors: string[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `apr37-us-${id}`, year: 1937, month: 4, country: 'usa', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
    ...extra,
  }
}

const usaAprilEvents: HistoryEvent[] = [
  recordApr('hershey-strike', 2, '经济', '好时巧克力工厂工人开始静坐罢工', '美国 · 宾夕法尼亚州赫尔希',
    '好时巧克力公司工人占据工厂，要求承认工会与改善条件。',
    '4月2日，宾夕法尼亚州赫尔希巧克力公司工人开始静坐罢工，占据工厂并要求承认工会、改善工资与工作条件。罢工持续到4月7日，公司方面拒绝承认工会，最终由警方强制清场，罢工结束。\n\n好时罢工是1937年静坐罢工浪潮的一部分，发生在大规模产业工会化扩张的背景下。罢工被清场结束，不等于工人的诉求已经解决；具体工资、工时与工会承认问题须另据劳动关系记录。',
    'aprUsHershey',
    '好时罢工条目记4月2日开始、4月7日被强制清场结束；罢工规模与具体诉求未逐条核对。',
    ['aprUsApril'], [], { precision: 'range', endDay: 7, date: '1937年4月2日—7日' }),
  recordApr('navy-plane-collision', 6, '军事', '两架海军轰炸机在加州外海相撞', '美国 · 加州外海',
    '两架美国海军轰炸机在演习中相撞，四名飞行员死亡。',
    '4月6日，两架美国海军轰炸机在加利福尼亚外海进行演习时相撞，四名飞行员死亡。飞机坠入海中，海军随后展开搜救与事故调查。\n\n这是战前美国海军训练事故之一，不属于与外国军队的交战。事故原因、机型与所属中队须据海军调查记录；本条只记碰撞与死亡人数。',
    'aprUsApril',
    '1937年4月事件汇编引《芝加哥论坛报》4月7日报道，记两架海军轰炸机相撞、四人死亡；海军事故调查报告未核对。',
    [], ['us-navy']),
  recordApr('nlrb-jones-laughlin', 12, '政治', '最高法院支持《全国劳工关系法》', '美国 · 华盛顿',
    '最高法院在 NLRB 诉琼斯-劳克林钢铁公司案中认定《全国劳工关系法》合宪。',
    '4月12日，美国最高法院对 NLRB 诉琼斯-劳克林钢铁公司案作出判决，认定1935年《全国劳工关系法》（瓦格纳法）合宪，联邦政府有权规范跨州工业企业中的劳资关系。判决支持工会的组织与集体谈判权，被视为新政劳工立法的重大胜利。\n\n判决解决了瓦格纳法的合宪性争议，不等于所有雇主当天停止反对工会；后续的工会选举、合同谈判与雇主上诉仍在继续。具体判决理由与适用范围须据判决书。',
    'aprUsNlrb',
    'Justia判决页记4月12日与判决结果；判决全文未逐页校读，瓦格纳法条款与后续案件未展开。',
    ['aprUsApril'], ['us-supreme-court']),
  recordApr('babes-in-arms', 14, '文化', '《Babes in Arms》在百老汇首演', '美国 · 纽约 · 舒伯特剧院',
    '罗杰斯与哈特合作的音乐喜剧在百老汇开幕，并产生多首标准曲。',
    '4月14日，理查德·罗杰斯与洛伦兹·哈特合作的音乐喜剧《Babes in Arms》在纽约舒伯特剧院首演。剧作由一群青年演员演出，包含《My Funny Valentine》《The Lady Is a Tramp》等后来广为流传的歌曲。\n\n首演是百老汇演出史上的文化节点，不等于这些歌曲当天已经成为流行标准。演出场次、演员阵容与评论反应须据百老汇档案；本条只记首演。',
    'aprUsBabes',
    '《Babes in Arms》条目记4月14日舒伯特剧院首演与主要歌曲；首演节目单与剧评未逐条核对。',
    ['aprUsApril'], [], {}),
  recordApr('daffy-duck-debut', 17, '文化', '《Porky’s Duck Hunt》上映，达菲鸭首次登场', '美国',
    '特克斯·艾弗里执导的动画短片上映，达菲鸭首次出现。',
    '4月17日，由特克斯·艾弗里执导的《Porky’s Duck Hunt》上映，达菲鸭在片中首次登场。这部短片是《乐一通》系列的一部分，以夸张的动作与声音表演推动美国动画喜剧的发展。\n\n达菲鸭的首秀是动画角色史的节点，不等于角色形象当天已经定型；其造型、性格与配音在此后多部短片中不断变化。',
    'aprUsDaffy',
    '《Porky’s Duck Hunt》条目记4月17日上映与达菲鸭首次登场；影片原片与发行记录未逐条核对。',
    ['aprUsApril'], [], {}),
  recordApr('golden-gate-completed', 19, '社会', '金门大桥主体工程完工', '美国 · 加州旧金山',
    '金门大桥完成主体施工，为5月通车做准备。',
    '4月19日，金门大桥完成主体工程。大桥横跨金门海峡，连接旧金山与马林县，是当时世界上最长的悬索桥之一。主体完工后，桥面铺装、交通设施与通车准备继续进行，大桥于5月27日向行人开放。\n\n主体完工不等于当天已经通车；5月27日的行人开放与5月28日的车辆通行须分别记录。工程死亡人数、造价与技术细节见大桥官方建设史。',
    'aprUsGoldenGate',
    '金门大桥官方建设史记4月19日主体工程完工、5月27日开放；具体施工节点与死亡人数见同一资料，未核对工程总报告。',
    ['aprUsApril'], [], {}),
  recordApr('remington-rand-settlement', 21, '经济', '雷明顿兰德罢工结束', '美国 · 纽约州',
    '工会成员批准和解方案，持续数月的雷明顿兰德罢工结束。',
    '4月21日，雷明顿兰德公司罢工工人批准和解方案，罢工结束，工人获准返回岗位。罢工从1936年5月开始，围绕工会承认、工资与工作条件展开；国家劳工关系委员会在此前裁定公司存在破坏工会的行为。\n\n和解结束罢工，不等于所有争议已经解决；工会承认与合同条款仍须继续执行。具体方案内容、复工人数与后续诉讼须据公司记录与工会文件。',
    'aprUsRemington',
    'Remington Rand罢工条目记4月21日工会批准和解、罢工结束；和解条款与复工人数未逐条核对。',
    ['aprUsApril'], [], {}),
  recordApr('social-security-payments', 27, '社会', '美国首次发放社会保障金', '美国 · 全国',
    '根据1935年《社会保障法》，美国开始向符合条件的工人发放退休金。',
    '4月27日，美国根据1935年《社会保障法》首次发放社会保障金。第一批款项主要发给已退休的工人，标志着联邦老年保险制度从立法进入实际支付阶段。\n\n首次支付是制度实施的节点，不等于社会保障已经覆盖所有劳动者；当时的资格、缴费与受益范围有限，后续修正案逐步扩大覆盖。具体领取人数与金额须据社会保障署记录。',
    'aprUsSsa',
    '美国社会保障署历史页记1937年4月首次发放；1935年法案与后续修正案的关系见社保署资料，首次支付的具体人数未逐条核对。',
    ['aprUsApril'], ['roosevelt']),
  recordApr('carothers-death', 29, '文化', '尼龙发明者卡罗瑟斯去世', '美国 · 特拉华州威尔明顿',
    '杜邦公司化学家华莱士·卡罗瑟斯去世，年仅41岁。',
    '4月29日，杜邦公司化学家华莱士·卡罗瑟斯去世，年仅41岁。他主持研发了氯丁橡胶与尼龙等合成高分子材料，尼龙专利于1937年2月获得授权，但大规模商业化要在此后几年才实现。\n\n卡罗瑟斯的去世是科学与工业史上的节点，不等于尼龙研发当天停止；杜邦团队继续推进中试与生产。其死因与个人经历在资料中有不同表述，本条不展开。',
    'aprUsCarothers',
    '卡罗瑟斯条目记4月29日去世与尼龙研发经历；尼龙专利授权见2月记录，死因与个人生活细节未展开。',
    ['aprUsApril'], [], {}),
]

// ===== 5 月（原 usaMay1937.ts） =====
// May 1937 in the United States: neutrality law, the Pulitzer for Margaret
// Mitchell, Earhart's second attempt, the Social Security ruling, the Golden
// Gate opening and the Memorial Day massacre.
const usaMaySources = {
  mayUsMay: { name: 'Wikipedia · May 1937', url: 'https://en.wikipedia.org/wiki/May_1937' },
  mayUsPulitzer: { name: '美联社 · 历史上的今天：1937年5月3日米切尔获普利策奖', url: 'https://apnews.com/1090f32b0f464b108417b4cf78e94194' },
  mayUsShall: { name: 'Wikipedia · Shall We Dance (1937 film)', url: 'https://en.wikipedia.org/wiki/Shall_We_Dance_(1937_film)' },
  mayUsEarhart: { name: 'Wikipedia · Amelia Earhart', url: 'https://en.wikipedia.org/wiki/Amelia_Earhart' },
  mayUsRockefeller: { name: 'Wikipedia · John D. Rockefeller', url: 'https://en.wikipedia.org/wiki/John_D._Rockefeller' },
  mayUsHelvering: { name: 'Justia · Helvering v. Davis, 301 U.S. 619 (1937)', url: 'https://supreme.justia.com/cases/federal/us/301/619/' },
  mayUsGoldenGate: { name: '金门大桥公路与交通区 · 大桥建设与开放', url: 'https://www.goldengate.org/bridge/history-research/bridge-construction/construction/' },
  mayUsMemorial: { name: '芝加哥历史博物馆 · 1937年阵亡将士纪念日大屠杀', url: 'https://www.chicagohistory.org/memorial-day-massacre-of-1937/' },
}

type SourceIdMay = keyof typeof usaMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMay, evidenceNote: string,
  references: SourceIdMay[] = [], actors: string[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `may37-us-${id}`, year: 1937, month: 5, country: 'usa', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
    ...extra,
  }
}

const usaMayEvents: HistoryEvent[] = [
  recordMay('neutrality-act', 1, '外交', '1937年《中立法》对全体美国公民生效', '美国 · 华盛顿',
    '美国中立法生效，限制向交战国出售武器与乘坐交战国船只。',
    '5月1日，1937年《中立法》对全体美国公民生效。该法延续并扩大此前的临时中立安排，禁止向交战国出口武器、弹药与战争物资，限制美国公民乘坐交战国船只，并规定某些商品须“现购自运”。\n\n中立法是孤立主义政策的体现，不等于美国完全停止与交战国的贸易；石油与非军用车辆等被排除在外。具体条款、适用范围与后来修正须据美国国务院与国会记录。',
    'mayUsMay',
    '1937年5月事件汇编记5月1日中立法生效与石油、非军用车辆例外；法案全文与国务院执行记录未逐条核对。',
    ['mayUsMay'], ['roosevelt']),
  recordMay('pulitzer-mitchell', 3, '文化', '米切尔《飘》获普利策小说奖', '美国 · 纽约',
    '玛格丽特·米切尔的《飘》获得普利策小说奖。',
    '5月3日，玛格丽特·米切尔的《飘》（Gone with the Wind）获得普利策小说奖。小说于1936年出版，以美国南北战争与重建时期为背景，出版后销量迅速突破百万册，成为当时最畅销的美国小说之一。\n\n获奖是文学与出版史上的节点，不等于小说对奴隶制与南方历史的描写已被当时或后来所有读者接受。作品评价、争议与电影改编须分别理解。',
    'mayUsPulitzer',
    '美联社“历史上的今天”记5月3日米切尔获普利策小说奖；普利策奖官方档案与小说原版未逐条核对。',
    ['mayUsMay'], []),
  recordMay('shall-we-dance', 7, '文化', '《Shall We Dance》上映', '美国',
    '弗雷德·阿斯泰尔与金杰·罗杰斯主演的音乐片上映。',
    '5月7日，弗雷德·阿斯泰尔与金杰·罗杰斯主演的音乐片《Shall We Dance》上映。影片由乔治·格什温与艾拉·格什温创作歌曲，包含《Let’s Call the Whole Thing Off》《They Can’t Take That Away from Me》等名曲。\n\n影片上映是歌舞片黄金时代的文化节点，不等于这些歌曲当天已经成为流行标准；票房、评论与歌曲传播须据当时资料。',
    'mayUsShall',
    '《Shall We Dance》条目与1937年5月事件汇编记5月7日上映；影片原版与首映记录未逐条核对。',
    ['mayUsMay'], []),
  recordMay('earhart-second-attempt', 21, '文化', '埃尔哈特开始第二次环球飞行尝试', '美国 · 加州奥克兰',
    '埃尔哈特与领航员努南从奥克兰出发，开始第二次环球飞行。',
    '5月21日，阿梅莉亚·埃尔哈特与领航员弗雷德·努南从加州奥克兰出发，开始第二次环球飞行尝试。此前的3月尝试在夏威夷起飞时失败；这次她改为从西向东飞行，经南美、非洲、印度和东南亚前往太平洋。\n\n出发是航程开始，不等于飞行已经成功；埃尔哈特于7月2日在太平洋上空失踪，搜救未果。具体航线、经停与最后通讯须据飞行记录。',
    'mayUsEarhart',
    '埃尔哈特条目记5月21日从奥克兰开始第二次尝试；飞行日志与最后通讯记录未逐条核对，失踪日期另见相关记录。',
    ['mayUsMay'], []),
  recordMay('rockefeller-death', 23, '经济', '约翰·D·洛克菲勒去世', '美国 · 佛罗里达州奥蒙德海滩',
    '石油大亨、慈善家约翰·D·洛克菲勒去世，享年97岁。',
    '5月23日，约翰·D·洛克菲勒在佛罗里达州奥蒙德海滩去世，享年97岁。他创立标准石油公司，晚年以大规模慈善捐赠闻名，资助芝加哥大学、洛克菲勒医学研究所等机构。\n\n洛克菲勒的去世是美国商业与慈善史上的节点，不等于其商业帝国或慈善机构当天停止运作；标准石油已于1911年被拆分，家族财富与基金会继续存在。具体遗产分配须据遗嘱与基金会记录。',
    'mayUsRockefeller',
    '洛克菲勒条目记5月23日去世与主要商业、慈善经历；遗嘱与基金会档案未逐条核对。',
    ['mayUsMay'], []),
  recordMay('helvering-davis', 24, '政治', '最高法院支持社会保障法', '美国 · 华盛顿',
    '最高法院在赫尔弗林诉戴维斯案中支持《社会保障法》的税收与福利条款。',
    '5月24日，美国最高法院对赫尔弗林诉戴维斯案和斯图尔德机器公司诉戴维斯案作出判决，支持1935年《社会保障法》的老年福利与失业补偿条款。判决认定联邦政府有权征税并为普遍福利支出，为社会保障制度奠定宪法基础。\n\n判决解决了社会保障法的合宪性争议，不等于所有工人当天已经纳入制度；当时的覆盖范围与福利水平有限，后续修正案逐步扩大。具体判决理由与适用范围须据判决书。',
    'mayUsHelvering',
    'Justia判决页记5月24日与判决结果；判决全文未逐页校读，社会保障法条款与后续修正未展开。',
    ['mayUsMay'], ['us-supreme-court']),
  recordMay('golden-gate-opens', 27, '社会', '金门大桥向行人开放', '美国 · 加州旧金山',
    '金门大桥首次向行人开放，次日开放车辆通行。',
    '5月27日，金门大桥首次向行人开放。大桥横跨金门海峡，连接旧金山与马林县，是当时世界上最长的悬索桥之一；行人开放日约有数万人步行过桥，次日开放车辆通行。\n\n开放是工程与城市交通节点，不等于大桥所有配套设施当天完成；收费、维护与交通管理在此后逐步建立。具体开放时间、人流与工程数据见大桥官方建设史。',
    'mayUsGoldenGate',
    '金门大桥官方建设史记5月27日行人开放、5月28日车辆通行；开放日人流与工程细节见同一资料，未核对工程总报告。',
    ['mayUsMay'], []),
  recordMay('memorial-day-massacre', 30, '经济', '芝加哥阵亡将士纪念日大屠杀', '美国 · 芝加哥 · 南芝加哥',
    '芝加哥警察向共和钢铁公司罢工者开枪，十名工人死亡、约百人受伤。',
    '5月30日，芝加哥警察在共和钢铁公司南芝加哥工厂外向罢工工人及家属开枪，造成十名工人死亡、约九十人受伤。罢工者当时试图设置纠察线，要求公司承认工会、签订合同、提高工资并改善安全条件。\n\n事件被称为“阵亡将士纪念日大屠杀”，是1937年钢铁工人组织运动中的重大暴力事件。十名死者多为背后或侧面中弹；具体责任与调查结论须据当时听证会与警方记录。本条不把警方说法当作事实。',
    'mayUsMemorial',
    '芝加哥历史博物馆记5月30日事件、十名死者与约百人受伤；具体名单、枪击经过与听证会记录未逐条核对。',
    ['mayUsMay'], []),
]

// ===== 6 月（原 usaJune1937.ts） =====
// June 1937 in the United States: consumer technology, Hollywood, labor
// violence, Joe Louis, and the defeat of Roosevelt's court plan in committee.
const usaJuneSources = {
  junUsJune: { name: 'Wikipedia · June 1937', url: 'https://en.wikipedia.org/wiki/June_1937' },
  junUsOlds: { name: 'Wikipedia · Oldsmobile', url: 'https://en.wikipedia.org/wiki/Oldsmobile' },
  junUsCart: { name: 'Wikipedia · Shopping cart', url: 'https://en.wikipedia.org/wiki/Shopping_cart' },
  junUsHarlow: { name: 'Wikipedia · Jean Harlow', url: 'https://en.wikipedia.org/wiki/Jean_Harlow' },
  junUsDay: { name: 'Wikipedia · A Day at the Races (film)', url: 'https://en.wikipedia.org/wiki/A_Day_at_the_Races_(film)' },
  junUsCourt: { name: '罗斯福总统图书馆 · 1937年6月14日参议院司法委员会报告', url: 'https://www.fdrlibrary.marist.edu/daybyday/event/june-22-1937/' },
  junUsYoungstown: { name: 'Wikipedia · Women’s day massacre', url: 'https://en.wikipedia.org/wiki/Women%27s_day_massacre' },
  junUsLouis: { name: 'Wikipedia · Joe Louis', url: 'https://en.wikipedia.org/wiki/Joe_Louis' },
}

type SourceIdJun = keyof typeof usaJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJun, evidenceNote: string,
  references: SourceIdJun[] = [], actors: string[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jun37-us-${id}`, year: 1937, month: 6, country: 'usa', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
    ...extra,
  }
}

const usaJuneEvents: HistoryEvent[] = [
  recordJun('oldsmobile-automatic', 1, '经济', '奥兹莫比尔推出首款面向公众的自动变速器', '美国 · 密歇根州兰辛',
    '奥兹莫比尔宣布推出首款向公众销售的自动变速器。',
    '6月1日，奥兹莫比尔宣布推出首款面向公众销售的自动变速器（Automatic Safety Transmission）。它仍带有离合器踏板，但换挡由液压系统完成，是自动变速技术进入消费市场的重要一步。\n\n这款变速器不是现代意义上的全自动变速器，驾驶者仍需操作离合器；具体产量、价格与可靠性须据通用汽车档案。本条只记发布。',
    'junUsOlds',
    '奥兹莫比尔条目与1937年6月事件汇编记6月1日推出自动变速器；技术细节与销量未逐条核对。',
    ['junUsJune'], []),
  recordJun('shopping-cart', 4, '经济', '西尔万·戈德曼在超市推出购物车', '美国 · 俄克拉何马城',
    '超市店主戈德曼推出带轮购物车，方便顾客一次购买更多商品。',
    '6月4日，西尔万·戈德曼在他经营的俄克拉何马城“矮胖子”超市推出购物车。最初的购物车是折叠椅加轮子，顾客可以推着篮子购物；这一发明后来成为自助零售的标准设备。\n\n购物车推出是零售业与消费文化的节点，不等于当天已被全行业采用；专利、改进与推广过程须据零售史资料。本条只记首次推出。',
    'junUsCart',
    '购物车条目与1937年6月事件汇编记6月4日戈德曼在俄克拉何马城超市推出购物车；专利与推广记录未逐条核对。',
    ['junUsJune'], []),
  recordJun('jean-harlow-death', 7, '文化', '女演员珍·哈露去世', '美国 · 加州洛杉矶',
    '好莱坞女演员珍·哈露因肾病去世，年仅26岁。',
    '6月7日，好莱坞女演员珍·哈露因肾病去世，年仅26岁。她是1930年代米高梅的当红明星，以《地狱天使》《公共敌人》等影片闻名，被称为“金发炸弹”。\n\n哈露的去世是好莱坞黄金时代的文化事件，不等于其影片当天停止放映；葬礼于6月9日举行，威廉·鲍威尔、克拉克·盖博等出席。具体病史与死因须据医学记录，本条只记去世与葬礼日期。',
    'junUsHarlow',
    '珍·哈露条目与1937年6月事件汇编记6月7日去世、6月9日葬礼；病史与死亡证明未逐条核对。',
    ['junUsJune'], []),
  recordJun('day-at-the-races', 11, '文化', '《A Day at the Races》上映', '美国',
    '马克思兄弟主演的喜剧片《A Day at the Races》上映。',
    '6月11日，马克思兄弟主演的喜剧片《A Day at the Races》上映。影片由山姆·伍德执导，格劳乔、哈珀、奇科与泽波·马克思出演，包含《Tomorrow Is Another Day》等歌曲。\n\n影片上映是马克思兄弟晚期作品与1930年代好莱坞喜剧的节点，不等于其票房或评论当天已经确定；影片制作、发行与观众反应须据米高梅档案。本条只记上映。',
    'junUsDay',
    '《A Day at the Races》条目与1937年6月事件汇编记6月11日上映；影片原版与票房记录未逐条核对。',
    ['junUsJune'], []),
  recordJun('court-plan-committee', 14, '政治', '参议院司法委员会报告否决司法改组计划', '美国 · 华盛顿',
    '参议院司法委员会发表报告，严厉批评罗斯福的司法改组计划。',
    '6月14日，美国参议院司法委员会发表报告，否决罗斯福的司法改组计划，批评总统试图通过增补法官改变最高法院的构成。报告公布后，计划在国会实际上失去通过可能。\n\n委员会报告是国会否决计划的关键节点，不等于罗斯福当天正式撤回提案；白宫在7月才承认计划失败。具体报告内容、表决与政治影响须据国会记录；本条只记报告发表。',
    'junUsCourt',
    '罗斯福图书馆“Day by Day”记6月14日参议院司法委员会报告否决改组计划；报告全文与国会表决记录未逐条核对。',
    ['junUsJune'], ['roosevelt', 'us-congress']),
  recordJun('womens-day-massacre', 19, '经济', '扬斯敦“妇女节大屠杀”', '美国 · 俄亥俄州扬斯敦',
    '警察向共和钢铁公司罢工者及其家属开枪，两名妇女死亡、多人受伤。',
    '6月19日，俄亥俄州扬斯敦的共和钢铁公司罢工者与家属举行抗议，警察向人群开枪，造成两名妇女死亡、多人受伤，被称为“妇女节大屠杀”。罢工是1937年钢铁工人组织运动的一部分，工人要求承认工会与改善条件。\n\n事件与5月30日芝加哥“阵亡将士纪念日大屠杀”相续，显示钢铁业罢工中的暴力冲突。具体开枪经过、责任与调查结论须据当时听证会与警方记录；本条只记事件与伤亡。',
    'junUsYoungstown',
    '“妇女节大屠杀”条目与1937年6月事件汇编记6月19日事件与两名妇女死亡；伤者人数与调查记录未逐条核对。',
    ['junUsJune'], []),
  recordJun('joe-louis-title', 22, '文化', '乔·路易斯夺得世界重量级拳击冠军', '美国 · 芝加哥 · 科米斯基公园',
    '乔·路易斯在第八回合击倒詹姆斯·布拉多克，成为世界重量级拳王。',
    '6月22日，乔·路易斯在芝加哥科米斯基公园第八回合击倒詹姆斯·J·布拉多克，夺得世界重量级拳击冠军。路易斯此前已连胜多场，这场胜利使他成为1930年代最著名的黑人运动员之一。\n\n夺冠是体育与文化节点，不等于种族隔离与种族歧视当天改变；路易斯的公众形象、比赛纪录与后来卫冕须分别理解。具体观众人数与比赛收入须据拳击档案。',
    'junUsLouis',
    '乔·路易斯条目与1937年6月事件汇编记6月22日第八回合击倒布拉多克夺冠；比赛记录与观众人数未逐条核对。',
    ['junUsJune'], []),
]

// ===== 7 月（原 usaJuly1937.ts） =====
// July 1937 in the United States: Earhart vanishes, Spam goes on sale, Fox
// loses its silent-film archive, and George Gershwin dies.
const usaJulySources = {
  julUsJuly: { name: 'Wikipedia · July 1937', url: 'https://en.wikipedia.org/wiki/July_1937' },
  julUsEarhart: { name: 'Wikipedia · Amelia Earhart', url: 'https://en.wikipedia.org/wiki/Amelia_Earhart' },
  julUsSpam: { name: 'Wikipedia · Spam (food)', url: 'https://en.wikipedia.org/wiki/Spam_(food)' },
  julUsAllStar: { name: 'Wikipedia · 1937 Major League Baseball All-Star Game', url: 'https://en.wikipedia.org/wiki/1937_Major_League_Baseball_All-Star_Game' },
  julUsFox: { name: 'Wikipedia · 1937 Fox vault fire', url: 'https://en.wikipedia.org/wiki/1937_Fox_vault_fire' },
  julUsGershwin: { name: 'Wikipedia · George Gershwin', url: 'https://en.wikipedia.org/wiki/George_Gershwin' },
}

type SourceIdJul = keyof typeof usaJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJul, evidenceNote: string,
  references: SourceIdJul[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jul37-us-${id}`, year: 1937, month: 7, country: 'usa', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaJulyEvents: HistoryEvent[] = [
  recordJul('earhart-lost', 2, '文化', '埃尔哈特在太平洋上空失踪', '太平洋 · 豪兰岛附近',
    '阿梅莉亚·埃尔哈特与领航员努南在环球飞行途中失踪。',
    '7月2日，阿梅莉亚·埃尔哈特与领航员弗雷德·努南在环球飞行途中，于太平洋豪兰岛附近失去联络，随后失踪。美国海军与海岸警卫队展开大规模搜救，未找到飞机与机组。\n\n埃尔哈特失踪是航空史与公众记忆中的重大事件，具体失事原因至今没有定论；搜救范围、最后通讯与各种推测须分别理解，本条不采用单一阴谋论解释。',
    'julUsEarhart',
    '埃尔哈特条目记7月2日失踪与搜救；搜救报告与最后通讯记录未逐条核对，失事原因不作定论。',
    ['julUsJuly'], []),
  recordJul('spam-launch', 5, '经济', '荷美尔公司开始销售午餐肉罐头 Spam', '美国 · 明尼苏达州奥斯汀',
    '荷美尔公司推出罐装肉制品 Spam，后来成为战时重要食品。',
    '7月5日，荷美尔食品公司开始销售罐装肉制品 Spam。这种由猪肉、火腿与香料制成的罐头食品价格低廉、保存期长，后来在第二次世界大战中成为美军与盟国的重要补给品。\n\nSpam上市是食品工业与消费文化节点，不等于当天已成为大众日常食品；其配方、销售与战争期间的使用须据企业史与军方记录。本条只记开始销售。',
    'julUsSpam',
    'Spam条目与1937年7月事件汇编记7月5日开始销售；配方与企业销售记录未逐条核对。',
    ['julUsJuly'], []),
  recordJul('all-star-game', 7, '文化', '第五届美国职棒全明星赛举行', '美国 · 华盛顿 · 格里菲斯体育场',
    '美国联盟以8比3击败国家联盟，第五届职棒全明星赛落幕。',
    '7月7日，第五届美国职棒大联盟全明星赛在华盛顿格里菲斯体育场举行，美国联盟以8比3击败国家联盟。全明星赛是1933年开始的年度表演赛，逐渐成为美国职棒的重要文化活动。\n\n比赛结果是体育文化节点，不等于当时职棒已经解决种族隔离；黑人球员仍被排除在大联盟之外。具体球员表现与观众人数须据职棒档案。本条只记比赛结果。',
    'julUsAllStar',
    '1937年全明星赛条目与7月事件汇编记7月7日美国联盟8比3获胜；比赛记录与观众人数未逐条核对。',
    ['julUsJuly'], []),
  recordJul('fox-vault-fire', 9, '文化', '福克斯胶片库火灾烧毁大量默片', '美国 · 新泽西州小费里',
    '福克斯电影公司胶片库发生火灾，1932年前的多数默片被毁。',
    '7月9日，福克斯电影公司位于新泽西州小费里的胶片储存设施发生火灾，烧毁该公司1932年前生产的大部分无声电影底片与拷贝。火灾造成不可恢复的电影史料损失。\n\n火灾是电影保存史上的重大事件，推动业界重视胶片档案的安全储存；具体损失片目、火灾原因与保险赔偿须据福克斯档案与电影保存研究。本条只记火灾与损失范围。',
    'julUsFox',
    '1937年福克斯胶片库火灾条目记7月9日与1932年前默片大部分被毁；损失片目与调查记录未逐条核对。',
    ['julUsJuly'], []),
  recordJul('gershwin-death', 11, '文化', '作曲家乔治·格什温去世', '美国 · 加州洛杉矶',
    '美国作曲家乔治·格什温因脑瘤去世，年仅38岁。',
    '7月11日，美国作曲家乔治·格什温因脑瘤在洛杉矶去世，年仅38岁。他创作了《蓝色狂想曲》《一个美国人在巴黎》《波吉与贝丝》以及大量百老汇与电影歌曲，是20世纪美国音乐的重要人物。\n\n格什温的去世是美国音乐史的损失，不等于其作品当天停止演出；葬礼、纪念活动与作品评价须据音乐史资料。本条只记去世。',
    'julUsGershwin',
    '格什温条目与1937年7月事件汇编记7月11日去世、病因脑瘤；病历与葬礼记录未逐条核对。',
    ['julUsJuly'], []),
]

// ===== 8 月（原 usaAugust1937.ts） =====
// August 1937 in the United States: marijuana taxation, the National Cancer
// Institute, Hugo Black's confirmation, evacuation of Americans from China,
// and Joe Louis's title defense.
const usaAugustSources = {
  augUsAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
  augUsMarihuana: { name: 'Wikipedia · Marihuana Tax Act of 1937', url: 'https://en.wikipedia.org/wiki/Marihuana_Tax_Act_of_1937' },
  augUsNCI: { name: '美国国家癌症研究所 · 历史', url: 'https://www.cancer.gov/about-nci/overview/history' },
  augUsWharton: { name: 'Wikipedia · Edith Wharton', url: 'https://en.wikipedia.org/wiki/Edith_Wharton' },
  augUsBlack: { name: 'Wikipedia · Hugo Black', url: 'https://en.wikipedia.org/wiki/Hugo_Black' },
  augUsLouis: { name: 'Wikipedia · Joe Louis', url: 'https://en.wikipedia.org/wiki/Joe_Louis' },
}

type SourceIdAug = keyof typeof usaAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdAug, evidenceNote: string,
  references: SourceIdAug[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `aug37-us-${id}`, year: 1937, month: 8, country: 'usa', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaAugustEvents: HistoryEvent[] = [
  recordAug('marihuana-tax', 2, '政治', '美国颁布《大麻税法》', '美国 · 华盛顿',
    '美国通过《大麻税法》，以税收和登记手段限制大麻流通。',
    '8月2日，美国颁布《大麻税法》（Marihuana Tax Act），对生产、销售与持有大麻征收特别税，并要求相关从业者登记。该法使大麻在联邦层面实际上被禁止，直到1970年《受控物质法》取代。\n\n法案是联邦毒品管制政策的节点，不等于所有州当天开始统一执法；具体税率、登记与司法争议须据美国国会与财政部档案。本条只记颁布。',
    'augUsMarihuana',
    '《大麻税法》条目与1937年8月事件汇编记8月2日颁布；法案全文与执法记录未逐条核对。',
    ['augUsAugust'], []),
  recordAug('national-cancer-institute', 6, '社会', '美国国家癌症研究所成立', '美国 · 马里兰州贝塞斯达',
    '美国设立国家癌症研究所，推动癌症研究与治疗。',
    '8月6日，美国国家癌症研究所（National Cancer Institute）成立。它是美国联邦政府负责癌症研究的机构，后来成为美国国立卫生研究院的重要组成部分。\n\n机构成立是公共卫生与医学研究的节点，不等于癌症治疗当天取得突破；具体研究项目、预算与成果须据NCI档案。本条只记成立。',
    'augUsNCI',
    'NCI历史与1937年8月事件汇编记8月6日成立；机构预算与早期研究未逐条核对。',
    ['augUsAugust'], []),
  recordAug('edith-wharton-death', 11, '文化', '作家伊迪丝·华顿去世', '法国 · 圣布里斯苏福雷',
    '美国作家伊迪丝·华顿去世，享年75岁。',
    '8月11日，美国作家伊迪丝·华顿在法国去世，享年75岁。她以《纯真年代》《欢乐之家》等小说闻名，描写纽约上流社会的婚姻、阶级与道德困境，是20世纪初美国文学的重要人物。\n\n华顿的去世是文学史节点，不等于其作品当天停止传播；葬礼、遗产与文学评价须据传记与档案。本条只记去世。',
    'augUsWharton',
    '华顿条目与1937年8月事件汇编记8月11日去世、享年75岁；病史与葬礼记录未逐条核对。',
    ['augUsAugust'], []),
  recordAug('hugo-black-confirmed', 17, '政治', '雨果·布莱克获参议院确认为最高法院大法官', '美国 · 华盛顿',
    '参议院以63票对16票确认雨果·布莱克出任最高法院大法官。',
    '8月17日，美国参议院以63票对16票确认雨果·布莱克出任最高法院大法官。布莱克曾被曝出与三K党有过关联，提名引发争议，但他此后在最高法院任职三十余年，成为民权与言论自由判例的重要人物。\n\n确认投票是司法任命节点，不等于争议当天消失；布莱克的司法立场与历史评价须据判例与传记。本条只记确认表决。',
    'augUsBlack',
    'Hugo Black条目与1937年8月事件汇编记8月17日63比16确认；参议院表决记录与提名听证未逐条核对。',
    ['augUsAugust'], ['us-supreme-court']),
  recordAug('china-evacuation-order', 18, '外交', '美国下令在华公民撤离', '美国 · 华盛顿',
    '美国政府要求在华约1.26万名美国公民撤离中国。',
    '8月18日，美国政府下令在华约12600名美国公民撤离中国。此前日军进攻上海、轰炸南京等地，外国侨民安全受到威胁；美国国务院要求侨民尽快离开战区。\n\n撤离令是领事保护与外交安全措施，不等于美国当天改变对中日战争的中立政策；美国仍维持1937年中立法。具体撤离人数、路线与后续政策须据国务院档案。本条只记命令。',
    'augUsAugust',
    '1937年8月事件汇编记8月18日美国下令约1.26万在华公民撤离；国务院档案与撤离统计未逐条核对。',
    ['augUsAugust'], ['roosevelt']),
  recordAug('louis-farr', 30, '文化', '乔·路易斯卫冕重量级拳王', '美国 · 纽约 · 扬基体育场',
    '乔·路易斯与汤米·法尔打满十五回合，以点数卫冕世界重量级冠军。',
    '8月30日，乔·路易斯在纽约扬基体育场与英国拳手汤米·法尔打满十五回合，以点数判定卫冕世界重量级拳王。法尔是当时少数能与路易斯打满全场的对手，比赛吸引大量观众。\n\n卫冕是路易斯拳击生涯的节点，不等于他已经完成全部卫冕；比赛纪录、裁判评分与观众人数须据拳击档案。本条只记比赛结果。',
    'augUsLouis',
    '乔·路易斯条目与1937年8月事件汇编记8月30日十五回合点数战胜法尔；比赛记录与评分卡未逐条核对。',
    ['augUsAugust'], []),
]

// ===== 9 月（原 usaSeptember1937.ts） =====
// September 1937 in the United States: labor politics, Roosevelt's neutrality,
// the Hugo Black controversy, Mount Rushmore, the Yankees and Bessie Smith.
const usaSeptemberSources = {
  sepUsSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
}

type SourceIdSep = keyof typeof usaSeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep37-us-${id}`, year: 1937, month: 9, country: 'usa', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaSeptemberEvents: HistoryEvent[] = [
  recordSep('lewis-radio-address', 3, '政治', '约翰·刘易斯发表广播讲话批评罗斯福', '美国',
    '产联领袖刘易斯批评罗斯福在劳资纠纷中保持“公正”，并提出组建工农第三党。',
    '9月3日，美国产业工会联合会（CIO）领袖约翰·L·刘易斯发表全国广播讲话，批评罗斯福政府在劳资纠纷中自称“公正”却不支持工人，并提出组建工农第三党的可能性。\n\n讲话反映1937年新政联盟内部劳工与总统之间的紧张，不等于第三党当天成立。具体工会诉求、政治背景与后续组织须据工会与政治史资料；本条只记广播讲话。',
    'sepUsSept',
    '1937年9月事件汇编记9月3日刘易斯广播讲话与第三党提议；讲话全文与工会档案未逐条核对。',
    ['sepUsSept'], []),
  recordSep('fdr-neutrality-press', 11, '政治', '罗斯福表示将尽力使美国不卷入战争', '美国 · 纽约',
    '罗斯福在记者会上表示将尽一切可能“使美国不卷入战争”。',
    '9月11日，罗斯福总统在纽约举行记者会，表示将尽一切可能“使美国不卷入战争”。此前日本扩大侵华、欧洲局势紧张，美国国内孤立主义情绪强烈。\n\n表态反映美国的中立政策与国内政治压力，不等于美国停止对中国的道义支持或不再关注远东局势。具体记者会内容与后续政策须据罗斯福图书馆档案；本条只记表态。',
    'sepUsSept',
    '1937年9月事件汇编记9月11日罗斯福记者会“keep us out of war”表述；记者会全文未逐字校对。',
    ['sepUsSept'], ['roosevelt']),
  recordSep('naacp-black-telegram', 16, '政治', '全国有色人种协进会要求布莱克辞职', '美国 · 华盛顿',
    '全国有色人种协进会致电罗斯福，要求最高法院大法官布莱克辞职。',
    '9月16日，美国全国有色人种协进会（NAACP）致电罗斯福总统，要求最高法院大法官雨果·布莱克辞职，或采取适当行动消除其与三K党关联带来的争议。布莱克此前在参议院确认过程中被曝曾加入三K党。\n\n电报是民权组织对司法任命的政治施压，不等于布莱克当天辞职；布莱克此后在最高法院任职三十余年，并在部分民权判例中持自由派立场。具体电报内容与布莱克回应须据NAACP与法院档案。',
    'sepUsSept',
    '1937年9月事件汇编记9月16日NAACP致电罗斯福要求布莱克辞职；电报原文与布莱克回应未逐条核对。',
    ['sepUsSept'], ['us-supreme-court']),
  recordSep('rushmore-lincoln', 17, '文化', '拉什莫尔山林肯头像落成', '美国 · 南达科他州',
    '拉什莫尔山国家纪念公园的亚伯拉罕·林肯头像正式落成。',
    '9月17日，美国南达科他州拉什莫尔山的亚伯拉罕·林肯头像正式落成。拉什莫尔山雕刻工程由古松·博格勒姆主持，先后完成华盛顿、杰斐逊、林肯与西奥多·罗斯福四位总统的头像。\n\n林肯头像落成是公共纪念艺术与爱国主义教育的节点，不等于整座纪念工程当天完工；后续雕刻与资金问题持续多年。具体工程进度与雕塑家记录须据国家公园管理局档案。本条只记落成。',
    'sepUsSept',
    '1937年9月事件汇编记9月17日拉什莫山林肯头像落成；工程档案与国家公园记录未逐条核对。',
    ['sepUsSept'], []),
  recordSep('yankees-pennant', 23, '文化', '纽约扬基队赢得美联冠军', '美国',
    '纽约扬基队赢得1937年美国联盟冠军。',
    '9月23日，纽约扬基队赢得1937年美国联盟冠军（pennant）。当天底特律老虎队输给波士顿红袜队，扬基队正式锁定美联第一。扬基队随后在世界大赛中击败纽约巨人队夺冠。\n\n美联冠军是体育文化节点，不等于世界大赛当天结束；具体战绩、球员与后续比赛须据职棒档案。本条只记锁定冠军。',
    'sepUsSept',
    '1937年9月事件汇编记9月23日扬基队赢得美联冠军；战绩与季后赛记录未逐条核对。',
    ['sepUsSept'], []),
  recordSep('bessie-smith-death', 26, '文化', '蓝调歌手贝西·史密斯去世', '美国 · 密西西比州',
    '蓝调歌手贝西·史密斯因车祸受伤后去世，年仅43岁。',
    '9月26日，美国蓝调歌手贝西·史密斯在密西西比州因车祸受伤后去世，年仅43岁。她是1920年代“蓝调皇后”，唱片销量巨大，对爵士与流行音乐影响深远。\n\n贝西·史密斯的去世是音乐史节点，不等于其唱片当天停止传播；车祸经过、医疗救治与死因在资料中有不同说法，本条不采用单一传说。',
    'sepUsSept',
    '贝西·史密斯条目与1937年9月事件汇编记9月26日去世；车祸与救治细节存在不同说法，未取单一版本。',
    ['sepUsSept'], []),
]

// ===== 10 月（原 usaOctober1937.ts） =====
// October 1937 in the United States: the Quarantine Speech, Hugo Black's radio
// address, the Yankees, an air crash, and the stock market slide.
const usaOctoberSources = {
  octUsOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
}

type SourceIdOct = keyof typeof usaOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct37-us-${id}`, year: 1937, month: 10, country: 'usa', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaOctoberEvents: HistoryEvent[] = [
  recordOct('hugo-black-radio', 1, '政治', '布莱克发表广播讲话承认曾加入三K党', '美国 · 华盛顿',
    '最高法院大法官布莱克承认曾加入三K党，但表示已退出并谴责该组织。',
    '10月1日，美国最高法院大法官雨果·布莱克发表广播讲话，承认自己曾加入三K党，但表示早已退出且未再加入。他谴责三K党的行为，并强调自己在参议院的投票记录表明他支持所有美国人的公民、经济与宗教权利。\n\n讲话是对提名争议的公开回应，不等于争议当天消失；布莱克此后在最高法院任职三十余年，其司法立场与历史评价须据判例与传记。本条只记讲话。',
    'octUsOct',
    '1937年10月事件汇编记10月1日布莱克广播讲话与承认加入三K党；讲话全文与反应未逐字核对。',
    ['octUsOct'], ['us-supreme-court']),
  recordOct('quarantine-speech', 5, '外交', '罗斯福发表“隔离侵略者”演说', '美国 · 芝加哥',
    '罗斯福把战争比作“传染病”，呼吁国际社会“隔离”侵略国家。',
    '10月5日，罗斯福总统在芝加哥发表“隔离演说”（Quarantine Speech），把战争比作“传染病”，呼吁国际社会对侵略国家实行“隔离”。演说虽未点名日本、意大利或德国，但被普遍理解为对法西斯侵略的批评。\n\n演说反映罗斯福对国际局势的担忧，不等于美国当天放弃中立或准备参战；国内孤立主义反应强烈，罗斯福随后淡化具体措施。具体演说原文与后续政策须据罗斯福图书馆档案。本条只记演说。',
    'octUsOct',
    '1937年10月事件汇编记10月5日芝加哥“隔离演说”；演说全文未逐字校读，后续政策未展开。',
    ['octUsOct'], ['roosevelt']),
  recordOct('womans-day', 7, '文化', '《妇女家庭杂志》Woman’s Day 创刊', '美国',
    '美国杂志 Woman’s Day 首次出版。',
    '10月7日，美国杂志《Woman’s Day》首次出版。杂志面向家庭妇女，内容涵盖家政、食品、健康与生活方式，后来成为美国发行量较大的女性杂志之一。\n\n创刊是美国出版与消费文化节点，不等于杂志当天形成全国影响；首印数量、定位与后续发展须据出版档案。本条只记创刊。',
    'octUsOct',
    '1937年10月事件汇编记10月7日Woman’s Day首次出版；出版档案与首印记录未逐条核对。',
    ['octUsOct'], []),
  recordOct('yankees-world-series', 10, '文化', '纽约扬基队赢得世界大赛', '美国 · 纽约',
    '纽约扬基队以四胜一负击败纽约巨人队，连续第二年赢得世界大赛。',
    '10月10日，纽约扬基队在1937年世界大赛中以四胜一负击败纽约巨人队，连续第二年夺冠。扬基队在美联赛季中表现强势，乔·迪马乔等球员是球队核心。\n\n世界大赛冠军是美国职棒文化节点，不等于当时职棒已经解决种族隔离；黑人球员仍被排除在大联盟之外。具体比赛记录、球员数据与观众人数须据职棒档案。本条只记夺冠。',
    'octUsOct',
    '1937年世界大赛条目与10月事件汇编记10月10日扬基队四胜一负夺冠；比赛记录与球员数据未逐条核对。',
    ['octUsOct'], []),
  recordOct('united-dc3-crash', 17, '社会', '联合航空 DC-3 在怀俄明州坠毁', '美国 · 怀俄明州海登斯峰',
    '联合航空一架 DC-3 客机在怀俄明州恶劣天气中坠毁，19人全部遇难。',
    '10月17日，联合航空公司一架道格拉斯 DC-3 客机在怀俄明州海登斯峰附近因恶劣天气坠毁，机上19人全部遇难。事故促使美国民航进一步关注山区航路与气象预报。\n\n空难是民航安全史的节点，不等于美国当天修改航空法规；具体事故原因、调查结论与后续安全措施须据民航档案。本条只记坠毁与死亡人数。',
    'octUsOct',
    '1937年10月事件汇编记10月17日联合航空DC-3坠毁、19人遇难；事故调查报告未逐条核对。',
    ['octUsOct'], []),
  recordOct('nyse-crash', 18, '经济', '纽约股市跌至两年低点', '美国 · 纽约',
    '纽约证券交易所股价跌至125.73点，为两年最低，1937—1938年衰退加剧。',
    '10月18日，纽约证券交易所股价跌至125.73点，为两年最低水平。此前美国经济在1937年春季已出现衰退迹象，股市下跌与工业生产下降、财政紧缩相互作用，形成1937—1938年衰退。\n\n股市下跌是经济衰退的节点，不等于当天发生银行危机或大萧条重演；具体指数、成交量与政策反应须据金融档案。本条只记股市低点。',
    'octUsOct',
    '1937年10月事件汇编记10月18日纽交所125.73点、两年低点；指数与政策记录未逐条核对。',
    ['octUsOct'], ['roosevelt']),
]

// ===== 11 月（原 usaNovember1937.ts） =====
// November 1937 in the United States: La Guardia's re-election, the NBC
// Symphony, Roosevelt's unemployment census chat, and a Sun Yat-sen statue.
const usaNovemberSources = {
  novUsNov: { name: 'Wikipedia · November 1937', url: 'https://en.wikipedia.org/wiki/November_1937' },
}

type SourceIdNov = keyof typeof usaNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov37-us-${id}`, year: 1937, month: 11, country: 'usa', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaNovemberEvents: HistoryEvent[] = [
  recordNov('laguardia-reelected', 2, '政治', '拉瓜迪亚再次当选纽约市长', '美国 · 纽约',
    '菲奥雷洛·拉瓜迪亚以明显优势再次当选纽约市长。',
    '11月2日，菲奥雷洛·拉瓜迪亚以明显优势再次当选纽约市长。他是1930年代美国城市改革派政治的代表人物，以反纳粹言论、公共工程与市政改革闻名。\n\n选举结果是地方政治节点，不等于拉瓜迪亚的政策当天全部延续；具体得票、对手与市政议程须据纽约选举档案。本条只记当选。',
    'novUsNov',
    '1937年11月事件汇编记11月2日拉瓜迪亚连任纽约市长；得票数据与市政记录未逐条核对。',
    ['novUsNov'], []),
  recordNov('nbc-symphony', 13, '文化', 'NBC交响乐团首次广播演出', '美国 · 纽约',
    '托斯卡尼尼指挥的NBC交响乐团进行首次 radio 广播演出。',
    '11月13日，阿尔图罗·托斯卡尼尼指挥的NBC交响乐团通过NBC广播网进行首次演出。乐团由广播公司组建，托斯卡尼尼的广播音乐会成为1930年代美国古典音乐大众化的重要途径。\n\n首次广播是音乐与广播史节点，不等于乐团当天完成全部演出计划；具体曲目、听众与后续合同须据NBC与乐团档案。本条只记首次广播。',
    'novUsNov',
    '1937年11月事件汇编记11月13日NBC交响乐团首次广播演出；曲目与广播记录未逐条核对。',
    ['novUsNov'], []),
  recordNov('fdr-unemployment-chat', 14, '政治', '罗斯福就失业普查发表炉边谈话', '美国 · 华盛顿',
    '罗斯福通过炉边谈话说明失业普查的意义，呼吁公众配合。',
    '11月14日，罗斯福总统发表炉边谈话，主题是失业普查。他说明普查将帮助政府了解失业规模、制定就业政策，并呼吁公众配合登记。\n\n炉边谈话是总统动员公众的广播活动，不等于普查当天完成或就业政策已经确定；具体普查结果与后续立法须据罗斯福图书馆档案。本条只记谈话。',
    'novUsNov',
    '1937年11月事件汇编记11月14日罗斯福炉边谈话、主题为失业普查；谈话全文与普查记录未逐条核对。',
    ['novUsNov'], ['roosevelt']),
  recordNov('sun-yatsen-statue', 15, '文化', '旧金山孙中山雕像揭幕', '美国 · 旧金山 · 圣玛丽广场',
    '孙中山雕像在旧金山圣玛丽广场揭幕。',
    '11月15日，孙中山雕像在美国旧金山圣玛丽广场揭幕。孙中山曾多次在旧金山活动，当地华侨与华人社区长期支持中国革命；雕像揭幕是华人在美国公共空间中的纪念活动。\n\n雕像揭幕是华侨史与文化纪念节点，不等于美国政府对中日战争立场当天改变；具体捐赠者、设计者与仪式须据旧金山档案。本条只记揭幕。',
    'novUsNov',
    '1937年11月事件汇编记11月15日旧金山孙中山雕像揭幕；捐赠与仪式记录未逐条核对。',
    ['novUsNov'], []),
]

// ===== 12 月（原 usaDecember1937.ts） =====
// December 1937 in the United States: Kennedy's London appointment, the Panay
// crisis, Snow White, and the closing of the Panay incident.
const usaDecemberSources = {
  decUsDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
}

type SourceIdDec = keyof typeof usaDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec37-us-${id}`, year: 1937, month: 12, country: 'usa', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaDecemberEvents: HistoryEvent[] = [
  recordDec('kennedy-ambassador', 9, '外交', '约瑟夫·肯尼迪接受驻英大使任命', '美国 · 华盛顿',
    '约瑟夫·P·肯尼迪接受出任美国驻英国大使的任命。',
    '12月9日，约瑟夫·P·肯尼迪接受出任美国驻英国大使的任命。他是一位富有的商人、民主党政治捐款人，后来在伦敦任内处理英德关系与战时外交。\n\n任命是外交人事节点，不等于美国对英政策当天改变；肯尼迪的立场与后续辞职须据国务院档案。本条只记接受任命。',
    'decUsDec',
    '1937年12月事件汇编记12月9日肯尼迪接受驻英大使任命；国务院档案与任命程序未逐条核对。',
    ['decUsDec'], ['roosevelt']),
  recordDec('panay-demands', 13, '外交', '罗斯福要求日本为帕奈号事件道歉赔偿', '美国 · 华盛顿',
    '罗斯福要求日本就击沉“帕奈号”道歉、赔偿并保证不再发生。',
    '12月13日，罗斯福总统要求日本就12月12日击沉美国炮舰“帕奈号”事件正式道歉、赔偿损失，并保证不再发生类似事件。事件发生时，“帕奈号”正在长江上撤离美国侨民。\n\n要求是外交交涉，不等于美日当天断交或美国采取军事报复；日本随后道歉并赔偿，事件于12月25日了结。具体照会、赔偿金额与日本回应须据美国国务院档案。本条只记要求。',
    'decUsDec',
    '1937年12月事件汇编记12月13日罗斯福要求道歉赔偿；照会原文与日本回应未逐条核对。',
    ['decUsDec'], ['roosevelt']),
  recordDec('snow-white', 21, '文化', '《白雪公主与七个小矮人》首映', '美国 · 加州好莱坞',
    '迪士尼首部彩色动画长片《白雪公主与七个小矮人》首映。',
    '12月21日，沃尔特·迪士尼的《白雪公主与七个小矮人》在好莱坞首映。这是美国首部彩色动画长片，采用手绘动画与多平面摄影技术，后来成为动画电影史上的里程碑。\n\n首映是电影史节点，不等于影片当天已在全国大规模上映；票房、发行与动画技术影响须据迪士尼档案。本条只记首映。',
    'decUsDec',
    '《白雪公主》条目与1937年12月事件汇编记12月21日首映；影片制作与发行记录未逐条核对。',
    ['decUsDec'], []),
  recordDec('panay-closed', 25, '外交', '帕奈号事件了结', '美国 · 华盛顿',
    '美国接受日本道歉与赔偿，帕奈号事件正式了结。',
    '12月25日，美国正式接受日本就“帕奈号”事件作出的道歉与赔偿，事件了结。日本承认攻击是“严重错误”，同意赔偿并惩处相关人员；美国未采取进一步制裁。\n\n事件了结是外交结果，不等于美国公众对日本侵略的担忧消失；帕奈号事件加深了美国对日本扩张的警惕。具体赔偿金额、惩处与舆论反应须据美国国务院档案。本条只记了结。',
    'decUsDec',
    '1937年12月事件汇编记12月25日美国接受日本道歉、事件了结；赔偿与外交文件未逐条核对。',
    ['decUsDec'], ['roosevelt']),
]

export const usJanuaryEntities1937: Entity[] = usaJanuaryEntities

// ===== 全面抗战主线内联条目（原 legacy1937.ts，2 条） =====
const legacyUs1937: HistoryEvent[] = [
  legacyEvent(1937, 'usa', 5, '1937年5月1日', '新《中立法》签署', '美国仍试图避免卷入海外战争。', '[[roosevelt|罗斯福]]签署1937年《中立法》。美国对海外战争的政策随后在中日战争和欧洲局势变化中逐步调整。', '政治', ['roosevelt'], 'state'),
  legacyEvent(1937, 'usa', 10, '1937年10月5日', '罗斯福“隔离”演说', '对国际侵略行为发出警告。', '[[roosevelt|罗斯福]]在芝加哥发表演说，提出对侵略行为进行国际“隔离”的主张，体现其对欧亚战争扩大的担忧。', '外交', ['roosevelt'], 'state'),
]

export const usSources1937: Record<string, { name: string; url: string }> = {
  ...usaJanuarySources,
  ...janInlineUsSources,
  ...usaFebruarySources,
  ...usaMarchSources,
  ...usaAprilSources,
  ...usaMaySources,
  ...usaJuneSources,
  ...usaJulySources,
  ...usaAugustSources,
  ...usaSeptemberSources,
  ...usaOctoberSources,
  ...usaNovemberSources,
  ...usaDecemberSources,
}

export const usEvents1937: HistoryEvent[] = [
  ...usaJanuaryEvents,
  ...janInlineUsEvents,
  ...usaFebruaryEvents,
  ...usaMarchEvents,
  ...usaAprilEvents,
  ...usaMayEvents,
  ...usaJuneEvents,
  ...usaJulyEvents,
  ...usaAugustEvents,
  ...usaSeptemberEvents,
  ...usaOctoberEvents,
  ...usaNovemberEvents,
  ...usaDecemberEvents,
  ...legacyUs1937,
]
