import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'usa', 8, '1942年8月7日起', '瓜达尔卡纳尔战役', '盟军在太平洋展开反攻。', '[[usa|美国]]军队登陆瓜达尔卡纳尔，与[[japan|日军]]开展持续数月的陆海空争夺，1943年2月日军撤离。', '战役', ['japan'], 'wwii'),
]
