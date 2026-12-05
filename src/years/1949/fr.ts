import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1949 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1949-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1949: HistoryEvent[] = [
  legacyEvent(1949, 'france', 4, '1949年4月4日', '法国成为北约创始成员', '欧洲战后重建与安全安排。', '法国参与建立北约，同时继续在战后国内外政策中探索自己的位置。', '外交', ['usa', 'britain'], 'state'),
]
