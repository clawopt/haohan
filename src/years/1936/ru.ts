import type { Category, HistoryEvent } from '../../data'

// 1936 年苏联：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 ussrSeptember1936.ts） =====
// September 1936 in the USSR: Orlov arrives in Spain to oversee the gold
// transfer, and Yezhov replaces Yagoda at the NKVD.
const ussrSeptember1936Sources = {
  septSuDec: { name: 'Wikipedia · September 1936', url: 'https://en.wikipedia.org/wiki/September_1936' },
  septSuGold: { name: 'Wikipedia · Moscow gold', url: 'https://en.wikipedia.org/wiki/Moscow_gold' },
  septSuYezhov: { name: 'Wikipedia · Nikolai Yezhov', url: 'https://en.wikipedia.org/wiki/Nikolai_Yezhov' },
}

type SourceIdSep = keyof typeof ussrSeptember1936Sources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep36-su-${id}`, year: 1936, month: 9, country: 'ussr', day,
    date: `1936年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrSeptember1936Events: HistoryEvent[] = [
  recordSep('orlov-spain', 9, '经济', '苏联内务部官员奥尔洛夫抵达西班牙', '西班牙 · 马德里',
    '苏联内务部官员奥尔洛夫抵达西班牙，监督西班牙国库资金向莫斯科的转运。',
    '9月9日，苏联内务部官员亚历山大·奥尔洛夫抵达西班牙，负责监督西班牙共和国国库资金向莫斯科的转运。此后西班牙黄金被运往苏联，用于支付苏联的武器与援助，史称“莫斯科黄金”。\n\n黄金转运是苏联介入西班牙内战的重要财政环节，具体数量、运输与用途在不同研究中存在差异；本条只记奥尔洛夫抵达与监督职责。',
    'septSuGold',
    '“莫斯科黄金”资料与1936年9月事件汇编记9月9日奥尔洛夫抵达西班牙、监督国库资金转运；黄金数量与运输细节未逐条核对。',
    ['septSuDec'], ['stalin']),
  recordSep('yezhov-nkvd', 26, '政治', '叶若夫出任苏联内务人民委员部首长', '苏联 · 莫斯科',
    '斯大林任命尼古拉·叶若夫接替亚戈达，领导内务人民委员部。',
    '9月26日，斯大林任命尼古拉·叶若夫为内务人民委员部（NKVD）首长，接替亨里希·亚戈达。叶若夫上任后，大清洗进一步扩大，1936年至1938年的政治镇压达到高峰。\n\n任命是苏联政治镇压体系的关键节点，不等于大清洗当天开始；此前的审判与镇压已经进行，叶若夫时期规模显著扩大。具体任命文件、机构调整与受害者统计须据苏联档案与研究。本条只记任命。',
    'septSuYezhov',
    '叶若夫条目与1936年9月事件汇编记9月26日斯大林任命叶若夫为NKVD首长、接替亚戈达；任命文件与受害者统计未逐条核对。',
    ['septSuDec'], ['stalin']),
]

// ===== 10 月（原 ussrOctober1936.ts） =====
// October 1936 in the USSR: the State Symphony's first public performance, a
// diplomatic ultimatum over Spain, and T-26 tanks arriving in Cartagena.
const ussrOctober1936Sources = {
  oct36SuDec: { name: 'Wikipedia · October 1936', url: 'https://en.wikipedia.org/wiki/October_1936' },
  oct36SuSymphony: { name: 'Wikipedia · State Academic Symphony Orchestra of Russia', url: 'https://en.wikipedia.org/wiki/State_Academic_Symphony_Orchestra_of_Russia' },
  oct36SuT26: { name: 'Wikipedia · T-26', url: 'https://en.wikipedia.org/wiki/T-26' },
}

type SourceIdOct = keyof typeof ussrOctober1936Sources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct36-su-${id}`, year: 1936, month: 10, country: 'ussr', day,
    date: `1936年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrOctober1936Events: HistoryEvent[] = [
  recordOct('state-symphony-debut', 5, '文化', '苏联国家交响乐团首次公开演出', '苏联 · 莫斯科',
    '苏联国家交响乐团在莫斯科举行首次公开演出。',
    '10月5日，苏联国家交响乐团（今俄罗斯国家学术交响乐团）在莫斯科举行首次公开演出。乐团在此后成为苏联重要的交响乐演出团体。\n\n首演是苏联音乐生活与文化建设的事件，不等于乐团当天形成全国影响；具体曲目、指挥与演出场地须据乐团档案。本条只记首次公开演出。',
    'oct36SuSymphony',
    '1936年10月事件汇编与乐团资料记10月5日苏联国家交响乐团在莫斯科首次公开演出；曲目与演出记录未逐条核对。',
    ['oct36SuDec'], []),
  recordOct('spain-ultimatum', 7, '外交', '苏联就西班牙问题向葡意德发出警告', '苏联 · 莫斯科',
    '苏联警告葡萄牙、意大利和德国，若继续援助西班牙国民军，苏联将采取积极介入。',
    '10月7日，苏联政府就西班牙内战发出警告，要求葡萄牙、意大利和德国停止援助佛朗哥一方，并威胁否则将积极介入。苏联此前已向西班牙共和国提供武器与顾问，这一表态使围绕西班牙的国际对抗进一步公开化。\n\n警告是外交施压，不等于苏联当天决定全面参战；具体照会文本、各国回应与后续援助须据外交档案。本条只记警告。',
    'oct36SuDec',
    '1936年10月事件汇编记10月7日苏联向葡萄牙、意大利和德国发出警告、威胁积极介入西班牙；照会文本与各国回应未逐条核对。',
    [], ['stalin']),
  recordOct('t26-cartagena', 12, '军事', '苏联T-26坦克运抵西班牙卡塔赫纳', '西班牙 · 卡塔赫纳',
    '50辆苏联T-26坦克和一批BA-3装甲车运抵卡塔赫纳，援助西班牙共和国。',
    '10月12日，50辆苏联T-26坦克和一批BA-3装甲车运抵西班牙卡塔赫纳，交付西班牙共和国军队。T-26此后参加马德里周边作战，是苏联援助西班牙共和国的重要装备之一。\n\n装备运抵是苏联介入西班牙内战的重要节点，不等于当天形成战斗力；训练、编制与作战使用在随后数周展开。具体数量、运输船与作战记录须据军事档案。本条只记运抵。',
    'oct36SuT26',
    '《T-26》条目与1936年10月事件汇编记10月12日50辆T-26坦克及BA-3装甲车运抵卡塔赫纳；运输与作战细节未逐条核对。',
    ['oct36SuDec'], ['stalin']),
]

