import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'britain', 10, '1942年10月23日—11月11日', '第二次阿拉曼战役', '北非战局的重要转折。', '英联邦军队在埃及阿拉曼发动攻势，击败德意军队，推动轴心国从北非撤退。', '战役', ['churchill', 'germany'], 'iwm'),
]
