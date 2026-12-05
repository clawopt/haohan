import type { Entity, HistoryEvent } from '../../data'
import { entities1918 } from './people'
import { cnEvents1918, cnSources1918 } from './cn'
import { jpEvents1918, jpSources1918 } from './jp'
import { krEvents1918, krSources1918 } from './kr'
import { ruEvents1918, ruSources1918 } from './ru'
import { ukEvents1918, ukSources1918 } from './uk'
import { geEvents1918, geSources1918 } from './ge'
import { frEvents1918, frSources1918 } from './fr'
import { usEvents1918, usSources1918 } from './us'
import { itEvents1918, itSources1918 } from './it'
import { ahEvents1918, ahSources1918 } from './ah'
import { otEvents1918, otSources1918 } from './ot'

export const sources1918: Record<string, { name: string; url: string }> = {
  ...cnSources1918,
  ...jpSources1918,
  ...krSources1918,
  ...ruSources1918,
  ...ukSources1918,
  ...geSources1918,
  ...frSources1918,
  ...usSources1918,
  ...itSources1918,
  ...ahSources1918,
  ...otSources1918,
}

export const events1918: HistoryEvent[] = [
  ...cnEvents1918,
  ...jpEvents1918,
  ...krEvents1918,
  ...ruEvents1918,
  ...ukEvents1918,
  ...geEvents1918,
  ...frEvents1918,
  ...usEvents1918,
  ...itEvents1918,
  ...ahEvents1918,
  ...otEvents1918,
]

export { entities1918 }
export type { Entity }
