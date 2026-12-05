import type { Category, HistoryEvent, CountryId, Entity } from '../../data'

// 1937 年朝鲜：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月（原 koreaJanuary1937.ts） =====
const archiveJan = (id: string, title: string) => ({
  name: `国史编纂委员会 · ${id.startsWith('su_') ? '《日帝侵略下韩国36年史》' : '《近代史年表》'} · ${title}`,
  url: `https://db.history.go.kr/${id.startsWith('su_') ? 'modern' : 'diachronic'}/level.do?levelId=${id}`,
})

const koreaJanuarySources = {
  ko37Literature: { name: '《朝鲜日报》档案回顾 · 郑飞石《城隍堂》获奖与1937年连载日期', url: 'https://www.chosun.com/english/travel-food-en/2025/10/19/I4BN2ZG6P5GA3ETBSCAET6LXB4/' },
  ko37National: archiveJan('su_011_1937_01_03_0030', '旅美国民会代表大会'),
  ko37NationalProfile: { name: '大韩人国民会纪念基金会 · 林正九与1937年1月3日组织改制', url: 'https://knamf.org/%EC%9E%84%EC%A0%95%EA%B5%AC/' },
  ko37Youth: archiveJan('su_011_1937_01_04_0040', '彦州面青年禁酒团'),
  ko37Student1500: archiveJan('su_011_1937_01_05_0110', '朝鲜选手包揽1500米前四名'),
  ko37StudentTitles: archiveJan('su_011_1937_01_06_0120', '李圣德、崔龙振夺冠'),
  ko37Arrest: archiveJan('tcmd_1937_01_07_0040', '延东学在上海被捕'),
  ko37Irrigation: archiveJan('tcmd_1937_01_08_0010', '水利组合创立费补助'),
  ko37SlashBurn: archiveJan('tcmd_1937_01_09_0010', '火田民迁移政策'),
  ko37Junior: archiveJan('su_011_1937_01_10_0270', '《少年朝鲜日报》创刊'),
  ko37Port: archiveJan('su_011_1937_01_11_0320', '釜山码头工人的加薪与罢工决议'),
  ko37Incheon: archiveJan('su_011_1937_01_11_0330', '仁川商工协会创立'),
  ko37Yalu: archiveJan('su_011_1937_01_12_0380', '鸭绿江共同技术委员会备忘录'),
  ko37Yu: archiveJan('su_011_1937_01_13_0390', '刘如大去世'),
  ko37Factories: archiveJan('su_011_1937_01_14_0440', '清津、水原纺织厂建设决定'),
  ko37Schools: archiveJan('su_011_1937_01_15_0450', '平壤教会学校转让谈判破裂'),
  ko37CitySkating: archiveJan('su_011_1937_01_16_0500', '全朝鲜城市对抗冰上大会'),
  ko37Son: archiveJan('su_011_1937_01_17_0510', '孙仁实创500米纪录'),
  ko37Fertilizer: archiveJan('tcmd_1937_01_18_0010', '硫酸铵进出口许可决定'),
  ko37Barge: archiveJan('tcmd_1937_01_19_0020', '釜山驳船工人的加薪要求'),
  ko37Pharma: archiveJan('su_011_1937_01_20_0590', '共生药业设立'),
  ko37RailPlan: archiveJan('tcmd_1937_01_20_0060', '京釜线复线工程计划'),
  ko37RailPlanEarlier: archiveJan('su_011_1937_01_19_0580', '京釜线复线计划的另一日期'),
  ko37Hwanghae: archiveJan('tcmd_1937_01_21_0030', '黄海线水桥至长渊延长工程'),
  ko37HwanghaeEarlier: archiveJan('su_011_1937_01_20_0600', '黄海线延长工程的另一日期'),
  ko37Bank: archiveJan('tcmd_1937_01_22_0030', '朝鲜银行北平支店开业'),
  ko37BankHistory: { name: '涩泽社史数据库 ·《朝鲜银行史》北平支店年表', url: 'https://shashi.shibusawa.or.jp/details_nenpyo.php?sid=9200&query=%E5%8C%97%E5%B9%B3' },
  ko37Fishery: archiveJan('tcmd_1937_01_23_0030', '朝鲜水产会总会'),
  ko37Skating: archiveJan('su_011_1937_01_24_0710', '崔龙振、金正渊夺冠'),
  ko37Park: archiveJan('su_011_1937_01_25_0720', '朴棕植上告公判'),
  ko37Theatre: archiveJan('tcmd_1937_01_26_0060', '平壤艺术座干部被捕'),
  ko37Parents: archiveJan('tcmd_1937_01_26_0050', '光州家长组织学校存续期成会'),
  ko37Roads: archiveJan('tcmd_1937_01_27_0010', '京城都市研究会干部会议'),
  ko37Textile: archiveJan('tcmd_1937_01_28_0010', '釜山朝鲜纺织工人的加薪要求'),
  ko37Smelter: archiveJan('tcmd_1937_01_29_0060', '长项冶炼所罢工'),
  ko37Women: archiveJan('tcmd_1937_01_29_0070', '妇人问题研究会成立'),
  ko37Faculty: archiveJan('tcmd_1937_01_30_0050', '崇实专门学校紧急教授会'),
  ko37Airport: archiveJan('tcmd_1937_01_31_0030', '大邱飞行场开放'),
  ko37AirportHistory: { name: '大邱文化艺术振兴院 · 1937年大邱飞行场历史展览', url: 'https://dgfca.or.kr/article/REPORT_NEWS/detail/12553' },
  ko37AntiJapan: archiveJan('su_011_1937_01_31_1000', '华北韩族抗日同志会发起'),
  ko37CongressEarlier: archiveJan('su_011_1937_01_05_0090', '民族革命党第二次全体代表大会的1月5日记载'),
}

type KoreanSourceJan = keyof typeof koreaJanuarySources
const chronologyEvidenceJan = '【目录依据】已核对国史编纂委员会年表目录的日期与题名；原条全文及所引原报尚未复核。本条只写目录直接支持的活动，未补写人数、会谈内容或执行结果。'
const newspaperEvidenceJan = (date: string) => `【单一来源】已读取国史编纂委员会《日帝侵略下韩国36年史》的条目正文，所引《朝鲜日报》为${date}。事件日期采用条目的“年月日”，与报纸刊出日分别记录；原报影像尚未逐字校读。`

