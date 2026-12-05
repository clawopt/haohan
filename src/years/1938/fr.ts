import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1938 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1938-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1938: HistoryEvent[] = [
  legacyEvent(1938, 'france', 9, '1938年9月30日', '法国签署慕尼黑协定', '达拉第政府参与对德妥协。', '法国总理达拉第与[[britain|英国]]、[[germany|德国]]、意大利领导人签订《慕尼黑协定》，欧洲集体安全体系进一步受损。', '外交', ['britain', 'germany'], 'iwm'),
]
