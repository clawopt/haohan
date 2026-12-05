import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1940 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1940-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1940: HistoryEvent[] = [
  legacyEvent(1940, 'usa', 9, '1940年9月2日', '驱逐舰换基地协定', '美国对英国的援助进一步扩大。', '[[usa|美国]]与[[britain|英国]]达成协定，以旧驱逐舰换取基地使用权，[[roosevelt|罗斯福]]政府逐步调整中立政策。', '外交', ['britain', 'roosevelt'], 'state'),
]
