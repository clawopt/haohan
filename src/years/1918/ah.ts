import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1918, 'austriahungary')

export const ahSources1918 = {
  ahCollapse: { name: '英文维基百科 · Dissolution of Austria-Hungary', url: 'https://en.wikipedia.org/wiki/Dissolution_of_Austria-Hungary' },
  ahArmistice: { name: '英文维基百科 · Armistice of Villa Giusti', url: 'https://en.wikipedia.org/wiki/Armistice_of_Villa_Giusti' },
}

export const ahEvents1918: HistoryEvent[] = [
  record('national-independence-collapse', 10, '政治', '各民族独立，二元帝国解体', '捷克斯洛伐克、南斯拉夫和匈牙利相继脱离。',
    '10月，战败与饥荒中的奥匈帝国走向总崩溃：14日捷克政治委员会在布拉格组建临时政府，28日捷克斯洛伐克正式宣布独立；29日克罗地亚、斯洛文尼亚与塞尔维亚组成南斯拉夫国家，31日匈牙利爆发菊花革命、宣布脱离维也纳独立，波兰和罗马尼亚地区也相继易帜。卡尔一世的联邦化诏书来得太晚，多民族军队按民族籍贯拒绝作战，存续五十一年的二元帝国在两周内解体为多个民族国家。',
    'ahCollapse', secondaryNote, { day: 28, location: '布拉格 · 维也纳 · 布达佩斯' }),
  record('villa-giusti-armistice', 11, '战役', '维托里奥·维内托溃败与停战投降', '朱斯蒂别墅停战终结奥匈军事存在。',
    '10月24日意军发起维托里奥·维内托攻势时，奥匈防线因帝国解体而自行崩塌，部队整建制解散或被俘，意军深入特伦蒂诺并兵临的里雅斯特。11月3日，奥匈代表团在朱斯蒂别墅签署停战协定，立即停止敌对、撤出全部占领区并允许协约国过境，约24万至40万官兵被俘。这是二元帝国的最后一次军事行动，停战之后留下的不再是帝国军队，而是若干新生国家各自的边防武装。',
    'ahArmistice', secondaryNote, { day: 3, location: '维托里奥·维内托 · 朱斯蒂别墅' }),
]
