import type { Entity, HistoryEvent } from '../../data'
import { entities1933 } from './people'
import { cnEvents1933, cnSources1933 } from './cn'
import { jpEvents1933, jpSources1933 } from './jp'
import { krEvents1933, krSources1933 } from './kr'
import { ruEvents1933, ruSources1933 } from './ru'
import { ukEvents1933, ukSources1933 } from './uk'
import { geEvents1933, geSources1933 } from './ge'
import { frEvents1933, frSources1933 } from './fr'
import { usEvents1933, usSources1933 } from './us'
import { itEvents1933, itSources1933 } from './it'

// 1933 年沿用九国名单：希特勒合法上台、国会纵火与授权法终结魏玛民主，
// 日本退出国联、长城抗战与塘沽协定蚕食华北，美国新政百日与废除禁酒令，
// 苏联大饥荒顶峰与美苏建交，英国廉价货币复苏，法国内阁动荡，意大利大国平衡外交之年。
export const sources1933: Record<string, { name: string; url: string }> = {
  ...cnSources1933,
  ...jpSources1933,
  ...krSources1933,
  ...ruSources1933,
  ...ukSources1933,
  ...geSources1933,
  ...frSources1933,
  ...usSources1933,
  ...itSources1933,
}

export const events1933: HistoryEvent[] = [
  ...cnEvents1933,
  ...jpEvents1933,
  ...krEvents1933,
  ...ruEvents1933,
  ...ukEvents1933,
  ...geEvents1933,
  ...frEvents1933,
  ...usEvents1933,
  ...itEvents1933,
]

export { entities1933 }
export type { Entity }
