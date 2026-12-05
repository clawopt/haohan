import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1944 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1944-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1944: HistoryEvent[] = [
  legacyEvent(1944, 'britain', 6, '1944年6月6日', '盟军诺曼底登陆', '欧洲西线第二战场开辟。', '英国、[[usa|美国]]、加拿大等盟军在法国诺曼底登陆，开启解放西北欧的战役。[[china|中国]]此时正处于豫湘桂战役的艰难阶段。', '战役', ['usa', 'france', 'china', 'churchill'], 'iwm'),
]
