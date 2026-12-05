import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'austriahungary')

export const ahSources1911 = {
  ahAehrenthal: { name: '奥地利国家档案馆 · 埃伦塔尔去世与外交交接', url: 'https://www.oesta.gv.at/' },
  ahElection: { name: '英文维基百科 · 1911 Cisleithanian legislative election', url: 'https://en.wikipedia.org/wiki/1911_Cisleithanian_legislative_election' },
  ahBalkans: { name: '奥地利国家档案馆 · 意土战争与巴尔干政策', url: 'https://www.oesta.gv.at/' },
  ahCzech: { name: '维也纳市政府历史资料 · 波希米亚语言争端', url: 'https://www.wien.gv.at/' },
}

export const ahEvents1911: HistoryEvent[] = [
  record('aehrenthal-death', 2, '政治', '外交大臣埃伦塔尔病逝', '兼并危机的主导者退场。',
    '2月17日，主导1908年波斯尼亚兼并的外交大臣[[aehrenthal|埃伦塔尔]]因白血病在维也纳去世。皇帝[[franzjoseph|弗朗茨·约瑟夫一世]]随后调整外交班子，[[berchtold|贝尔希托德]]进入外交决策核心并于次年正式接任，对塞尔维亚与南斯拉夫问题的强硬路线并未因人事更替而改变。',
    'ahAehrenthal', secondaryNote, { day: 17, location: '维也纳', actors: ['aehrenthal', 'franzjoseph', 'berchtold'] }),
  record('reichsrat-election', 6, '政治', '奥地利半区帝国议会选举', '基督教社会党与社会民主党壮大。',
    '6月在内莱塔尼亚举行帝国议会选举，基督教社会党在维也纳与 Alpine 地区巩固第一大党地位，社会民主党借男性普选扩大工人议席，泛德意志民族派与捷克各党继续按民族阵营分化。议会因民族党团互相阻挠而难以稳定组阁，皇帝越来越依赖官僚内阁维持运转。',
    'ahElection', secondaryNote, { location: '奥匈帝国奥地利半区' }),
  record('balkan-diplomacy', 10, '外交', '意土战争牵动奥匈巴尔干布局', '维也纳警惕意大利与塞尔维亚的双向压力。',
    '意土战争爆发后，奥匈一方面担心意大利借胜利把影响伸到亚得里亚海东岸，另一方面担忧奥斯曼削弱后塞尔维亚、保加利亚等巴尔干小国联合发难。[[berchtold|贝尔希托德]]等外交高层10月起密集与德国、俄国磋商，试图维持现状，却无力阻止第一次巴尔干同盟的形成。',
    'ahBalkans', monthOnlyNote, { location: '维也纳' }),
  record('bohemian-language-dispute', 11, '社会', '波希米亚语言争端再度激化', '捷克与德意志社团的街头与议会对抗。',
    '11月布拉格与布尔诺的捷克、德意志学生围绕大学授课语言和行政用语再次冲突，波希米亚议会因双方互相瘫痪而无法通过地方预算。语言争端与民族选区的刚性对立叠加，使二元帝国最富裕的捷克地区长期治理失序，成为帝国末年结构性危机的缩影。',
    'ahCzech', monthOnlyNote, { location: '波希米亚 · 布拉格' }),
]