function koreanRecordJan(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: KoreanSourceJan, extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jan37-korea-${id}`, year: 1937, month: 1, day, country: 'korea',
    date: `1937年1月${day}日`, precision: 'day', archive: true, category,
    title, location, summary, detail, source, entities: ['korea'], topicIds: [],
    evidenceNote: chronologyEvidenceJan, ...extra,
  }
}

const koreaJanuaryEvents: HistoryEvent[] = [
  koreanRecordJan('literary-prize', 1, '文化', '《朝鲜日报》公布郑飞石《城隍堂》获新春文艺奖', '朝鲜 · 京城',
    '以“南村”署名的《城隍堂》获奖，作品随后于1月14日开始连载。',
    '1月1日，《朝鲜日报》正式公布《城隍堂》获新春文艺征文奖，署名仍为“南村”。作者为郑飞石。报社此前在1936年12月29日刊登启事，要求作者尽快告知真实姓名与地址。\n\n获奖公布和正文连载是两项不同的出版活动：作品从1月14日至26日分十一回连载，并配有郑玄雄的插图。本条记录获奖公布日。',
    'ko37Literature', { entities: ['korea', 'chosun-ilbo'], evidenceNote: '【单一来源】《朝鲜日报》档案回顾明确区分1937年1月1日公布获奖、1月14日开始连载，并展示原报材料；不把获奖日当作全文发表日。' }),
  koreanRecordJan('national-congress', 3, '政治', '大韩人国民会在旧金山召开代表大会', '美国 · 旧金山',
    '大会选出金乎为中央执行委员长，崔镇河负责常务部总务。',
    '1月3日，大韩人国民会在旧金山召开第一次代表大会，选出金乎为中央执行委员长、崔镇河为常务部总务。这个旅美朝鲜人组织开展侨民事务与独立运动支持工作。\n\n国民会纪念基金会的林正九传记也记载，组织在这天从会长制改为委员制，林正九被选为中央执行委员兼救济事务常务执行委员。本条记录组织会议与人事改制，不把侨团当作独立国家的政府。',
    'ko37National', { entities: ['korea', 'korean-national-association'], references: ['ko37NationalProfile'], evidenceNote: '【交叉核对】国史编纂委员会引卢载渊《在美韩人史略》中卷，给出1月3日会议与金乎、崔镇河人事；国民会纪念基金会独立记述同日委员制改组及林正九当选。' }),
  koreanRecordJan('youth-temperance', 4, '社会', '彦州面青年成立禁酒团', '朝鲜 · 京畿道广州郡彦州面',
    '驿前三里的青年组织禁酒团，开展地方生活改善活动。',
    '1月4日，京畿道广州郡彦州面驿前三里的青年成立青年禁酒团。国史编纂委员会把这项活动归入生活改善与禁酒禁烟。\n\n报道刊在1月14日《朝鲜日报》，比成立日期晚十天。本条记录团体成立，未把后续会员人数、活动效果或政治主张补成既成事实。',
    'ko37Youth', { evidenceNote: newspaperEvidenceJan('1937年1月14日') }),
  koreanRecordJan('student-1500', 5, '文化', '朝鲜选手包揽全日本学生冰上赛1500米前四名', '日本 · 日光',
    '金正渊、崔龙振、张祐植、李圣德依次占据前四名。',
    '1月5日，日本日光开幕的全日本学生冰上选手权大会举行1500米比赛，金正渊、崔龙振、张祐植、李圣德依次取得第一至第四名。\n\n这是朝鲜运动员在日本赛事中的竞技活动，本长卷归在朝鲜列。比赛成绩不等同于当天已有独立国家代表团，也不据此补写选手的行程。',
    'ko37Student1500', { evidenceNote: newspaperEvidenceJan('1937年1月7日') }),
  koreanRecordJan('student-titles', 6, '文化', '李圣德与崔龙振分获500米、5000米冠军', '日本 · 日光',
    '李圣德以45.8秒赢得500米，崔龙振以9分16秒赢得5000米。',
    '1月6日，全日本学生冰上选手权大会继续进行。李圣德在500米比赛中以45.8秒夺冠，崔龙振在5000米比赛中以9分16秒夺冠。\n\n这两项比赛不同于前一天的1500米赛。本条合并记录同日的两项夺冠成绩，不把后来其他赛事的成绩混入。',
    'ko37StudentTitles', { evidenceNote: newspaperEvidenceJan('1937年1月7日') }),
  koreanRecordJan('yeon-arrest', 7, '政治', '韩国独立党员延东学在上海被日本领事馆警察逮捕', '中国 · 上海',
    '国史编纂委员会年表记载，延东学在上海遭日本总领事馆警察拘捕。',
    '1月7日，作为韩国独立党员活动的延东学在上海被日本总领事馆警察逮捕。这是朝鲜独立运动者在中国境内遭殖民当局追查的一项记录。\n\n本条只记目录可确认的身份、地点与拘捕，不补写具体行动计划、供述或判决。',
    'ko37Arrest'),
  koreanRecordJan('irrigation-subsidy', 8, '经济', '总督府财务局决定补助二十八个水利组合创立费', '朝鲜 · 全境水利组织',
    '年表记财务局决定补助水利组合创立费六十八万圆。',
    '1月8日，朝鲜总督府财务局决定为全境二十八个水利组合的创立费用提供六十八万圆补助。\n\n这是殖民行政机关的经费决定。创立费补助与具体水利工程建成、农户受益或负担变化不同，目录未提供的执行进度不作推断。',
    'ko37Irrigation', { entities: ['korea', 'korea-government-general'] }),
  koreanRecordJan('slash-burn-policy', 9, '社会', '总督府农林局推动私有林内火田民迁移政策', '朝鲜 · 私有林地区',
    '年表记录农林局从本年起推进火田民迁移。',
    '1月9日的国史编纂委员会年表记录，朝鲜总督府农林局拟从本年起推进私有林内火田民的迁移。火田民指以烧垦耕作为生的居民，相关政策牵涉土地、森林管理和居民生计。\n\n这是政策记录，不表示居民在1月9日全部完成迁移。目录中的人数与具体安置方法未由本档案进一步核实。',
    'ko37SlashBurn', { entities: ['korea', 'korea-government-general'] }),
  koreanRecordJan('junior-newspaper', 10, '文化', '《少年朝鲜日报》创刊', '朝鲜 · 京城',
    '朝鲜日报社推出面向少年读者的报纸。',
    '1月10日，朝鲜日报社创办《少年朝鲜日报》。国史编纂委员会《日帝侵略下韩国36年史》与《近代史年表》均把创刊列在这一天。\n\n本条记录新报的出版起点，不把后续刊期、发行量或每篇文章的写作日期提前到创刊日。',
    'ko37Junior', { entities: ['korea', 'chosun-ilbo'] }),
  koreanRecordJan('port-wage-resolution', 11, '经济', '釜山三百余名码头工人通过加薪与罢工决议', '朝鲜 · 釜山港',
    '工人要求工资提高四成，并决定要求不获满足时发动罢工。',
    '1月11日，釜山三百余名码头工人要求工资提高四成，并决定若要求不能实现，就联合罢工。\n\n原条写的是加薪要求和附条件的罢工决议，不能改写为当天已经全面停工。这项记录与此后驳船工人、纺织工人的工资争议分别收录。',
    'ko37Port', { evidenceNote: newspaperEvidenceJan('1937年1月13日') }),
  koreanRecordJan('incheon-commerce', 11, '经济', '仁川商工协会召开创立大会', '朝鲜 · 仁川 · 公会堂',
    '地方商工组织在仁川公会堂成立。',
    '1月11日，仁川商工协会在当地公会堂召开创立大会。记录反映地方商业与工业经营者的组织活动。\n\n本条只记协会成立及会场，未补写会员名单、产业规模或成立后作出的政策决定。',
    'ko37Incheon'),
  koreanRecordJan('yalu-committee', 12, '外交', '朝鲜总督府与伪满洲国签订鸭绿江共同技术委员会备忘录', '朝鲜 · 鸭绿江流域协作',
    '双方签署设立共同技术委员会的备忘录。',
    '1月12日，朝鲜总督府与伪满洲国签署设立朝鲜鸭绿江共同技术委员会的备忘录。国史编纂委员会引《朝鲜总督府施政三十年史》记录此事。\n\n这里的“外交”分类指殖民当局之间的对外协作，1937年朝鲜并无独立国家政府。签署委员会备忘录不能等同于具体水坝当日开工或水电已经投产。',
    'ko37Yalu', { entities: ['korea', 'korea-government-general'], evidenceNote: '【单一来源】已读取《日帝侵略下韩国36年史》正文，明确记1月12日签署设立委员会的备忘录，引用《朝鲜总督府施政三十年史》。未据此认定水电工程开工日期。' }),
  koreanRecordJan('yu-death', 13, '社会', '三一运动民族代表刘如大在新义州去世', '朝鲜 · 新义州',
    '曾列三十三名民族代表之一的刘如大牧师去世。',
    '1月13日，牧师刘如大在新义州去世。刘如大是1919年三一运动三十三名民族代表之一。\n\n《朝鲜日报》在1月17日刊登相关消息。本条把死亡日与讣告刊出日分开，不把1919年的活动当作1937年1月新发生的事件。',
    'ko37Yu', { evidenceNote: newspaperEvidenceJan('1937年1月17日') }),
  koreanRecordJan('textile-factories', 14, '经济', '大日本纺绩决定在清津、水原建设工厂', '朝鲜 · 清津、水原',
    '公司决定在清津设人造丝工厂，在水原设棉织物工厂。',
    '1月14日，大日本纺绩公司决定在清津建设人造丝工厂、在水原建设棉织物工厂。记录分别给出两地与产品门类。\n\n这是公司建设决定，不代表两座工厂当天已经开工、竣工或投产。厂区规模、投资额和雇工人数未由所引条目确定。',
    'ko37Factories', { evidenceNote: newspaperEvidenceJan('1937年1月15日') }),
  koreanRecordJan('seonghwangdang-serial', 14, '文化', '郑飞石《城隍堂》开始报纸连载', '朝鲜 · 京城',
    '获奖小说开始以郑飞石之名分回刊出，并配郑玄雄插图。',
    '1月14日，《朝鲜日报》开始以郑飞石之名连载《城隍堂》，配以郑玄雄绘制的插图。报纸档案回顾记连载至1月26日，共十一回。\n\n本条记录首回刊出。1月1日是公布获奖，两项活动分别定位，不把连续十三天都扩写成每天一条的重复事件。',
    'ko37Literature', { entities: ['korea', 'chosun-ilbo'], evidenceNote: '【单一来源】《朝鲜日报》档案回顾明确给出1月14日至26日、十一回连载，并展示1月14日原报；本条仅定位首回刊出日。' }),
  koreanRecordJan('school-transfer', 15, '社会', '平壤教会学校转让谈判在签字前破裂', '朝鲜 · 平壤',
    '传教会与朝鲜经营委员谈判接近签署时，郑斗铉拒绝签字。',
    '1月15日，平壤长老会经营的三所学校转让谈判在即将签字时破裂。原条记，朝鲜一方经营委员郑斗铉以崇实中学家长的意见为由拒绝签署。\n\n双方此前谈定了保留部分校舍和支付费用等条件。谈判破裂后，传教会宣布终止交涉并停止新春招生。本条记录当日谈判变化，未把学校后来最终停办的日期提前。',
    'ko37Schools', { entities: ['korea', 'soongsil-school'], evidenceNote: newspaperEvidenceJan('1937年1月29日') }),
  koreanRecordJan('city-skating', 16, '文化', '全朝鲜城市对抗冰上大会举行', '朝鲜 · 京城、平壤',
    '年表在1月16日记录城市对抗冰上大会。',
    '1月16日的《日帝侵略下韩国36年史》目录收录全朝鲜城市对抗冰上大会，列出京城、平壤。\n\n本条只记赛事与目录日期。赛程、两地队伍的具体比分及最终名次未从原条全文复核，不据目录补写冠军。',
    'ko37CitySkating'),
  koreanRecordJan('son-record', 17, '文化', '孙仁实创女子500米冰上比赛朝鲜纪录', '朝鲜 · 京城',
    '梨花女专选手孙仁实在大会上滑出1分1.8秒。',
    '1月17日，朝鲜体育协会主办第十二回朝鲜神宫冰上竞技大会，梨花女专选手孙仁实在500米项目中以1分1.8秒创造当时的朝鲜纪录。\n\n大会名称带有殖民时期的制度背景；本条记录竞技成绩，不将其改写为独立国家时期的比赛，也不推定具体运动员的政治立场。',
    'ko37Son', { evidenceNote: newspaperEvidenceJan('1937年1月18日') }),
  koreanRecordJan('fertilizer-license', 18, '经济', '肥料统制委员会决定实行硫酸铵进出口许可制', '朝鲜 · 肥料贸易',
    '硫酸铵贸易被纳入委员会决定的许可管理。',
    '1月18日，国史编纂委员会年表记肥料统制委员会决定实行硫酸铵进出口许可制。硫酸铵是氮肥，该决定涉及肥料供应与贸易管理。\n\n目录记录的是决定，具体施行日期、许可对象和配额未从原条全文核实，不能把决定日写成所有肥料已经停止流通。',
    'ko37Fertilizer'),
  koreanRecordJan('barge-wages', 19, '经济', '釜山泽山兄弟商会一百五十名驳船工人要求加薪', '朝鲜 · 釜山港',
    '年表记录商会所属驳船工人的工资争议。',
    '1月19日，釜山经营驳船业务的泽山兄弟商会所属一百五十名工人提出加薪要求。\n\n本条记工资诉求，不把后续协商或罢工结束的消息提前。它也不同于1月11日码头工人的四成加薪决议，两条记录的雇主与工人范围有别。',
    'ko37Barge'),
  koreanRecordJan('pharma', 20, '经济', '共生药业股份公司在京城设立', '朝鲜 · 京城',
    '公司资本金三十万圆，代表为闵奭铉。',
    '1月20日，共生药业股份公司在京城设立，资本金三十万圆，代表为闵奭铉。\n\n国史编纂委员会引4月28日《朝鲜总督府官报》记录公司设立。官报刊出时间晚于条目标定的设立日，本条没有把4月公告改当1月活动的发生日。',
    'ko37Pharma', { evidenceNote: '【单一来源】已读取《日帝侵略下韩国36年史》正文：设立日1月20日、资本金三十万圆、代表闵奭铉；所引官报刊于1937年4月28日。尚未逐字校读官报影像。' }),
  koreanRecordJan('gyeongbu-plan', 20, '经济', '铁道局公布京釜线永登浦至大田复线工程计划', '朝鲜 · 永登浦—大田',
    '计划扩充京釜线该区间的铁路运输能力，记载日期有19日、20日两说。',
    '国史编纂委员会《近代史年表》把铁道局公布京釜线永登浦至大田复线工程计划列在1月20日；《日帝侵略下韩国36年史》的目录将该计划列在1月19日。\n\n两处日期尚未由原报进一步判定。本条保留一条计划记录并标注日期待核，不把同一个计划拆成两天的两条事件，也不把计划公布等同于工程完工。',
    'ko37RailPlan', { date: '1937年1月20日（一说19日）', precision: 'disputed', references: ['ko37RailPlanEarlier'], evidenceNote: '【日期有异】同一编纂机构两种年表分别列在1月19日、20日。暂以《近代史年表》的20日定位并显示待核；没有据此断言准确公布日。' }),
  koreanRecordJan('hwanghae-extension', 21, '经济', '黄海线水桥至长渊延长工程完成', '朝鲜 · 黄海道 · 水桥—长渊',
    '朝鲜铁道公司的延长工程完成，日期有20日、21日两种记载。',
    '《近代史年表》在1月21日记录朝鲜铁道公司黄海线水桥至长渊延长工程完成；《日帝侵略下韩国36年史》目录把同一工程列在1月20日。\n\n本条保留两处日期差异。工程完成不等于已核实当天举行通车典礼或正式开始客运，目录未给出的运营细节不作补写。',
    'ko37Hwanghae', { date: '1937年1月21日（一说20日）', precision: 'disputed', references: ['ko37HwanghaeEarlier'], evidenceNote: '【日期有异】两种年表分别标1月20日、21日，原条全文尚未复核；本条暂按21日定位并标注待核。' }),
  koreanRecordJan('beiping-bank', 22, '经济', '朝鲜银行北平支店开业', '中国 · 北平',
    '朝鲜银行的北平支店开始营业，设立许可早在1936年取得。',
    '1月22日，朝鲜银行北平支店开业。《朝鲜银行史》年表明确把1936年11月13日取得大藏大臣设立许可与1937年1月22日开业分列。\n\n朝鲜银行属于日本殖民时期的金融体系。这里记录实际营业起点，不把设立许可日、开业日与同年7月后的战争局势混为一项活动。',
    'ko37Bank', { references: ['ko37BankHistory'], evidenceNote: '【交叉核对】国史编纂委员会《近代史年表》与涩泽社史数据库所载《朝鲜银行史》均记1月22日北平支店开业；社史另列1936年11月13日设立许可。' }),
  koreanRecordJan('fishery-assembly', 23, '经济', '朝鲜水产会在京城召开总会', '朝鲜 · 京城商工会议所',
    '水产团体召开总会，年表题名涉及渔船保险令。',
    '1月23日，朝鲜水产会在京城商工会议所召开总会，目录题名提及渔船保险令。\n\n本条只记会议、会场与涉及的议题，不从截取的目录题名推断保险条例当天已经修改，也不补写通过的条款或投票结果。',
    'ko37Fishery'),
  koreanRecordJan('skating-championship', 24, '文化', '崔龙振与金正渊在全日本冰上锦标赛夺冠', '日本 · 全日本冰上竞技选手权大会',
    '崔龙振赢得500米，金正渊赢得5000米。',
    '1月24日，第八回全日本冰上竞技选手权大会中，崔龙振取得500米冠军，金正渊取得5000米冠军。\n\n这次是全日本锦标赛，不是1月上旬的学生大会。本条只记原条所载的两项冠军，未补造比赛场馆、用时或未提供的赛果。',
    'ko37Skating', { evidenceNote: newspaperEvidenceJan('1937年1月26日') }),
  koreanRecordJan('park-appeal', 25, '政治', '高等法院开庭审理光复团成员朴棕植上告案', '朝鲜 · 高等法院',
    '朴棕植曾因早年射杀日本警察被判刑，案件进入上告审理。',
    '1月25日，高等法院开庭审理朴棕植的上告案件。原条记他曾在1920年以满洲为活动基地的光复团中活动，进入朝鲜境内射杀日本警察；一审判十二年徒刑，二审改判无期徒刑。\n\n本条定位的是1937年上告公判，分类为政治司法事件。早年的武装活动属于案情背景，不能把它改成1937年1月25日新发生的战斗，也不虚构本次上告的判决结果。',
    'ko37Park', { evidenceNote: newspaperEvidenceJan('1937年1月26日') }),
  koreanRecordJan('theatre-arrests', 26, '政治', '平壤剧团“艺术座”十一名干部因思想运动嫌疑被捕', '朝鲜 · 平壤',
    '国史编纂委员会年表记录艺术座干部被拘捕。',
    '1月26日，平壤剧团艺术座的十一名干部因思想运动嫌疑被捕。记录涉及殖民当局对文化团体的政治追查。\n\n“思想运动嫌疑”是当时拘捕记录的说法，不等同于本长卷认可指控属实。目录没有提供审讯过程或判决，本条不补写这些内容。',
    'ko37Theatre'),
  koreanRecordJan('school-parents', 26, '社会', '光州家长组织秀皮亚、崇一学校存续期成会', '朝鲜 · 光州',
    '传教会学校家长组成组织，争取学校继续办学。',
    '1月26日，光州传教会学校的家长组织秀皮亚、崇一学校存续期成会，围绕学校能否继续办学开展活动。\n\n本条记录家长组织的形成，不把后来学校的最终去留当作当日结果。它与平壤学校转让谈判是不同地区、不同学校的记录。',
    'ko37Parents'),
  koreanRecordJan('urban-roads', 27, '经济', '京城都市研究会召开干部会议，讨论道路网', '朝鲜 · 京城',
    '年表记录都市研究会会议，题名涉及“大京城道路网”。',
    '1月27日，京城都市研究会召开干部会议，年表目录把“大京城道路网”列为相关内容。\n\n本条只记会议与议题。道路网是否当天取得资金、通过正式审批或完成建设，均不能由该目录题名确定。',
    'ko37Roads'),
  koreanRecordJan('textile-wages', 28, '经济', '釜山朝鲜纺织公司三千余名职工要求加薪', '朝鲜 · 釜山',
    '纺织职工提出提高工资的要求。',
    '1月28日，釜山朝鲜纺织公司三千余名职工要求加薪。这是工业企业工资争议的逐日记录。\n\n目录直接支持的是加薪诉求；本条不把它扩写为已发生全面罢工，不补写要求的比例、谈判过程或资方答复。',
    'ko37Textile'),
  koreanRecordJan('janghang-strike', 29, '经济', '长项冶炼所职工发动罢工', '朝鲜 · 忠清南道长项',
    '国史编纂委员会年表记录长项冶炼所全体职工罢工。',
    '1月29日，忠清南道长项冶炼所发生职工罢工。《近代史年表》另有电气部门职工全员罢工的条目，本条将同地同日的罢工记录合为一条。\n\n目录未充分给出罢工的持续时间、具体诉求或复工条件，本条不补写这些细节，也不把两个部门范围的报道累加成两场罢工。',
    'ko37Smelter'),
  koreanRecordJan('women-study', 29, '社会', '金活兰、孙贞圭等组织妇人问题研究会', '朝鲜 · 妇女社会活动',
    '妇女教育与社会活动人士组成研究会。',
    '1月29日，金活兰、孙贞圭等组织妇人问题研究会。国史编纂委员会年表明确列出发起者及组织名称。\n\n本条记录团体成立，不推定它已在这天制定具体纲领、发表宣言或召开某一场讲座，也不据后来个人经历反推全体成员当时的立场。',
    'ko37Women'),
  koreanRecordJan('soongsil-faculty', 30, '社会', '崇实专门学校召开紧急教授会', '朝鲜 · 平壤',
    '学校举行紧急教授会议，涉及崇实专门与崇实中学。',
    '1月30日，崇实专门学校召开紧急教授会，年表目录提到崇实专门、崇实中学。这是本月学校经营与存续问题中的另一项会议记录。\n\n本条只记会议发生；原条全文尚未复核，因此不补写教授会作出的决议，也不把最终停办日期指定为当日。',
    'ko37Faculty', { entities: ['korea', 'soongsil-school'] }),
  koreanRecordJan('daegu-airfield', 31, '经济', '大邱飞行场开放', '朝鲜 · 大邱',
    '国史编纂委员会年表在1月31日记录大邱飞行场开放。',
    '1月31日，《近代史年表》记录“大邱飞行场开放”。大邱文化艺术振兴院的历史展览资料也介绍了1937年新设的大邱飞行场，并与当地较早的军用飞行场区分。\n\n展览资料只能交叉支持1937年这一年份，具体1月31日仍依年表。本条不据此推定当天已有定期航班、航线名称或军用任务。',
    'ko37Airport', { references: ['ko37AirportHistory'], evidenceNote: '【逐日日期为单一来源】1月31日来自《近代史年表》目录；大邱文化艺术振兴院资料仅交叉支持1937年新设飞行场，尚未复核原条全文或原报。' }),
  koreanRecordJan('anti-japan-association', 31, '政治', '华北朝鲜人发起韩族抗日同志会', '中国 · 华北',
    '年表记录华北朝鲜人组织抗日团体的发起活动。',
    '1月31日，国史编纂委员会年表记录华北朝鲜人发起韩族抗日同志会。\n\n本条记录海外独立运动团体的发起，不从目录推断具体会场、全部成员或宣言全文，也不把发起组织直接写成军队编成或战役开始。',
    'ko37AntiJapan'),
]

const koreaJanuaryEntities: Entity[] = [
  {
    id: 'chosun-ilbo', name: '朝鲜日报', type: '机构', lifespan: '1920年创刊—至今',
    subtitle: '朝鲜语报纸 · 文学与少年出版',
    description: '1920年创刊的朝鲜语报纸。本月记录包括郑飞石《城隍堂》获奖及连载、《少年朝鲜日报》创刊；其社会新闻也由国史编纂委员会年表引用。',
    milestones: [{ date: '1937.01.01', text: '公布《城隍堂》获新春文艺奖。' }, { date: '1937.01.10', text: '创办《少年朝鲜日报》。' }, { date: '1937.01.14', text: '开始连载《城隍堂》。' }],
    sources: ['ko37Literature', 'ko37Junior'],
  },
  {
    id: 'korean-national-association', name: '大韩人国民会', type: '机构', lifespan: '1909年成立',
    subtitle: '旅美朝鲜人组织 · 侨民事务与独立运动',
    description: '旅美朝鲜人的组织，开展侨民事务并支持独立运动。1937年1月3日在旧金山召开代表大会，改组为委员制。',
    milestones: [{ date: '1937.01.03', text: '召开代表大会，选出金乎、崔镇河等负责人。' }],
    sources: ['ko37National', 'ko37NationalProfile'],
  },
  {
    id: 'korea-government-general', name: '朝鲜总督府', type: '机构', lifespan: '1910—1945',
    subtitle: '日本在朝鲜半岛的殖民统治机关',
    description: '日本在朝鲜半岛实行殖民统治的行政机关，控制行政、警察及经济政策。本月记录涉及水利补助、火田民政策和鸭绿江共同技术委员会。',
    milestones: [{ date: '1937.01.12', text: '与伪满洲国签署设立鸭绿江共同技术委员会的备忘录。' }],
    sources: ['ko37Yalu', 'ko37Irrigation', 'ko37SlashBurn'],
  },
  {
    id: 'soongsil-school', name: '崇实学校', type: '机构', lifespan: '1897年创办',
    subtitle: '平壤 · 传教会学校的经营与存续问题',
    description: '始建于平壤的教会学校。1937年1月围绕学校经营转让与存续发生交涉，15日转让谈判破裂，30日召开紧急教授会。',
    milestones: [{ date: '1937.01.15', text: '相关学校转让谈判在签字前破裂。' }, { date: '1937.01.30', text: '崇实专门学校召开紧急教授会。' }],
    sources: ['ko37Schools', 'ko37Faculty'],
  },
]

// ===== 1 月内联条目（原 january1937.ts korea 块，共 3 条） =====
const janInlineKrSources = {
  ...koreaJanuarySources,
  janKoreaCongress: { name: '韩国独立纪念馆 · 独立运动人名辞典（千炳林）', url: 'https://search.i815.or.kr/dictionary/detail/print.do?id=15658' },
  janKoreaMag: { name: '韩国学中央研究院 ·《韩国民族文化大百科》“新興”', url: 'https://encykorea.aks.ac.kr/Article/E0033604' },
  janKoreaParty: { name: '韩国学中央研究院 ·《韩国民族文化大百科》“朝鲜民族革命党”', url: 'https://encykorea.aks.ac.kr/Article/E0052042' },
  janKoreaPress: { name: '韩国独立纪念馆 · 独立运动资料目录（《朝鲜日报》1937.1.3）', url: 'https://search.i815.or.kr/contents/independenceFighter/list.do?pageIndex=498' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineKrSources,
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
const janInlineKrEvents: HistoryEvent[] = [
  overseasJanInline('korea', recordJanInline('korea-party-congress', 10, '政治', '民族革命党在南京召开全党代表大会，改称朝鲜民族革命党', '中国 · 南京',
    '大会选出金元凤、池青天等中央执行委员，金元凤任总书记，党名改为朝鲜民族革命党。',
    '1937年1月，民族革命党在南京召开全党代表大会。大会选出金元凤、池青天、尹琦燮、成周寔、申翼熙、金尚德、崔东旿、柳东说等为中央执行委员；金元凤当选总书记，并把党名改为“朝鲜民族革命党”。独立纪念馆千炳林辞典记1月10日，国史编纂委员会所引殖民警务资料记1月5日；本条保留日期差异，暂在10日展示。\n\n这次大会是在1935年建党后内部派系分裂的背景下召开的，金元凤与池青天两派的矛盾并未消除，池青天一派随后在4月另组朝鲜革命党。本条记录大会与人事，不把此后派系分裂的结果提前到本月。',
    [], ['korean-national-revolutionary-party'], 'janKoreaParty', {
      date: '1937年1月10日（一说5日）', precision: 'disputed',
      references: ['janKoreaCongress', 'ko37CongressEarlier'],
      actions: [aJanInline('korean-national-revolutionary-party', '在南京召开全党代表大会，选举中央执行委员并改定党名。')],
      evidenceNote: '【日期有异】韩国学中央研究院只记1937年1月；独立纪念馆千炳林辞典记1月10日，国史编纂委员会《日帝侵略下韩国36年史》所引殖民警务资料记1月5日。保留一条事件，暂按10日定位并标注待核，不据两说重复收录大会。',
    })),
  overseasJanInline('korea', recordJanInline('korea-chosun-feature', 3, '文化', '《朝鲜日报》刊出安昌浩青年时代报道', '朝鲜 · 京城',
    '报纸在1月3日刊出“他们的青年学徒时代”系列中的安昌浩专题。',
    '1937年1月3日，《朝鲜日报》刊出《他们的青年学徒时代：安昌浩氏》一文，属于介绍独立运动者青年时代的系列报道。独立纪念馆的资料目录保存了这篇文章的题名与日期。\n\n本条只记录报道的刊出日期与对象。资料目录不能确定安昌浩当天的所在地或活动；文中的回忆性内容也不能当作1937年1月3日发生的事实。',
    [], [], 'janKoreaPress', {
      date: '1937年1月3日',
      evidenceNote: '独立纪念馆韩国独立运动信息系统的资料目录记《朝鲜日报》1937年1月3日《他们的青年学徒时代：安昌浩氏》；原文全文未在本档案中转录。',
    })),
  overseasJanInline('korea', recordJanInline('korea-shinheung', undefined, '文化', '学术杂志《新興》出至第9号停刊', '朝鲜 · 京城',
    '《新興》第9号成为终刊，刊登了王尔德译作与林学洙的诗。',
    '《新興》是1929年由裵相河、李康国等京城帝国大学法文学部出身者创办的学术杂志。韩国学中央研究院的条目记载，它在1937年1月出至通卷9号后停刊。第9号刊登了玄永燮翻译的王尔德《人类精神》、林学洙的诗《站在山上的德拉雅》等作品。\n\n该刊以人文社会科学论文为主，也发表小说、诗歌和戏剧译作。资料只给到月份，不能据此确定终刊号的具体出版日；本条按“1937年1月”记录，不补造日期。',
    [], ['shinheung-magazine'], 'janKoreaMag', {
      date: '1937年1月', precision: 'month',
      actions: [aJanInline('shinheung-magazine', '出版第9号后停刊。')],
      evidenceNote: '《韩国民族文化大百科》“新興”条记“1937年1月通卷9号终刊”；具体日期未载。',
    })),
]
// ===== 2 月（原 koreaFebruary1937.ts） =====
// February 1937 in colonial Korea: school survival campaigns, independence
// prosecutions, broadcasting expansion and local industrial organization.
const archiveFeb = (id: string, title: string) => ({
  name: `国史编纂委员会 ·《日帝侵略下韩国36年史》· ${title}`,
  url: `https://db.history.go.kr/modern/level.do?levelId=${id}`,
})
const evidenceFeb = '【目录与正文】已读国史编纂委员会条目正文，并核对条目所引《朝鲜日报》或《朝鲜总督府官报》的署日；原报影像与政府公报原件尚未逐字校读。事件日期采用年表条目，不把报纸刊出日当作发生日。'

