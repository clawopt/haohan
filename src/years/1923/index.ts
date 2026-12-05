import type { Entity, HistoryEvent } from '../../data'
import { entities1923 } from './people'
import { cnEvents1923, cnSources1923 } from './cn'
import { jpEvents1923, jpSources1923 } from './jp'
import { krEvents1923, krSources1923 } from './kr'
import { ruEvents1923, ruSources1923 } from './ru'
import { ukEvents1923, ukSources1923 } from './uk'
import { geEvents1923, geSources1923 } from './ge'
import { frEvents1923, frSources1923 } from './fr'
import { usEvents1923, usSources1923 } from './us'
import { itEvents1923, itSources1923 } from './it'

// 1923 年沿用九国名单：奥匈、奥斯曼解体后不再单列。
export const sources1923: Record<string, { name: string; url: string }> = {
  ...cnSources1923,
  ...jpSources1923,
  ...krSources1923,
  ...ruSources1923,
  ...ukSources1923,
  ...geSources1923,
  ...frSources1923,
  ...usSources1923,
  ...itSources1923,
}

export const events1923: HistoryEvent[] = [
  ...cnEvents1923,
  ...jpEvents1923,
  ...krEvents1923,
  ...ruEvents1923,
  ...ukEvents1923,
  ...geEvents1923,
  ...frEvents1923,
  ...usEvents1923,
  ...itEvents1923,
]

export { entities1923 }
export type { Entity }
