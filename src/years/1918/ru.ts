import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1918, 'russia')

export const ruSources1918 = {
  ruBrest: { name: '英文维基百科 · Treaty of Brest-Litovsk', url: 'https://en.wikipedia.org/wiki/Treaty_of_Brest-Litovsk' },
  ruCommunism: { name: '英文维基百科 · War communism', url: 'https://en.wikipedia.org/wiki/War_communism' },
  ruRomanov: { name: '英文维基百科 · Execution of the Romanov family', url: 'https://en.wikipedia.org/wiki/Execution_of_the_Romanov_family' },
  ruCivilwar: { name: '英文维基百科 · Russian Civil War', url: 'https://en.wikipedia.org/wiki/Russian_Civil_War' },
}

export const ruEvents1918: HistoryEvent[] = [
  record('brest-litovsk-treaty', 3, '外交', '布列斯特和约签订，苏俄退出大战', '以割让大片国土换取喘息时间。',
    '3月3日，在德军恢复全线进攻、兵临彼得格勒的压力下，[[lenin|列宁]]力排党内异议，与德、奥、保、土签订《布列斯特—立托夫斯克和约》，苏俄承认波兰、芬兰、波罗的海三省和乌克兰独立或受德国控制，赔款60亿马克，割让了帝俄约四分之一的人口和工业地带。和约使新生政权赢得巩固红军的喘息时间，也在党内引发激烈争论；德国战败后，苏俄于11月13日宣布废除该约。',
    'ruBrest', secondaryNote, { day: 3, location: '布列斯特—立托夫斯克', actors: ['lenin'] }),
  record('war-communism', 6, '经济', '战时共产主义政策全面推行', '余粮收集制把全国经济纳入内战轨道。',
    '面对内战爆发和粮食危机，苏维埃政权6月起在农村推行余粮收集制，按固定价格强制征购农民“余粮”，同时对工业实行全面国有化、取消自由贸易、实行实物配给和普遍劳动义务制。这套被称为“战时共产主义”的体制保障了红军供应，却严重挫伤农民生产积极性，导致播种面积缩减和黑市蔓延，为1920至1921年的大饥荒与喀琅施塔得兵变埋下祸根。',
    'ruCommunism', monthOnlyNote, { location: '苏俄农村与城市' }),
  record('romanov-execution', 7, '政治', '尼古拉二世一家在叶卡捷琳堡被处决', '白军逼近之际，旧王朝血脉被彻底终结。',
    '7月17日凌晨，因捷克军团和白军逼近叶卡捷琳堡，当地乌拉尔苏维埃经莫斯科同意，在关押地伊帕季耶夫别墅地下室将退位沙皇[[nicholasii|尼古拉二世]]、皇后、五个子女及随从共11人枪决，尸体被焚毁并弃入矿井。处决以革命恐怖的方式彻底终结了罗曼诺夫王朝复辟的可能，也成为苏俄内战残酷性的标志性事件，苏联解体后俄国政府于1998年为罗曼诺夫家族平反安葬。',
    'ruRomanov', secondaryNote, { day: 17, location: '叶卡捷琳堡', actors: ['nicholasii'] }),
  record('red-army-civil-war', 9, '军事', '红军在东线反攻，内战全面展开', '托洛茨基铁甲列车督战，白军与干涉军多路压境。',
    '随着捷克斯洛伐克军团哗变、英法美日干涉军登陆和各地白卫军起事，苏维埃政权一度只控制全国约十分之一地区。9月，[[trotsky|托洛茨基]]以军事人民委员身份乘铁甲列车巡行前线、整肃军纪并起用旧俄军官，红军在东线收复喀山、萨马拉，击退高尔察克白军主力，南线与邓尼金、北线与尤登尼奇的鏖战持续展开，残酷的红白内战把俄国推入更深的苦难，也锤炼出高度集中的红军体制。',
    'ruCivilwar', monthOnlyNote, { location: '伏尔加河流域 · 顿河 · 西伯利亚', actors: ['trotsky'] }),
  record('annul-brest-treaty', 11, '外交', '德国战败，苏俄宣布废除布列斯特和约', '十一月革命给苏维埃政权送回战略空间。',
    '11月德国爆发革命、威廉二世退位并向协约国停战，11月13日全俄中央执行委员会立即宣布废除屈辱的布列斯特和约，红军随即向德军撤离的波罗的海、白俄罗斯和乌克兰方向推进，试图把革命输出到中欧。虽然苏俄在波兰战场和波罗的海方向后来受挫，但德国崩溃使东方占领体系瓦解，苏维埃政权获得了在内战中重新整合旧帝国疆域的机会，也开启了输出革命与民族自决的长期博弈。',
    'ruBrest', secondaryNote, { day: 13, location: '莫斯科' }),
]
