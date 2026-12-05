import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'japan', 6, '1942年6月4日—7日', '中途岛海战', '日本航母力量遭受重创。', '[[usa|美国]]海军在中途岛附近击败日本海军，日本损失四艘主要航空母舰。战役成为太平洋海战的重要转折。', '战役', ['usa'], 'wwii'),
]
