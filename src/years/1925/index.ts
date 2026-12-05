import type { Entity, HistoryEvent } from '../../data'
import { entities1925 } from './people'
import { cnEvents1925, cnSources1925 } from './cn'
import { jpEvents1925, jpSources1925 } from './jp'
import { krEvents1925, krSources1925 } from './kr'
import { ruEvents1925, ruSources1925 } from './ru'
import { ukEvents1925, ukSources1925 } from './uk'
import { geEvents1925, geSources1925 } from './ge'
import { frEvents1925, frSources1925 } from './fr'
import { usEvents1925, usSources1925 } from './us'
import { itEvents1925, itSources1925 } from './it'

// 1925 年沿用九国名单：五卅反帝高潮与洛迦诺和解之年。
export const sources1925: Record<string, { name: string; url: string }> = {
  ...cnSources1925,
  ...jpSources1925,
  ...krSources1925,
  ...ruSources1925,
  ...ukSources1925,
  ...geSources1925,
  ...frSources1925,
  ...usSources1925,
  ...itSources1925,
}

export const events1925: HistoryEvent[] = [
  ...cnEvents1925,
  ...jpEvents1925,
  ...krEvents1925,
  ...ruEvents1925,
  ...ukEvents1925,
  ...geEvents1925,
  ...frEvents1925,
  ...usEvents1925,
  ...itEvents1925,
]

export { entities1925 }
export type { Entity }
