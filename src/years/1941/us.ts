import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1941 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1941-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1941: HistoryEvent[] = [
  legacyEvent(1941, 'usa', 3, '1941年3月11日', '《租借法案》签署', '美国大规模援助反轴心国家。', '[[roosevelt|罗斯福]]签署《租借法案》，向[[britain|英国]]、[[china|中国]]、[[ussr|苏联]]等国提供军事物资援助。援助机制成为同盟国战争资源的重要组成部分。', '外交', ['roosevelt', 'china', 'britain', 'ussr'], 'state'),
  legacyEvent(1941, 'usa', 12, '1941年12月8日', '美国对日宣战', '珍珠港事件后正式加入战争。', '[[roosevelt|罗斯福]]在国会发表演说，美国宣布对[[japan|日本]]作战。12月11日德意对美宣战，美国随之对德意宣战。', '外交', ['roosevelt', 'japan', 'germany'], 'state'),
]
