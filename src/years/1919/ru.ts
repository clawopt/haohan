import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'russia')

export const ruSources1919 = {
  ruComintern: { name: '英文维基百科 · Communist International', url: 'https://en.wikipedia.org/wiki/Communist_International' },
  ruCivilwar: { name: '英文维基百科 · Russian Civil War', url: 'https://en.wikipedia.org/wiki/Russian_Civil_War' },
  ruFamine: { name: '英文维基百科 · War communism', url: 'https://en.wikipedia.org/wiki/War_communism' },
}

export const ruEvents1919: HistoryEvent[] = [
  record('comintern-founded', 3, '政治', '第三国际（共产国际）在莫斯科成立', '世界革命战略有了统一的组织中枢。',
    '3月2日至6日，来自欧洲、美洲和亚洲数十个国家的共产党与左翼代表在莫斯科举行第一次代表大会，在[[lenin|列宁]]主持下成立第三国际（共产国际），通过告全世界无产者宣言和组织章程，号召各国建立共产党、以无产阶级专政和世界革命为目标，排斥改良主义的第二国际。共产国际此后以严格的“二十一条”入会条件指导各国支部，1921年直接推动了中国共产党的建立，也成为20世纪国际共运的指挥中心。',
    'ruComintern', secondaryNote, { day: 2, location: '莫斯科', actors: ['lenin'] }),
  record('eastern-front-kolchak', 3, '战役', '高尔察克春季攻势与红军东线反攻', '白军最大规模的联合进攻被逐次粉碎。',
    '3月，得到协约国军火支持的高尔察克白军在西伯利亚东线发动春季总攻，一度逼近伏尔加河，配合南线邓尼金、北线尤登尼奇和波罗的海方向形成多路围攻，苏维埃政权再度陷入危急。红军以东线为重点集中兵力，4月转入反攻、6月收复乌法，夏秋把高尔察克主力击溃并向东追击，[[trotsky|托洛茨基]]的铁甲列车督战和政委制度在决战中发挥了关键作用，内战主动权开始转入红军之手。',
    'ruCivilwar', monthOnlyNote, { location: '伏尔加河 · 乌拉尔 · 西伯利亚', actors: ['trotsky'] }),
  record('autumn-white-offensives-repelled', 10, '战役', '邓尼金、尤登尼奇秋季攻势被击退', '红军在南北两线同时打赢保卫战。',
    '10月，邓尼金白卫军在南线占领奥廖尔、距莫斯科仅数百公里，尤登尼奇部则进抵彼得格勒城郊，两大城市同时告急。列宁发出“大家去同邓尼金斗争”的号召，红军以图哈切夫斯基、布琼尼骑兵集团军等新锐力量南线反击，10月下旬收复奥廖尔并分割邓尼金主力，彼得格勒方向也击退尤登尼奇。至年底白军有生力量遭到毁灭性打击，协约国封锁和干涉未能扼杀苏维埃政权，内战结局基本明朗。',
    'ruCivilwar', monthOnlyNote, { location: '奥廖尔 · 彼得格勒 · 顿河' }),
  record('war-communism-hardship', 7, '经济', '战时共产主义深化，城乡饥荒蔓延', '余粮征集和货币崩溃把农村推向对抗。',
    '1919年在内战最激烈阶段，余粮收集制扩大到几乎全部农产品，征粮队下乡强制征收，自由贸易被取缔、配给制和实物工资普及，卢布大幅贬值、经济生活近乎实物化。工业产出跌至战前的一两成，粮食播种面积持续缩减，城市工人因饥荒大批回流农村，坦波夫等地农民暴动开始酝酿。政策虽保障了红军供应，却使工农联盟濒临破裂，为1921年转向新经济政策积累了直接压力。',
    'ruFamine', monthOnlyNote, { location: '苏俄农村与伏尔加流域' }),
]
