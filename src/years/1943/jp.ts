import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'japan', 2, '1943年2月7日（撤离完成）', '撤出瓜达尔卡纳尔', '太平洋战略主动权逐步转移。', '日本从瓜达尔卡纳尔撤离残余部队。[[usa|美军]]随后确认岛上主要抵抗结束，盟军在太平洋的攻势继续展开。', '战役', ['usa'], 'wwii'),
]
