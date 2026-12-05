import type { Entity, HistoryEvent } from '../../data'
import { entities1929 } from './people'
import { cnEvents1929, cnSources1929 } from './cn'
import { jpEvents1929, jpSources1929 } from './jp'
import { krEvents1929, krSources1929 } from './kr'
import { ruEvents1929, ruSources1929 } from './ru'
import { ukEvents1929, ukSources1929 } from './uk'
import { geEvents1929, geSources1929 } from './ge'
import { frEvents1929, frSources1929 } from './fr'
import { usEvents1929, usSources1929 } from './us'
import { itEvents1929, itSources1929 } from './it'

// 1929 年沿用九国名单：华尔街股灾与大萧条降临、中东路冲突、杨格计划、拉特兰条约与光州学生运动之年。
export const sources1929: Record<string, { name: string; url: string }> = {
  ...cnSources1929,
  ...jpSources1929,
  ...krSources1929,
  ...ruSources1929,
  ...ukSources1929,
  ...geSources1929,
  ...frSources1929,
  ...usSources1929,
  ...itSources1929,
}

export const events1929: HistoryEvent[] = [
  ...cnEvents1929,
  ...jpEvents1929,
  ...krEvents1929,
  ...ruEvents1929,
  ...ukEvents1929,
  ...geEvents1929,
  ...frEvents1929,
  ...usEvents1929,
  ...itEvents1929,
]

export { entities1929 }
export type { Entity }
