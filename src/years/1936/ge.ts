import type { Category, HistoryEvent } from '../../data'

// 1936 年德国：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 germanySeptember1936.ts） =====
// September 1936 in Nazi Germany: the Nuremberg Rally, the Four Year Plan
// proclamation, the "Hallelujah" ban, and the largest army maneuvers.
const germanySeptember1936Sources = {
  septGeDec: { name: 'Wikipedia · September 1936', url: 'https://en.wikipedia.org/wiki/September_1936' },
  septGeRally: { name: 'Wikipedia · Nuremberg Rally', url: 'https://en.wikipedia.org/wiki/Nuremberg_Rally' },
  septGePlan: { name: 'Wikipedia · Four Year Plan', url: 'https://en.wikipedia.org/wiki/Four_Year_Plan' },
}

type SourceIdSep = keyof typeof germanySeptember1936Sources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep36-ge-${id}`, year: 1936, month: 9, country: 'germany', day,
    date: `1936年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
    ...extra,
  }
}

const germanySeptember1936Events: HistoryEvent[] = [
  recordSep('nuremberg-rally', 8, '政治', '第八届纳粹党全国代表大会在纽伦堡举行', '德国 · 纽伦堡',
    '纳粹党在纽伦堡举行第八届全国代表大会，希特勒宣称恢复军备主权。',
    '9月8日至14日，纳粹党第八届全国代表大会在纽伦堡举行。希特勒在开幕演说中宣称德国已“恢复完全的军备主权”；13日，他检阅了107,000名冲锋队与党卫队成员；14日，他观看371架飞机飞过并发表攻击民主制度的演说。\n\n党代会是纳粹政权展示权力与动员能力的重要舞台，不等于德国当天完成新的军事行动；具体日程、演说全文与阅兵规模须据纳粹档案。本条采用9月8日至14日的会期。',
    'septGeRally',
    '纽伦堡党代会条目与1936年9月事件汇编记9月8日至14日大会、希特勒宣称恢复军备主权、检阅107,000人、371架飞机飞过；日程与演说原文未逐条核对。',
    ['septGeDec'], ['hitler'], { precision: 'range', endDay: 14, date: '1936年9月8日—14日' }),
  recordSep('four-year-plan-announce', 9, '经济', '希特勒在纽伦堡宣布四年计划', '德国 · 纽伦堡',
    '希特勒在纳粹党代会上宣布四年计划，要求德国经济在四年内为战争作准备。',
    '9月9日，希特勒在纽伦堡纳粹党代表大会上发表长篇演说，随后发布公告，宣布德国下一阶段的目标是恢复战前殖民地并通过四年计划重建经济。四年计划要求经济自给与军备扩张，戈林在10月18日被正式任命为全权代表。\n\n宣布计划是纳粹经济动员的重要节点，不等于计划当天实施；具体法令、机构与执行在10月以后展开。本条只记宣布。',
    'septGePlan',
    '四年计划条目与1936年9月事件汇编记9月9日希特勒在纽伦堡宣布四年计划、10月18日任命戈林为全权代表；公告原文与计划细节未逐条核对。',
    ['septGeDec'], ['hitler']),
  recordSep('hallelujah-ban', 19, '文化', '纳粹当局要求教会删除“哈利路亚”', '德国 · 柏林',
    '纳粹当局要求德国教会从祈祷中删除“哈利路亚”，称其为“希伯来外来词”。',
    '9月19日，纳粹当局要求德国教会从祈祷与礼仪中删除“哈利路亚”，理由是这个词“属于希伯来语、是外来词”。这一措施是纳粹政权压制基督教教会、以种族主义改造宗教语言的一部分。\n\n禁令是纳粹宗教与文化统制的节点，不等于所有教会当天服从；具体命令、教会反应与执行范围须据教会与宣传部档案。本条只记要求。',
    'septGeDec',
    '1936年9月事件汇编记9月19日纳粹当局要求德国教会删除“哈利路亚”、称其为希伯来外来词；命令原文与教会反应未逐条核对。',
    ['septGeDec'], ['hitler']),
  recordSep('german-maneuvers', 21, '军事', '德国军队开始最大规模演习', '德国',
    '德国军队开始其规模最大的军事演习，展示扩军成果。',
    '9月21日，德国军队开始其规模最大的军事演习。演习发生在纳粹恢复普遍义务兵役、重占莱茵兰与西班牙内战介入之后，被视为德国展示扩军与作战能力的重要活动。\n\n演习是军事动员与威慑的节点，不等于德国当天进入战争状态；具体参演兵力、科目与地点须据德国军事档案。本条只记演习开始。',
    'septGeDec',
    '1936年9月事件汇编记9月21日德国军队开始其规模最大的演习；参演兵力、科目与地点未逐条核对。',
    ['septGeDec'], ['hitler']),
]

