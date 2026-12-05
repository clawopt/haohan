import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'britain')

export const ukSources1919 = {
  ukVersailles: { name: '英文维基百科 · Treaty of Versailles', url: 'https://en.wikipedia.org/wiki/Treaty_of_Versailles' },
  ukAmritsar: { name: '英文维基百科 · Jallianwala Bagh massacre', url: 'https://en.wikipedia.org/wiki/Jallianwala_Bagh_massacre' },
  ukStrikes: { name: '英文维基百科 · 1919 United Kingdom rail strike', url: 'https://en.wikipedia.org/wiki/History_of_rail_transport_in_Great_Britain' },
}

export const ukEvents1919: HistoryEvent[] = [
  record('versailles-treaty-british-terms', 6, '外交', '劳合·乔治签署凡尔赛和约', '在惩德、赔款与帝国托管之间谋取平衡。',
    '6月28日，[[lloydgeorge|劳合·乔治]]代表英国在凡尔赛和约上签字，英国获得德国东非、坦噶尼喀和多哥、喀麦隆部分地区以及巴勒斯坦、伊拉克的国联委任统治权，瓜分了德国大部分殖民地和奥斯曼阿拉伯行省，同时支持限制德国海军、索取战争赔款。英国既反对法国过度肢解德国以维持欧陆均势，又要回应国内“绞死德皇”的舆论，其折中策略使和约既未真正安抚德国、也未满足法国的安全诉求。',
    'ukVersailles', secondaryNote, { day: 28, location: '凡尔赛宫', actors: ['lloydgeorge'] }),
  record('amritsar-massacre', 4, '军事', '阿姆利则惨案震动英属印度', '廓尔喀士兵向和平集会开枪，殖民权威失血。',
    '4月13日，英属印度殖民当局戴尔将军下令廓尔喀士兵向阿姆利则贾利安瓦拉巴格广场上的数万和平集会者开枪约十分钟，由于四周只有狭窄出口、人群无法疏散，官方承认约379人死亡、上千人受伤，印度民间估计死亡人数更高。惨案及其后的公开鞭笞、爬行令激起全印抗议，[[churchill|丘吉尔]]在议会称之为“前所未有的怪兽般事件”，甘地的非暴力不合作运动由此获得广泛民众基础，英帝国的道德正当性遭到永久性打击。',
    'ukAmritsar', secondaryNote, { day: 13, location: '英属印度 · 阿姆利则', actors: ['churchill'] }),
  record('rail-and-mines-unrest', 9, '社会', '铁路罢工与战后劳资冲突高涨', '复员、通胀和裁员压力点燃全行业工潮。',
    '战争结束后，军需订单骤减、物价高企而工资被压，1919年英国劳资冲突全面激化，9月铁路工人因拒绝接受降级降薪举行全国性罢工，火车停运、政府出动汽车应急运输，矿工和棉纺工人也相继行动，工会会员人数在这一时期突破八百万。罢工以政府斡旋和局部妥协收场，却显示工人阶级已成为左右国内政治的关键力量，工党的选举崛起与1926年总罢工的潜流都在此汇聚。',
    'ukStrikes', monthOnlyNote, { location: '伦敦 · 格拉斯哥 · 英国工业城市' }),
]
