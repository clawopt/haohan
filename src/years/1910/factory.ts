import type { Category, CountryId, HistoryEvent } from '../../data'

// 1910 年国别文件共用的事件工厂。无可靠日期的事件只给月份，
// 自动落 precision='month'，严禁在调用方补造具体日期。
const code: Record<CountryId, string> = {
  china: 'cn', japan: 'jp', korea: 'kr', usa: 'us', ussr: 'su', russia: 'ru',
  germany: 'ge', britain: 'uk', france: 'fr', italy: 'it', austriahungary: 'ah',
  ottoman: 'ot', egypt: 'eg', greece: 'gr', rome: 'ro', persia: 'pe', abbasid: 'ab',
}

export interface RecordOptions extends Partial<HistoryEvent> {
  day?: number
  actors?: string[]
  references?: string[]
}

export function createRecorder(country: CountryId) {
  return function record(
    slug: string,
    month: number,
    category: Category,
    title: string,
    summary: string,
    detail: string,
    source: string,
    evidenceNote: string,
    options: RecordOptions = {},
  ): HistoryEvent {
    const { day, actors, references, precision, ...rest } = options
    return {
      id: `y1910-${code[country]}-${slug}`,
      year: 1910,
      month,
      country,
      day,
      date: day ? `1910年${month}月${day}日` : `1910年${month}月（未定日）`,
      precision: precision ?? (day ? 'day' : 'month'),
      archive: true,
      category,
      title,
      summary,
      detail,
      source,
      references,
      evidenceNote,
      entities: [...new Set([country, ...(actors ?? [])])],
      factions: [],
      topicIds: [],
      ...rest,
    }
  }
}

// 俄国企事沿用儒略历的来源，统一在 evidenceNote 中说明换算口径。
export const julianNote = '俄国原始档案与同期报刊多用儒略历，本条采用格里高利历日期（19—20世纪初两历相差13天），并在正文中说明；未调阅原始档案。'
export const monthOnlyNote = '该事件仅有月份级可靠来源，未获可交叉核验的具体日期，按月级记录，不补造日期。'
export const secondaryNote = '依据主流百科条目、国家机构年表与学术机构资料互证的二手整理，日期采用通行说法；未逐件校读原始档案。'
