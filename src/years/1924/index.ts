import type { Entity, HistoryEvent } from '../../data'
import { entities1924 } from './people'
import { cnEvents1924, cnSources1924 } from './cn'
import { jpEvents1924, jpSources1924 } from './jp'
import { krEvents1924, krSources1924 } from './kr'
import { ruEvents1924, ruSources1924 } from './ru'
import { ukEvents1924, ukSources1924 } from './uk'
import { geEvents1924, geSources1924 } from './ge'
import { frEvents1924, frSources1924 } from './fr'
import { usEvents1924, usSources1924 } from './us'
import { itEvents1924, itSources1924 } from './it'

// 1924 年沿用九国名单：大革命开局与欧洲和解窗口期。
export const sources1924: Record<string, { name: string; url: string }> = {
  ...cnSources1924,
  ...jpSources1924,
  ...krSources1924,
  ...ruSources1924,
  ...ukSources1924,
  ...geSources1924,
  ...frSources1924,
  ...usSources1924,
  ...itSources1924,
}

export const events1924: HistoryEvent[] = [
  ...cnEvents1924,
  ...jpEvents1924,
  ...krEvents1924,
  ...ruEvents1924,
  ...ukEvents1924,
  ...geEvents1924,
  ...frEvents1924,
  ...usEvents1924,
  ...itEvents1924,
]

export { entities1924 }
export type { Entity }
