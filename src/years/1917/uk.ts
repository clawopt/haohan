import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'britain')

export const ukSources1917 = {
  ukConvoy: { name: '英文维基百科 · Convoy system (World War I)', url: 'https://en.wikipedia.org/wiki/Convoy' },
  ukPasschendaele: { name: '英文维基百科 · Battle of Passchendaele', url: 'https://en.wikipedia.org/wiki/Battle_of_Passchendaele' },
  ukBalfour: { name: '英文维基百科 · Balfour Declaration', url: 'https://en.wikipedia.org/wiki/Balfour_Declaration' },
}

export const ukEvents1917: HistoryEvent[] = [
  record('convoy-system', 5, '军事', '大西洋护航制全面推行', '以编队反潜遏制无限制潜艇战的绞杀。',
    '面对德国2月恢复无限制潜艇战造成的商船惨重损失，英国海军部在[[lloydgeorge|劳合·乔治]]力排海军将领保守意见后，于5月正式推行为横渡大西洋商船编队护航的制度，驱逐舰在集结海域接护、统一航线和无线电调度。护航制配合水雷屏障和深水炸弹，使商船沉没率从春季的峰值大幅下降，英伦三岛的粮食与军需生命线得以维持，潜艇危机被逐步遏制。',
    'ukConvoy', monthOnlyNote, { location: '北大西洋 · 不列颠周边海域', actors: ['lloydgeorge'] }),
  record('passchendaele', 7, '战役', '第三次伊普尔战役陷入泥沼', '帕斯尚尔的泥浆与炮火成为西线无谓消耗的象征。',
    '7月31日，英军在佛兰德斯发起第三次伊普尔攻势（帕斯尚尔战役），企图摧毁德国潜艇基地并突破北线。炮击破坏了当地排水系统，随后的连绵秋雨把战场变成泥潭，士兵在齐腰泥浆中推进、炮兵无法跟进，战役持续至11月、英军伤亡逾二十七万仅推进数英里。巨大的代价与黑格的强攻指挥在英国国内引发激烈争论，战争疲劳感深入社会。',
    'ukPasschendaele', secondaryNote, { day: 31, location: '比利时 · 伊普尔' }),
  record('balfour-declaration', 11, '外交', '《贝尔福宣言》支持犹太人家园', '一封书信改写了巴勒斯坦百年民族格局。',
    '11月2日，外交大臣贝尔福致信犹太复国主义联盟领袖罗斯柴尔德勋爵，声明英国政府“赞成在巴勒斯坦为犹太人建立一个民族之家”，同时注明不得损害当地非犹太社群的权利。宣言背后交织着争取俄、美犹太舆论支持战时努力和控制中东通道的战略盘算，却未对占人口多数的阿拉伯人作出对等安排，与侯赛因通信、赛克斯—皮科协定共同构成互相矛盾的三重承诺。',
    'ukBalfour', secondaryNote, { day: 2, location: '伦敦' }),
]
