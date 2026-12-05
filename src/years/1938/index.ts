import type { Entity, HistoryEvent } from '../../data'
import { entities1938 } from './people'
import { cnEvents1938 } from './cn'
import { ukEvents1938 } from './uk'
import { geEvents1938 } from './ge'
import { jpEvents1938 } from './jp'
import { ruEvents1938 } from './ru'
import { usEvents1938 } from './us'
import { frEvents1938 } from './fr'

// 1938 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1938: Record<string, { name: string; url: string }> = {}

export const events1938: HistoryEvent[] = [
  ...cnEvents1938,
  ...ukEvents1938,
  ...geEvents1938,
  ...jpEvents1938,
  ...ruEvents1938,
  ...usEvents1938,
  ...frEvents1938,
]

export { entities1938 }
export type { Entity }
