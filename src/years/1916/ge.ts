import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1916, 'germany')

export const geSources1916 = {
  geVerdun: { name: '英文维基百科 · Battle of Verdun', url: 'https://en.wikipedia.org/wiki/Battle_of_Verdun' },
  geJutland: { name: '英文维基百科 · Battle of Jutland', url: 'https://en.wikipedia.org/wiki/Battle_of_Jutland' },
  geOHL: { name: '英文维基百科 · Oberste Heeresleitung', url: 'https://en.wikipedia.org/wiki/Oberste_Heeresleitung' },
  geBlockade: { name: '英文维基百科 · Blockade of Germany (1914–1919)', url: 'https://en.wikipedia.org/wiki/Blockade_of_Germany_(1914%E2%80%931919)' },
}

export const geEvents1916: HistoryEvent[] = [
  record('verdun-assault', 2, '战役', '凡尔登战役打响“处决场”', '法尔肯海因欲以消耗战放干法国的血。',
    '2月21日，德军以密集炮击和火焰喷射器向法国凡尔登突出部发动猛攻，总参谋长法尔肯海因的目标不是夺城，而是选择“法国不得不投入一切”的要塞地带，用炮火消耗其有生力量。法军在[[petain|贝当]]指挥下依托纵深阵地和“圣道”补给线死守，双方反复争夺杜奥蒙等要塞，战役持续十个月、伤亡合计逾七十万，德军未能拿下凡尔登，消耗战反而同样耗尽了自己。',
    'geVerdun', secondaryNote, { day: 21, location: '法国 · 凡尔登', featured: true }),
  record('jutland-sortie', 5, '战役', '公海舰队日德兰求战未果', '战术突击无法撼动英国的战略封锁。',
    '5月31日，舍尔指挥公海舰队主力前出北海，企图诱歼英国大舰队一部，双方在日德兰海域仓促遭遇并展开主力舰炮战。德军凭夜战和穿甲弹取得较高的击沉比，却在英军数量优势下被迫突围返航。此役之后公海舰队再也不敢进行大规模决战，德国只能把海上希望寄托于潜艇绞杀，水面舰队被困港内的士气问题日后将以基尔兵变爆发。',
    'geJutland', secondaryNote, { day: 31, location: '北海 · 日德兰海域' }),
  record('third-ohl-hindenburg', 8, '军事', '兴登堡—鲁登道夫接掌最高统帅部', '凡尔登失利后军方强人架空文官政府。',
    '8月29日，法尔肯海因因凡尔登僵局和布鲁西洛夫攻势被解职，[[hindenburg|兴登堡]]出任总参谋长、鲁登道夫任军需总监，组成第三届最高统帅部。两人迅速把权力延伸到军工生产、粮食配给和外交决策，推动“兴登堡计划”强制扩充军火产量，德国事实上进入军事独裁状态，威廉二世和首相的话语权大幅萎缩。',
    'geOHL', secondaryNote, { day: 29, location: '普莱斯 · 柏林', actors: ['hindenburg'] }),
  record('turnip-winter', 12, '经济', '“萝卜之冬”与封锁饥荒', '马铃薯绝收迫使平民以芜菁果腹。',
    '1916至1917年冬季，英国封锁叠加马铃薯疫病和严寒，德国城市粮食供应跌到开战以来最低点，面包掺加锯末、肉类黄油近乎绝迹，平民被迫大量食用原本用作饲料的芜菁（蔓菁），史称“萝卜之冬”。老人与儿童营养不良、疫病死亡率上升，封锁的窒息感与军方的高压动员相互叠加，国内厌战和反战情绪开始越过“城堡和平”的表面团结。',
    'geBlockade', monthOnlyNote, { location: '德国城市' }),
]
