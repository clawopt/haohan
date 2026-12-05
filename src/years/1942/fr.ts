import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'france', 11, '1942年11月11日', '德国占领法国未占区', '维希政权的控制进一步受限。', '盟军在北非登陆后，[[germany|德国]]军队进入此前法国的未占领区，法国本土占领格局发生变化。', '战役', ['germany'], 'iwm'),
]
