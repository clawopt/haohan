import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1949 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1949-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1949: HistoryEvent[] = [
  legacyEvent(1949, 'britain', 4, '1949年4月4日', '英国加入北约', '战后欧洲安全合作。', '英国与[[usa|美国]]、[[france|法国]]等国签署北大西洋公约。', '外交', ['usa', 'france'], 'state'),
]
