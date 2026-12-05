import type { Category, HistoryEvent } from '../../data'

// 1936 年英国：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 britainSeptember1936.ts） =====
// September 1936 in Britain: Edward VIII stamps, the Palestine command, the
// TUC's neutrality vote, and the sentencing of the king's would-be attacker.
const britainSeptember1936Sources = {
  septBrDec: { name: 'Wikipedia · September 1936', url: 'https://en.wikipedia.org/wiki/September_1936' },
  septBrStamps: { name: 'Wikipedia · Edward VIII postage stamps', url: 'https://en.wikipedia.org/wiki/Edward_VIII_postage_stamps' },
  septBrTuc: { name: 'Wikipedia · Trades Union Congress', url: 'https://en.wikipedia.org/wiki/Trades_Union_Congress' },
  septBrDill: { name: 'Wikipedia · John Dill', url: 'https://en.wikipedia.org/wiki/John_Dill' },
}

type SourceIdSep = keyof typeof britainSeptember1936Sources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep36-br-${id}`, year: 1936, month: 9, country: 'britain', day,
    date: `1936年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainSeptember1936Events: HistoryEvent[] = [
  recordSep('edward-stamps', 1, '文化', '首套爱德华八世邮票发行', '英国',
    '英国发行首套印有爱德华八世头像的邮票。',
    '9月1日，英国发行首套印有爱德华八世头像的邮票。爱德华八世在位时间很短，这套邮票成为其短暂统治的邮政与视觉记忆之一。\n\n邮票发行是王室形象与公共文化事件，不等于爱德华八世的政治地位当天发生变化；具体票面、发行量与集邮反响须据邮政档案。本条只记发行。',
    'septBrStamps',
    '爱德华八世邮票条目与1936年9月事件汇编记9月1日首套邮票发行；票面与发行量未逐条核对。',
    ['septBrDec'], []),
  recordSep('dill-palestine', 7, '外交', '英国任命约翰·迪尔为巴勒斯坦英军司令', '英国 · 伦敦',
    '英国殖民部任命约翰·迪尔为巴勒斯坦英军总司令。',
    '9月7日，英国殖民部宣布任命约翰·迪尔为巴勒斯坦英军总司令（GOC Palestine Command）。此时巴勒斯坦阿拉伯起义仍在持续，英国正调整当地军事指挥。\n\n任命是英国托管政策与军事部署的节点，不等于巴勒斯坦局势当天稳定；具体任命文件、兵力与行动须据英国托管档案。本条只记任命。',
    'septBrDill',
    '约翰·迪尔条目与1936年9月事件汇编记9月7日英国殖民部任命迪尔为巴勒斯坦英军司令；任命文件与军事部署未逐条核对。',
    ['septBrDec'], []),
  recordSep('tuc-neutrality', 10, '政治', '英国职工大会投票支持西班牙中立', '英国 · 伦敦',
    '英国职工大会投票支持在西班牙内战中保持中立，担心干预引发欧洲大战。',
    '9月10日，英国职工大会（TUC）投票支持在西班牙内战中保持中立。代表们担心对西班牙的干预会引发更大规模的欧洲战争，因此支持不干涉政策。\n\n投票反映英国劳工运动在反法西斯与避免战争之间的两难，不等于英国工人整体支持佛朗哥；具体辩论、票数与工会反应须据TUC档案。本条只记投票结果。',
    'septBrTuc',
    '英国职工大会资料与1936年9月事件汇编记9月10日TUC投票支持西班牙中立；辩论记录与票数未逐条核对。',
    ['septBrDec'], []),
  recordSep('mcmahon-sentenced', 14, '社会', '向爱德华八世举枪者被判刑', '英国 · 伦敦',
    '乔治·麦克马洪因7月向爱德华八世举枪，被判处12个月苦役。',
    '9月14日，乔治·麦克马洪因7月在一次阅兵活动中向爱德华八世举枪，被判处12个月苦役，罪名是“意图惊扰国王”。事件未造成伤害，但加剧了王室安保与公众秩序的紧张。\n\n判决是1936年英国治安与王室安保的节点，不等于事件动机已完全查明；具体庭审、精神鉴定与安保检讨须据法院与内政部档案。本条只记判决。',
    'septBrDec',
    '1936年9月事件汇编记9月14日麦克马洪因向爱德华八世举枪被判处12个月苦役；庭审与动机记录未逐条核对。',
    ['septBrDec'], []),
]

