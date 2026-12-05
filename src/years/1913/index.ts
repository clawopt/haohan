import type { Entity, HistoryEvent } from '../../data'
import { entities1913 } from './people'
import { cnEvents1913, cnSources1913 } from './cn'
import { jpEvents1913, jpSources1913 } from './jp'
import { krEvents1913, krSources1913 } from './kr'
import { ruEvents1913, ruSources1913 } from './ru'
import { ukEvents1913, ukSources1913 } from './uk'
import { geEvents1913, geSources1913 } from './ge'
import { frEvents1913, frSources1913 } from './fr'
import { usEvents1913, usSources1913 } from './us'
import { itEvents1913, itSources1913 } from './it'
import { ahEvents1913, ahSources1913 } from './ah'
import { otEvents1913, otSources1913 } from './ot'

export const sources1913: Record<string, { name: string; url: string }> = {
  ...cnSources1913,
  ...jpSources1913,
  ...krSources1913,
  ...ruSources1913,
  ...ukSources1913,
  ...geSources1913,
  ...frSources1913,
  ...usSources1913,
  ...itSources1913,
  ...ahSources1913,
  ...otSources1913,
}

export const events1913: HistoryEvent[] = [
  ...cnEvents1913,
  ...jpEvents1913,
  ...krEvents1913,
  ...ruEvents1913,
  ...ukEvents1913,
  ...geEvents1913,
  ...frEvents1913,
  ...usEvents1913,
  ...itEvents1913,
  ...ahEvents1913,
  ...otEvents1913,
]

export { entities1913 }
export type { Entity }
