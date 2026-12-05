import type { Entity, HistoryEvent } from '../../data'
import { entities1914 } from './people'
import { cnEvents1914, cnSources1914 } from './cn'
import { jpEvents1914, jpSources1914 } from './jp'
import { krEvents1914, krSources1914 } from './kr'
import { ruEvents1914, ruSources1914 } from './ru'
import { ukEvents1914, ukSources1914 } from './uk'
import { geEvents1914, geSources1914 } from './ge'
import { frEvents1914, frSources1914 } from './fr'
import { usEvents1914, usSources1914 } from './us'
import { itEvents1914, itSources1914 } from './it'
import { ahEvents1914, ahSources1914 } from './ah'
import { otEvents1914, otSources1914 } from './ot'

export const sources1914: Record<string, { name: string; url: string }> = {
  ...cnSources1914,
  ...jpSources1914,
  ...krSources1914,
  ...ruSources1914,
  ...ukSources1914,
  ...geSources1914,
  ...frSources1914,
  ...usSources1914,
  ...itSources1914,
  ...ahSources1914,
  ...otSources1914,
}

export const events1914: HistoryEvent[] = [
  ...cnEvents1914,
  ...jpEvents1914,
  ...krEvents1914,
  ...ruEvents1914,
  ...ukEvents1914,
  ...geEvents1914,
  ...frEvents1914,
  ...usEvents1914,
  ...itEvents1914,
  ...ahEvents1914,
  ...otEvents1914,
]

export { entities1914 }
export type { Entity }
