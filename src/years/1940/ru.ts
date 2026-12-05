import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1940 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1940-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1940: HistoryEvent[] = [
  legacyEvent(1940, 'ussr', 3, '1940年3月12日', '苏芬冬季战争结束', '双方签订莫斯科和平条约。', '苏联与芬兰结束自1939年11月开始的冬季战争。芬兰割让部分领土，但保留独立。战争显示了苏军作战中的问题。', '外交', ['stalin'], 'wwii'),
]
