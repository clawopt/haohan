import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'usa', 11, '1943年11月28日—12月1日', '德黑兰会议', '三国首脑协调欧洲战争。', '[[roosevelt|罗斯福]]、[[churchill|丘吉尔]]与[[stalin|斯大林]]首次共同举行首脑会议，重点讨论欧洲第二战场及战后安排。', '外交', ['roosevelt', 'churchill', 'stalin', 'ussr', 'britain'], 'state'),
]
