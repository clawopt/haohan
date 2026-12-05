import type { Entity, HistoryEvent } from '../../data'
import { entities1912 } from './people'
import { cnEvents1912, cnSources1912 } from './cn'
import { jpEvents1912, jpSources1912 } from './jp'
import { krEvents1912, krSources1912 } from './kr'
import { ruEvents1912, ruSources1912 } from './ru'
import { ukEvents1912, ukSources1912 } from './uk'
import { geEvents1912, geSources1912 } from './ge'
import { frEvents1912, frSources1912 } from './fr'
import { usEvents1912, usSources1912 } from './us'
import { itEvents1912, itSources1912 } from './it'
import { ahEvents1912, ahSources1912 } from './ah'
import { otEvents1912, otSources1912 } from './ot'

export const sources1912: Record<string, { name: string; url: string }> = {
  ...cnSources1912,
  ...jpSources1912,
  ...krSources1912,
  ...ruSources1912,
  ...ukSources1912,
  ...geSources1912,
  ...frSources1912,
  ...usSources1912,
  ...itSources1912,
  ...ahSources1912,
  ...otSources1912,
}

export const events1912: HistoryEvent[] = [
  ...cnEvents1912,
  ...jpEvents1912,
  ...krEvents1912,
  ...ruEvents1912,
  ...ukEvents1912,
  ...geEvents1912,
  ...frEvents1912,
  ...usEvents1912,
  ...itEvents1912,
  ...ahEvents1912,
  ...otEvents1912,
]

export { entities1912 }
export type { Entity }
