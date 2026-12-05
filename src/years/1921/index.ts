import type { Entity, HistoryEvent } from '../../data'
import { entities1921 } from './people'
import { cnEvents1921, cnSources1921 } from './cn'
import { jpEvents1921, jpSources1921 } from './jp'
import { krEvents1921, krSources1921 } from './kr'
import { ruEvents1921, ruSources1921 } from './ru'
import { ukEvents1921, ukSources1921 } from './uk'
import { geEvents1921, geSources1921 } from './ge'
import { frEvents1921, frSources1921 } from './fr'
import { usEvents1921, usSources1921 } from './us'
import { itEvents1921, itSources1921 } from './it'

// 1921 年沿用九国名单：奥匈、奥斯曼解体后不再单列。
export const sources1921: Record<string, { name: string; url: string }> = {
  ...cnSources1921,
  ...jpSources1921,
  ...krSources1921,
  ...ruSources1921,
  ...ukSources1921,
  ...geSources1921,
  ...frSources1921,
  ...usSources1921,
  ...itSources1921,
}

export const events1921: HistoryEvent[] = [
  ...cnEvents1921,
  ...jpEvents1921,
  ...krEvents1921,
  ...ruEvents1921,
  ...ukEvents1921,
  ...geEvents1921,
  ...frEvents1921,
  ...usEvents1921,
  ...itEvents1921,
]

export { entities1921 }
export type { Entity }
