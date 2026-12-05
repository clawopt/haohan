import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1939 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1939-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1939: HistoryEvent[] = [
  legacyEvent(1939, 'france', 9, '1939年9月3日', '法国对德宣战', '欧洲西线进入战争状态。', '[[germany|德国]]进攻波兰后，法国与[[britain|英国]]对德宣战。但西线初期未出现大规模攻势，通常被称为“假战”阶段。', '外交', ['germany', 'britain'], 'iwm'),
]
