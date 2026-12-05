import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'germany', 2, '1943年2月2日', '斯大林格勒德军投降', '第六集团军的失败改变东线态势。', '被[[ussr|苏军]]围困的德军残部停止抵抗。斯大林格勒战役结束，[[germany|德国]]在东线遭到重大失败。', '战役', ['ussr', 'hitler'], 'wwii'),
]
