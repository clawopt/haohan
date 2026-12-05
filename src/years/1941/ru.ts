import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1941 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1941-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1941: HistoryEvent[] = [
  legacyEvent(1941, 'ussr', 9, '1941年9月8日起', '列宁格勒围城', '城市在饥饿与炮火中坚持。', '[[germany|德国]]等军队封锁列宁格勒，造成长期围困、大量平民死亡与极端饥饿。围城直到1944年1月27日才被完全解除。', '战役', ['germany', 'stalin'], 'wwii'),
]