const koreaFebruarySources = {
  febKoSchools: archiveFeb('su_011_1937_02_02_0040', '崇实专门学校学生大会'),
  febKoRobbery: archiveFeb('su_011_1937_02_05_0140', '假借朝鲜革命党名义的抢劫案求刑'),
  febKoUijong: archiveFeb('su_011_1937_02_09_0300', '金宇钟加入独立运动团体被判刑'),
  febKoRadio: archiveFeb('su_011_1937_02_12_0400', '清津放送局设立'),
  febKoRubber: archiveFeb('su_011_1937_02_13_0450', '橡胶与袜子同业组合设立'),
  febKoRailway: archiveFeb('su_011_1937_02_18_0530', '铁道运输协定修订'),
  febKoGovernor: archiveFeb('su_011_1937_02_20_0570', '忠南知事李範益免职'),
  febKoMusic: archiveFeb('su_011_1937_02_23_0660', '玄济明获音乐博士学位归国'),
  febKoTheatre: archiveFeb('su_011_1937_02_26_0780', '剧艺术研究会第15回公演'),
  febKoSchoolCampaign: archiveFeb('su_011_1937_02_27_0860', '光州两校存续期成会决议'),
}

type SourceIdFeb = keyof typeof koreaFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdFeb, extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `feb37-korea-${id}`, year: 1937, month: 2, country: 'korea', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote: evidenceFeb, ...extra,
  }
}

