import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1949 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1949-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1949: HistoryEvent[] = [
  legacyEvent(1949, 'ussr', 8, '1949年8月29日', '苏联首次原子弹试验', '核武器竞争进入新阶段。', '苏联进行首次成功的原子弹试验，美国的核武器垄断结束，冷战安全格局发生变化。', '政治', ['stalin', 'usa'], 'state'),
]
