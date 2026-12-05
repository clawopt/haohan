import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'ottoman')

export const otSources1911 = {
  otWar: { name: '英文维基百科 · Italo-Turkish War', url: 'https://en.wikipedia.org/wiki/Italo-Turkish_War' },
  otAlbania: { name: '英文维基百科 · Albanian revolts of 1910 and 1911', url: 'https://en.wikipedia.org/wiki/Albanian_revolts_of_1910_and_1911' },
  otCup: { name: '英文维基百科 · Committee of Union and Progress', url: 'https://en.wikipedia.org/wiki/Committee_of_Union_and_Progress' },
  otNavy: { name: '英文维基百科 · Ottoman fleet in the Italo-Turkish War', url: 'https://en.wikipedia.org/wiki/Ottoman_Navy' },
}

export const otEvents1911: HistoryEvent[] = [
  record('italy-ultimatum-war', 9, '军事', '意大利最后通牒与战争爆发', '帝国面临跨海强敌的两线压力。',
    '9月29日意大利发出要求割让的黎波里的最后通牒，期限未满即宣战。[[mehmedv|穆罕默德五世]]政府与联合进步委员会（CUP）面临两难：海军无力把主力投送到北非，本土又有巴尔干与阿尔巴尼亚的隐患。帝国只能依靠当地驻军与部族武装拖延，外交上呼吁欧洲列强主持公道却收效甚微。',
    'otWar', secondaryNote, { day: 29, location: '伊斯坦布尔', actors: ['mehmedv'] }),
  record('coastal-defense', 10, '军事', '的黎波里内陆抵抗坚持', '正规军与本地部族联合游击。',
    '沿海城市失守后，奥斯曼军官（包括后来的凯末尔）自愿穿越突尼斯、埃及潜入利比亚，组织阿拉伯部族在班加西、德尔纳周边开展游击。意军10月多次内陆推进均遭伏击，被迫缩回沿海防线，战争呈现“意大利占点、土阿控面”的僵持，殖民兼并远未完成。',
    'otWar', monthOnlyNote, { location: '的黎波里塔尼亚与昔兰尼加' }),
  record('albania-revolt-1911', 4, '军事', '阿尔巴尼亚起义再度爆发', '北部山区部族重新武装。',
    '1910年镇压的余烬未熄，阿尔巴尼亚北部部族4月趁帝国注意力分散再度起义，要求恢复自治、承认阿尔巴尼亚语教育与降低赋税。起义者得到黑山、塞尔维亚边境的物资支持，政府军在山区清剿进展缓慢，迫使伊斯坦布尔后来以有限让步（1911年6月大赦与地方改革承诺）暂时安抚。',
    'otAlbania', secondaryNote, { location: '阿尔巴尼亚北部' }),
  record('cup-centralization-1911', 7, '政治', '联合进步委员会继续强化党国体制', '青年土耳其党把党务与军政合一。',
    '联合进步委员会7月借战时状态收紧对行省、军队与报刊的控制，把党的特派员派往各地监督官员，并在军队中建立支部。中央集权与土耳其化政策在阿拉伯、阿尔巴尼亚与马其顿省份激起更强的离心倾向，多民族帝国靠军警与党务网络勉强维系，改革反而加速了内部疏离。',
    'otCup', monthOnlyNote, { location: '伊斯坦布尔与萨洛尼卡' }),
  record('naval-disadvantage', 11, '军事', '海军劣势切断北非补给线', '帝国无法跨地中海增援。',
    '11月意大利海军全面控制地中海中部，奥斯曼运送兵员弹药的船只被封锁在港内，北非驻军只能靠埃及—突尼斯边境的零星走私补给。制海权的丧失暴露了青年土耳其党十年海军建设的短板，也促使帝国在战后向英国船厂订购新舰，军备竞赛与外债压力同步上升。',
    'otNavy', monthOnlyNote, { location: '地中海与利比亚海岸' }),
]
