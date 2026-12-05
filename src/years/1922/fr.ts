import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1922, 'france')

export const frSources1922 = {
  frPoincare: { name: '英文维基百科 · Raymond Poincaré', url: 'https://en.wikipedia.org/wiki/Raymond_Poincar%C3%A9' },
  frRuhr: { name: '英文维基百科 · Occupation of the Ruhr', url: 'https://en.wikipedia.org/wiki/Occupation_of_the_Ruhr' },
}

export const frEvents1922: HistoryEvent[] = [
  record('poincare-returns-cabinet', 1, '政治', '普恩加莱复出组阁，对德强硬派掌权', '白里安和解路线被议会的安全焦虑否决。',
    '1月15日，[[briand|白里安]]因在热那亚会议和对德谈判中被认为过于软弱而辞职，强硬派[[poincare|普恩加莱]]受命组阁并兼掌外长。普恩加莱是洛林人、毕生以对德复仇和国家安全为信条，组阁后明确把德国赔款的"生产性抵押"作为政策核心，宣称若德国拖欠赔款，法国将自行占领鲁尔工业区获取实物偿付。他的上台标志着战后法国对德政策从会议协调转向单边强制，也预示着凡尔赛体系最严重危机的到来。',
    'frPoincare', secondaryNote, { day: 15, location: '巴黎', actors: ['poincare', 'briand'] }),
  record('reparation-default-ruhr-ultimatum', 12, '外交', '德国赔款违约，法国发出鲁尔占领信号', '木材煤炭交付之争把条约对抗推向军事摊牌。',
    '1922年德国以恶性通胀和财政枯竭为由多次请求延期偿付赔款，7月起连木材等实物交付也出现拖欠，[[poincare|普恩加莱]]政府在赔偿委员会内坚持认定德国"自愿违约"，拒绝英国提出的延期方案，并与比利时协调军事计划、公开放话占领鲁尔。年底赔款委员会以多数票裁定德国违约，法国出兵的法律和舆论准备全部就绪。这场危机把法国的财政安全诉求与德国的民族生存焦虑顶到墙角，次年1月法比军队开进鲁尔，凡尔赛体系进入最危险的时刻。',
    'frRuhr', monthOnlyNote, { location: '巴黎 · 柏林' }),
]
