import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1918, 'japan')

export const jpSources1918 = {
  jpRice: { name: '日文维基百科 · 米騒動', url: 'https://ja.wikipedia.org/wiki/%E7%B1%B3%E9%A8%92%E5%8B%95' },
  jpHara: { name: '日文维基百科 · 原敬内閣', url: 'https://ja.wikipedia.org/wiki/%E5%8E%9F%E6%95%AC%E5%86%85%E9%96%A3' },
  jpSiberia: { name: '日文维基百科 · シベリア出兵', url: 'https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%99%E3%83%AA%E3%82%A2%E5%87%BA%E5%85%B5' },
}

export const jpEvents1918: HistoryEvent[] = [
  record('rice-riots', 7, '社会', '米骚动震动全国，寺内内阁倒台', '富山渔村抢米引发波及全国的民众暴动。',
    '7月23日，富山县渔村妇女因米价飞涨、米商囤积而冲入米店要求平价售米，抢米行动经报纸报道迅速蔓延，8月演变为席卷全国一道三府三十七县的米骚动，市民、矿工与农民袭击米商、富豪和警察署，政府出动军队镇压，逮捕数万人。暴动直接导致标榜超然主义的[[terauchi|寺内正毅]]内阁9月总辞，暴露出大战景气下贫富分化与通货膨胀的深重危机。',
    'jpRice', secondaryNote, { day: 23, location: '富山 · 名古屋 · 神户', actors: ['terauchi'], featured: true }),
  record('hara-cabinet', 9, '政治', '原敬组阁，首位平民宰相登场', '政党政治借米骚动后的社会压力重回中央。',
    '9月29日，立宪政友会总裁[[hara|原敬]]受命组阁，成为日本历史上第一位没有华族爵位、以众议院多数党领袖身份出任首相的“平民宰相”。原敬内阁以政党为运营基础，着手改善教育、整顿军备和应对战后经济，同时延续出兵西伯利亚和对华协调政策，政党内阁的常态化为大正民主树立了新标杆，但藩阀、枢密院和军部的制约依然强大。',
    'jpHara', secondaryNote, { day: 29, location: '东京', actors: ['hara'] }),
  record('siberian-intervention', 8, '军事', '出兵西伯利亚干涉革命', '借救援捷克斯洛伐克军团之名，日军大举北进。',
    '8月12日，日本以救援陷入俄国内战的捷克斯洛伐克军团、防止德奥势力东渐为借口，在协约国联合干涉框架下派遣第十二师团在海参崴登陆，随后不断增兵，兵力一度远超协约国约定、沿西伯利亚铁路深入至贝加尔湖以东。日军还乘机强化在北满和中东铁路的存在，干涉行动持续到1922年才全面撤出，耗费巨额军费并埋下与苏俄长期对立的伏笔。',
    'jpSiberia', secondaryNote, { day: 12, location: '海参崴 · 西伯利亚' }),
]