const koreaFebruaryEvents: HistoryEvent[] = [
  recordFeb('school-meeting', 2, '社会', '崇实专门学校学生大会决议维护三校存续', '朝鲜 · 平壤',
    '学生大会通过五项决议，反对分离引继，要求崇专、崇中、崇义三校共同存续。',
    '2月2日，平壤崇实专门学校召开学生大会，通过五项决议：要求崇实专门、崇实中学、崇义学校三校完全更生；反对导致三校面临废亡的分离引继，要求背信委员反省；排斥李承吉等人的分裂运动；反对借历史时机谋取私利；希望出现三校一致存续的引继者。\n\n这是学生针对教会学校经营转让与分离危机作出的公开表态。决议表达维护三校的立场，不代表转让交涉已经停止或殖民当局已接受要求。',
    'febKoSchools', {
      references: [], evidenceNote: '【正文】条目转录《朝鲜日报》1937年2月3日报道，列出五项决议全文；报纸原页未校读。',
    }),
  recordFeb('robbery-sentence', 5, '社会', '假借朝鲜革命党名义抢劫案被告被求刑', '朝鲜 · 京城',
    '金夏源等四人被控假借朝鲜革命党名义入室抢劫，复审法院求刑十至十五年。',
    '2月5日，京城复审法院对被控假借朝鲜革命党名义、侵入咸南甲山郡云兴面民宅并抢夺金品的金夏源等四人求刑，最高懲役15年、最低10年。\n\n案件以“朝鲜革命党”名义实施犯罪，但审判记录并不证明被告与该组织存在真实关系。本条只记求刑这一诉讼节点，不把求刑当作判决，也不据此评价独立运动组织。',
    'febKoRobbery', {
      evidenceNote: '【正文】条目转录《朝鲜日报》1937年2月6日报道，给出求刑幅度；未读判决书，最终刑期未在条目中说明。',
    }),
  recordFeb('uijong-sentence', 9, '政治', '金宇钟因加入义烈团等团体被判刑', '朝鲜 · 京城',
    '木浦的金宇钟因在中国加入义烈团等独立运动团体，被京城地方法院判处懲役两年。',
    '2月9日，京城地方法院对全南木浦的金宇钟宣判懲役两年。条目记载，他因在中国加入义烈团等独立运动团体并从事活动而被捕。\n\n这是日本殖民当局对海外独立运动的司法镇压记录。判决只针对金宇钟个人的活动，不能据此统计义烈团在1937年的全部组织状况。',
    'febKoUijong', {
      evidenceNote: '【正文】条目转录《朝鲜日报》1937年2月10日报道；未读判决书与起诉书，加入团体与活动细节仅按条目表述。',
    }),
  recordFeb('chongjin-radio', 12, '文化', '清津放送局设立', '朝鲜 · 清津',
    '朝鲜放送协会在清津设立放送局，呼号JBCK，覆盖朝鲜全境。',
    '2月12日，朝鲜总督府官报公布清津放送局设立。设施者为社团法人朝鲜放送协会，呼号JBCK，天线电力10千瓦及500瓦，频率850千周（波长353米），播出时间自上午6时至下午10时30分，放送区域为“韩国一圆”。\n\n节目包括气象与天气预报、报时、日用品物价、经济市况、新闻与职业介绍，以及讲演、讲座、料理、广播体操和音乐、演艺、戏剧等。这是殖民当局主导的广播基础设施扩展，节目内容同时服务于统治宣传与日常娱乐。',
    'febKoRadio', {
      evidenceNote: '【官报】条目转录《朝鲜总督府官报》1937年2月12日，列设施者、呼号、功率、频率、时间与节目类别；原公报未校读。',
    }),
  recordFeb('rubber-associations', 13, '经济', '京城与平壤橡胶、袜子同业组合设立', '朝鲜 · 京城、平壤',
    '依据《朝鲜重要物产同业组合令》，京城橡胶、平壤橡胶与平壤袜子三个同业组合设立。',
    '2月13日，依据《朝鲜重要物产同业组合令》，京城橡胶同业组合、平壤橡胶同业组合与平壤袜子同业组合设立。\n\n同业组合是殖民时期按行业组织的经济团体，承担协调生产、销售与原料等事务。条目只记组合设立，未列会员数、资本与具体业务，本条不补写其经营效果。',
    'febKoRubber', {
      evidenceNote: '【官报】条目转录《朝鲜总督府官报》1937年2月15日；组合章程与会员名单未读。',
    }),
  recordFeb('railway-agreement', 18, '经济', '铁道局与满铁北鲜铁道事务所修订铁路运输协定', '朝鲜 · 京城',
    '朝鲜铁道局与满铁北鲜铁道事务所会合，修订1933年协定的铁路运输安排。',
    '2月18日，朝鲜总督府铁道局与满铁北鲜铁道事务所举行会议，修订1933年协定的铁路运输协定。\n\n这次修订发生在日本扩大对东北和朝鲜交通控制的背景下，涉及跨境铁路运输的衔接。条目未列修订条款与运量变化，本条只记会议与协定修订行为。',
    'febKoRailway', {
      evidenceNote: '【正文】条目转录《朝鲜日报》1937年2月19日报道；1933年原协定与本次修订文本未读。',
    }),
  recordFeb('governor-change', 20, '政治', '忠南知事李範益免职并转任中枢院参议', '朝鲜 · 忠南',
    '李範益被免去忠南知事，改任中枢院参议。',
    '2月20日，朝鲜总督府发布人事：忠南知事李範益免职，转任中枢院参议（敕任官）。\n\n这是殖民行政体系内的地方官员调动。中枢院是总督府的咨询机构，参议任命不等于独立政治代表。条目只记人事，不据此推断政策变化。',
    'febKoGovernor', {
      evidenceNote: '【官报】条目转录《朝鲜总督府官报》1937年2月25日；任命程序与前任去职原因未在条目中说明。',
    }),
  recordFeb('hyun-jemyung', 23, '文化', '玄济明获芝加哥大学音乐博士学位后归国', '朝鲜 · 京城',
    '延专音乐教授玄济明巡游欧美音乐界一年后归国，此前以自然发声法论文获音乐博士学位。',
    '2月23日，延禧专门学校音乐教授玄济明在巡游欧美音乐界一年后归国。条目记载，他在美国芝加哥大学以《自然发声法的原理及其结果》论文获得音乐博士学位，此后在各国巡回举办关于韩国雅乐的讲座。\n\n本条记录归国与学位、讲座经历，不把“音乐博士”写成殖民当局授予的官方资格，也不据此评价其作品。',
    'febKoMusic', {
      evidenceNote: '【正文】条目转录《朝鲜日报》1937年2月24日报道；学位证书与讲座记录未读。',
    }),
  recordFeb('theatre-performance', 26, '文化', '剧艺术研究会举行第15回公演', '朝鲜 · 京城 · 府民馆',
    '剧艺术研究会在府民馆公演三天，剧目包括《丰年记》与《守钱奴》。',
    '2月26日，剧艺术研究会在京城府府民馆举行为期三天的第15回公演。剧目包括柳致真作《丰年记》与李无影作《守钱奴》。\n\n这是殖民时期朝鲜话剧团体的定期演出。条目只列演出与剧目，未记观众反应、审查删改或演出收入，本条不补写这些内容。',
    'febKoTheatre', {
      evidenceNote: '【正文】条目转录《朝鲜日报》1937年2月27日报道；剧本与审查记录未读。',
    }),
  recordFeb('school-campaign', 27, '社会', '光州两校存续期成会决议维护学校', '朝鲜 · 光州',
    '光州须彼亚女学校与崇一学校存续期成会决议筹款并进行法律抗争。',
    '2月27日，光州须彼亚女学校与崇一两校存续期成会得知全州宣教师会决定废校后作出决议：由期成会为主体先准备40万圆基金；因事情可以在法律上抗争，决定对校舍及其他物品申请假扣押，坚持运动到底；新生募集由期成会办理，并与现职员密切联系。\n\n这反映教会学校废校危机中家长与地方人士的组织行动。决议中的筹款目标与法律手段是当时的计划，不等于资金已经筹齐或诉讼已经获胜。',
    'febKoSchoolCampaign', {
      evidenceNote: '【正文】条目转录《朝鲜日报》1937年3月2日报道，列出三项决议；基金实际筹集与诉讼结果未在条目中说明。',
    }),
]

