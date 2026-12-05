import type { Entity, HistoryEvent } from '../../data'
import { entities1915 } from './people'
import { cnEvents1915, cnSources1915 } from './cn'
import { jpEvents1915, jpSources1915 } from './jp'
import { krEvents1915, krSources1915 } from './kr'
import { ruEvents1915, ruSources1915 } from './ru'
import { ukEvents1915, ukSources1915 } from './uk'
import { geEvents1915, geSources1915 } from './ge'
import { frEvents1915, frSources1915 } from './fr'
import { usEvents1915, usSources1915 } from './us'
import { itEvents1915, itSources1915 } from './it'
import { ahEvents1915, ahSources1915 } from './ah'
import { otEvents1915, otSources1915 } from './ot'

export const sources1915: Record<string, { name: string; url: string }> = {
  ...cnSources1915,
  ...jpSources1915,
  ...krSources1915,
  ...ruSources1915,
  ...ukSources1915,
  ...geSources1915,
  ...frSources1915,
  ...usSources1915,
  ...itSources1915,
  ...ahSources1915,
  ...otSources1915,
}

export const events1915: HistoryEvent[] = [
  ...cnEvents1915,
  ...jpEvents1915,
  ...krEvents1915,
  ...ruEvents1915,
  ...ukEvents1915,
  ...geEvents1915,
  ...frEvents1915,
  ...usEvents1915,
  ...itEvents1915,
  ...ahEvents1915,
  ...otEvents1915,
]

export { entities1915 }
export type { Entity }
