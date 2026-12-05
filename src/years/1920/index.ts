import type { Entity, HistoryEvent } from '../../data'
import { entities1920 } from './people'
import { cnEvents1920, cnSources1920 } from './cn'
import { jpEvents1920, jpSources1920 } from './jp'
import { krEvents1920, krSources1920 } from './kr'
import { ruEvents1920, ruSources1920 } from './ru'
import { ukEvents1920, ukSources1920 } from './uk'
import { geEvents1920, geSources1920 } from './ge'
import { frEvents1920, frSources1920 } from './fr'
import { usEvents1920, usSources1920 } from './us'
import { itEvents1920, itSources1920 } from './it'

// 1920 年沿用 1919 年九国名单：奥匈、奥斯曼解体后不再单列。
export const sources1920: Record<string, { name: string; url: string }> = {
  ...cnSources1920,
  ...jpSources1920,
  ...krSources1920,
  ...ruSources1920,
  ...ukSources1920,
  ...geSources1920,
  ...frSources1920,
  ...usSources1920,
  ...itSources1920,
}

export const events1920: HistoryEvent[] = [
  ...cnEvents1920,
  ...jpEvents1920,
  ...krEvents1920,
  ...ruEvents1920,
  ...ukEvents1920,
  ...geEvents1920,
  ...frEvents1920,
  ...usEvents1920,
  ...itEvents1920,
]

export { entities1920 }
export type { Entity }
