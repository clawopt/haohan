import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1945 年美国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1945-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const usEvents1945: HistoryEvent[] = [
  legacyEvent(1945, 'usa', 4, '1945年4月12日', '罗斯福逝世，杜鲁门继任', '战争尚未结束，总统交接。', '[[roosevelt|罗斯福]]去世，副总统[[truman|杜鲁门]]继任。新总统随后参与波茨坦会议，并主持美国战争末期与战后政策。', '政治', ['roosevelt', 'truman'], 'state'),
  legacyEvent(1945, 'usa', 6, '1945年6月26日', '《联合国宪章》签署', '为战后的国际合作建立框架。', '包括[[china|中国]]、[[usa|美国]]、[[britain|英国]]、[[ussr|苏联]]与[[france|法国]]在内的代表在旧金山签署《联合国宪章》。宪章于10月24日生效。', '外交', ['china', 'britain', 'ussr', 'france'], 'state'),
]