// ===== 3 月（原 koreaMarch1937.ts） =====
// March 1937 in colonial Korea: the shrine-worship crisis deepens at the
// Pyongyang mission schools, and Korean literature loses one of its young
// writers.
const archiveMar = (url: string, title: string) => ({
  name: `崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校 · ${title}`,
  url,
})

const koreaMarchSources = {
  marKoNovel: { name: '文学人新闻 · 李泰俊《福德房》与城北洞', url: 'https://www.munhakin.kr/news/articleView.html?idxno=7394' },
  marKoKim: { name: 'Wikipedia · Kim Yujeong（金裕贞）', url: 'https://en.wikipedia.org/wiki/Kim_Yujeong' },
  marKoSungsil: archiveMar('https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf', '1937年危机'),
}

type SourceIdMar = keyof typeof koreaMarchSources
function recordMar(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMar, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `mar37-korea-${id}`, year: 1937, month: 3, country: 'korea', day,
    date: day ? `1937年3月${day}日` : '1937年3月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaMarchEvents: HistoryEvent[] = [
  recordMar('kim-yujeong-death', 29, '文化', '小说家金裕贞去世', '朝鲜 · 京城',
    '朝鲜短篇小说家金裕贞病逝，年仅29岁。',
    '3月29日，朝鲜短篇小说家金裕贞在京城病逝，年仅29岁。他出生于江原道春川，代表作包括《春·春》《동백꽃》（山茶花）等，以乡土语言、讽刺与人情描写著称。\n\n金裕贞的去世是朝鲜近代文学史上的损失。他的作品在殖民统治与农村贫困的背景下写成，不能简单归入“乡土文学”或“抵抗文学”单一标签；具体作品评价与文学史地位须另据研究。',
    'marKoKim',
    '维基百科金裕贞条目记1937年3月29日去世与代表作；朝鲜文学史研究与作品原文未逐条核对。',
  ),
  recordMar('bodeokbang', undefined, '文化', '李泰俊《福德房》发表于《朝光》3月号', '朝鲜 · 京城',
    '李泰俊的短篇小说《福德房》在《朝光》3月号发表。',
    '1937年3月，李泰俊的短篇小说《福德房》在杂志《朝光》3月号发表。作品以京城一家“福德房”（房地产中介）为背景，描写安初试、徐参议、朴熙完等老人在殖民统治与城市变化中的没落与怀旧。\n\n《福德房》是1930年代朝鲜短篇小说的代表作之一。发表月份明确到3月，具体出版日未在资料中说明，本条不补写日期；作品评价与作者后来的文学活动须分别理解。',
    'marKoNovel',
    '文学人新闻记1937年3月《朝光》发表《福德房》及作品梗概；《朝光》原刊与作品全文未逐页核对。',
  ),
  recordMar('sungsil-shrine', undefined, '社会', '平壤三崇拒绝神社参拜，废校危机加深', '朝鲜 · 平壤',
    '崇实专门学校、崇实中学与崇义女校拒绝神社参拜，与殖民当局的冲突持续。',
    '1937年，平壤“三崇”——崇实专门学校、崇实中学与崇义女学校——因拒绝神社参拜与殖民当局冲突不断。日本在1930年代把神社参拜强加给基督教学校，三崇校方与 Mission 拒绝参拜，当局则以废校、转让和分离引继相威胁。\n\n三崇的抵抗是朝鲜基督教界与日本殖民教育政策冲突的集中表现。校方的拒绝不等于所有师生与家长立场一致；学校最终在1938年前后被废校或改组，具体交涉日期须据校史与总督府档案。',
    'marKoSungsil',
    '崇实大学金胜泰研究梳理1930年代神社参拜强制与三崇废校危机；1937年3月的具体交涉日期未在论文中逐日列出，本条只记月份。',
  ),
  recordMar('imperial-subject-education', undefined, '政治', '朝鲜总督府强化“皇国臣民”教育', '朝鲜 · 京城',
    '殖民当局通过誓词、体操与神社参拜强化对朝鲜学生的思想统制。',
    '1937年，朝鲜总督府在学校中强化“皇国臣民”教育：学生被要求背诵《皇国臣民誓词》、做“皇国臣民体操”，并参加神社参拜。这些仪式与课程把天皇制意识形态、同化政策和战时动员结合到日常教育中。\n\n这类措施不是某一天单独颁布的法令，而是1930年代后期逐步强化的政策组合。具体实施范围、开始日期与地方差异须据《朝鲜总督府官报》和学校档案；本条记1937年3月的政策状态，不把某一仪式写成全国同日开始。',
    'marKoSungsil',
    '崇实大学研究引用1937年12月总督府学务局机密资料，说明“皇道主义、内鲜一体、忍苦锻炼”三原则与誓词、体操、神社参拜的关系；1937年3月的具体执行文件未逐条核对。',
  ),
]

