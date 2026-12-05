import type { Entity, HistoryEvent } from '../../data'
import { entities1931 } from './people'
import { cnEvents1931, cnSources1931 } from './cn'
import { jpEvents1931, jpSources1931 } from './jp'
import { krEvents1931, krSources1931 } from './kr'
import { ruEvents1931, ruSources1931 } from './ru'
import { ukEvents1931, ukSources1931 } from './uk'
import { geEvents1931, geSources1931 } from './ge'
import { frEvents1931, frSources1931 } from './fr'
import { usEvents1931, usSources1931 } from './us'
import { itEvents1931, itSources1931 } from './it'

// 1931 年沿用九国名单：九一八事变与东北沦陷、中华苏维埃共和国成立、三次反围剿、日本再禁金、
// 英国工党分裂与放弃金本位、德国银行危机、胡佛缓债令之年。
export const sources1931: Record<string, { name: string; url: string }> = {
  ...cnSources1931,
  ...jpSources1931,
  ...krSources1931,
  ...ruSources1931,
  ...ukSources1931,
  ...geSources1931,
  ...frSources1931,
  ...usSources1931,
  ...itSources1931,
}

export const events1931: HistoryEvent[] = [
  ...cnEvents1931,
  ...jpEvents1931,
  ...krEvents1931,
  ...ruEvents1931,
  ...ukEvents1931,
  ...geEvents1931,
  ...frEvents1931,
  ...usEvents1931,
  ...itEvents1931,
]

export { entities1931 }
export type { Entity }