// ===== 10 月（原 germanyOctober1936.ts） =====
// October 1936 in Nazi Germany: the Reich Central Office for persecution,
// Jewish teachers expelled, the Four Year Plan, and the Berlin-Rome Axis.
const germanyOctober1936Sources = {
  oct36GeDec: { name: 'Wikipedia · October 1936', url: 'https://en.wikipedia.org/wiki/October_1936' },
  oct36GeOffice: { name: '德国联邦档案馆 · 帝国反同性恋与堕胎中央办公室的设立', url: 'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/dokumente-zur-zeitgeschichte/die-gruendung-der-reichszentrale-zur-bekaempfung-der-homosexualitaet-und-der-abtreibung/' },
  oct36GePlan: { name: '德国数字图书馆 · 四年计划全权代表档案', url: 'https://www.deutsche-digitale-bibliothek.de/item/YL5GKVX5TH6WFT3N4S6I5HGI2NZ3MUSV' },
  oct36GeAxis: { name: '新华网 · 二战策源地如何形成', url: 'https://www.xinhuanet.com/world/2015-04/30/c_127750176.htm' },
}

type SourceIdOct = keyof typeof germanyOctober1936Sources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct36-ge-${id}`, year: 1936, month: 10, country: 'germany', day,
    date: `1936年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyOctober1936Events: HistoryEvent[] = [
  recordOct('reich-central-office', 10, '政治', '纳粹设立“帝国反同性恋与堕胎中央办公室”', '德国 · 柏林',
    '希姆莱下令设立中央办公室，集中迫害同性恋者并打击堕胎。',
    '10月10日，党卫队全国领袖希姆莱以秘密命令设立“帝国反同性恋与堕胎中央办公室”，机构设在帝国刑事警察局内，负责集中搜集名单、协调各地警方迫害同性恋者，并打击堕胎。\n\n这一机构是纳粹政权社会控制与人口政策的一部分，其设立使针对性迫害进一步制度化；具体命令、机构运作与受害者人数须据德国联邦档案馆与相关研究。本条只记机构设立。',
    'oct36GeOffice',
    '德国联邦档案馆记1936年10月10日希姆莱以秘密命令设立该中央办公室；命令原文与受害者统计未逐条核对。',
    ['oct36GeDec'], []),
  recordOct('jewish-teachers-ban', 15, '政治', '犹太教师被禁止在公立学校任教', '德国 · 柏林',
    '纳粹政权禁止犹太教师继续在德国公立学校任教。',
    '10月15日，纳粹德国禁止犹太教师继续在公立学校任教。此前犹太学生已受到限制，这一措施把歧视进一步推进到教师队伍，迫使犹太教育工作者离职或转入犹太学校。\n\n禁令是纳粹种族政策与教育控制的一环，不等于所有犹太教师当天同时离校；具体法令、执行范围与个人遭遇须据德国档案与回忆资料。本条只记禁令。',
    'oct36GeDec',
    '1936年10月事件汇编记10月15日犹太教师被禁止在公立学校任教；法令原文与执行记录未逐条核对。',
    ['oct36GeDec'], ['hitler']),
  recordOct('four-year-plan', 18, '经济', '纳粹德国设立“四年计划”全权代表', '德国 · 柏林',
    '希特勒任命戈林为四年计划全权代表，推动德国经济转入战争轨道。',
    '10月18日，纳粹德国颁布实施四年计划的相关法令，希特勒任命赫尔曼·戈林为四年计划全权代表。计划要求在四年内实现经济自给与军备扩张，把德国经济进一步纳入战争准备。\n\n四年计划是纳粹军备与经济动员的关键制度，不等于德国经济当天完成转型；具体法令、机构与执行情况须据德国联邦档案与纽伦堡审判资料。本条只记全权代表任命。',
    'oct36GePlan',
    '德国数字图书馆与纽伦堡审判资料记1936年10月18日法令任命戈林为四年计划全权代表；法令条文与执行记录未逐条核对。',
    ['oct36GeDec'], ['hitler']),
  recordOct('berlin-rome-axis', 25, '外交', '德意签订协定，形成“柏林—罗马轴心”', '德国 · 柏林',
    '德国与意大利签订协定，建立“柏林—罗马轴心”。',
    '10月24日，希特勒在柏林会见意大利外长齐亚诺，提出建立大同盟；25日，德国与意大利签订协定，建立“柏林—罗马轴心”。墨索里尼在11月1日的演说中公开称该协定开启欧洲历史的“新时代”。\n\n协定是德意两国在西班牙内战与对外扩张中相互靠拢的节点，尚不等于正式军事同盟；具体条款、秘密议定书与后续军事合作须据外交档案。本条只记协定签订。',
    'oct36GeAxis',
    '新华网与1936年10月事件汇编记10月25日德意签订协定、建立柏林—罗马轴心；协定文本与谈判记录未逐条核对。',
    ['oct36GeDec'], ['hitler']),
]

