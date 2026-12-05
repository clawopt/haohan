import type { Category, HistoryEvent } from '../../data'

// 1936 年朝鲜：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 koreaSeptember1936.ts） =====
// September 1936 in colonial Korea: relief continues after the summer floods
// that struck most of the peninsula in July and August.
const koreaSeptember1936Sources = {
  septKoFlood: { name: '韩国国家记录院 · 1936年水害义捐金关系文书', url: 'https://www.archives.go.kr/theme/next/government/viewGovernmentArchives.do?id=0001564901' },
}

type SourceIdSep = keyof typeof koreaSeptember1936Sources
function recordSep(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep36-korea-${id}`, year: 1936, month: 9, country: 'korea', day,
    date: day ? `1936年9月${day}日` : '1936年9月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaSeptember1936Events: HistoryEvent[] = [
  recordSep('flood-relief', undefined, '社会', '朝鲜水灾赈济持续', '朝鲜',
    '1936年夏朝鲜大部分地区遭暴雨与台风袭击，9月水灾赈济与义捐仍在继续。',
    '1936年7、8月，朝鲜除平安南道、咸镜南道外的大部分地区连遭暴雨与台风，洪水冲毁农田、房屋与道路，造成严重人员伤亡和财产损失。9月，灾区赈济、义捐募集与善后工作仍在继续，朝鲜总督府与地方团体组织救灾。\n\n本条依据韩国国家记录院所藏1936年水害义捐金关系文书，采用月份级标注；具体灾害统计、赈济金额与地方差异须据总督府与地方档案。',
    'septKoFlood',
    '韩国国家记录院藏1936年水害义捐金文书与江原道地方史料记1936年7—8月洪水、9月赈济持续；具体死亡与损失数字未逐条核对，故按月份记录。',
  ),
]

// ===== 10 月（原 koreaOctober1936.ts） =====
// October 1936 in colonial Korea: the Dong-A Ilbo remains suspended after the
// flag-erasure incident, and the press is under tight control.
const koreaOctober1936Sources = {
  oct36KoDonga: { name: '东亚日报 · 东亚遗产 30000：日章旗抹消事件与无限期停刊', url: 'https://www.donga.com/donga30000' },
  oct36KoMerit: { name: '韩国国家报勋处 · 独立有功者史料馆：日帝的言论弹压', url: 'https://e-gonghun.mpva.go.kr/user/IndepCrusaderDetail.do?goTocode=20003&indepMeritSeq=1408' },
}

type SourceIdOct = keyof typeof koreaOctober1936Sources
function recordOct(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct36-korea-${id}`, year: 1936, month: 10, country: 'korea', day,
    date: day ? `1936年10月${day}日` : '1936年10月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaOctober1936Events: HistoryEvent[] = [
  recordOct('donga-suspension', undefined, '政治', '《东亚日报》停刊处分持续', '朝鲜 · 京城',
    '因日章旗抹消事件，朝鲜总督府对《东亚日报》的无限期停刊处分在10月仍在执行。',
    '1936年8月25日，《东亚日报》在报道柏林奥运会马拉松冠军孙基祯时抹去其制服上的日章旗，朝鲜总督府随即禁止销售与发行，并于8月29日起实施无限期停刊。1936年10月，停刊处分仍在执行，报社主要人员相继被迫去职。停刊持续至1937年5月底至6月初才解除。\n\n本条记录的是10月仍持续的停刊状态，不是10月新发生的处分；具体禁令、复刊条件与人事变动须据总督府文书与报社史。',
    'oct36KoDonga',
    '东亚日报社史与韩国国家报勋处资料记1936年8月29日起无限期停刊、持续至1937年5—6月；10月仍处停刊状态，具体日期未逐条核对，故按月份记录。',
    { references: ['oct36KoMerit'] },
  ),
]

// ===== 11 月（原 koreaNovember1936.ts） =====
// November 1936 in colonial Korea: the Governor-General keeps pressing schools
// on shrine worship and "imperial subject" education.
const researchNov = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaNovember1936Sources = {
  nov36KoSungsil: researchNov,
}

