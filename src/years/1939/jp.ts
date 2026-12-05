import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1939 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1939-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1939: HistoryEvent[] = [
  legacyEvent(1939, 'japan', 5, '1939年5月—9月', '诺门罕战役', '苏日边境战争影响日本战略选择。', '日本及伪满洲国军队与[[ussr|苏联]]、蒙古军队在诺门罕地区交战，日方遭到严重失败。9月双方达成停火。', '战役', ['ussr'], 'wwii'),
]
