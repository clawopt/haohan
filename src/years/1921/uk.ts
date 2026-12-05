import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'britain')

export const ukSources1921 = {
  ukBlackFriday: { name: '英文维基百科 · Black Friday (1921)', url: 'https://en.wikipedia.org/wiki/Black_Friday_(1921)' },
  ukIrishTreaty: { name: '英文维基百科 · Anglo-Irish Treaty', url: 'https://en.wikipedia.org/wiki/Anglo-Irish_Treaty' },
  ukSlump: { name: '英文维基百科 · 1921 in the United Kingdom', url: 'https://en.wikipedia.org/wiki/1921_in_the_United_Kingdom' },
}

export const ukEvents1921: HistoryEvent[] = [
  record('black-friday-triple-alliance-collapse', 4, '社会', '“黑色星期五”，三重同盟临阵瓦解', '矿工被工会盟友抛弃，1920年罢工成果付诸东流。',
    '4月15日，面对矿主以经济萧条为由要求降薪和解雇，矿工联合会请求铁路、运输工会按“三重同盟”约定发起同情罢工；两大工会在最后时刻撤回罢工令，政府趁机宣布紧急状态、矿主随即锁厂并强制地区性降薪，矿工单独坚持三个月后被迫接受。这一天被工会运动称为“黑色星期五”，标志着1919年以来工人进攻浪潮的退潮，组织化的阶级协同行动严重受挫，直到1926年总罢工才再度集结。',
    'ukBlackFriday', secondaryNote, { day: 15, location: '伦敦 · 英国煤田' }),
  record('postwar-slump-unemployment', 6, '经济', '战后衰退深化，失业人口冲上百万', '战时景气出清的代价由出口工业和退伍军人承担。',
    '1921年英国经济陷入一战后最严重的衰退：军需和出口订单萎缩、物价回落，煤矿、造船、棉纺等传统产业大幅裁员，加入失业保险名册的失业者年中突破200万、失业率超过11%，退伍军人在求职市场首当其冲。政府以失业救济扩面和紧缩财政应对，却缺乏产业升级对策，“萧条地区”和长期失业从此成为两次大战之间英国经济的结构性顽疾，也削弱了工会继续进攻的物质底气。',
    'ukSlump', monthOnlyNote, { location: '南威尔士 · 克莱德赛德 · 兰开夏' }),
  record('anglo-irish-treaty', 12, '政治', '英爱条约签署，爱尔兰自由邦诞生', '帝国以自治领妥协换取北爱分离与王室名义效忠。',
    '12月6日，[[lloydgeorge|劳合·乔治]]政府与新芬党谈判代表在伦敦签署英爱条约：爱尔兰南部26郡成为享有自治领地位的爱尔兰自由邦，向北爱6郡提供退出选择（北爱随即退出），自由邦议员须宣誓效忠英王，英国保留海军基地。条约结束了两年独立战争，却在爱尔兰内部引发“共和”还是“自治领”的激烈分裂，随即引爆1922—1923年爱尔兰内战；大英帝国则第一次以条约方式接受白人自治领之外的实质性分离。',
    'ukIrishTreaty', secondaryNote, { day: 6, location: '伦敦', actors: ['lloydgeorge'], featured: true }),
]
