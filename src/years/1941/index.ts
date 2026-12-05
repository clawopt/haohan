import type { Entity, HistoryEvent } from '../../data'
import { entities1941 } from './people'
import { cnEvents1941 } from './cn'
import { ukEvents1941 } from './uk'
import { geEvents1941 } from './ge'
import { jpEvents1941 } from './jp'
import { ruEvents1941 } from './ru'
import { usEvents1941 } from './us'
import { frEvents1941 } from './fr'

// 1941 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1941: Record<string, { name: string; url: string }> = {}

export const events1941: HistoryEvent[] = [
  ...cnEvents1941,
  ...ukEvents1941,
  ...geEvents1941,
  ...jpEvents1941,
  ...ruEvents1941,
  ...usEvents1941,
  ...frEvents1941,
]

export { entities1941 }
export type { Entity }
