import type { Entity, HistoryEvent } from '../../data'
import { entities1922 } from './people'
import { cnEvents1922, cnSources1922 } from './cn'
import { jpEvents1922, jpSources1922 } from './jp'
import { krEvents1922, krSources1922 } from './kr'
import { ruEvents1922, ruSources1922 } from './ru'
import { ukEvents1922, ukSources1922 } from './uk'
import { geEvents1922, geSources1922 } from './ge'
import { frEvents1922, frSources1922 } from './fr'
import { usEvents1922, usSources1922 } from './us'
import { itEvents1922, itSources1922 } from './it'

// 1922 年沿用九国名单：奥匈、奥斯曼解体后不再单列。
export const sources1922: Record<string, { name: string; url: string }> = {
  ...cnSources1922,
  ...jpSources1922,
  ...krSources1922,
  ...ruSources1922,
  ...ukSources1922,
  ...geSources1922,
  ...frSources1922,
  ...usSources1922,
  ...itSources1922,
}

export const events1922: HistoryEvent[] = [
  ...cnEvents1922,
  ...jpEvents1922,
  ...krEvents1922,
  ...ruEvents1922,
  ...ukEvents1922,
  ...geEvents1922,
  ...frEvents1922,
  ...usEvents1922,
  ...itEvents1922,
]

export { entities1922 }
export type { Entity }
