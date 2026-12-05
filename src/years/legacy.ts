import type { Category, CountryId, HistoryEvent } from '../data'

// 1936—1949 早期卷内联事件的旧工厂，从原 src/data.ts 的 ev() 原样迁入。
// id 规则 `${country}-${year}-${month}-${title}` 与已预渲染的事件页 URL 绑定，
// 迁移中必须逐字保留，不得切换为 factory.ts 的 yYYYY-xx-slug 规则。
export function legacyEvent(
  year: number, country: CountryId, month: number, date: string,
  title: string, summary: string, detail: string, category: Category,
  ids: string[] = [], source = 'wwii', extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `${country}-${year}-${month}-${title}`, year, country, month, date, title, summary, detail, category,
    entities: [...new Set([country, ...ids])], source, ...extra,
    topicIds: extra.topicIds ?? [],
  }
}
