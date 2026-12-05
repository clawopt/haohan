import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1938 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1938-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1938: HistoryEvent[] = [
  legacyEvent(1938, 'germany', 3, '1938年3月12日—13日', '吞并奥地利', '纳粹德国进一步扩大版图。', '[[germany|德国]]军队进入奥地利，随后宣布合并。[[hitler|希特勒]]的扩张政策继续升级，欧洲战争风险不断增加。', '政治', ['hitler'], 'iwm'),
  legacyEvent(1938, 'germany', 11, '1938年11月9日—10日', '“水晶之夜”暴行', '对犹太人的迫害急剧升级。', '纳粹在德国及其控制地区实施反犹暴行，焚毁犹太会堂、破坏商店并逮捕大量犹太人。这是纳粹系统性迫害与大屠杀进程中的重要节点。', '政治', ['hitler'], 'wwii'),
]
