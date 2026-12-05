import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1941 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1941-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1941: HistoryEvent[] = [
  legacyEvent(1941, 'britain', 8, '1941年8月14日', '大西洋宪章', '英美领导人提出战后秩序原则。', '[[churchill|丘吉尔]]与[[roosevelt|罗斯福]]会晤后发表共同宣言，提出民族自决、贸易合作与和平安全等原则。美国当时尚未正式参战。', '外交', ['churchill', 'roosevelt', 'usa'], 'state'),
]
