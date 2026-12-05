import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1944 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1944-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1944: HistoryEvent[] = [
  legacyEvent(1944, 'ussr', 6, '1944年6月22日起', '“巴格拉季昂”行动', '苏军发动大规模夏季攻势。', '苏军在白俄罗斯地区展开进攻，重创[[germany|德国]]中央集团军群，随后继续向西推进。', '战役', ['stalin', 'germany'], 'wwii'),
]
