import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'france')

export const frSources1921 = {
  frBriand: { name: '英文维基百科 · Aristide Briand', url: 'https://en.wikipedia.org/wiki/Aristide_Briand' },
  frReparation: { name: '英文维基百科 · World War I reparations', url: 'https://en.wikipedia.org/wiki/World_War_I_reparations' },
  frReconstruction: { name: '英文维基百科 · Reconstruction in France after World War I', url: 'https://en.wikipedia.org/wiki/Aftermath_of_World_War_I' },
}

export const frEvents1921: HistoryEvent[] = [
  record('briand-cabinet-formed', 1, '政治', '白里安组阁，法国转向务实对德路线', '历经短命内阁后，和解派外交家掌舵共和国。',
    '1月16日，历经1920年多轮短命内阁后，资深政治家[[briand|白里安]]出任总理并在日后兼掌外长，他虽属左翼、却以灵活务实著称，组阁后力图在对德强硬的国内舆论与英美压力之间寻找平衡。白里安政府延续米勒兰时期的赔款催收基调，但更倾向通过国际会议和条约约束德国，而非单方面军事冒险，这一路线将在1922年戛然而止——他因在热那亚会议上被认为对德软弱而下台，取而代之的是强硬派普恩加莱。',
    'frBriand', secondaryNote, { day: 16, location: '巴黎', actors: ['briand'] }),
  record('london-schedule-hardline', 5, '外交', '伦敦最后通牒，法国坚持赔款与制裁挂钩', '把德国偿付能力问题变成随时可动用的军事筹码。',
    '5月，协约国在伦敦会议上向德国发出最后通牒，确定1320亿金马克赔款总额和分期偿付表，[[briand|白里安]]政府是最强硬的推动者，坚持若德国拖欠即授权制裁、占领鲁尔工业区。法国把赔款视为偿还欠美英战债、重建北部战区的唯一财源，拒绝德国“先恢复经济再赔付”的申辩。这套“违约即占领”的逻辑在次年马克暴跌、偿付拖欠时直接导向鲁尔占领，也使法国在英美舆论中逐渐从受害者变成咄咄逼人的讨债者。',
    'frReparation', secondaryNote, { day: 5, location: '伦敦 · 巴黎' }),
  record('devastated-regions-reconstruction', 9, '经济', '北部战区重建推进，战争债务压顶', '红区复耕与重建耗费巨资，财政对赔款高度依赖。',
    '1921年法国北部和东部“红色区域”的重建进入高峰期，政府投入巨额资金清理战壕、填平弹坑、恢复矿井农场并重建村庄，数十万难民陆续返乡，工程在技术上堪称二十年代最大规模的国土修复。但重建费用、退伍军人抚恤和欠美英的战债使财政常年赤字，公共舆论因此坚信“德国必须赔款”，赔款政治与国内财政安全被牢牢绑定，任何对德妥协都会被攻击为牺牲法国纳税人利益。',
    'frReconstruction', monthOnlyNote, { location: '法国北部 · 凡尔登 · 里尔工业区' }),
]
