import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1949 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1949-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1949: HistoryEvent[] = [
  legacyEvent(1949, 'usa', 4, '1949年4月4日', '北大西洋公约签署', '战后国际关系进入新的阵营格局。', '美国、英国、法国等12国签署《北大西洋公约》，建立北约。它成为冷战时期西方安全体系的重要组成部分。', '外交', ['britain', 'france', 'truman'], 'state'),
]
