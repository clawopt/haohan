import type { Entity, HistoryEvent } from '../../data'
import { entities1919 } from './people'
import { cnEvents1919, cnSources1919 } from './cn'
import { jpEvents1919, jpSources1919 } from './jp'
import { krEvents1919, krSources1919 } from './kr'
import { ruEvents1919, ruSources1919 } from './ru'
import { ukEvents1919, ukSources1919 } from './uk'
import { geEvents1919, geSources1919 } from './ge'
import { frEvents1919, frSources1919 } from './fr'
import { usEvents1919, usSources1919 } from './us'
import { itEvents1919, itSources1919 } from './it'

// 1919 年起奥匈帝国与奥斯曼帝国已解体，跟踪名单收缩为九个国家。
export const sources1919: Record<string, { name: string; url: string }> = {
  ...cnSources1919,
  ...jpSources1919,
  ...krSources1919,
  ...ruSources1919,
  ...ukSources1919,
  ...geSources1919,
  ...frSources1919,
  ...usSources1919,
  ...itSources1919,
}

export const events1919: HistoryEvent[] = [
  ...cnEvents1919,
  ...jpEvents1919,
  ...krEvents1919,
  ...ruEvents1919,
  ...ukEvents1919,
  ...geEvents1919,
  ...frEvents1919,
  ...usEvents1919,
  ...itEvents1919,
]

export { entities1919 }
export type { Entity }
