import type { Entity, HistoryEvent } from '../../data'
import { entities1926 } from './people'
import { cnEvents1926, cnSources1926 } from './cn'
import { jpEvents1926, jpSources1926 } from './jp'
import { krEvents1926, krSources1926 } from './kr'
import { ruEvents1926, ruSources1926 } from './ru'
import { ukEvents1926, ukSources1926 } from './uk'
import { geEvents1926, geSources1926 } from './ge'
import { frEvents1926, frSources1926 } from './fr'
import { usEvents1926, usSources1926 } from './us'
import { itEvents1926, itSources1926 } from './it'

// 1926 年沿用九国名单：北伐战争、英国总罢工与德国重返国联之年。
export const sources1926: Record<string, { name: string; url: string }> = {
  ...cnSources1926,
  ...jpSources1926,
  ...krSources1926,
  ...ruSources1926,
  ...ukSources1926,
  ...geSources1926,
  ...frSources1926,
  ...usSources1926,
  ...itSources1926,
}

export const events1926: HistoryEvent[] = [
  ...cnEvents1926,
  ...jpEvents1926,
  ...krEvents1926,
  ...ruEvents1926,
  ...ukEvents1926,
  ...geEvents1926,
  ...frEvents1926,
  ...usEvents1926,
  ...itEvents1926,
]

export { entities1926 }
export type { Entity }