// ===== 10 月（原 britainOctober1936.ts） =====
// October 1936 in Britain: Cable Street, the Jarrow March, early BBC
// television, the press blackout, and Wallis Simpson's divorce.
const britainOctober1936Sources = {
  oct36BrDec: { name: 'Wikipedia · October 1936', url: 'https://en.wikipedia.org/wiki/October_1936' },
  oct36BrCable: { name: 'Wikipedia · Battle of Cable Street', url: 'https://en.wikipedia.org/wiki/Battle_of_Cable_Street' },
  oct36BrJarrow: { name: 'Wikipedia · Jarrow March', url: 'https://en.wikipedia.org/wiki/Jarrow_March' },
  oct36BrTV: { name: 'Wikipedia · Picture Page', url: 'https://en.wikipedia.org/wiki/Picture_Page' },
  oct36BrAbdication: { name: 'Wikipedia · Abdication of Edward VIII', url: 'https://en.wikipedia.org/wiki/Abdication_of_Edward_VIII' },
}

type SourceIdOct = keyof typeof britainOctober1936Sources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct36-br-${id}`, year: 1936, month: 10, country: 'britain', day,
    date: `1936年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
    ...extra,
  }
}

const britainOctober1936Events: HistoryEvent[] = [
  recordOct('cable-street', 4, '社会', '伦敦东区“卡布尔街之战”', '英国 · 伦敦',
    '反法西斯群众在伦敦东区设置路障，阻止法西斯游行。',
    '10月4日，奥斯瓦尔德·莫斯利领导的英国法西斯联盟计划穿行伦敦东区，遭到反法西斯群众、犹太居民与工党支持者的阻拦。示威者在卡布尔街设置路障，与警察和法西斯成员发生冲突，游行最终被阻止。\n\n卡布尔街之战是1930年代英国反法西斯运动的重要事件，也暴露了东区社会与治安的紧张；具体人数、伤亡与逮捕情况须据警方与报纸档案。本条只记冲突与游行被阻。',
    'oct36BrCable',
    '卡布尔街之战条目与1936年10月事件汇编记10月4日反法西斯群众阻止法西斯游行；人数、伤亡与逮捕记录未逐条核对。',
    ['oct36BrDec'], []),
  recordOct('jarrow-march', 5, '社会', '贾罗远征队向伦敦进发', '英国 · 贾罗 → 伦敦',
    '贾罗失业工人开始徒步前往伦敦，递交请愿书。',
    '10月5日，约200名贾罗失业工人从英格兰东北部出发，徒步前往伦敦，携带约11,572人签名的请愿书，要求政府关注当地高达68%的失业率。远征队于10月31日抵达伦敦，但政府未正式接见其代表。\n\n贾罗远征是1930年代英国失业与贫困问题的象征性行动，不等于政府当天改变失业政策；具体路线、沿途接待与请愿结果须据地方与议会档案。本条采用10月5日至31日的行程范围。',
    'oct36BrJarrow',
    '贾罗远征条目与1936年10月事件汇编记10月5日出发、10月31日抵达伦敦、请愿书签名数；沿途细节与政府回应未逐条核对。',
    ['oct36BrDec'], [], { precision: 'range', endDay: 31, date: '1936年10月5日—31日' }),
  recordOct('picture-page', 8, '文化', 'BBC电视节目《Picture Page》首播', '英国 · 伦敦',
    'BBC电视节目《Picture Page》首次播出，成为早期电视杂志节目。',
    '10月8日，BBC电视节目《Picture Page》首次播出。节目以演播室访谈与短片形式介绍人物与事件，是英国电视草创时期的重要杂志型节目。BBC电视服务在11月2日于亚历山大宫正式开播。\n\n首播是英国电视史节点，不等于电视当天进入普通家庭；节目内容、制作条件与观众规模须据BBC档案。本条只记首播。',
    'oct36BrTV',
    '《Picture Page》条目与1936年10月事件汇编记10月8日首播；节目内容与BBC档案未逐条核对。',
    ['oct36BrDec'], []),
  recordOct('press-blackout', 16, '政治', '比弗布鲁克承诺协助封锁爱德华恋情报道', '英国 · 伦敦',
    '报业巨头比弗布鲁克拜访爱德华八世，承诺协助维持媒体报道封锁。',
    '10月16日，报业巨头比弗布鲁克勋爵拜访爱德华八世，表示愿意协助对国王与沃利斯·辛普森的恋情实行自愿性的媒体封锁。英国报界在此期间基本保持沉默，而美国与法国报刊已公开报道。\n\n媒体封锁是退位危机中的舆论安排，不等于所有报纸完全停止议论；具体约定、报社反应与解禁过程须据报刊与王室档案。本条只记拜访与承诺。',
    'oct36BrAbdication',
    '退位危机资料与1936年10月事件汇编记10月16日比弗布鲁克拜访爱德华八世、协助媒体封锁；具体约定与报刊反应未逐条核对。',
    ['oct36BrDec'], []),
  recordOct('simpson-divorce', 27, '社会', '沃利斯·辛普森离婚案获暂准判决', '英国 · 伦敦',
    '沃利斯·辛普森与欧内斯特·辛普森的离婚案获暂准判决。',
    '10月27日，沃利斯·辛普森与丈夫欧内斯特·辛普森的离婚案在法院获暂准判决（decree nisi）。案件无人抗辩，但按英国法律须经过一定期限后才能转为最终判决。\n\n离婚判决是退位危机的法律前提之一，不等于辛普森当天恢复自由身，也不等于爱德华八世已决定退位；最终判决与退位程序在1937年完成。具体庭审、判决书与后续程序须据法院档案。本条只记暂准判决。',
    'oct36BrAbdication',
    '退位危机资料与1936年10月事件汇编记10月27日辛普森离婚案获暂准判决；庭审记录与判决书未逐条核对。',
    ['oct36BrDec'], []),
]

