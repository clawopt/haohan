import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'austriahungary')

export const ahSources1917 = {
  ahCaporetto: { name: '英文维基百科 · Battle of Caporetto', url: 'https://en.wikipedia.org/wiki/Battle_of_Caporetto' },
  ahFamine: { name: '英文维基百科 · Austria-Hungary in World War I', url: 'https://en.wikipedia.org/wiki/Austria-Hungary_in_World_War_I' },
}

export const ahEvents1917: HistoryEvent[] = [
  record('caporetto-victory', 10, '战役', '卡波雷托攻势重创意大利', '德军主导的联合作战成为帝国最后的军事辉煌。',
    '10月24日，奥匈军队与七个德国师在卡波雷托联合发动攻势，以毒气和渗透战术撕开意军防线，一周内推进一百多公里、俘获意军约28万人，把战线推到皮亚韦河。这场胜利主要由德军指挥和精锐师主导，奥匈虽借此暂时摆脱两线压力，却进一步暴露其对德国的军事依赖；随着俄国退出战争，帝国得以从东线抽调兵力，但国内的经济与民族危机已无法靠战场胜利挽回。',
    'ahCaporetto', secondaryNote, { day: 24, location: '弗留利 · 卡波雷托' }),
  record('blockade-famine-unrest', 10, '社会', '封锁饥荒与多民族离心加剧', '面包骚乱和罢工预示帝国的社会解体。',
    '1917年，长期封锁使奥匈城市粮食配给降到生存线以下，维也纳、布达佩斯接连出现面包骚乱，工厂罢工和逃兵潮蔓延，捷克、南斯拉夫和波兰地区的民族委员会在帝国框架外秘密活动，要求民族自决。卡尔一世的谋和努力全部受挫，军队与官僚体系的忠诚开始按民族裂痕瓦解，这个多民族二元帝国在表面维持战线的同时，内部已进入解体倒计时。',
    'ahFamine', monthOnlyNote, { location: '维也纳 · 布达佩斯 · 布拉格' }),
]
