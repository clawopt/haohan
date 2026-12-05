import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'austriahungary')

export const ahSources1915 = {
  ahItaly: { name: '英文维基百科 · Italy in World War I', url: 'https://en.wikipedia.org/wiki/Italy_in_World_War_I' },
  ahSerbia: { name: '英文维基百科 · Serbian campaign (1915)', url: 'https://en.wikipedia.org/wiki/Serbian_campaign_(1915)' },
}

export const ahEvents1915: HistoryEvent[] = [
  record('italy-declares-war', 5, '外交', '意大利倒戈对奥匈宣战', '昔日盟友反目，二元帝国被迫两线作战。',
    '5月23日，意大利依据伦敦密约对奥匈宣战，维也纳斥之为背信弃义。奥匈不得不在已对俄、对塞作战的同时开辟南部山地战线，原本吃紧的兵力进一步分散。意大利的参战扩大了协约国阵营，却也迫使奥匈更加依赖德国的军事支援，二元帝国的战略自主性进一步削弱。',
    'ahItaly', secondaryNote, { day: 23, location: '维也纳 · 意大利边境' }),
  record('conquest-of-serbia', 10, '战役', '德奥保联军征服塞尔维亚', '同盟国打通柏林—君士坦丁堡走廊。',
    '10月，在德国将领马肯森指挥下，德奥联军与新加入同盟国的保加利亚从多方向夹击塞尔维亚，数量与火力均处劣势的塞军被迫放弃贝尔格莱德，残部翻越阿尔巴尼亚雪山撤至亚得里亚海、由协约国舰船接走。塞尔维亚全境被占领，同盟国由此打通连接中欧与奥斯曼的陆地走廊，巴尔干战略格局为之一变。',
    'ahSerbia', monthOnlyNote, { location: '塞尔维亚 · 巴尔干' }),
]
