import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'ussr', 7, '1942年7月17日—1943年2月2日', '斯大林格勒战役', '东线战略形势的转折点。', '苏军与[[germany|德军]]在斯大林格勒及周边地区展开激战。苏军在反攻中包围德军，最终迫使被围部队投降。战役跨越两个年份。', '战役', ['stalin', 'germany'], 'wwii'),
]