// ===== 11 月（原 britainNovember1936.ts） =====
// November 1936 in Britain: the BBC television service, Churchill's rearmament
// speech, the abdication crisis reaching Baldwin, and the Crystal Palace fire.
const britainNovember1936Sources = {
  nov36BrDec: { name: 'Wikipedia · November 1936', url: 'https://en.wikipedia.org/wiki/November_1936' },
  nov36BrTv: { name: 'Wikipedia · BBC Television Service', url: 'https://en.wikipedia.org/wiki/BBC_Television_Service' },
  nov36BrCrystal: { name: 'Wikipedia · Crystal Palace', url: 'https://en.wikipedia.org/wiki/Crystal_Palace' },
  nov36BrAbdication: { name: 'Wikipedia · Abdication of Edward VIII', url: 'https://en.wikipedia.org/wiki/Abdication_of_Edward_VIII' },
}

type SourceIdNov = keyof typeof britainNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov36-br-${id}`, year: 1936, month: 11, country: 'britain', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainNovember1936Events: HistoryEvent[] = [
  recordNov('bbc-tv-launch', 2, '文化', 'BBC电视服务开播', '英国 · 伦敦',
    'BBC在伦敦亚历山大宫开始播出世界上第一个定期高清晰度电视服务。',
    '11月2日，英国广播公司（BBC）在伦敦北部的亚历山大宫开始播出电视节目，这是世界上第一个定期的高清晰度电视服务。初期每天播出有限时段，覆盖伦敦地区。\n\n开播是广播与大众文化的重要节点，不等于电视当天进入普通家庭；电视机数量、节目内容与覆盖范围须据BBC档案。本条只记开播。',
    'nov36BrTv',
    'BBC电视服务条目与1936年11月事件汇编记11月2日亚历山大宫电视服务开播；节目表、覆盖范围与收视设备未逐条核对。',
    ['nov36BrDec'], []),
  recordNov('churchill-rearmament', 12, '政治', '丘吉尔在议会批评政府对德重整军备反应迟缓', '英国 · 伦敦',
    '丘吉尔在下议院警告德国重整军备的危险，批评政府拖延。',
    '11月12日，温斯顿·丘吉尔在英国下议院发表演说，批评鲍德温政府对德国重整军备这一“不受欢迎的事实”反应迟缓，警告英国正进入“后果的时期”。演说延续了他在1930年代对空军与防务不足的持续警告。\n\n演说是对政府防务政策的议会批评，不等于英国当天改变军备政策；具体军费、内阁讨论与后续重整军备计划须据议会档案。本条只记演说。',
    'nov36BrDec',
    '1936年11月事件汇编记11月12日丘吉尔在下议院批评政府对德重整军备反应迟缓；演说全文与议会辩论未逐条核对。',
    ['nov36BrDec'], ['churchill', 'baldwin']),
  recordNov('edward-baldwin', 16, '政治', '爱德华八世向鲍德温表示要与辛普森结婚', '英国 · 伦敦',
    '爱德华八世召见首相鲍德温，表示希望与沃利斯·辛普森结婚。',
    '11月16日，英国国王爱德华八世召见首相斯坦利·鲍德温，表示自己希望与沃利斯·辛普森结婚。鲍德温答复说，英国公众不会接受辛普森作为王后。退位危机由此进入政府层面的直接交涉。\n\n这次会面是退位危机的关键节点，不等于国王当天决定退位；此后的宪法磋商、报界解禁与退位程序在12月完成。具体谈话记录与内阁讨论须据王室与内阁档案。本条只记会面与表态。',
    'nov36BrAbdication',
    '退位危机资料与1936年11月事件汇编记11月16日爱德华八世召见鲍德温、表示要与辛普森结婚；谈话记录与内阁档案未逐条核对。',
    ['nov36BrDec'], ['baldwin']),
  recordNov('crystal-palace-fire', 30, '社会', '伦敦水晶宫发生大火', '英国 · 伦敦',
    '伦敦南部的“水晶宫”发生大火，主体建筑严重损毁。',
    '11月30日晚，伦敦南部锡德纳姆的“水晶宫”发生大火。这座1851年万国工业博览会建造的玻璃与铁结构建筑火势迅速蔓延，主体建筑严重损毁，仅两座水塔幸存。火灾成为伦敦城市记忆中的重大事件。\n\n水晶宫自1936年起已由私人企业经营，火灾原因与损失须据消防与保险档案；本条只记火灾与建筑损毁。',
    'nov36BrCrystal',
    '水晶宫条目与1936年11月事件汇编记11月30日大火、主体建筑损毁；火灾原因、损失与后续处置未逐条核对。',
    ['nov36BrDec'], []),
]

// ===== 12 月（原 britainDecember1936.ts） =====
// December 1936 in Britain: the abdication of Edward VIII and the accession of
// George VI.
const britainDecember1936Sources = {
  dec36BrDec: { name: 'Wikipedia · December 1936', url: 'https://en.wikipedia.org/wiki/December_1936' },
  dec36BrAbdication: { name: 'Wikipedia · Abdication of Edward VIII', url: 'https://en.wikipedia.org/wiki/Abdication_of_Edward_VIII' },
}

type SourceIdDec = keyof typeof britainDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec36-br-${id}`, year: 1936, month: 12, country: 'britain', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainDecember1936Events: HistoryEvent[] = [
  recordDec('abdication-instrument', 10, '政治', '爱德华八世签署退位书', '英国 · 伦敦',
    '爱德华八世签署退位文件，宣布放弃王位。',
    '12月10日，英国国王爱德华八世签署《退位文书》，宣布为自己和后代放弃王位。退位文书当天在下议院宣读，英国政府随后推动立法程序。\n\n签署退位书是退位危机的决定性节点，不等于王位继承当天完成；《退位法案》在12月11日凌晨获御准，乔治六世继位。具体文书、见证人与法律程序须据王室与议会档案。本条只记签署。',
    'dec36BrAbdication',
    '退位危机资料与1936年12月事件汇编记12月10日签署退位文书、下议院宣读；文书原文与程序记录未逐条核对。',
    ['dec36BrDec'], []),
  recordDec('abdication-act', 11, '政治', '英国《退位法案》生效，乔治六世继位', '英国 · 伦敦',
    '英国议会通过《退位法案》，爱德华八世统治结束，乔治六世继位。',
    '12月11日凌晨1时52分，英国《退位法案》获得御准，爱德华八世的统治正式结束，其弟约克公爵阿尔伯特继位为乔治六世。英国及自治领随后完成相关法律程序。\n\n法案生效是英国宪政与王位继承的节点，不等于加冕典礼当天举行；乔治六世的加冕在1937年5月12日。具体法案文本、自治领立法与继位仪式须据档案。本条只记法案生效。',
    'dec36BrDec',
    '1936年12月事件汇编记12月11日凌晨退位法案获御准、乔治六世继位；法案文本与自治领立法未逐条核对。',
    ['dec36BrAbdication'], ['george']),
  recordDec('abdication-speech', 11, '文化', '爱德华八世发表退位广播讲话', '英国 · 伦敦',
    '爱德华八世通过广播向全世界发表退位讲话，解释退位原因。',
    '12月11日，爱德华八世通过BBC广播发表退位讲话，向全世界听众解释自己无法在没有“我所爱的女人”帮助与支持下承担国王职责。讲话成为20世纪最著名的王室广播之一。\n\n讲话是退位危机的公众沟通节点，不等于所有听众接受其理由；英国社会、教会与自治领对退位的反应复杂。具体广播文本、收听规模与后续反应须据BBC与王室档案。本条只记讲话。',
    'dec36BrDec',
    '1936年12月事件汇编与退位资料记12月11日爱德华退位广播讲话；广播录音与文本未逐条核对。',
    ['dec36BrAbdication'], []),
  recordDec('edward-leaves', 12, '社会', '爱德华离开英国，乔治六世宣布封其为温莎公爵', '英国 · 伦敦',
    '退位后的爱德华离开英国前往奥地利，乔治六世宣布将封他为温莎公爵。',
    '12月12日，退位后的爱德华离开英国前往奥地利。同日，乔治六世宣布将封哥哥为“温莎公爵”；正式封号在1937年3月8日创建。\n\n爱德华离开是退位危机后的个人安排，不等于他与英国王室关系当天完全断绝；他此后以温莎公爵身份生活在国外，1937年与沃利斯结婚。具体行程、封号与王室安排须据档案。本条只记离开与封号宣布。',
    'dec36BrDec',
    '1936年12月事件汇编记12月12日爱德华离英、乔治六世宣布温莎公爵封号；行程与封号文件未逐条核对。',
    ['dec36BrAbdication'], ['george']),
  recordDec('public-order-act', 18, '政治', '英国《公共秩序法》获御准', '英国 · 伦敦',
    '英国《公共秩序法》获御准，限制政治制服与煽动性集会。',
    '12月18日，英国《公共秩序法》（Public Order Act 1936）获得御准。该法禁止在公共集会中穿着政治制服、限制政治游行与煽动性言论，主要针对法西斯组织与政治暴力。\n\n法案是英国应对1930年代政治极端主义的措施，不等于政治冲突当天停止；具体条款、执行与对公民自由的影响须据英国议会档案。本条只记御准。',
    'dec36BrDec',
    '1936年12月事件汇编记12月18日《公共秩序法》获御准；法案条文与议会辩论未逐条核对。',
    [], []),
]

export const ukSources1936: Record<string, { name: string; url: string }> = {
  ...britainSeptember1936Sources,
  ...britainOctober1936Sources,
  ...britainNovember1936Sources,
  ...britainDecember1936Sources,
}

export const ukEvents1936: HistoryEvent[] = [
  ...britainSeptember1936Events,
  ...britainOctober1936Events,
  ...britainNovember1936Events,
  ...britainDecember1936Events,
]
