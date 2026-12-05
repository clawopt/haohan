import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年法国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const frEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'france', 6, '1943年6月3日', '法国民族解放委员会成立', '在阿尔及尔整合抵抗力量。', '法国民族解放委员会在阿尔及尔成立，[[degaulle|戴高乐]]等参与领导，成为重建法国国家权力的重要机构。', '政治', ['degaulle'], 'iwm'),
]
