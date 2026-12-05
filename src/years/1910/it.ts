import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('italy')

export const itSources1910 = {
  itLuzzatti: { name: '英文维基百科 · Luigi Luzzatti', url: 'https://en.wikipedia.org/wiki/Luigi_Luzzatti' },
  itSonnino: { name: '英文维基百科 · Sidney Sonnino', url: 'https://en.wikipedia.org/wiki/Sidney_Sonnino' },
  itFuturism: { name: '古根海姆博物馆 · 未来主义画家宣言', url: 'https://www.guggenheim.org/' },
  itEmigration: { name: '意大利国家统计局 · 历史移民统计', url: 'https://www.istat.it/' },
  itTripoli: { name: '意大利外交部历史档案 · 意土战争背景', url: 'https://www.esteri.it/' },
  itAni: { name: '英文维基百科 · Italian Nationalist Association', url: 'https://en.wikipedia.org/wiki/Italian_Nationalist_Association' },
  itPuccini: { name: '纽约大都会歌剧院 · 《西部女郎》首演档案', url: 'https://www.metopera.org/' },
}

export const itEvents1910: HistoryEvent[] = [
  record('sonnino-resigns', 3, '政治', '索尼诺内阁倒台', '第二届索尼诺政府仅维持四个月。',
    '保守派首相索尼诺因预算案在众议院失去多数支持，3月21日向国王维托里奥·埃马努埃莱三世提出辞职。他的第二次组阁只维持约四个月，再次暴露意大利自由派阵营派系林立、内阁短命的结构性弱点，国王随即转向财政元老[[luzzatti|卢扎蒂]]组阁。',
    'itSonnino', secondaryNote, { day: 21, location: '罗马' }),
  record('luzzatti-cabinet', 3, '政治', '卢扎蒂受命组阁', '经济学专家主导的过渡政府上台。',
    '[[luzzatti|卢伊吉·卢扎蒂]]3月31日完成组阁，联合温和自由派与部分改良派。新政府把南方救济、海难保险与选举权扩大列为议程，但执政基础依旧脆弱，依赖焦利蒂派在议会的默许，实际成为焦利蒂体制下的一次技术性过渡。',
    'itLuzzatti', secondaryNote, { day: 31, location: '罗马', actors: ['luzzatti'] }),
  record('futurist-manifesto', 4, '文化', '未来主义画家宣言在米兰发表', '博乔尼等把先锋绘画推向公众。',
    '博乔尼、卡拉、鲁索洛、巴拉等年轻画家4月11日在米兰发表《未来主义画家宣言》，呼应马里内蒂1909年的文学宣言，主张表现速度、机械与动感，拒绝传统透视与博物馆趣味。宣言随后在都灵、米兰的演出与展览中引发骚动，意大利先锋艺术进入组织化阶段。',
    'itFuturism', secondaryNote, { day: 11, location: '米兰' }),
  record('emigration-record', 6, '社会', '海外移民规模再创新高', '南方贫困推动跨大西洋移民潮。',
    '国家统计局资料显示，1910年前后意大利每年向外移民超过60万人，以南意农民为主，主要目的地为美国、阿根廷与巴西。6月正值跨洋航运旺季，热那亚、那不勒斯港口人满为患。汇款成为国家外汇的重要来源，也加深了南北经济失衡对社会结构的塑造。',
    'itEmigration', monthOnlyNote, { location: '热那亚、那不勒斯' }),
  record('tripoli-lobby', 9, '外交', '的黎波里问题舆论升温', '民族主义报刊鼓动对奥斯曼动武。',
    '意大利国家主义者与部分工业、航运利益集团借报纸宣传，声称奥斯曼治下的的黎波里（今利比亚）治安混乱、意大利侨民利益受损，要求政府采取行动。外交部与陆军参谋部开始秘密评估登陆方案，[[luzzatti|卢扎蒂]]内阁态度谨慎，但舆论土壤已为1911年意土战争做好准备。',
    'itTripoli', monthOnlyNote, { location: '罗马' }),
  record('ani-founded', 12, '政治', '意大利民族主义协会在佛罗伦萨成立', '激进民族主义第一次有了全国性组织。',
    '12月3日，以科拉迪尼、费代尔佐尼为核心的民族主义知识分子在佛罗伦萨召开大会，成立意大利民族主义协会（ANI），主张国家扩张、重振罗马荣光与强化军备，反对议会自由主义和社会主义。该组织后来成为推动法西斯主义兴起的重要思想源头之一。',
    'itAni', secondaryNote, { day: 3, location: '佛罗伦萨' }),
  record('fanciulla-premiere', 12, '文化', '普契尼《西部女郎》在纽约首演', '意大利歌剧与美国淘金题材的结合。',
    '普契尼歌剧《西部女郎》12月10日在纽约大都会歌剧院世界首演，托斯卡尼尼指挥、德斯汀与卡鲁索主演，故事取材于美国淘金热时期的加州。普契尼亲自赴美出席，首演获得热烈欢迎，欧洲首演随后在罗马举行，显示意大利歌剧工业的跨大西洋运作能力。',
    'itPuccini', secondaryNote, { day: 10, location: '美国 · 纽约' }),
]
