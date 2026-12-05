import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('japan')

export const jpSources1910 = {
  jpDiet: { name: '日文维基百科 · 第26回帝国议会', url: 'https://ja.wikipedia.org/wiki/%E7%AC%AC26%E5%9B%9E%E5%B8%9D%E5%9B%BD%E8%AD%B0%E4%BC%9A' },
  jpShirakaba: { name: '日文维基百科 · 文艺杂志《白桦》', url: 'https://ja.wikipedia.org/wiki/%E7%99%BD%E6%A8%BA_(%E9%9B%91%E8%AA%8C)' },
  jpExpo: { name: '英文维基百科 · Japan–British Exhibition', url: 'https://en.wikipedia.org/wiki/Japan%E2%80%93British_Exhibition' },
  jpTaigyaku: { name: '日文维基百科 · 幸德事件（大逆事件）', url: 'https://ja.wikipedia.org/wiki/%E5%B9%B8%E5%BE%B3%E4%BA%8B%E4%BB%B6' },
  jpRussia: { name: '英文维基百科 · Russo-Japanese Convention', url: 'https://en.wikipedia.org/wiki/Russo-Japanese_Convention' },
  jpAnnex: { name: '日文维基百科 · 韩国并合', url: 'https://ja.wikipedia.org/wiki/%E9%9F%93%E5%9B%BD%E4%B8%A6%E5%90%88' },
  jpGov: { name: '日文维基百科 · 朝鲜总督府', url: 'https://ja.wikipedia.org/wiki/%E6%9C%9D%E9%AE%AE%E7%B7%8F%E7%9D%A3%E5%BA%9C' },
}

export const jpEvents1910: HistoryEvent[] = [
  record('diet-session', 1, '政治', '第26回帝国议会审议桂内阁预算', '增税与铁路扩建成为朝野攻防焦点。',
    '第26回帝国议会于1909年12月开幕，会期延入1910年1月。[[katsura|桂太郎]]内阁提出增征营业税、酒税以充实海军与铁道国有化资金，宪政本党等在野势力在众议院激烈抵抗，预算案经修改后通过，议会政治中的“财阀—藩阀”张力继续积累。',
    'jpDiet', monthOnlyNote, { location: '东京 · 帝国议会' }),
  record('shirakaba-founded', 4, '文化', '文艺杂志《白桦》创刊', '白桦派人道主义文学登场。',
    '武者小路实笃、志贺直哉、有岛武郎等学习院出身的青年作家创办《白桦》，倡导人道主义、个人主义与欧洲近代艺术，与自然主义文学分庭抗礼。杂志持续至1923年关东大地震后停刊，成为大正教养主义的核心阵地。',
    'jpShirakaba', monthOnlyNote, { location: '东京' }),
  record('anglo-japan-expo', 5, '外交', '伦敦日英博览会开幕', '日本以国家形象工程展示帝国实力。',
    '日英同盟缔结十周年之际，日英博览会在伦敦白城开幕，展期至10月底。日本馆陈列美术、工艺与殖民地产物，并安排日式庭院与艺伎表演，吸引逾800万参观者。展览既是文化外交，也向英国公众展示日本作为同盟国与殖民帝国的形象。',
    'jpExpo', secondaryNote, { day: 14, location: '英国 · 伦敦白城' }),
  record('taigyaku-arrests', 6, '社会', '“大逆事件”人员遭全国检举', '幸德秋水等社会主义者被一网打尽。',
    '警方以宫城县工厂爆炸物案为线索扩大侦办，6月1日[[kotoku|幸德秋水]]在汤河原被捕，随后全国数百名社会主义者、无政府主义者遭搜查传讯，最终26人被起诉“大逆罪”。检举规模远超实际案情，被后世视为政府借机镇压社会主义运动的政治案件。',
    'jpTaigyaku', '检举始于6月1日，持续整月；逮捕人数各资料口径不一，只记主要节点，不并列未核实数字。', {
      day: 1, location: '日本 · 汤河原等地', actors: ['kotoku'],
    }),
  record('russo-japan-convention', 7, '外交', '第二次日俄协约签署', '两国秘密划分满洲势力范围。',
    '日本驻俄大使本野一郎与俄国外交大臣伊兹沃尔斯基在彼得堡签署第二次日俄协约，公开条款重申维护东亚现状与清国独立，秘密条款则进一步划分南北满洲的利益范围，并互相承认各自在蒙古的特殊利益。协约巩固了日本在南满的扩张地位。',
    'jpRussia', secondaryNote, { day: 4, location: '俄国 · 彼得堡', actors: ['katsura'] }),
  record('annex-treaty', 8, '外交', '《日韩合并条约》签署', '大韩帝国主权被强行让渡。',
    '韩国统监寺内正毅与韩国总理大臣李完用在汉城签署《日韩合并条约》，规定韩国皇帝将一切统治权让与日本天皇。条约在统监府军警监控与李完用内阁运作下完成，缺乏韩国民意基础，[[sunjong|纯宗]]随后被迫认可。',
    'jpAnnex', secondaryNote, { day: 22, location: '朝鲜 · 汉城', actors: ['terauchi', 'sunjong'] }),
  record('government-general', 8, '政治', '韩国并合施行，朝鲜总督府成立', '寺内正毅就任初代朝鲜总督。',
    '8月29日条约公布施行，大韩帝国终结。统监府改组为朝鲜总督府，[[terauchi|寺内正毅]]以陆军大将身份就任初代总督，直属天皇，统率驻朝军警并握有命令立法权。总督府随即推行宪兵警察制度与武断统治，言论、集会与结社受到严格限制。',
    'jpGov', secondaryNote, { day: 29, location: '朝鲜 · 汉城', actors: ['terauchi'] }),
  record('taigyaku-indictment', 11, '社会', '大逆事件预审终结并提起公诉', '26人以“大逆罪”被交付审判。',
    '东京地方裁判所预审在11月终结，检察方以针对天皇的暗杀计划为由起诉26人，其中多数人与实际密谋并无直接关联。起诉书把社会主义思想本身当作犯罪背景，审判尚未开庭已被舆论质疑为株连。',
    'jpTaigyaku', monthOnlyNote, { location: '东京' }),
  record('taigyaku-trial', 12, '社会', '大审院对大逆事件秘密开庭', '闭门审理仅数日即进入宣判程序。',
    '大审院12月10日开庭，全程禁止旁听与辩护准备，审理在数日内草草结束，26名被告中24人被判死刑（后12人减为无期徒刑）。判决与处决在次年1月执行，[[kotoku|幸德秋水]]等12人于1911年1月24日被处绞刑，日本社会主义运动由此进入“严冬时代”。',
    'jpTaigyaku', secondaryNote, { day: 10, location: '东京 · 大审院', actors: ['kotoku'] }),
]
