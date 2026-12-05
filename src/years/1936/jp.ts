import type { Category, HistoryEvent } from '../../data'

// 1936 年日本：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 japanSeptember1936.ts） =====
// September 1936 in Japan: warships sent over the Beihai incident, cabinet
// reform proposals, and the Imperial Reservists Association ordinance.
const japanSeptember1936Sources = {
  septJpDec: { name: 'Wikipedia · September 1936', url: 'https://en.wikipedia.org/wiki/September_1936' },
  septJpBeihai: { name: '广西地情网 · 1936年“北海事件”', url: 'http://www.gxdfz.org.cn/flbg/gxzhizui/ls/201612/t20161227_35217.html' },
  septJpJacar: { name: '日本国立公文书馆 · 年表：1936年9月', url: 'https://www.jacar.go.jp/english/exhibition/glossary_en/tochikiko-henten/table/history.html' },
}

type SourceIdSep = keyof typeof japanSeptember1936Sources
function recordSep(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep36-jp-${id}`, year: 1936, month: 9, country: 'japan', day,
    date: day ? `1936年9月${day}日` : '1936年9月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['japan'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const japanSeptember1936Events: HistoryEvent[] = [
  recordSep('beihai-dispatch', 10, '军事', '日本海军派舰南下北海', '中国 · 北海附近海域',
    '日本以北海事件为由，命驻上海、青岛的驱逐舰南下北海施压。',
    '9月10日，日本海军以北海事件为由，命令驻上海及青岛的多艘驱逐舰南下北海，向中国方面施压。日方要求登岸调查并追究责任，中国驻军与地方当局则展开交涉，局势一度紧张。\n\n派舰是日本借地方事件扩大对华军事压力的一环，不等于日本当天决定发动新的战争；具体舰艇、航迹与交涉经过须据日本海军档案。本条只记派舰。',
    'septJpBeihai',
    '广西地情网记9月10日日本海军命驻上海、青岛驱逐舰南下北海；舰艇名单与航迹未逐条核对。',
    { references: ['septJpDec'] }),
  recordSep('reform-proposal', undefined, '政治', '陆海两相提出行政与议会制度改革案', '日本 · 东京',
    '日本陆相、海相向广田首相提出行政机构与议会制度改革案。',
    '1936年9月，日本陆军大臣、海军大臣向广田弘毅首相提出行政机构与议会制度改革案。改革案涉及政府机构与议会的权限调整，反映军部在内阁决策中的影响进一步上升。\n\n本条依据日本国立公文书馆年表，采用月份级标注；改革案的具体条文、内阁审议与国会讨论须据日本公文档案。本条不把改革案与随后的战争决策直接等同。',
    'septJpJacar',
    '日本国立公文书馆年表记1936年9月陆海两相向广田首相提出行政机构与议会制度改革案；条文与审议记录未逐条核对，故按月份记录。',
  ),
  recordSep('reservists-ordinance', undefined, '军事', '《帝国在乡军人会令》公布', '日本 · 东京',
    '日本公布《帝国在乡军人会令》，在乡军人会成为军队的官方机构。',
    '1936年9月，日本公布《帝国在乡军人会令》，在乡军人会成为受陆军、海军大臣管辖的军队官方机构。该组织此前带有民间退伍军人团体性质，此后更直接地纳入军队动员与地方统制体系。\n\n本条依据日本国立公文书馆年表，采用月份级标注；法令条文、组织规模与地方活动须据日本公文档案。本条只记法令公布。',
    'septJpJacar',
    '日本国立公文书馆年表记1936年9月帝国在乡军人会令公布、该会成为军队官方机构；法令原文与执行记录未逐条核对，故按月份记录。',
  ),
]

// ===== 10 月（原 japanOctober1936.ts） =====
// October 1936 in Japan: a typhoon, the cabinet's electricity nationalization
// outline, and the Hokkaido army manoeuvres.
const japanOctober1936Sources = {
  oct36JpDec: { name: 'Wikipedia · October 1936', url: 'https://en.wikipedia.org/wiki/October_1936' },
  oct36JpPower: { name: '日本国立公文书馆 · 年表：1936年10月阁议决定电力国家管理要纲', url: 'https://www.jacar.go.jp/english/exhibition/glossary_en/tochikiko-henten/table/history.html' },
  oct36JpManeuvers: { name: '北海道文书馆 · 战前北海道关系电影与陆军特别大演习', url: 'https://www.pref.hokkaido.lg.jp/sm/mnj/d/guide/b/d/kizoufilm2.html' },
}

type SourceIdOct = keyof typeof japanOctober1936Sources
function recordOct(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct36-jp-${id}`, year: 1936, month: 10, country: 'japan', day,
    date: day ? `1936年10月${day}日` : '1936年10月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['japan'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const japanOctober1936Events: HistoryEvent[] = [
  recordOct('typhoon', 3, '社会', '台风袭击日本，约70人死亡', '日本',
    '台风袭击日本，造成约70人死亡。',
    '10月3日，台风袭击日本，造成约70人死亡。灾害发生在日本对外扩张与军备扩张加速的时期，地方救灾与基础设施损失构成当年社会史的一部分。\n\n具体受灾地区、死亡与失踪人数在不同资料中略有差异；本条只记台风与约70人死亡。',
    'oct36JpDec',
    '1936年10月事件汇编记10月3日台风袭击日本、约70人死亡；受灾地区与详细损失未逐条核对。',
  ),
  recordOct('power-control-outline', 20, '经济', '日本内阁决定《电力国家管理要纲》', '日本 · 东京',
    '广田内阁决定电力国家管理要纲，推动电力事业国有化。',
    '10月20日，日本广田内阁在阁议中决定《电力国家管理要纲》，推动电力事业的国家管理。该方针此后发展为1938年电力管理法公布与日本发送电株式会社成立。\n\n阁议决定是政策方针，不等于电力国有化当天完成；法案审议、企业整合与实施在1938年推进。具体条文、阁议记录与反对意见须据日本公文档案。本条只记阁议决定。',
    'oct36JpPower',
    '日本国立公文书馆年表记1936年10月20日阁议决定电力国家管理要纲；阁议记录与法案条文未逐条核对。',
  ),
  recordOct('hokkaido-maneuvers', undefined, '军事', '日本陆军在北海道举行特别大演习', '日本 · 北海道',
    '日本陆军在北海道举行大规模特别演习，天皇到场检阅。',
    '1936年秋，日本陆军在北海道举行特别大演习，裕仁天皇到场检阅。演习在石狩平原、千岁川一带进行，规模较大，被视为日本在全面侵华前展示陆军战力与动员能力的重要活动。\n\n本条依据北海道文书馆所藏当时影片与记录，采用月份级标注；演习的具体起止日、参演部队与科目须据日本军事档案。本条不把演习与后来的战争行动直接等同。',
    'oct36JpManeuvers',
    '北海道文书馆记1936年秋北海道陆军特别大演习与天皇行幸；具体日期、参演部队与演习科目未逐条核对，故按月份记录。',
  ),
]

