import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1944 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1944-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1944: HistoryEvent[] = [
  legacyEvent(1944, 'japan', 7, '1944年7月9日', '塞班岛战役结束', '美军获得逼近日本本土的基地。', '[[usa|美军]]占领塞班岛，使对日本本土进行远程战略轰炸获得新的基地。日本国内政局随失败而发生变化。', '战役', ['usa', 'hirohito'], 'wwii'),
]
