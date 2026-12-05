import type { Entity, HistoryEvent } from '../../data'
import { entities1911 } from './people'
import { cnEvents1911, cnSources1911 } from './cn'
import { jpEvents1911, jpSources1911 } from './jp'
import { krEvents1911, krSources1911 } from './kr'
import { ruEvents1911, ruSources1911 } from './ru'
import { ukEvents1911, ukSources1911 } from './uk'
import { geEvents1911, geSources1911 } from './ge'
import { frEvents1911, frSources1911 } from './fr'
import { usEvents1911, usSources1911 } from './us'
import { itEvents1911, itSources1911 } from './it'
import { ahEvents1911, ahSources1911 } from './ah'
import { otEvents1911, otSources1911 } from './ot'

export const sources1911: Record<string, { name: string; url: string }> = {
  ...cnSources1911,
  ...jpSources1911,
  ...krSources1911,
  ...ruSources1911,
  ...ukSources1911,
  ...geSources1911,
  ...frSources1911,
  ...usSources1911,
  ...itSources1911,
  ...ahSources1911,
  ...otSources1911,
}

export const events1911: HistoryEvent[] = [
  ...cnEvents1911,
  ...jpEvents1911,
  ...krEvents1911,
  ...ruEvents1911,
  ...ukEvents1911,
  ...geEvents1911,
  ...frEvents1911,
  ...usEvents1911,
  ...itEvents1911,
  ...ahEvents1911,
  ...otEvents1911,
]

export { entities1911 }
export type { Entity }
