import type { Entity, HistoryEvent } from '../../data'
import { entities1917 } from './people'
import { cnEvents1917, cnSources1917 } from './cn'
import { jpEvents1917, jpSources1917 } from './jp'
import { krEvents1917, krSources1917 } from './kr'
import { ruEvents1917, ruSources1917 } from './ru'
import { ukEvents1917, ukSources1917 } from './uk'
import { geEvents1917, geSources1917 } from './ge'
import { frEvents1917, frSources1917 } from './fr'
import { usEvents1917, usSources1917 } from './us'
import { itEvents1917, itSources1917 } from './it'
import { ahEvents1917, ahSources1917 } from './ah'
import { otEvents1917, otSources1917 } from './ot'

export const sources1917: Record<string, { name: string; url: string }> = {
  ...cnSources1917,
  ...jpSources1917,
  ...krSources1917,
  ...ruSources1917,
  ...ukSources1917,
  ...geSources1917,
  ...frSources1917,
  ...usSources1917,
  ...itSources1917,
  ...ahSources1917,
  ...otSources1917,
}

export const events1917: HistoryEvent[] = [
  ...cnEvents1917,
  ...jpEvents1917,
  ...krEvents1917,
  ...ruEvents1917,
  ...ukEvents1917,
  ...geEvents1917,
  ...frEvents1917,
  ...usEvents1917,
  ...itEvents1917,
  ...ahEvents1917,
  ...otEvents1917,
]

export { entities1917 }
export type { Entity }
