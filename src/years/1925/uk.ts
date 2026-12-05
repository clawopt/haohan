import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1925, 'britain')

export const ukSources1925 = {
  ukGold: { name: '英文维基百科 · Gold standard', url: 'https://en.wikipedia.org/wiki/Gold_standard' },
  ukRedFriday: { name: '英文维基百科 · Red Friday', url: 'https://en.wikipedia.org/wiki/Red_Friday' },
  ukLocarno: { name: '英文维基百科 · Locarno Treaties', url: 'https://en.wikipedia.org/wiki/Locarno_Treaties' },
}

export const ukEvents1925: HistoryEvent[] = [
  record('churchill-returns-to-gold-standard', 4, '经济', '财政大臣丘吉尔宣布英镑回归金本位', '为了帝国金融尊严高估的汇率，把出口工业钉上了十字架。',
    '4月28日，财政大臣[[churchill|温斯顿·丘吉尔]]在预算演讲中宣布英国按战前平价（1英镑兑4.86美元）恢复金本位，凯恩斯等经济学家公开批评这一决定高估英镑约10%，将削弱煤炭、纺织和造船等传统出口工业的竞争力。丘吉尔本人对货币政策并无定见，决策更多出于维护伦敦金融城信誉和帝国体面的政治考量，央行和财政部官员则把回归金本位视为战时非常状态终结的标志。高估的英镑立刻使英国煤在国际市场上失去价格优势，矿主以亏损为由要求削减工资、延长工时，煤炭危机由此激化，直接导向1926年的全国大罢工。这项决定后来被凯恩斯写成《丘吉尔先生的经济后果》痛批，成为两次大战之间英国经济政策最著名的失误之一。',
    'ukGold', secondaryNote, { day: 28, location: '伦敦 · 威斯敏斯特', actors: ['churchill'] }),
  record('red-friday-miners-subsidy', 7, '社会', '“红色星期五”，政府被迫补贴煤矿避免总罢工', '工会动员逼退矿主的胜利只维持了九个月，真正的决战被推迟到1926。',
    '7月31日，煤矿业主以金本位冲击下经营困难为由，宣布全面削减工资并要求延长工时，否则将在8月1日锁厂；英国职工大会随即宣布运输和铁路工人将举行声援性总罢工，鲍德温政府在最后时刻介入，决定向煤矿提供九个月的临时补贴、维持现有工资，并设立皇家委员会调查煤炭行业，这一工会胜利日被左翼称为“红色星期五”。但政府利用补贴窗口期加紧储备物资、组建维护运输的志愿组织，矿主和矿工的根本矛盾并未解决。1926年3月调查报告建议降薪并拒绝国有化，补贴到期之日就是1926年英国大总罢工爆发之时，红色星期五的欢庆因此更像是一场决战前的短暂休战。',
    'ukRedFriday', secondaryNote, { day: 31, location: '伦敦 · 英国煤矿区' }),
  record('locarno-treaties-signed', 12, '外交', '洛迦诺公约签署，欧洲和解外交达到顶峰', '外长奥斯丁·张伯伦捧回诺贝尔和平奖，却没有给东欧边界同等的安全保证。',
    '12月1日，英国、法国、德国、意大利、比利时、捷克斯洛伐克和波兰在伦敦正式签署洛迦诺公约，核心是德比、德法边界的相互保证和莱茵兰永久非军事化，德国承诺以和平手段解决争端并据此申请加入国际联盟，英国和意大利充当西部边界的保证国。公约由英国外相奥斯丁·张伯伦主导斡旋，他与[[stresemann|施特雷泽曼]]、白里安三人因此共获1926年诺贝尔和平奖。对英国而言，洛迦诺意味着对欧陆承诺的“有限化”：它只保证西部边界，拒绝为波兰走廊和东欧边界承担同等义务，这种不对称给十年后德国向东扩张留下了外交缝隙；但在1925年，公约确实让凡尔赛体系从强制走向协商，欧洲迎来一战后最祥和的“洛迦诺精神”时期。',
    'ukLocarno', secondaryNote, { day: 1, location: '伦敦 · 洛迦诺' }),
]
