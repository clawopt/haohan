import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1944 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1944-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1944: HistoryEvent[] = [
  legacyEvent(1944, 'germany', 7, '1944年7月20日', '刺杀希特勒未遂', '德国内部反纳粹密谋失败。', '德国军官等策划以炸弹刺杀[[hitler|希特勒]]，行动失败，随后多人遭处决。战争仍继续走向纳粹政权的覆亡。', '政治', ['hitler'], 'wwii'),
]
