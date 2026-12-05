import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1938 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1938-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1938: HistoryEvent[] = [
  legacyEvent(1938, 'usa', 7, '1938年7月6日—15日', '埃维昂会议', '难民问题进入国际外交议程。', '在[[roosevelt|罗斯福]]倡议下，多国代表在法国埃维昂讨论欧洲难民问题。会议未能促使多数国家显著放宽对犹太难民的接纳，反映了国际救援的局限。', '外交', ['roosevelt', 'france'], 'evian'),
]
