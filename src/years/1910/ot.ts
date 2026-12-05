import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote } from './factory'

const record = createRecorder('ottoman')

export const otSources1910 = {
  otAlbania: { name: '英文维基百科 · Albanian revolts of 1910 and 1911', url: 'https://en.wikipedia.org/wiki/Albanian_revolts_of_1910_and_1911' },
  otShevket: { name: '英文维基百科 · Mahmud Shevket Pasha', url: 'https://en.wikipedia.org/wiki/Mahmud_Shevket_Pasha' },
  otCup: { name: '英文维基百科 · Committee of Union and Progress', url: 'https://en.wikipedia.org/wiki/Committee_of_Union_and_Progress' },
  otYemen: { name: '英文维基百科 · Yemen Vilayet', url: 'https://en.wikipedia.org/wiki/Yemen_Vilayet' },
  otDebt: { name: '英文维基百科 · Ottoman Public Debt Administration', url: 'https://en.wikipedia.org/wiki/Ottoman_Public_Debt_Administration' },
  otTripoli: { name: '英文维基百科 · Italo-Turkish War background', url: 'https://en.wikipedia.org/wiki/Italo-Turkish_War' },
  otMacedonia: { name: '英文维基百科 · Macedonian Struggle', url: 'https://en.wikipedia.org/wiki/Macedonian_Struggle' },
}

export const otEvents1910: HistoryEvent[] = [
  record('albania-revolt', 4, '军事', '阿尔巴尼亚起义爆发', '新税与征兵政策点燃北部山区。',
    '青年土耳其政府推行统一税收与征兵，触动阿尔巴尼亚北部部族传统自治。4月起，什科德拉与普里兹伦周边部族武装袭击奥斯曼驻军与税卡，起义迅速蔓延。起义者既反对伊斯坦布尔的中央集权，也要求阿尔巴尼亚语教育与地方自治，帝国欧洲边境的控制能力再次受到挑战。',
    'otAlbania', monthOnlyNote, { location: '阿尔巴尼亚北部' }),
  record('albania-suppressed', 6, '军事', '谢夫凯特帕夏率军镇压阿尔巴尼亚', '政府军以焦土手段恢复控制。',
    '[[mehmedv|穆罕默德五世]]政府任命马哈茂德·谢夫凯特帕夏指挥讨伐军，6月以约两个军的兵力进入阿尔巴尼亚山区，逐村清缴、收缴私枪并扣押人质。政府军重新控制主要城镇，数千人逃往黑山与塞尔维亚，但小规模袭扰持续不断，并在1911年再度演化为大规模起义。',
    'otShevket', monthOnlyNote, { location: '阿尔巴尼亚', actors: ['mehmedv'] }),
  record('cup-centralization', 7, '政治', '联合进步委员会强化中央集权', '青年土耳其党推进奥斯曼主义整合。',
    '联合进步委员会（CUP）7月借平叛势头推动一系列中央集权措施：收紧地方行省人事、统一学校课程、限制宗教法庭权限，并强化萨洛尼卡—伊斯坦布尔的党务网络。政策以“奥斯曼主义”整合多民族帝国为名，实际加深了阿拉伯、阿尔巴尼亚与巴尔干基督徒社群对土耳其化的疑虑。',
    'otCup', monthOnlyNote, { location: '伊斯坦布尔与萨洛尼卡' }),
  record('yemen-campaign', 9, '军事', '也门平叛行动持续', '高原游击队与帝国军队长期拉锯。',
    '在阿拉伯半岛南端，伊玛目叶海亚领导的宰德派武装继续与奥斯曼驻军周旋，9月旱季攻势中政府军控制萨那周边商路，却无法深入北部高原。也门行省的军费长期靠安纳托利亚输血，平叛与谈判交替进行，凸显帝国在边远阿拉伯行省统治的脆弱。',
    'otYemen', monthOnlyNote, { location: '也门行省' }),
  record('debt-administration', 10, '经济', '国债管理署扩大财政监督', '列强以债权人身份深度介入帝国财税。',
    '奥斯曼国债管理署10月继续扩大对盐、烟草、印花税与部分关税的直接征收，用以偿付1875年违约后重组的外债。欧洲职员控制关键税源，帝国政府能够自主支配的税收比重进一步萎缩，财政主权受限成为青年土耳其改革派推动民族经济的重要动因。',
    'otDebt', monthOnlyNote, { location: '伊斯坦布尔' }),
  record('italy-tripoli-pressure', 11, '外交', '意大利对的黎波里的野心表面化', '罗马的报刊与航运活动引起警惕。',
    '意大利航运公司在的黎波里增加班轮、银行开设网点，罗马报刊持续制造“意大利侨民受威胁”的舆论。伊斯坦布尔11月通过驻罗马使馆提出交涉，并向的黎波里增派少量守军，但帝国海军无力跨地中海投送主力，外交斡旋难以阻止1911年意土战争的到来。',
    'otTripoli', monthOnlyNote, { location: '伊斯坦布尔与的黎波里' }),
  record('macedonia-security', 12, '社会', '马其顿治安与难民问题持续', '游击队、土匪与民族宣传交错。',
    '马其顿行省12月仍有保加利亚、希腊、塞尔维亚背景的武装委员会活动，乡村仇杀与征兵逃避交织，大量农民涌入萨洛尼卡等城镇避难。奥斯曼驻军以清查枪械维持秩序，却无法消除民族主义宣传的社会土壤，这里随后成为第一次巴尔干战争的爆发点之一。',
    'otMacedonia', monthOnlyNote, { location: '马其顿行省' }),
]
