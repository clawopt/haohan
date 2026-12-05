import type { Entity, HistoryEvent } from '../../data'
import { entities1910 } from './people'
import { cnEvents1910, cnSources1910 } from './cn'
import { jpEvents1910, jpSources1910 } from './jp'
import { krEvents1910, krSources1910 } from './kr'
import { ruEvents1910, ruSources1910 } from './ru'
import { ukEvents1910, ukSources1910 } from './uk'
import { geEvents1910, geSources1910 } from './ge'
import { frEvents1910, frSources1910 } from './fr'
import { usEvents1910, usSources1910 } from './us'
import { itEvents1910, itSources1910 } from './it'
import { ahEvents1910, ahSources1910 } from './ah'
import { otEvents1910, otSources1910 } from './ot'

export const sources1910: Record<string, { name: string; url: string }> = {
  ...cnSources1910,
  ...jpSources1910,
  ...krSources1910,
  ...ruSources1910,
  ...ukSources1910,
  ...geSources1910,
  ...frSources1910,
  ...usSources1910,
  ...itSources1910,
  ...ahSources1910,
  ...otSources1910,
}

export const events1910: HistoryEvent[] = [
  ...cnEvents1910,
  ...jpEvents1910,
  ...krEvents1910,
  ...ruEvents1910,
  ...ukEvents1910,
  ...geEvents1910,
  ...frEvents1910,
  ...usEvents1910,
  ...itEvents1910,
  ...ahEvents1910,
  ...otEvents1910,
]

export { entities1910 }
export type { Entity }
