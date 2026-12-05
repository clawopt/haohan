import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1915, 'china')

export const cnSources1915 = {
  cn21: { name: '中文维基百科 · 二十一条', url: 'https://zh.wikipedia.org/wiki/%E4%BA%8C%E5%8D%81%E4%B8%80%E6%9D%A1' },
  cnMonarchy: { name: '中文维基百科 · 筹安会', url: 'https://zh.wikipedia.org/wiki/%E7%AD%B9%E5%AE%89%E6%9C%83' },
  cnBoycott: { name: '中文维基百科 · 抵制日货运动', url: 'https://zh.wikipedia.org/wiki/%E6%8A%B5%E5%88%B6%E6%97%A5%E8%B4%A7' },
  cnHuguo: { name: '中文维基百科 · 护国战争', url: 'https://zh.wikipedia.org/wiki/%E6%8A%A4%E5%9B%BD%E6%88%98%E4%BA%89' },
}

export const cnEvents1915: HistoryEvent[] = [
  record('twenty-one-demands', 1, '外交', '日本向中国提出“二十一条”', '趁欧战正酣，日本图谋把在华优势以条约固化。',
    '1月18日，日本驻华公使日置益绕过正常外交渠道，直接向[[yuanshikai|袁世凯]]递交分五号的“二十一条”要求，内容涉及承认日本继承德国在山东权益、扩大南满与东蒙特权、合办汉冶萍、沿海岛屿不租让他国，以及第五号聘用日本顾问、合办警政军械等近乎灭亡中国的条款。北京政府被迫谈判并向外界透露内容，引发举国愤慨。',
    'cn21', secondaryNote, { day: 18, location: '北京', actors: ['yuanshikai'], featured: true }),
  record('minshi-treaties', 5, '外交', '“民四条约”签订，“五七国耻”定格', '最后通牒下接受大部分要求，第五号搁置。',
    '5月7日日本发出最后通牒，限48小时内答复，9日北京政府在军事压力下签约，除第五号“容日后协商”外，接受了山东、南满、东蒙、汉冶萍等条款，史称《中日民四条约》。5月9日被民间定为“国耻日”，袁世凯的威望与合法性受到沉重打击，条约也成为1919年巴黎和会与五四运动的直接历史根源。',
    'cn21', secondaryNote, { day: 9, location: '北京' }),
  record('chouanhui-monarchy', 8, '政治', '筹安会成立，帝制运动公开化', '袁世凯默许鼓吹君主立宪，复辟逆流登场。',
    '8月，杨度、孙毓筠等在袁世凯授意下成立“筹安会”，援引古德诺等外国顾问的“国情论”，公开鼓吹共和不适合中国、应改行君主立宪，随后组织各色“公民请愿团”制造拥戴民意。11月参政院改行代表投票，12月宣布推戴袁世凯为皇帝，定明年为“洪宪”元年，民初共和体制面临逆转。',
    'cnMonarchy', secondaryNote, { day: 23, location: '北京' }),
  record('anti-japan-boycott', 5, '社会', '抵制日货与爱国储金运动高涨', '民间以经济抗争回应“二十一条”。',
    '“二十一条”交涉期间，上海、汉口、广州等城市商会、学生与工人掀起抵制日货运动，提倡国货、焚烧日货、拒乘日船，并发起爱国储金以筹款救国。运动把民族危机转化为广泛的民众动员，城市商民与新式知识阶层的政治参与显著增强，为后来的护国运动和五四爱国运动积累了组织与情绪基础。',
    'cnBoycott', secondaryNote, { day: 9, location: '上海 · 汉口 · 广州' }),
  record('national-protection-war', 12, '战役', '护国战争在云南爆发', '蔡锷起兵讨袁，各省响应，帝制走向崩溃。',
    '12月25日，潜回云南的[[caie|蔡锷]]与唐继尧、李烈钧等通电宣布云南独立，组织护国军、发动护国战争，蔡锷任第一军总司令率部入川。护国军虽兵力有限，却以反对帝制、捍卫共和的号召赢得舆论与西南各省响应，贵州、广西等省相继独立，袁世凯的洪宪帝制在内外交困中迅速动摇。',
    'cnHuguo', secondaryNote, { day: 25, location: '云南 · 昆明', actors: ['caie', 'lilejun'], featured: true }),
]
