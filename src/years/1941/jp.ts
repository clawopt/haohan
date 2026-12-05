import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1941 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1941-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1941: HistoryEvent[] = [
  legacyEvent(1941, 'japan', 12, '1941年12月7日', '偷袭珍珠港', '太平洋战争全面爆发。', '[[japan|日军]]袭击[[usa|美国]]珍珠港海军基地。事件在夏威夷为12月7日，东亚日期为12月8日。美国随后对日宣战，太平洋战争全面展开。', '战役', ['usa', 'hirohito', 'roosevelt'], 'wwii'),
]
