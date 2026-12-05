import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1939 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1939-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1939: HistoryEvent[] = [
  legacyEvent(1939, 'ussr', 8, '1939年8月23日', '苏德互不侵犯条约', '秘密议定书划分东欧势力范围。', '[[ussr|苏联]]与[[germany|纳粹德国]]签署互不侵犯条约，并通过秘密议定书划分东欧势力范围。9月17日，苏军进入波兰东部。', '外交', ['stalin', 'germany', 'hitler'], 'wwii'),
]