// ===== 4 月（原 koreaApril1937.ts） =====
// April 1937 in colonial Korea: the Governor-General prepares the volunteer
// soldier system while the Pyongyang mission-school crisis continues.
const researchApr = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaAprilSources = {
  aprKoSungsil: researchApr,
}

type SourceIdApr = keyof typeof koreaAprilSources
function recordApr(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdApr, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `apr37-korea-${id}`, year: 1937, month: 4, country: 'korea', day,
    date: day ? `1937年4月${day}日` : '1937年4月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaAprilEvents: HistoryEvent[] = [
  recordApr('volunteer-system-prep', undefined, '政治', '朝鲜总督府为朝鲜人志愿兵制度做准备', '朝鲜 · 京城',
    '殖民当局在1937年推进朝鲜人志愿兵制度的准备，把军事动员纳入殖民统治。',
    '1937年，朝鲜总督府为实施朝鲜人“志愿兵”制度展开准备。总督府学务局在同年12月整理的机密资料《朝鲜に於ける教育に關する方策》把“皇道主义、内鲜一体、忍苦锻炼”列为教育方针，并把这些方针与志愿兵制度的采用联系起来。\n\n志愿兵制度在1938年正式实施，1937年的准备属于制度铺陈阶段，不等于当年已经开始大规模征募。具体文件、开始日期与实施范围须据总督府官报与朝鲜军档案；本条只记1937年4月的政策准备状态。',
    'aprKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明志愿兵制度准备与教育方针的关系；1937年4月的具体准备文件未逐条核对。',
  ),
  recordApr('sungsil-crisis', undefined, '社会', '平壤三崇废校危机持续', '朝鲜 · 平壤',
    '崇实专门学校、崇实中学与崇义女校因拒绝神社参拜，继续面临废校与分离引继压力。',
    '1937年，平壤“三崇”——崇实专门学校、崇实中学与崇义女学校——因拒绝神社参拜与殖民当局的冲突持续。日本在1930年代把神社参拜强加给基督教学校，三崇校方与传教机构拒绝参拜，当局则以废校、转让和分离引继相威胁。\n\n三崇危机在1937年春季仍未解决，学校最终在1938年前后被废校或改组。校方的拒绝不代表所有师生与家长立场一致；具体交涉、签名与转让方案须据校史与总督府档案，本条只记1937年4月的危机状态。',
    'aprKoSungsil',
    '崇实大学金胜泰研究梳理1930年代神社参拜强制与三崇废校危机；1937年4月的具体交涉日期未在论文中逐日列出，本条只记月份。',
  ),
]

