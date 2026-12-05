import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1940 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1940-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1940: HistoryEvent[] = [
  legacyEvent(1940, 'germany', 5, '1940年5月10日', '进攻西欧', '德军突入荷兰、比利时与法国。', '[[germany|德国]]发动西线进攻，迅速突破盟军防线。6月22日[[france|法国]]与德国签署停战协定。', '战役', ['hitler', 'france'], 'iwm'),
]
