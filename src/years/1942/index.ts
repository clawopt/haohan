import type { Entity, HistoryEvent } from '../../data'
import { entities1942 } from './people'
import { cnEvents1942 } from './cn'
import { ukEvents1942 } from './uk'
import { geEvents1942 } from './ge'
import { jpEvents1942 } from './jp'
import { ruEvents1942 } from './ru'
import { usEvents1942 } from './us'
import { frEvents1942 } from './fr'

// 1942 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1942: Record<string, { name: string; url: string }> = {}

export const events1942: HistoryEvent[] = [
  ...cnEvents1942,
  ...ukEvents1942,
  ...geEvents1942,
  ...jpEvents1942,
  ...ruEvents1942,
  ...usEvents1942,
  ...frEvents1942,
]

export { entities1942 }
export type { Entity }
