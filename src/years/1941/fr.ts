import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1941 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1941-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1941: HistoryEvent[] = [
  legacyEvent(1941, 'france', 6, '1941年6月8日—7月14日', '叙利亚—黎巴嫩战役', '自由法国与英军对抗维希部队。', '自由法国与[[britain|英国]]等盟军在叙利亚、黎巴嫩对维希法国部队作战，反映了法国战败后不同政治军事力量的分裂。', '战役', ['degaulle', 'britain'], 'iwm'),
]
