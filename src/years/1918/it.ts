import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1918, 'italy')

export const itSources1918 = {
  itPiave: { name: '英文维基百科 · Second Battle of the Piave River', url: 'https://en.wikipedia.org/wiki/Second_Battle_of_the_Piave_River' },
  itVittorio: { name: '英文维基百科 · Battle of Vittorio Veneto', url: 'https://en.wikipedia.org/wiki/Battle_of_Vittorio_Veneto' },
  itHome: { name: '英文维基百科 · Italy in World War I', url: 'https://en.wikipedia.org/wiki/Italy_in_World_War_I' },
}

export const itEvents1918: HistoryEvent[] = [
  record('piave-defense', 6, '战役', '皮亚韦河防御战稳住战线', '奥匈最后攻势在渡河泥潭中失败。',
    '6月15日，奥匈军队在皮亚韦河发动最后一次大规模攻势，企图在德军春季攻势的余威下击垮意大利。迪亚斯指挥的意军依托河防和炮火严阵以待，奥军渡河部队遭遇洪水和空袭、浮桥被切断，损失逾15万人后退回北岸。胜利洗刷了卡波雷托的恐慌记忆，证明重整后的意军能够独立守住战线，也为秋季维托里奥·维内托反攻积累了信心和兵力。',
    'itPiave', secondaryNote, { day: 15, location: '意大利 · 皮亚韦河' }),
  record('vittorio-veneto-victory', 10, '战役', '维托里奥·维内托大捷，奥匈投降', '意军反攻撞上多民族帝国的总崩溃。',
    '10月24日，意军联合英法援军在维托里奥·维内托方向发起总攻，此时奥匈军队已因国内民族独立浪潮而瓦解，捷克、匈牙利部队拒绝作战，意军迅速突破皮亚韦防线、合围大批敌军。11月3日奥匈在朱斯蒂别墅签署停战、24万余人被俘，意大利以一场完胜结束战争，却在巴黎和会围绕阜姆和达尔马提亚的领土诉求上与盟国产生尖锐矛盾，为邓南遮冒险和法西斯崛起埋下情绪。',
    'itVittorio', secondaryNote, { day: 24, location: '意大利 · 维托里奥·维内托' }),
  record('home-front-hardship', 9, '社会', '后方匮乏与流感动摇战争韧性', '配给、罢工和疫病在胜利前夜侵蚀社会。',
    '1918年下半年，长期战争使意大利工业城市粮食和煤炭配给逼近极限，都灵等地工人罢工与反战骚动频发，西班牙流感又在秋季袭击平民和军队、造成大量非战斗减员。政府靠战时管制和奥兰多联合内阁勉强维持秩序，北部农村与城市工人的困苦在战后转化为“胜利受挫”的民粹情绪，成为法西斯运动煽动民族主义、攻击自由派政府的社会温床。',
    'itHome', monthOnlyNote, { location: '都灵 · 米兰 · 意大利北部' }),
]
