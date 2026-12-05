import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1920, 'germany')

export const geSources1920 = {
  geKapp: { name: '英文维基百科 · Kapp Putsch', url: 'https://en.wikipedia.org/wiki/Kapp_Putsch' },
  geNsdap: { name: '英文维基百科 · Nazi Party', url: 'https://en.wikipedia.org/wiki/Nazi_Party' },
  geRuhr: { name: '英文维基百科 · Ruhr uprising', url: 'https://en.wikipedia.org/wiki/Ruhr_uprising' },
  geTreatyEffect: { name: '英文维基百科 · Treaty of Versailles', url: 'https://en.wikipedia.org/wiki/Treaty_of_Versailles' },
}

export const geEvents1920: HistoryEvent[] = [
  record('versailles-takes-effect-disarmament', 1, '外交', '凡尔赛和约生效，德国启动裁军与首期赔款', '和约从国际法文本变为必须执行的日常枷锁。',
    '1月10日凡尔赛和约随国联成立正式生效，德国随即开始履行：陆军向十万人限额裁撤、总参谋部解散、海军交付舰只、莱茵左岸驻军与非军事化落地，战争赔款也进入谈判程序。和约执行由协约国赔偿委员会监督，任何拖延都可能招致军事制裁。德国各届政府无论左右都把修约作为目标，而协约国内部对执行力度分歧严重，“履约还是抵制”的争论成为魏玛初期政治的主轴。',
    'geTreatyEffect', secondaryNote, { day: 10, location: '柏林 · 莱茵兰' }),
  record('nsdap-renamed-25-points', 2, '政治', '德意志工人党更名纳粹党，公布二十五点纲领', '慕尼黑边缘小党在[[hitler|希特勒]]主导下亮出极右纲领。',
    '2月24日，[[hitler|希特勒]]在慕尼黑皇家啤酒屋群众集会上宣布把德意志工人党更名为民族社会主义德意志工人党（缩写NSDAP，即纳粹党），并宣读由他与德莱克斯勒等人拟定的二十五点纲领：废除凡尔赛和约、建立大德意志国家、剥夺犹太人公民权、打碎利息奴役并分享大企业利润。集会吸引约两千人，纳粹党从此以民族主义、反犹主义和“社会主义”话术混合动员，当年底买下《人民观察家报》作为机关报，跻身慕尼黑极右翼政治的主要力量。',
    'geNsdap', secondaryNote, { day: 24, location: '慕尼黑 · 皇家啤酒屋', actors: ['hitler'] }),
  record('kapp-putsch-general-strike', 3, '政治', '卡普暴动被全国总罢工挫败', '右翼政变考验出共和国军队效忠的空洞。',
    '3月13日，东普鲁士地方长官卡普和退役将军吕特维茨率埃尔哈特海军旅开进柏林，宣称解散政府、恢复帝制，共和国总统艾伯特和政府被迫出逃；因国防军高层拒绝镇压“战友”，政府转而号召全国总罢工。工人以切断水电交通回应，柏林经济瘫痪，卡普伪政府几天内无法运转，17日即告垮台。政变虽败，参与的军官几乎未受惩处，而镇压左翼时军队却毫不留情，魏玛“对右宽容、对左严酷”的司法双标暴露无遗。',
    'geKapp', secondaryNote, { day: 13, location: '柏林' }),
  record('ruhr-uprising-suppressed', 3, '社会', '鲁尔工人起义遭国防军血腥镇压', '总罢工激发出的红色鲁尔军被共和国亲手扑灭。',
    '卡普暴动期间，鲁尔区工人以武装罢工回应政变，组成约五万人的红色鲁尔军控制多个工矿城镇；政变垮台后，他们拒绝解除武装并试图建立工人政权。3月下旬至4月，政府调国防军和自由军团开进鲁尔“恢复秩序”，以重炮和巷战清剿，估计千余工人被杀、数千人被捕。社民党政府再度与旧军队联手镇压左翼，德国工人运动的革命派元气大伤，而鲁尔从此成为纳粹与保守势力共同经营的反共和阵地。',
    'geRuhr', monthOnlyNote, { location: '鲁尔工业区' }),
]
