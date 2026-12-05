import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1945 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1945-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1945: HistoryEvent[] = [
  legacyEvent(1945, 'britain', 5, '1945年5月8日', '欧洲胜利日', '英国庆祝欧洲战事结束。', '[[germany|德国]]无条件投降在欧洲生效，[[churchill|丘吉尔]]向全国宣布胜利。对[[japan|日本]]的战争此时仍未结束。', '外交', ['churchill', 'germany', 'japan'], 'iwm'),
  legacyEvent(1945, 'britain', 7, '1945年7月26日', '工党赢得大选', '艾德礼接替丘吉尔任首相。', '英国大选结果公布，工党获胜，艾德礼接替[[churchill|丘吉尔]]。英国的战后重建政策由此进入新的阶段。', '政治', ['churchill'], 'iwm'),
]
