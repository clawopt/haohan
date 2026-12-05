import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote } from '../factory'

const record = createRecorder(1920, 'korea')

export const krSources1920 = {
  krQingshanli: { name: '韩国国家记录院 · 青山里战斗', url: 'https://www.archives.go.kr/' },
  krGengshen: { name: '韩国学中央研究院 · 间岛惨案与日据殖民统治', url: 'https://www.aks.ac.kr/' },
  krProvisional2: { name: '韩国学中央研究院 · 大韩民国临时政府', url: 'https://www.aks.ac.kr/' },
}

export const krEvents1920: HistoryEvent[] = [
  record('qingshanli-battle', 10, '战役', '青山里战斗，独立军以少胜多重创日军', '三一运动后武装独立路线取得最大战果。',
    '10月，[[kimjwajin|金佐镇]]率北路军政署独立军约两千人在吉林和龙青山里峡谷设伏，利用山地地形阻击追击的日军第十九师团一部，经数日激战毙伤日军数百人（日方统计缩小战果，韩方记载逾千人），随后主动撤入苏联境内。青山里大捷是韩国独立战争史上规模最大、战果最丰的一仗，证明独立军有能力与正规日军正面周旋；但胜利也引来日军对间岛朝鲜人社区更大规模的报复性“讨伐”。',
    'krQingshanli', monthOnlyNote, { location: '中国吉林和龙 · 青山里', actors: ['kimjwajin'], featured: true }),
  record('jiandao-massacre', 10, '社会', '庚申年间岛惨案，日军血洗朝鲜侨民村', '以“讨伐独立军”为名的报复殃及数万平民。',
    '青山里战斗前后，日本以珲春事件为借口出动数万军队深入中国间岛（今延边）地区，对朝鲜人村落展开为期数月的“庚申讨伐”，焚毁学校、教会和民房数千处，集体屠杀和平居民、逮捕独立运动相关人员数以千计，许多朝鲜农民被迫越境逃入苏俄远东。惨案暴露出“文化政治”怀柔面纱下殖民暴力的本质，也促使独立运动各派向上海临时政府和苏俄远东寻求新的整合与支援。',
    'krGengshen', monthOnlyNote, { location: '中国延边（间岛）' }),
  record('provisional-govt-reorganization', 12, '政治', '临时政府改组，李承晚赴沪就任总统', '海外独立力量在派系摩擦中维持统一法统。',
    '12月，长期驻美争取外交承认的李承晚抵达上海，正式就任大韩民国临时政府总统，试图整合临时政府内部的议政院、军务与外交各派；同期临时政府调整机构、发行独立公债并加强与满洲独立军的联络。然而各派系在路线（外交独立 vs 武装斗争 vs 依赖苏俄）和经费分配上分歧深重，加上法国租界当局在日本压力下收紧活动空间，临时政府的统合始终举步维艰。',
    'krProvisional2', monthOnlyNote, { location: '中国上海法租界' }),
]
