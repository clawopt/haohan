import type { Entity, HistoryEvent } from '../../data'
import { entities1927 } from './people'
import { cnEvents1927, cnSources1927 } from './cn'
import { jpEvents1927, jpSources1927 } from './jp'
import { krEvents1927, krSources1927 } from './kr'
import { ruEvents1927, ruSources1927 } from './ru'
import { ukEvents1927, ukSources1927 } from './uk'
import { geEvents1927, geSources1927 } from './ge'
import { frEvents1927, frSources1927 } from './fr'
import { usEvents1927, usSources1927 } from './us'
import { itEvents1927, itSources1927 } from './it'

// 1927 年沿用九国名单：国共分裂与三大起义、昭和金融恐慌与东方会议之年。
export const sources1927: Record<string, { name: string; url: string }> = {
  ...cnSources1927,
  ...jpSources1927,
  ...krSources1927,
  ...ruSources1927,
  ...ukSources1927,
  ...geSources1927,
  ...frSources1927,
  ...usSources1927,
  ...itSources1927,
}

export const events1927: HistoryEvent[] = [
  ...cnEvents1927,
  ...jpEvents1927,
  ...krEvents1927,
  ...ruEvents1927,
  ...ukEvents1927,
  ...geEvents1927,
  ...frEvents1927,
  ...usEvents1927,
  ...itEvents1927,
]

export { entities1927 }
export type { Entity }
