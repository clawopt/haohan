import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1938 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1938-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1938: HistoryEvent[] = [
  legacyEvent(1938, 'ussr', 7, '1938年7月29日—8月11日', '张鼓峰冲突', '苏日边境军事冲突。', '[[ussr|苏联]]与[[japan|日本]]及其控制的伪满洲国军队在张鼓峰地区交战。冲突反映了东北亚持续紧张的军事格局。', '战役', ['japan'], 'wwii'),
]