type SourceIdNov = keyof typeof koreaNovember1936Sources
function recordNov(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `nov36-korea-${id}`, year: 1936, month: 11, country: 'korea', day,
    date: day ? `1936年11月${day}日` : '1936年11月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaNovember1936Events: HistoryEvent[] = [
  recordNov('school-shrine-pressure', undefined, '政治', '朝鲜总督府加紧对学校的参拜与同化要求', '朝鲜 · 平壤',
    '朝鲜殖民当局在1936年11月继续要求学校参与神社参拜，平壤三崇等校的抵制压力加重。',
    '1936年11月，朝鲜总督府在“皇国臣民”教育方针下继续要求各级学校参与神社参拜与天皇崇拜，并对拒绝或拖延的基督教学校施加压力。平壤三崇学校等校的抵制与殖民当局的冲突在年底进一步加深。\n\n本期记录依据的是1930年代神社参拜强制的研究梳理，11月为政策延续与压力加深的月份，不等于某项具体法令在本月颁布。具体文件、执行范围与各校应对须据《朝鲜总督府官报》与校史档案；本条只记月份与政策方向。',
    'nov36KoSungsil',
    '崇实大学金胜泰研究梳理1930年代神社参拜强制与三崇废校危机；1936年11月的具体文件未逐条核对，故按月份记录。',
  ),
]

// ===== 12 月（原 koreaDecember1936.ts） =====
// December 1936 in colonial Korea: the Governor-General continues assimilation
// and wartime preparation policies.
const researchDec = {
  name: '崇实大学 · 平壤三崇的神社参拜拒绝斗争与废校',
  url: 'https://human.ssu.ac.kr/wp-content/uploads/sites/78/2020/08/42%EC%A7%912012_10_%EA%B9%80%EC%8A%B9%ED%83%9C_%ED%8F%89%EC%96%91-%E4%B8%89%E5%B4%87%EC%9D%98-%EC%8B%A0%EC%82%AC%EC%B0%B8%EB%B0%B0-%EA%B1%B0%EB%B6%80%ED%88%AC%EC%9F%81%EA%B3%BC-%ED%8F%90%EA%B5%90.pdf',
}

const koreaDecember1936Sources = {
  dec36KoSungsil: researchDec,
}

type SourceIdDec = keyof typeof koreaDecember1936Sources
function recordDec(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `dec36-korea-${id}`, year: 1936, month: 12, country: 'korea', day,
    date: day ? `1936年12月${day}日` : '1936年12月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: ['korea'], source, topicIds: [], evidenceNote,
    ...extra,
  }
}

const koreaDecember1936Events: HistoryEvent[] = [
  recordDec('assimilation-pressure', undefined, '政治', '朝鲜总督府继续推行同化与神社参拜政策', '朝鲜 · 京城',
    '朝鲜殖民当局在1936年底继续推行“皇国臣民”教育与神社参拜，压制基督教学校。',
    '1936年12月，朝鲜总督府继续推行“皇国臣民”教育与神社参拜政策，要求学校参与神社参拜和天皇崇拜，压制基督教学校的抵制。平壤三崇等校与殖民当局的冲突在此后一年持续升级。\n\n这些措施是1930年代后期殖民同化政策的一部分，12月是政策延续期，不等于某项具体法令当天颁布。具体文件、执行范围与地方差异须据《朝鲜总督府官报》与总督府档案；本条只记月份与政策方向。',
    'dec36KoSungsil',
    '崇实大学金胜泰研究梳理1930年代神社参拜强制与三崇废校危机；1936年12月的具体文件未逐条核对。',
  ),
]

export const krSources1936: Record<string, { name: string; url: string }> = {
  ...koreaSeptember1936Sources,
  ...koreaOctober1936Sources,
  ...koreaNovember1936Sources,
  ...koreaDecember1936Sources,
}

export const krEvents1936: HistoryEvent[] = [
  ...koreaSeptember1936Events,
  ...koreaOctober1936Events,
  ...koreaNovember1936Events,
  ...koreaDecember1936Events,
]
