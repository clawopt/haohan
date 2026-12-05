import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'austriahungary')

export const ahSources1912 = {
  ahBerchtold: { name: '英文维基百科 · Leopold Berchtold', url: 'https://en.wikipedia.org/wiki/Leopold_Berchtold' },
  ahBalkan: { name: '英文维基百科 · First Balkan War', url: 'https://en.wikipedia.org/wiki/First_Balkan_War' },
}

export const ahEvents1912: HistoryEvent[] = [
  record('berchtold-foreign-minister', 2, '外交', '贝尔希托德接任外交大臣', '对塞强硬派接掌二元帝国的外交。',
    '2月17日，外交大臣埃伦塔尔病逝，[[berchtold|贝尔希托德]]伯爵接任奥匈帝国外交大臣。他面对塞尔维亚民族主义在南部斯拉夫地区的扩张和俄国支持下的巴尔干联盟，立场日趋强硬，其任内的决策把二元帝国一步步推向1914年对塞尔维亚的最后通牒与世界大战。',
    'ahBerchtold', secondaryNote, { day: 17, location: '维也纳', actors: ['berchtold'] }),
  record('balkan-mobilization', 12, '军事', '奥匈在巴尔干战争中局部动员', '以武力施压阻止塞尔维亚取得出海口。',
    '第一次巴尔干战争期间，奥匈对塞尔维亚军队逼近亚得里亚海和阿尔巴尼亚高度警觉，12月间向南部边境集结兵力、实施局部动员，并通过外交施压要求建立独立的阿尔巴尼亚以阻断塞尔维亚出海口。俄国一度动员呼应塞尔维亚，欧洲列强在伦敦会议上紧急协调，奥塞对立与俄奥对峙成为大战前最危险的火药桶。',
    'ahBalkan', monthOnlyNote, { location: '奥匈南部边境' }),
]
