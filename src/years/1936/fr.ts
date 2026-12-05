import type { Category, HistoryEvent } from '../../data'

// 1936 年法国：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 franceSeptember1936.ts） =====
// September 1936 in France: a Paris march against the Spanish arms embargo,
// the Franco-Syrian treaty, and the devaluation of the franc.
const franceSeptember1936Sources = {
  septFrDec: { name: 'Wikipedia · September 1936', url: 'https://en.wikipedia.org/wiki/September_1936' },
  septFrSyria: { name: 'Wikipedia · Franco-Syrian Treaty of Independence', url: 'https://en.wikipedia.org/wiki/Franco-Syrian_Treaty_of_Independence' },
  septFrFranc: { name: 'Wikipedia · French franc', url: 'https://en.wikipedia.org/wiki/French_franc' },
}

type SourceIdSep = keyof typeof franceSeptember1936Sources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep36-fr-${id}`, year: 1936, month: 9, country: 'france', day,
    date: `1936年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceSeptember1936Events: HistoryEvent[] = [
  recordSep('paris-arms-embargo-demo', 4, '政治', '巴黎十万人游行要求解除对西班牙武器禁运', '法国 · 巴黎',
    '十万名支持西班牙共和国的示威者在巴黎游行，要求法国政府解除武器禁运。',
    '9月4日，约十万名支持西班牙共和国的示威者在巴黎游行，要求法国政府解除对西班牙的武器禁运。游行发生在西班牙内战扩大、法国国内左右翼对立加剧的背景下，给人民阵线政府带来更大压力。\n\n游行是社会动员的节点，不等于法国政府当天改变不干涉政策；具体组织者、路线与政府回应须据警方与报刊档案。本条只记游行。',
    'septFrDec',
    '1936年9月事件汇编记9月4日巴黎十万人游行要求解除对西班牙武器禁运；组织者与政府回应未逐条核对。',
    ['septFrDec'], ['blum']),
  recordSep('franco-syrian-treaty', 9, '外交', '法国与叙利亚签署独立条约', '法国 · 巴黎',
    '法国与叙利亚签署友好同盟条约，规定三年内结束法国对叙利亚的委任统治。',
    '9月9日，法国与叙利亚签署友好同盟条约。条约规定法国对叙利亚的委任统治在三年内结束，叙利亚将加入国际联盟。条约是法国在中东殖民体系调整的一部分，但未立即结束委任统治，后续批准与执行因战争而受阻。\n\n签约是法叙关系的重要节点，不等于叙利亚当天独立；具体条款、议会批准与民族主义反应须据法国与叙利亚档案。本条只记签署。',
    'septFrSyria',
    '法叙独立条约资料与1936年9月事件汇编记9月9日签署条约、规定三年内结束委任统治；条约文本与批准过程未逐条核对。',
    ['septFrDec'], []),
  recordSep('franc-devaluation', 26, '经济', '法国政府决定法郎贬值', '法国 · 巴黎',
    '法国政府决定将法郎贬值约30%，以应对经济与财政压力。',
    '9月26日，法国政府决定将法郎贬值，幅度约30%，以应对经济停滞、财政压力与国际资本流动。贬值决定引发法国舆论激烈争论，相关法律在10月2日通过。\n\n贬值是人民阵线政府经济政策的重要节点，不等于经济问题当天解决；具体汇率、黄金比价与后续政策须据法国财政档案。本条只记政府决定。',
    'septFrFranc',
    '法郎资料与1936年9月事件汇编记9月26日法国政府决定法郎贬值约30%、相关法律10月2日通过；汇率与财政数据未逐条核对。',
    ['septFrDec'], ['blum']),
]

// ===== 10 月（原 franceOctober1936.ts） =====
// October 1936 in France: a Paris demonstration for Spain, Belgium's
// withdrawal from the military treaty, and a mock air-raid blackout.
const franceOctober1936Sources = {
  oct36FrDec: { name: 'Wikipedia · October 1936', url: 'https://en.wikipedia.org/wiki/October_1936' },
  oct36FrBelgium: { name: 'Wikipedia · Belgium–France relations', url: 'https://en.wikipedia.org/wiki/Belgium%E2%80%93France_relations' },
}

