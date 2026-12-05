import type { Entity, HistoryEvent } from '../../data'
import { entities1928 } from './people'
import { cnEvents1928, cnSources1928 } from './cn'
import { jpEvents1928, jpSources1928 } from './jp'
import { krEvents1928, krSources1928 } from './kr'
import { ruEvents1928, ruSources1928 } from './ru'
import { ukEvents1928, ukSources1928 } from './uk'
import { geEvents1928, geSources1928 } from './ge'
import { frEvents1928, frSources1928 } from './fr'
import { usEvents1928, usSources1928 } from './us'
import { itEvents1928, itSources1928 } from './it'

// 1928 年沿用九国名单：二次北伐、济南惨案、皇姑屯事件与东北易帜，非战公约在巴黎签署之年。
export const sources1928: Record<string, { name: string; url: string }> = {
  ...cnSources1928,
  ...jpSources1928,
  ...krSources1928,
  ...ruSources1928,
  ...ukSources1928,
  ...geSources1928,
  ...frSources1928,
  ...usSources1928,
  ...itSources1928,
}

export const events1928: HistoryEvent[] = [
  ...cnEvents1928,
  ...jpEvents1928,
  ...krEvents1928,
  ...ruEvents1928,
  ...ukEvents1928,
  ...geEvents1928,
  ...frEvents1928,
  ...usEvents1928,
  ...itEvents1928,
]

export { entities1928 }
export type { Entity }
