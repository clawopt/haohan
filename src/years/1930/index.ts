import type { Entity, HistoryEvent } from '../../data'
import { entities1930 } from './people'
import { cnEvents1930, cnSources1930 } from './cn'
import { jpEvents1930, jpSources1930 } from './jp'
import { krEvents1930, krSources1930 } from './kr'
import { ruEvents1930, ruSources1930 } from './ru'
import { ukEvents1930, ukSources1930 } from './uk'
import { geEvents1930, geSources1930 } from './ge'
import { frEvents1930, frSources1930 } from './fr'
import { usEvents1930, usSources1930 } from './us'
import { itEvents1930, itSources1930 } from './it'

// 1930 年沿用九国名单：中原大战、昭和恐慌与金解禁、全盘集体化、纳粹九月大选崛起、食盐进军之年。
export const sources1930: Record<string, { name: string; url: string }> = {
  ...cnSources1930,
  ...jpSources1930,
  ...krSources1930,
  ...ruSources1930,
  ...ukSources1930,
  ...geSources1930,
  ...frSources1930,
  ...usSources1930,
  ...itSources1930,
}

export const events1930: HistoryEvent[] = [
  ...cnEvents1930,
  ...jpEvents1930,
  ...krEvents1930,
  ...ruEvents1930,
  ...ukEvents1930,
  ...geEvents1930,
  ...frEvents1930,
  ...usEvents1930,
  ...itEvents1930,
]

export { entities1930 }
export type { Entity }
