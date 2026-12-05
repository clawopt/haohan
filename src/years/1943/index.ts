import type { Entity, HistoryEvent } from '../../data'
import { entities1943 } from './people'
import { cnEvents1943 } from './cn'
import { ukEvents1943 } from './uk'
import { geEvents1943 } from './ge'
import { jpEvents1943 } from './jp'
import { ruEvents1943 } from './ru'
import { usEvents1943 } from './us'
import { frEvents1943 } from './fr'

// 1943 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1943: Record<string, { name: string; url: string }> = {}

export const events1943: HistoryEvent[] = [
  ...cnEvents1943,
  ...ukEvents1943,
  ...geEvents1943,
  ...jpEvents1943,
  ...ruEvents1943,
  ...usEvents1943,
  ...frEvents1943,
]

export { entities1943 }
export type { Entity }
