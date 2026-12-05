import type { Entity, HistoryEvent } from '../../data'
import { entities1932 } from './people'
import { cnEvents1932, cnSources1932 } from './cn'
import { jpEvents1932, jpSources1932 } from './jp'
import { krEvents1932, krSources1932 } from './kr'
import { ruEvents1932, ruSources1932 } from './ru'
import { ukEvents1932, ukSources1932 } from './uk'
import { geEvents1932, geSources1932 } from './ge'
import { frEvents1932, frSources1932 } from './fr'
import { usEvents1932, usSources1932 } from './us'
import { itEvents1932, itSources1932 } from './it'

// 1932 年沿用九国名单：一·二八淞沪抗战、伪满洲国成立、宁都会议与中苏复交，
// 日本血盟团与五一五事件终结政党内阁，德国总统选举与纳粹成第一大党，
// 英国渥太华帝国特惠制、法国白里安之死、美国罗斯福当选、意大利统制经济固化之年。
export const sources1932: Record<string, { name: string; url: string }> = {
  ...cnSources1932,
  ...jpSources1932,
  ...krSources1932,
  ...ruSources1932,
  ...ukSources1932,
  ...geSources1932,
  ...frSources1932,
  ...usSources1932,
  ...itSources1932,
}

export const events1932: HistoryEvent[] = [
  ...cnEvents1932,
  ...jpEvents1932,
  ...krEvents1932,
  ...ruEvents1932,
  ...ukEvents1932,
  ...geEvents1932,
  ...frEvents1932,
  ...usEvents1932,
  ...itEvents1932,
]

export { entities1932 }
export type { Entity }
