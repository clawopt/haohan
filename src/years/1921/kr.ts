import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'korea')

export const krSources1921 = {
  krFreeCity: { name: '日文维基百科 · 自由市惨変', url: 'https://ja.wikipedia.org/wiki/%E8%87%AA%E7%94%B1%E5%B8%82%E6%83%A8%E5%A4%89' },
  krProvisional3: { name: '韩国学中央研究院 · 大韩民国临时政府', url: 'https://www.aks.ac.kr/' },
  krRice: { name: '日文维基百科 · 産米増殖計画', url: 'https://ja.wikipedia.org/wiki/%E7%94%A3%E7%B1%B3%E5%A2%97%E6%AE%96%E8%A8%88%E7%94%BB' },
}

export const krEvents1921: HistoryEvent[] = [
  record('free-city-incident', 6, '军事', '自由市惨变，苏俄红军解除独立军武装', '武装独立路线在远东遭到最沉重的一击。',
    '6月28日，苏俄远东红军在阿穆尔州自由市（斯沃博德内）附近要求驻扎当地的韩国独立军部队解除武装，谈判破裂后发动攻击，独立军死伤数百、余部溃散或被编入红军，史称“自由市惨变”。起因是苏俄为与日本建交谈判而约束境内朝鲜武装，加上独立军各派指挥不统一。此役使北满和远东的韩国独立军主力遭到毁灭性打击，武装独立运动重心被迫退回中国东北和上海临时政府领导下的地下斗争。',
    'krFreeCity', secondaryNote, { day: 28, location: '苏俄远东 · 自由市（斯沃博德内）' }),
  record('provisional-govt-rhee-departure', 3, '政治', '临时政府内争加剧，李承晚再赴美国求援', '经费枯竭与路线分歧考验着流亡政府的生存。',
    '3月，上海大韩民国临时政府总统李承晚因内部权力斗争、财政枯竭和对苏俄路线的分歧，离沪赴美继续外交求援，政府由国务总理主持日常运作。临时政府虽保留了独立运动各派共尊的法统符号，却难以有效指挥满洲独立军和国内地下组织，义烈团等激进团体转而选择以暗杀、爆破等城市恐怖行动打击殖民当局，独立运动进入组织分裂、策略多元的低谷期。',
    'krProvisional3', monthOnlyNote, { location: '上海 · 夏威夷 · 华盛顿' }),
  record('rice-production-increase-plan', 5, '经济', '产米增殖计划推进，朝鲜米粮大量外运', '增产的稻米流向日本本土，农民依旧杂粮果腹。',
    '5月，朝鲜总督府正式推进“产米增殖计划”，通过改良水利、发放低息贷款和鼓励日本人投资，扩大水田面积与稻米单产，目标是把朝鲜建成日本本土的稳定粮仓。计划推动灌溉组合和土地调查深入农村，但增产稻米的大部分经统制收购运往日本，朝鲜农民反而被迫以小米、野菜充饥，土地兼并和佃农纠纷同步加剧，殖民农业的“饥饿输出”结构在此后十余年进一步固化。',
    'krRice', monthOnlyNote, { location: '朝鲜 · 全罗道与庆尚道产粮区' }),
]