// ===== 5 月（原 koreaMay1937.ts） =====
// May 1937 in colonial Korea: the Pyongyang mission-school crisis continues
// while the Governor-General presses shrine worship and wartime mobilization.
const researchMay = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaMaySources = {
  mayKoSungsil: researchMay,
}

type SourceIdMay = keyof typeof koreaMaySources
function recordMay(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMay, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `may37-korea-${id}`, year: 1937, month: 5, country: 'korea', day,
    date: day ? `1937年5月${day}日` : '1937年5月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaMayEvents: HistoryEvent[] = [
  recordMay('sungsil-crisis', undefined, '社会', '平壤三崇废校危机持续', '朝鲜 · 平壤',
    '崇实专门学校、崇实中学与崇义女校拒绝神社参拜，废校与转让压力未解。',
    '1937年5月，平壤“三崇”——崇实专门学校、崇实中学与崇义女学校——因拒绝神社参拜与殖民当局的冲突仍在持续。日本在1930年代把神社参拜强加给基督教学校，三崇校方与传教机构拒绝参拜，当局则以废校、转让和分离引继相威胁。\n\n三崇危机贯穿1937年，学校最终在1938年前后被废校或改组。校方的拒绝不代表所有师生与家长立场一致；5月的具体交涉、签名与转让方案须据校史与总督府档案，本条只记危机状态。',
    'mayKoSungsil',
    '崇实大学金胜泰研究梳理1930年代神社参拜强制与三崇废校危机；1937年5月的具体交涉日期未在论文中逐日列出，本条只记月份。',
  ),
]

// ===== 6 月（原 koreaJune1937.ts） =====
// June 1937 in colonial Korea: the Pochonbo raid and the continuing
// mission-school crisis.
const koreaJuneSources = {
  junKoPochonbo: { name: '人民网 · 从抗日英雄到金太阳：金日成与朝鲜的半个世纪', url: 'http://m.people.cn/n4/2017/0502/c677-8873259.html' },
  junKoSungsil: { name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校', url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf' },
}

type SourceIdJun = keyof typeof koreaJuneSources
function recordJun(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJun, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jun37-korea-${id}`, year: 1937, month: 6, country: 'korea', day,
    date: day ? `1937年6月${day}日` : '1937年6月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaJuneEvents: HistoryEvent[] = [
  recordJun('pochonbo-raid', 4, '军事', '普天堡战斗', '朝鲜 · 两江道 · 普天堡',
    '金日成率朝鲜人民革命军袭击普天堡日本警察所，随后撤回中国东北。',
    '6月4日，金日成率朝鲜人民革命军主力越过鸭绿江，袭击朝鲜两江道普天堡的日本警察所。朝鲜方面记载，此役毙敌40余人、伤20余人，缴获机枪2挺、步枪23支和大批军需品；金日成张贴布告后率部迅速撤回中国东北。\n\n普天堡战斗是朝鲜抗日武装在朝鲜境内的一次突袭，戳破日本“朝鲜境内已无抵抗势力”的宣传。战斗经过与战果主要依据朝鲜官方叙述，具体伤亡、缴获与作战细节须与日方记录及研究对照；本条保留资料属性。',
    'junKoPochonbo',
    '人民网文章转述朝鲜官方说法，记1937年6月金日成率部攻打普天堡及战果；日方警察记录与战斗详报未逐条核对，战果数字保留来源限定。',
  ),
  recordJun('sungsil-crisis', undefined, '社会', '平壤三崇废校危机持续', '朝鲜 · 平壤',
    '崇实专门学校、崇实中学与崇义女校拒绝神社参拜，废校压力未解。',
    '1937年6月，平壤“三崇”——崇实专门学校、崇实中学与崇义女学校——因拒绝神社参拜与殖民当局的冲突仍在持续。日本在1930年代把神社参拜强加给基督教学校，三崇校方与传教机构拒绝参拜，当局则以废校、转让和分离引继相威胁。\n\n三崇危机贯穿1937年，学校最终在1938年前后被废校或改组。校方的拒绝不代表所有师生与家长立场一致；6月的具体交涉、签名与转让方案须据校史与总督府档案，本条只记危机状态。',
    'junKoSungsil',
    '崇实大学金胜泰研究梳理1930年代神社参拜强制与三崇废校危机；1937年6月的具体交涉日期未在论文中逐日列出，本条只记月份。',
  ),
]

// ===== 7 月（原 koreaJuly1937.ts） =====
// July 1937 in colonial Korea: the Sino-Japanese war becomes the pretext for
// tighter wartime mobilization and assimilation pressure.
const researchJul = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaJulySources = {
  julKoSungsil: researchJul,
}

type SourceIdJul = keyof typeof koreaJulySources
function recordJul(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJul, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jul37-korea-${id}`, year: 1937, month: 7, country: 'korea', day,
    date: day ? `1937年7月${day}日` : '1937年7月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaJulyEvents: HistoryEvent[] = [
  recordJul('wartime-mobilization', undefined, '政治', '中日战争爆发后朝鲜殖民当局强化战时动员', '朝鲜 · 京城',
    '卢沟桥事变后，朝鲜总督府加紧“皇国臣民”教育与志愿兵制度准备。',
    '1937年7月卢沟桥事变后，朝鲜总督府把中日战争视为强化殖民统治与战争动员的机会，进一步推行“皇国臣民”教育、神社参拜与志愿兵制度准备。总督府学务局在同年12月的机密资料中把“皇道主义、内鲜一体、忍苦锻炼”列为教育方针。\n\n这些措施是1930年代后期朝鲜殖民政策的一部分，7月是战争爆发后的政策加速期，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'julKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明战争爆发后“皇国臣民”教育与志愿兵制度准备；1937年7月的具体文件未逐条核对。',
  ),
]

