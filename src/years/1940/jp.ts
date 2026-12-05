import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1940 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1940-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1940: HistoryEvent[] = [
  legacyEvent(1940, 'japan', 9, '1940年9月27日', '三国同盟条约', '德、意、日轴心联盟形成。', '日本与[[germany|德国]]、意大利签署《三国同盟条约》，明确彼此的战略合作，战争的欧亚联系更加紧密。', '外交', ['germany', 'hirohito'], 'state'),
]
