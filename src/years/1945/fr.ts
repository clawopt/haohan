import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1945 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1945-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1945: HistoryEvent[] = [
  legacyEvent(1945, 'france', 5, '1945年5月8日', '法国迎来欧洲胜利', '从占领与抵抗走向重建。', '[[germany|德国]]投降，欧洲战事结束。法国在[[degaulle|戴高乐]]领导的临时政府下继续重建国家机构，并参与战后国际秩序。', '外交', ['germany', 'degaulle'], 'iwm'),
]
