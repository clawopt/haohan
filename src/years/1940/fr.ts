import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1940 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1940-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1940: HistoryEvent[] = [
  legacyEvent(1940, 'france', 6, '1940年6月18日', '戴高乐发出抵抗呼吁', '自由法国运动的象征性起点。', '[[degaulle|戴高乐]]在伦敦通过广播号召继续抵抗[[germany|德国]]，成为自由法国运动的重要起点。', '政治', ['degaulle', 'germany', 'britain'], 'iwm'),
]
