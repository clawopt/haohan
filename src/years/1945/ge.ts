import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1945 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1945-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1945: HistoryEvent[] = [
  legacyEvent(1945, 'germany', 5, '1945年5月8日23:01（中欧时间）', '德国无条件投降生效', '纳粹统治与欧洲战争走向终结。', '德国投降书规定停止作战的时间为5月8日23:01中欧时间，对应莫斯科5月9日。因此西欧通常纪念5月8日，[[ussr|苏联]]及其后继纪念传统采用5月9日。[[hitler|希特勒]]已于4月30日自杀。', '外交', ['hitler', 'ussr'], 'wwii'),
]
