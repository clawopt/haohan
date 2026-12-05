import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'ussr', 7, '1943年7月5日—8月23日', '库尔斯克战役', '苏军进一步掌握战略主动权。', '[[germany|德国]]对库尔斯克突出部发动进攻，苏军防御成功后展开反攻。战役进一步削弱了德国在东线的进攻能力。', '战役', ['stalin', 'germany'], 'wwii'),
]