// ===== 11 月（原 germanyNovember1936.ts） =====
// November 1936 in Nazi Germany: the new penal code, the ban on art criticism,
// the Condor Legion, and the Anti-Comintern Pact.
const germanyNovember1936Sources = {
  nov36GeDec: { name: 'Wikipedia · November 1936', url: 'https://en.wikipedia.org/wiki/November_1936' },
  nov36GePact: { name: 'Wikipedia · Anti-Comintern Pact', url: 'https://en.wikipedia.org/wiki/Anti-Comintern_Pact' },
  nov36GeCondor: { name: 'Wikipedia · Condor Legion', url: 'https://en.wikipedia.org/wiki/Condor_Legion' },
}

type SourceIdNov = keyof typeof germanyNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov36-ge-${id}`, year: 1936, month: 11, country: 'germany', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyNovember1936Events: HistoryEvent[] = [
  recordNov('new-penal-code', 5, '政治', '纳粹德国公布新刑法典', '德国 · 柏林',
    '纳粹政权公布新刑法典，加重对“诽谤”希特勒及纳粹殉难者的惩罚。',
    '11月5日，纳粹德国公布新刑法典，对“诽谤”希特勒以及已故的兴登堡、霍尔斯特·韦塞尔、施拉格特等人规定重刑，同时把决斗从犯罪清单中删除。法典把领袖崇拜与纳粹纪念纳入刑法保护。\n\n新刑法典是纳粹政权以法律形式强化政治忠诚与意识形态控制的一环，不等于所有条款当天生效执行；具体条文、量刑与司法实践须据德国法律档案。本条只记公布。',
    'nov36GeDec',
    '1936年11月事件汇编记11月5日德国公布新刑法典、加重诽谤希特勒等罪、删除决斗罪；法典原文与施行记录未逐条核对。',
    ['nov36GeDec'], ['hitler']),
  recordNov('art-criticism-ban', 11, '文化', '戈培尔禁止艺术批评', '德国 · 柏林',
    '纳粹宣传部长戈培尔下令禁止艺术批评，只允许“艺术报道”。',
    '11月11日，纳粹宣传部长约瑟夫·戈培尔下令禁止艺术批评，宣布此后只允许“艺术报道”。措施把文艺评价纳入宣传控制，批评者被要求以描述与赞美代替判断。\n\n禁令是纳粹文化统制的一部分，不等于所有艺术评论当天消失；具体执行范围、受影响刊物与艺术家反应须据宣传部档案。本条只记禁令。',
    'nov36GeDec',
    '1936年11月事件汇编记11月11日戈培尔禁止艺术批评、只允许“艺术报道”；宣传部档案与执行细节未逐条核对。',
    ['nov36GeDec'], ['hitler']),
  recordNov('condor-legion', 15, '军事', '德国“秃鹰军团”开始参加西班牙内战', '西班牙',
    '德国派遣的“秃鹰军团”开始积极参与西班牙内战，支援佛朗哥一方。',
    '11月15日，德国派遣的“秃鹰军团”开始积极参与西班牙内战，为佛朗哥的国民军提供航空运输、轰炸与地面支援。军团在此后数年成为德国测试飞机、战术与人员的重要力量。\n\n参战是纳粹德国介入西班牙内战的关键节点，也加剧了欧洲的阵营对立；军团规模、作战经过与暴行须据军事档案与西班牙战争史。本条只记开始参战。',
    'nov36GeCondor',
    '“秃鹰军团”条目与1936年11月事件汇编记11月15日开始积极参与西班牙内战；军团编制、作战记录与伤亡未逐条核对。',
    ['nov36GeDec'], ['hitler']),
  recordNov('anti-comintern-pact', 25, '外交', '德国与日本签署《反共产国际协定》', '德国 · 柏林',
    '纳粹德国与日本在柏林签署《反共产国际协定》，以苏联为对象。',
    '11月25日，纳粹德国与日本在柏林签署《反共产国际协定》，公开部分以反对共产国际为名，另附秘密协定，实际针对苏联。意大利于1937年加入，德意日三国轴心逐步形成。\n\n协定是德国在退出国联后与日本相互靠拢的重要节点，也加剧了苏联的安全忧虑与欧洲阵营分化。协定签字不等于立即形成军事同盟；具体条款、秘密附件与后续加入程序须据外交档案。本条只记签署。',
    'nov36GePact',
    '《反共产国际协定》条目与1936年11月事件汇编记11月25日德日在柏林签署协定；秘密附件与谈判记录未逐条核对。',
    ['nov36GeDec'], ['hitler']),
]

// ===== 12 月（原 germanyDecember1936.ts） =====
// December 1936 in Nazi Germany: compulsory Hitler Youth, the Gneisenau, the
// travel ban on Ossietzky, and press restrictions on the abdication story.
const germanyDecember1936Sources = {
  dec36GeDec: { name: 'Wikipedia · December 1936', url: 'https://en.wikipedia.org/wiki/December_1936' },
}

type SourceIdDec = keyof typeof germanyDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec36-ge-${id}`, year: 1936, month: 12, country: 'germany', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyDecember1936Events: HistoryEvent[] = [
  recordDec('hitler-youth-law', 1, '政治', '纳粹德国强制加入希特勒青年团', '德国 · 柏林',
    '纳粹政权通过法律，强制青少年加入希特勒青年团，并对转移财富到国外者处以死刑。',
    '12月1日，纳粹德国通过多项法律，规定青少年必须加入希特勒青年团，并对把财富转移到国外的人处以死刑。这些措施把青少年纳入纳粹组织，同时加强对外汇与资本外流的控制。\n\n法律是纳粹政权社会控制与战争准备的一部分，不等于所有青少年当天已经入团；具体执行、年龄范围与惩罚案例须据德国档案。本条只记法律通过。',
    'dec36GeDec',
    '1936年12月事件汇编记12月1日希特勒青年团强制入团、转移财富国外者死刑；法律原文与执行记录未逐条核对。',
    ['dec36GeDec'], ['hitler']),
  recordDec('gneisenau-launched', 8, '军事', '德国战列舰“格奈森瑙”号下水', '德国 · 基尔',
    '德国海军“格奈森瑙”号战列舰下水，是纳粹重整军备的重要舰只。',
    '12月8日，德国海军“格奈森瑙”号战列舰下水。该舰是沙恩霍斯特级二号舰，装备11英寸主炮，后来在二战中参加多次作战，1942年改装，1945年自沉。\n\n下水是德国海军扩军节点，不等于该舰当天服役；舾装、海试与作战经历须据海军档案。本条只记下水。',
    'dec36GeDec',
    '“格奈森瑙”号条目与1936年12月事件汇编记12月8日下水；建造与服役记录未逐条核对。',
    ['dec36GeDec'], ['hitler']),
  recordDec('ossietzky-ban', 8, '政治', '纳粹禁止奥西茨基前往奥斯陆领奖', '德国 · 柏林',
    '纳粹当局禁止和平主义者卡尔·冯·奥西茨基前往奥斯陆领取诺贝尔和平奖。',
    '12月8日，纳粹德国对记者、和平主义者卡尔·冯·奥西茨基实施旅行禁令，阻止他前往奥斯陆领取1935年诺贝尔和平奖。奥西茨基当时已被关押在集中营，无法亲自领奖。\n\n禁令是纳粹政权压制和平主义与异见者的表现，不等于诺贝尔委员会当天改变决定；奥西茨基的奖项由他人代领，他于1938年去世。具体禁令与集中营记录须据档案。本条只记禁令。',
    'dec36GeDec',
    '1936年12月事件汇编记12月8日纳粹禁止奥西茨基前往奥斯陆；集中营档案与诺贝尔记录未逐条核对。',
    ['dec36GeDec'], ['hitler']),
  recordDec('edward-press-ban', 15, '政治', '德国报刊被禁刊登爱德华与沃利斯照片', '德国 · 柏林',
    '纳粹德国禁止报刊刊登英国前国王爱德华与沃利斯·辛普森的照片。',
    '12月15日，纳粹德国禁止报刊刊登英国前国王爱德华八世与沃利斯·辛普森的照片。此前德国媒体对英国退位危机保持沉默，随后转为受控报道。\n\n禁令是纳粹宣传控制的一部分，不等于德国公众当天无法获得相关信息；具体宣传指令与媒体报道须据德国宣传部档案。本条只记禁令。',
    'dec36GeDec',
    '1936年12月事件汇编记12月15日德国报刊被禁刊登爱德华与沃利斯照片；宣传部档案未逐条核对。',
    ['dec36GeDec'], ['hitler']),
]

export const geSources1936: Record<string, { name: string; url: string }> = {
  ...germanySeptember1936Sources,
  ...germanyOctober1936Sources,
  ...germanyNovember1936Sources,
  ...germanyDecember1936Sources,
}

export const geEvents1936: HistoryEvent[] = [
  ...germanySeptember1936Events,
  ...germanyOctober1936Events,
  ...germanyNovember1936Events,
  ...germanyDecember1936Events,
]
