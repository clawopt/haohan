import type { HistoryEvent } from '../../data'
import { createRecorder, julianNote } from '../factory'

const record = createRecorder(1917, 'russia')

export const ruSources1917 = {
  ruFebruary: { name: '英文维基百科 · February Revolution', url: 'https://en.wikipedia.org/wiki/February_Revolution' },
  ruApril: { name: '英文维基百科 · April Theses', url: 'https://en.wikipedia.org/wiki/April_Theses' },
  ruJuly: { name: '英文维基百科 · July Days', url: 'https://en.wikipedia.org/wiki/July_Days' },
  ruKornilov: { name: '英文维基百科 · Kornilov affair', url: 'https://en.wikipedia.org/wiki/Kornilov_affair' },
  ruOctober: { name: '英文维基百科 · October Revolution', url: 'https://en.wikipedia.org/wiki/October_Revolution' },
  ruArmistice: { name: '英文维基百科 · Treaty of Brest-Litovsk', url: 'https://en.wikipedia.org/wiki/Treaty_of_Brest-Litovsk' },
}

export const ruEvents1917: HistoryEvent[] = [
  record('february-revolution', 3, '政治', '二月革命推翻沙皇制度', '面包骚乱八日而亡罗曼诺夫王朝三百年统治。',
    '3月8日（俄历2月23日）彼得格勒妇女因面包排队发起示威，工人罢工与士兵哗变迅速合流，3月15日（俄历3月2日）[[nicholasii|尼古拉二世]]在普斯科夫宣布退位，罗曼诺夫王朝三百余年统治终结。国家杜马临时委员会与彼得格勒苏维埃两个政权并存，临时政府由李沃夫公爵主持、[[kerensky|克伦斯基]]入阁，却决定继续履行对协约国的战争义务。',
    'ruFebruary', julianNote, { day: 15, location: '彼得格勒 · 普斯科夫', actors: ['nicholasii', 'kerensky'], featured: true }),
  record('lenin-april-theses', 4, '政治', '列宁回国发表《四月提纲》', '密封火车穿越敌国，“全部政权归苏维埃”成为旗帜。',
    '4月16日（俄历4月3日），[[lenin|列宁]]经德国安排的密封火车穿越战时欧洲、抵达彼得格勒芬兰车站，随即发表《四月提纲》，拒绝支持临时政府、反对“革命护国主义”，提出“全部政权归苏维埃”、立即停战、土地国有化和退出战争的激进纲领。提纲起初在党内也被视为过激，却为布尔什维克在士兵、工人和农民中争取了清晰口号，党的影响力随前线失利与经济恶化迅速上升。',
    'ruApril', julianNote, { day: 16, location: '彼得格勒 · 芬兰车站', actors: ['lenin'] }),
  record('july-days', 7, '社会', '七月流血事件与示威镇压', '临时政府镇压布尔什维克，和平夺权窗口一度关闭。',
    '7月16日至20日（俄历7月3日至7日），彼得格勒数万士兵、工人和喀琅施塔得水兵因反对前线攻势上街武装示威，要求苏维埃接管政权，临时政府调兵镇压、死伤数百，随即通缉[[lenin|列宁]]（其转入地下、避居芬兰）、逮捕[[trotsky|托洛茨基]]，并公开布尔什维克接受德国资金的指控。事件结束了两个政权并存的局面，[[kerensky|克伦斯基]]出任总理，革命形势一度转入低潮。',
    'ruJuly', julianNote, { day: 16, location: '彼得格勒', actors: ['lenin', 'trotsky', 'kerensky'] }),
  record('kornilov-affair', 8, '军事', '科尔尼洛夫叛乱失败，布尔什维克壮大', '临时政府依靠赤卫队平叛，亲手武装了自己的掘墓人。',
    '8月25日（俄历8月12日）起，俄军总司令科尔尼洛夫以“整顿秩序”为名令骑兵军团向彼得格勒进军，企图解散苏维埃、建立军事独裁。[[kerensky|克伦斯基]]被迫武装工人赤卫队并请布尔什维克出面瓦解叛军，铁路工人拆轨、宣传员说服士兵，叛乱兵不血刃瓦解。平叛后布尔什维克声望大增、迅速控制彼得格勒苏维埃，[[trotsky|托洛茨基]]当选主席，武装力量对比发生决定性逆转。',
    'ruKornilov', julianNote, { day: 25, location: '彼得格勒', actors: ['kerensky', 'trotsky'] }),
  record('october-revolution', 11, '政治', '十月革命，布尔什维克夺取政权', '阿芙乐尔一声炮响，临时政府在冬宫被推翻。',
    '11月7日（俄历10月25日），在[[lenin|列宁]]和布尔什维克中央委员会决策下，[[trotsky|托洛茨基]]领导的军事革命委员会以赤卫队和革命士兵分头占领火车站、邮局、发电厂和国家银行，“阿芙乐尔”号巡洋舰鸣炮为号进攻冬宫，临时政府成员被捕、[[kerensky|克伦斯基]]出逃。当晚开幕的全俄苏维埃代表大会通过《和平法令》《土地法令》，世界上第一个苏维埃政权宣告成立，人类历史进入新的意识形态分野。',
    'ruOctober', julianNote, { day: 7, location: '彼得格勒 · 冬宫', actors: ['lenin', 'trotsky', 'kerensky'], featured: true }),
  record('armistice-central-powers', 12, '外交', '苏维埃政权与同盟国达成停战', '退出战争的承诺开始兑现，布列斯特谈判启动。',
    '12月15日（俄历12月2日），新政权与德、奥、保、土在布列斯特—立托夫斯克签订停战协定，东线停火，随即展开和约谈判。[[trotsky|托洛茨基]]任外交人民委员、提出“不战不和”策略拖延，试图等待西欧革命爆发；德国则以继续进攻施压，最终迫使苏维埃方面在1918年3月接受割让波兰、波罗的海三省和乌克兰的苛刻和约，退出大战的代价远超预期。',
    'ruArmistice', julianNote, { day: 15, location: '布列斯特—立托夫斯克', actors: ['trotsky'] }),
]
