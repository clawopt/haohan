import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1938 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1938-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1938: HistoryEvent[] = [
  legacyEvent(1938, 'britain', 9, '1938年9月29日—30日', '慕尼黑协定', '以领土让步寻求和平，危机仍在扩大。', '[[chamberlain|张伯伦]]与[[hitler|希特勒]]等在慕尼黑会晤。英、法、德、意四国签署协定，同意德国吞并捷克斯洛伐克苏台德地区；捷克斯洛伐克未参与决定。', '外交', ['chamberlain', 'hitler', 'germany'], 'iwm'),
]
