import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1941 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1941-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1941: HistoryEvent[] = [
  legacyEvent(1941, 'germany', 6, '1941年6月22日', '“巴巴罗萨”行动', '德国入侵苏联，东线全面开战。', '[[germany|纳粹德国]]及其盟国向[[ussr|苏联]]发动进攻，撕毁互不侵犯条约。东线随后成为二战中规模最大、伤亡最严重的战场之一。', '战役', ['hitler', 'ussr', 'stalin'], 'wwii'),
]
