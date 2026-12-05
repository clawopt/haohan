import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'germany', 1, '1942年1月20日', '万湖会议', '协调对欧洲犹太人的系统性灭绝。', '纳粹官员在柏林近郊万湖召开会议，协调所谓“最终解决方案”的实施。这一会议是研究纳粹大屠杀官僚机制的重要节点。', '政治', ['hitler'], 'wwii'),
]
