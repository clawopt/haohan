import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1949 年中国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1949-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const cnEvents1949: HistoryEvent[] = [
  legacyEvent(1949, 'china', 10, '1949年10月1日', '中华人民共和国成立', '开国大典，历史翻开新的篇章。', '[[mao|毛泽东]]在北京天安门城楼宣告[[prc|中华人民共和国]]中央人民政府成立，举行开国大典。中国政治与社会进入新的历史阶段。', '政治', ['mao', 'prc', 'zhouenlai'], 'ancient', { featured: true }),
]
