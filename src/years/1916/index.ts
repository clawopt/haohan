import type { Entity, HistoryEvent } from '../../data'
import { entities1916 } from './people'
import { cnEvents1916, cnSources1916 } from './cn'
import { jpEvents1916, jpSources1916 } from './jp'
import { krEvents1916, krSources1916 } from './kr'
import { ruEvents1916, ruSources1916 } from './ru'
import { ukEvents1916, ukSources1916 } from './uk'
import { geEvents1916, geSources1916 } from './ge'
import { frEvents1916, frSources1916 } from './fr'
import { usEvents1916, usSources1916 } from './us'
import { itEvents1916, itSources1916 } from './it'
import { ahEvents1916, ahSources1916 } from './ah'
import { otEvents1916, otSources1916 } from './ot'

export const sources1916: Record<string, { name: string; url: string }> = {
  ...cnSources1916,
  ...jpSources1916,
  ...krSources1916,
  ...ruSources1916,
  ...ukSources1916,
  ...geSources1916,
  ...frSources1916,
  ...usSources1916,
  ...itSources1916,
  ...ahSources1916,
  ...otSources1916,
}

export const events1916: HistoryEvent[] = [
  ...cnEvents1916,
  ...jpEvents1916,
  ...krEvents1916,
  ...ruEvents1916,
  ...ukEvents1916,
  ...geEvents1916,
  ...frEvents1916,
  ...usEvents1916,
  ...itEvents1916,
  ...ahEvents1916,
  ...otEvents1916,
]

export { entities1916 }
export type { Entity }
