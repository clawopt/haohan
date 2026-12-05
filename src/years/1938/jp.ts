import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1938 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1938-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1938: HistoryEvent[] = [
  legacyEvent(1938, 'japan', 4, '1938年4月1日（公布）', '国家总动员法', '战争动员深入经济和社会。', '日本公布《国家总动员法》，扩大政府对劳动力、物资和经济的控制。该法于5月5日施行，为持续侵略战争提供动员体制。', '政治', ['hirohito'], 'wwii'),
]
