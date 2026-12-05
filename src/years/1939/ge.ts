import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1939 年德国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1939-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const geEvents1939: HistoryEvent[] = [
  legacyEvent(1939, 'germany', 9, '1939年9月1日', '德国入侵波兰', '第二次世界大战欧洲战事爆发。', '[[hitler|希特勒]]统治下的德国进攻波兰，欧洲战事全面爆发。两天后[[britain|英国]]与[[france|法国]]对德宣战。', '战役', ['hitler', 'britain', 'france'], 'iwm'),
]
