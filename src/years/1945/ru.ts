import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1945 年苏联：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1945-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ruEvents1945: HistoryEvent[] = [
  legacyEvent(1945, 'ussr', 2, '1945年2月4日—11日', '雅尔塔会议', '商讨战后欧洲与苏联对日参战。', '[[stalin|斯大林]]、[[roosevelt|罗斯福]]与[[churchill|丘吉尔]]在雅尔塔会晤，商讨战后欧洲秩序、联合国与苏联对日参战等议题。', '外交', ['stalin', 'roosevelt', 'churchill'], 'state'),
  legacyEvent(1945, 'ussr', 8, '1945年8月8日（宣战）· 9日（进攻）', '苏联对日宣战并出兵东北', '对关东军展开大规模进攻。', '苏联8月8日对[[japan|日本]]宣战，9日向中国东北等地区的日军发动进攻，重创关东军。这与中国持续抗战及太平洋战场攻势共同构成日本投降前的战争背景。', '战役', ['stalin', 'japan', 'china'], 'chronicle'),
]