// ===== 8 月（原 koreaAugust1937.ts） =====
// August 1937 in colonial Korea: the war in China accelerates the
// Governor-General's mobilization and assimilation policies.
const researchAug = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaAugustSources = {
  augKoSungsil: researchAug,
}

type SourceIdAug = keyof typeof koreaAugustSources
function recordAug(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdAug, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `aug37-korea-${id}`, year: 1937, month: 8, country: 'korea', day,
    date: day ? `1937年8月${day}日` : '1937年8月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaAugustEvents: HistoryEvent[] = [
  recordAug('wartime-mobilization', undefined, '政治', '朝鲜总督府在战争扩大后加紧动员与同化', '朝鲜 · 京城',
    '日军进攻上海后，朝鲜殖民当局进一步推进“皇国臣民”教育与战争动员。',
    '1937年8月，日军进攻上海、战争扩大后，朝鲜总督府进一步推进“皇国臣民”教育、神社参拜与志愿兵制度准备。殖民当局把朝鲜社会纳入日本的战争体制，强化对学校、宗教团体与言论的控制。\n\n这些措施是1930年代后期殖民政策的一部分，8月是战争扩大后的政策加速期，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'augKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明战争扩大后的“皇国臣民”教育与动员；1937年8月的具体文件未逐条核对。',
  ),
]

// ===== 9 月（原 koreaSeptember1937.ts） =====
// September 1937 in colonial Korea: the war economy and assimilation policies
// continue to tighten.
const researchSep = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaSeptemberSources = {
  sepKoSungsil: researchSep,
}

type SourceIdSep = keyof typeof koreaSeptemberSources
function recordSep(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep37-korea-${id}`, year: 1937, month: 9, country: 'korea', day,
    date: day ? `1937年9月${day}日` : '1937年9月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaSeptemberEvents: HistoryEvent[] = [
  recordSep('wartime-mobilization', undefined, '政治', '朝鲜总督府继续强化战时动员与同化', '朝鲜 · 京城',
    '随着侵华战争扩大，朝鲜殖民当局进一步推进“皇国臣民”教育与战争动员。',
    '1937年9月，随着日本侵华战争扩大，朝鲜总督府继续推进“皇国臣民”教育、神社参拜与志愿兵制度准备，把朝鲜社会纳入日本的战争体制。殖民当局加强对学校、宗教团体与言论的控制。\n\n这些措施是1930年代后期殖民政策的一部分，9月是战争扩大后的政策延续，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'sepKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明战争扩大后的“皇国臣民”教育与动员；1937年9月的具体文件未逐条核对。',
  ),
]

// ===== 10 月（原 koreaOctober1937.ts） =====
// October 1937 in colonial Korea: wartime mobilization continues.
const researchOct = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaOctoberSources = {
  octKoSungsil: researchOct,
}

type SourceIdOct = keyof typeof koreaOctoberSources
function recordOct(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct37-korea-${id}`, year: 1937, month: 10, country: 'korea', day,
    date: day ? `1937年10月${day}日` : '1937年10月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaOctoberEvents: HistoryEvent[] = [
  recordOct('wartime-mobilization', undefined, '政治', '朝鲜总督府继续强化战时动员与同化', '朝鲜 · 京城',
    '随着侵华战争扩大，朝鲜殖民当局继续推进“皇国臣民”教育与战争动员。',
    '1937年10月，随着日本侵华战争扩大，朝鲜总督府继续推进“皇国臣民”教育、神社参拜与志愿兵制度准备，把朝鲜社会纳入日本的战争体制。殖民当局加强对学校、宗教团体与言论的控制。\n\n这些措施是1930年代后期殖民政策的一部分，10月是战争扩大后的政策延续，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'octKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明战争扩大后的“皇国臣民”教育与动员；1937年10月的具体文件未逐条核对。',
  ),
]

// ===== 11 月（原 koreaNovember1937.ts） =====
// November 1937 in colonial Korea: wartime mobilization continues.
const researchNov = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaNovemberSources = {
  novKoSungsil: researchNov,
}

type SourceIdNov = keyof typeof koreaNovemberSources
function recordNov(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `nov37-korea-${id}`, year: 1937, month: 11, country: 'korea', day,
    date: day ? `1937年11月${day}日` : '1937年11月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaNovemberEvents: HistoryEvent[] = [
  recordNov('wartime-mobilization', undefined, '政治', '朝鲜总督府继续强化战时动员与同化', '朝鲜 · 京城',
    '随着侵华战争扩大，朝鲜殖民当局继续推进“皇国臣民”教育与战争动员。',
    '1937年11月，随着日本侵华战争扩大，朝鲜总督府继续推进“皇国臣民”教育、神社参拜与志愿兵制度准备，把朝鲜社会纳入日本的战争体制。殖民当局加强对学校、宗教团体与言论的控制。\n\n这些措施是1930年代后期殖民政策的一部分，11月是战争扩大后的政策延续，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'novKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明战争扩大后的“皇国臣民”教育与动员；1937年11月的具体文件未逐条核对。',
  ),
]

// ===== 12 月（原 koreaDecember1937.ts） =====
// December 1937 in colonial Korea: wartime mobilization continues.
const researchDec = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaDecemberSources = {
  decKoSungsil: researchDec,
}

type SourceIdDec = keyof typeof koreaDecemberSources
function recordDec(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `dec37-korea-${id}`, year: 1937, month: 12, country: 'korea', day,
    date: day ? `1937年12月${day}日` : '1937年12月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaDecemberEvents: HistoryEvent[] = [
  recordDec('wartime-mobilization', undefined, '政治', '朝鲜总督府继续强化战时动员与同化', '朝鲜 · 京城',
    '随着侵华战争扩大，朝鲜殖民当局继续推进“皇国臣民”教育与战争动员。',
    '1937年12月，随着日本侵华战争扩大，朝鲜总督府继续推进“皇国臣民”教育、神社参拜与志愿兵制度准备，把朝鲜社会纳入日本的战争体制。总督府学务局在12月整理的机密资料把“皇道主义、内鲜一体、忍苦锻炼”列为教育方针。\n\n这些措施是1930年代后期殖民政策的一部分，12月是战争扩大后的政策延续，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'decKoSungsil',
    '崇实大学金胜泰研究引用1937年12月总督府学务局机密资料，说明战争扩大后的“皇国臣民”教育与动员；具体文件未逐条核对。',
  ),
]

export const krJanuaryEntities1937: Entity[] = koreaJanuaryEntities

export const krSources1937: Record<string, { name: string; url: string }> = {
  ...koreaJanuarySources,
  ...janInlineKrSources,
  ...koreaFebruarySources,
  ...koreaMarchSources,
  ...koreaAprilSources,
  ...koreaMaySources,
  ...koreaJuneSources,
  ...koreaJulySources,
  ...koreaAugustSources,
  ...koreaSeptemberSources,
  ...koreaOctoberSources,
  ...koreaNovemberSources,
  ...koreaDecemberSources,
}

export const krEvents1937: HistoryEvent[] = [
  ...koreaJanuaryEvents,
  ...janInlineKrEvents,
  ...koreaFebruaryEvents,
  ...koreaMarchEvents,
  ...koreaAprilEvents,
  ...koreaMayEvents,
  ...koreaJuneEvents,
  ...koreaJulyEvents,
  ...koreaAugustEvents,
  ...koreaSeptemberEvents,
  ...koreaOctoberEvents,
  ...koreaNovemberEvents,
  ...koreaDecemberEvents,
]
