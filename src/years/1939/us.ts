import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1939 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1939-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1939: HistoryEvent[] = [
  legacyEvent(1939, 'usa', 11, '1939年11月4日', '修订《中立法》', '“现金购买，自行运输”向盟国开放。', '美国废除此前的武器禁运限制，允许交战国以“现金购买、自行运输”方式购入军火，政策逐渐向支援[[britain|英国]]、[[france|法国]]倾斜。', '政治', ['roosevelt', 'britain', 'france'], 'state'),
]