// ===== 11 月（原 japanNovember1936.ts） =====
// November 1936 in Japan: the Miyagi earthquake, the Akita dike disaster, and
// the Anti-Comintern Pact with Germany.
const japanNovember1936Sources = {
  nov36JpDec: { name: 'Wikipedia · November 1936', url: 'https://en.wikipedia.org/wiki/November_1936' },
  nov36JpQuake: { name: 'Wikipedia · 1936 Miyagi earthquake', url: 'https://en.wikipedia.org/wiki/1936_Miyagi_earthquake' },
  nov36JpPact: { name: 'Wikipedia · Anti-Comintern Pact', url: 'https://en.wikipedia.org/wiki/Anti-Comintern_Pact' },
}

type SourceIdNov = keyof typeof japanNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov36-jp-${id}`, year: 1936, month: 11, country: 'japan', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const japanNovember1936Events: HistoryEvent[] = [
  recordNov('miyagi-earthquake', 3, '社会', '宫城县近海地震', '日本 · 宫城',
    '宫城县近海发生强烈地震，仙台等地受灾，28人死亡。',
    '11月3日，日本宫城县近海发生强烈地震，仙台等地观测到强烈震动并遭受破坏。地震造成28人死亡，是1930年代日本东北地区的一次严重灾害。\n\n地震发生在日本加速扩军与对外扩张的时期，灾害应对与地方重建构成当年社会史的一部分。具体震级、震源与各地受灾数字在不同资料中略有差异；本条只记地震与死亡人数。',
    'nov36JpQuake',
    '日本地震调查资料与1936年11月事件汇编记11月3日宫城县近海地震、28人死亡；震级与各地受灾细节未逐条核对。',
    ['nov36JpDec'], []),
  recordNov('akita-dike', 20, '社会', '秋田县堤坝决口', '日本 · 秋田',
    '秋田县北部因暴雨导致堤坝决口，362人死亡。',
    '11月20日，日本秋田县北部因连日暴雨导致堤坝决口，洪水冲毁村庄与农田，造成362人死亡。灾害暴露出当地防洪设施与应急能力的不足。\n\n决口是1936年日本国内最严重的自然灾害之一，与同月的宫城地震共同构成当年灾害史。具体降雨量、决口位置与救灾经过须据地方档案；本条只记决口与死亡人数。',
    'nov36JpDec',
    '1936年11月事件汇编记11月20日秋田县北部堤坝决口、362人死亡；地方档案与救灾记录未逐条核对。',
    [], []),
  recordNov('anti-comintern-pact', 25, '外交', '日本与德国签署《反共产国际协定》', '德国 · 柏林',
    '日本与纳粹德国在柏林签署《反共产国际协定》，以苏联为对象。',
    '11月25日，日本与纳粹德国在柏林签署《反共产国际协定》，公开部分以反对共产国际为名，另附秘密协定，实际针对苏联。意大利于1937年加入，三国轴心由此逐步形成。\n\n协定是日本与德国在退出国联后相互靠拢的重要节点，也加剧了苏联的安全忧虑与欧洲阵营分化。协定签字不等于立即形成军事同盟；具体条款、秘密附件与后续加入程序须据外交档案。本条只记签署。',
    'nov36JpPact',
    '《反共产国际协定》条目与1936年11月事件汇编记11月25日德日在柏林签署协定；秘密附件与谈判记录未逐条核对。',
    ['nov36JpDec'], ['hirohito']),
]

// ===== 12 月（原 japanDecember1936.ts） =====
// December 1936 in Japan: the military watches the Xi'an Incident and keeps to
// a non-intervention line while opposing a pro-communist settlement.
const japanDecember1936Sources = {
  dec36JpXian: { name: '人民网 · 日本对西安事变的“迅速反应”', url: 'http://dangshi.people.com.cn/n/2014/0605/c85037-25108728.html' },
}

type SourceIdDec = keyof typeof japanDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdDec,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `dec36-jp-${id}`, year: 1936, month: 12, country: 'japan', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记会议或表态的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanDecember1936Events: HistoryEvent[] = [
  recordDec('xian-policy', 14, '外交', '日本确定对西安事变“不干涉”方针', '日本 · 东京',
    '日本政要与军部连续开会，确定对西安事变采取“不干涉”方针，但反对以容共为妥协条件。',
    '西安事变爆发后，日本政要与军方连续召开会议研讨中国局势，确定“对西安事变采取不干涉方针。倘国府与张学良以容共为妥协条件，日本则断然抨击”。日本关东军随后公开要求南京政府“反共防共”。\n\n日本所谓“不干涉”并非真正中立，而是反对张杨联共抗日、希望南京继续内战。日本的态度是西安事变国际反应的一部分，不等于南京政府接受其要求；具体会议日期与文件须据日本档案。本条以12月14日作为方针确定的约略节点。',
    [], 'dec36JpXian', {
      topicIds: ['xian-incident'],
      evidenceNote: '人民网文章记日本政要军方连续开会、确定“不干涉”方针及对容共妥协的反对；具体会议日期与文件未逐条核对。',
    }),
]

export const jpSources1936: Record<string, { name: string; url: string }> = {
  ...japanSeptember1936Sources,
  ...japanOctober1936Sources,
  ...japanNovember1936Sources,
  ...japanDecember1936Sources,
}

export const jpEvents1936: HistoryEvent[] = [
  ...japanSeptember1936Events,
  ...japanOctober1936Events,
  ...japanNovember1936Events,
  ...japanDecember1936Events,
]
