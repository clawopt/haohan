import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'britain', 11, '1943年11月22日—26日', '丘吉尔参加开罗会议', '与中美协商对日战争。', '[[churchill|丘吉尔]]与[[chiang|蒋介石]]、[[roosevelt|罗斯福]]讨论对日作战及东亚战后安排。12月1日《开罗宣言》公开发表。', '外交', ['churchill', 'chiang', 'roosevelt', 'china'], 'state'),
]