// ===== 11 月（原 ussrNovember1936.ts） =====
// November 1936 in the USSR: the Eighth Extraordinary Congress of Soviets
// opens to discuss the draft "Stalin Constitution".
const ussrNovember1936Sources = {
  nov36SuDec: { name: 'Wikipedia · November 1936', url: 'https://en.wikipedia.org/wiki/November_1936' },
  nov36SuCongress: { name: '俄罗斯总统图书馆 · 1936年“斯大林宪法”通过', url: 'https://www.prlib.ru/en/history/619782' },
}

type SourceIdNov = keyof typeof ussrNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov36-su-${id}`, year: 1936, month: 11, country: 'ussr', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrNovember1936Events: HistoryEvent[] = [
  recordNov('congress-opens', 25, '政治', '苏维埃第八次非常代表大会开幕', '苏联 · 莫斯科',
    '苏联苏维埃第八次非常代表大会在莫斯科开幕，讨论新宪法草案。',
    '11月25日下午，苏联苏维埃第八次非常代表大会在莫斯科开幕，议程为讨论新宪法草案，斯大林作关于宪法草案的报告。大会在12月5日通过新宪法，即1936年宪法。\n\n大会开幕是苏联宪法程序的重要节点，不等于宪法当天通过；宪法全文、讨论与表决在12月上旬完成。具体代表人数、报告内容与表决过程须据苏联档案；本条只记开幕。',
    'nov36SuCongress',
    '俄罗斯总统图书馆与1936年11月事件汇编记11月25日第八次非常苏维埃代表大会开幕、讨论宪法草案；会议记录与报告全文未逐条核对。',
    ['nov36SuDec'], ['stalin']),
]

// ===== 12 月（原 ussrDecember1936.ts） =====
// December 1936 in the USSR: the "Stalin Constitution" is adopted and a Soviet
// freighter is sunk off Spain.
const ussrDecember1936Sources = {
  dec36SuDec: { name: 'Wikipedia · December 1936', url: 'https://en.wikipedia.org/wiki/December_1936' },
  dec36SuConstitution: { name: '俄罗斯总统图书馆 · 1936年“斯大林宪法”通过', url: 'https://www.prlib.ru/en/history/619782' },
}

type SourceIdDec = keyof typeof ussrDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec36-su-${id}`, year: 1936, month: 12, country: 'ussr', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrDecember1936Events: HistoryEvent[] = [
  recordDec('stalin-constitution', 5, '政治', '苏联通过1936年宪法', '苏联 · 莫斯科',
    '苏联苏维埃第八次非常代表大会通过新宪法，即“斯大林宪法”。',
    '12月5日，苏联苏维埃第八次非常代表大会通过新宪法，即1936年宪法，又称“斯大林宪法”。宪法共13章146条，宣布苏联为工农社会主义国家，规定最高苏维埃为最高国家权力机关，并确立普遍、平等、直接、秘密选举的原则。\n\n宪法在文本上扩大了公民权利与选举制度，但在大清洗背景下，实际政治生活并未实现宪法所规定的民主权利。具体条款、讨论过程与实施情况须据苏联档案；本条只记通过。',
    'dec36SuConstitution',
    '俄罗斯总统图书馆与1936年12月事件汇编记12月5日第八次非常苏维埃代表大会通过新宪法；宪法全文与实施记录未逐条核对。',
    ['dec36SuDec'], ['stalin']),
  recordDec('komsomol-sunk', 14, '军事', '苏联货轮“共青团”号被击沉', '地中海 · 瓦伦西亚附近',
    '苏联货轮“共青团”号在离开瓦伦西亚时被西班牙国民军巡洋舰击沉。',
    '12月14日，苏联货轮“共青团”号在离开西班牙瓦伦西亚时被西班牙国民军巡洋舰“加那利”号击沉。事件是西班牙内战期间外国船只遭袭的一部分，加剧了苏联与佛朗哥方面及德意的紧张。\n\n击沉是军事行动节点，不等于苏联当天决定大规模军事介入；苏联对西班牙共和国的援助在此前已经进行。具体船只、伤亡与外交反应须据档案。本条只记击沉。',
    'dec36SuDec',
    '1936年12月事件汇编记12月14日“共青团”号被“加那利”号击沉；伤亡与外交记录未逐条核对。',
    ['dec36SuDec'], ['stalin']),
]

export const ruSources1936: Record<string, { name: string; url: string }> = {
  ...ussrSeptember1936Sources,
  ...ussrOctober1936Sources,
  ...ussrNovember1936Sources,
  ...ussrDecember1936Sources,
}

export const ruEvents1936: HistoryEvent[] = [
  ...ussrSeptember1936Events,
  ...ussrOctober1936Events,
  ...ussrNovember1936Events,
  ...ussrDecember1936Events,
]
