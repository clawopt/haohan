import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1944 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1944-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1944: HistoryEvent[] = [
  legacyEvent(1944, 'france', 8, '1944年8月25日', '巴黎解放', '占领下的法国首都重获自由。', '法国抵抗力量与盟军解放巴黎。[[degaulle|戴高乐]]返回首都，法国国家权力重建进入新的阶段。', '战役', ['degaulle', 'usa'], 'iwm'),
]
