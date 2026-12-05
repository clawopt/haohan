import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1944 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1944-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1944: HistoryEvent[] = [
  legacyEvent(1944, 'usa', 6, '1944年6月6日', '美军参加诺曼底登陆', '跨越海峡，向欧洲大陆进军。', '美军与[[britain|英国]]、加拿大等盟军联合登陆[[france|法国]]诺曼底，西线攻势与[[ussr|苏军]]东线反攻共同压缩德国控制区。', '战役', ['britain', 'france', 'ussr'], 'wwii'),
]
