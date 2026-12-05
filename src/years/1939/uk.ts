import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1939 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1939-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1939: HistoryEvent[] = [
  legacyEvent(1939, 'britain', 9, '1939年9月3日', '英国对德宣战', '绥靖政策终结，欧洲进入战争。', '[[germany|德国]]入侵波兰后，[[chamberlain|张伯伦]]政府向德国提出撤军要求。期限届满后，英国宣布对德宣战。法国同日宣战。', '外交', ['germany', 'chamberlain', 'france'], 'iwm'),
]