type SourceIdOct = keyof typeof franceOctober1936Sources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct36-fr-${id}`, year: 1936, month: 10, country: 'france', day,
    date: `1936年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceOctober1936Events: HistoryEvent[] = [
  recordOct('paris-spain-demo', 4, '政治', '巴黎十万人游行支持西班牙共和国', '法国 · 巴黎',
    '十万名左翼群众在巴黎游行支持西班牙共和国，与亲国民军者发生冲突。',
    '10月4日，约十万名左翼群众在巴黎游行，支持西班牙共和国，并与支持佛朗哥国民军的人发生街头冲突。游行反映法国社会对西班牙内战的分歧，也加大人民阵线政府在不干涉政策上的压力。\n\n游行是法国社会动员的节点，不等于法国政府当天改变不干涉政策；具体组织者、路线与冲突规模须据警方与报刊档案。本条只记游行与冲突。',
    'oct36FrDec',
    '1936年10月事件汇编记10月4日巴黎约十万人游行支持西班牙共和国并与亲国民军者冲突；组织者与冲突细节未逐条核对。',
    [], ['blum']),
  recordOct('belgium-withdraws', 14, '外交', '比利时废止法比军事互助条约', '比利时 · 布鲁塞尔',
    '比利时因法国未对德国重占莱茵兰作出反应，废止与法国的军事互助条约。',
    '10月14日，比利时宣布废止与法国的军事互助条约，转向中立政策。比利时方面认为，法国在1936年3月德国重占莱茵兰时未采取有效行动，条约已失去保障意义。\n\n这一决定削弱了法国在中欧与西欧的同盟体系，也反映1930年代欧洲集体安全的松动；具体照会、条约文本与后续政策须据比利时与法国外交档案。本条只记废止。',
    'oct36FrBelgium',
    '比利时—法国关系资料与1936年10月事件汇编记10月14日比利时废止军事互助条约；照会与条约文本未逐条核对。',
    ['oct36FrDec'], []),
  recordOct('paris-blackout', 16, '社会', '巴黎举行防空演习，全城熄灯一小时', '法国 · 巴黎',
    '巴黎为模拟空袭实行灯火管制，全城熄灯一小时。',
    '10月16日晚9时30分起，巴黎为举行模拟空袭的防空演习实行灯火管制，全城熄灯约一小时。演习检验了城市在空袭条件下的防空与疏散能力，也反映欧洲战争阴云下民防意识的上升。\n\n演习是民防准备活动，不等于巴黎当天进入战争状态；具体参演部队、警报与演练结果须据市政与军方档案。本条只记熄灯演习。',
    'oct36FrDec',
    '1936年10月事件汇编记10月16日晚巴黎为模拟空袭熄灯一小时；演习规模与档案未逐条核对。',
    [], []),
]

// ===== 11 月（原 franceNovember1936.ts） =====
// November 1936 in France: the Salengro affair convulses the Chamber and ends
// in the interior minister's suicide; a gunpowder explosion kills 40.
const franceNovember1936Sources = {
  nov36FrDec: { name: 'Wikipedia · November 1936', url: 'https://en.wikipedia.org/wiki/November_1936' },
  nov36FrSalengro: { name: 'Wikipedia · Roger Salengro', url: 'https://en.wikipedia.org/wiki/Roger_Salengro' },
}

type SourceIdNov = keyof typeof franceNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov36-fr-${id}`, year: 1936, month: 11, country: 'france', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceNovember1936Events: HistoryEvent[] = [
  recordNov('chamber-fistfight', 13, '政治', '法国众议院因萨朗格罗指控爆发斗殴', '法国 · 巴黎',
    '右翼报纸指控内政部长萨朗格罗战时逃亡，众议院围绕指控爆发二十分钟斗殴。',
    '11月13日，法国众议院围绕右翼报纸对内政部长罗歇·萨朗格罗“战时逃亡”的指控爆发激烈争吵，演变为约二十分钟的斗殴。萨朗格罗此前已由军事委员会证明清白，但右翼报刊继续攻击。\n\n冲突是1930年代法国人民阵线政府与右翼媒体对立的一个缩影，也显示政治诽谤如何冲击共和制度；具体指控、辩论记录与军事委员会结论须据议会档案。本条只记斗殴。',
    'nov36FrDec',
    '1936年11月事件汇编记11月13日法国众议院因右翼报纸对萨朗格罗的指控爆发约二十分钟斗殴；议会记录与军事委员会文件未逐条核对。',
    ['nov36FrSalengro'], ['blum']),
  recordNov('salengro-suicide', 18, '政治', '法国内政部长萨朗格罗自杀', '法国 · 巴黎',
    '在右翼报刊持续攻击下，法国内政部长罗歇·萨朗格罗自杀身亡。',
    '11月18日，法国内政部长罗歇·萨朗格罗在巴黎附近的家中自杀身亡。右翼报刊此前持续指控他在第一次世界大战中逃亡，尽管军事委员会已证明其清白。事件震动法国政坛，人民阵线政府与右翼媒体关系进一步恶化。\n\n萨朗格罗之死是人民阵线时期政治撕裂的重要节点，不等于右翼报刊的指控因此停止；具体遗书、调查与葬礼须据当时报刊与警方档案。本条只记自杀。',
    'nov36FrSalengro',
    '萨朗格罗条目与1936年11月事件汇编记11月18日自杀、军事委员会已证其清白；遗书与调查记录未逐条核对。',
    ['nov36FrDec'], ['blum']),
  recordNov('marseille-explosion', 16, '社会', '马赛附近火药厂爆炸', '法国 · 马赛',
    '马赛附近一家火药厂发生爆炸，40人死亡。',
    '11月16日，法国马赛附近一家火药厂发生爆炸，造成40人死亡。事故是法国1930年代严重的工业灾难之一，暴露出火药与军工生产中的安全风险。\n\n爆炸发生在欧洲重整军备与军工扩张的背景下，具体原因、伤亡名单与调查结论须据工厂与地方档案；本条只记爆炸与死亡人数。',
    'nov36FrDec',
    '1936年11月事件汇编记11月16日马赛附近火药厂爆炸、40人死亡；事故调查与工厂档案未逐条核对。',
    [], []),
]

// ===== 12 月（原 franceDecember1936.ts） =====
// December 1936 in France: Wallis Simpson arrives in France during the
// abdication crisis.
const franceDecember1936Sources = {
  dec36FrDec: { name: 'Wikipedia · December 1936', url: 'https://en.wikipedia.org/wiki/December_1936' },
}

type SourceIdDec = keyof typeof franceDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec36-fr-${id}`, year: 1936, month: 12, country: 'france', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceDecember1936Events: HistoryEvent[] = [
  recordDec('wallis-france', 3, '社会', '沃利斯·辛普森离开英国前往法国', '法国 · 戛纳',
    '沃利斯·辛普森在退位危机中离开英国，前往法国戛纳躲避媒体。',
    '12月3日，沃利斯·辛普森离开英国，乘船前往法国，随后在随从陪同下驱车前往戛纳，沿途躲避记者。她离开英国是为了减轻对爱德华八世的政治压力。\n\n辛普森到法国是英国退位危机的一部分，不等于她当天与爱德华断绝关系；两人此后仍在法国结婚。具体行程、住所与媒体追逐须据当时报道与档案。本条只记抵达法国。',
    'dec36FrDec',
    '1936年12月事件汇编记12月3日辛普森离开英国、前往法国戛纳；行程与媒体报道未逐条核对。',
    ['dec36FrDec'], []),
]

export const frSources1936: Record<string, { name: string; url: string }> = {
  ...franceSeptember1936Sources,
  ...franceOctober1936Sources,
  ...franceNovember1936Sources,
  ...franceDecember1936Sources,
}

export const frEvents1936: HistoryEvent[] = [
  ...franceSeptember1936Events,
  ...franceOctober1936Events,
  ...franceNovember1936Events,
  ...franceDecember1936Events,
]
