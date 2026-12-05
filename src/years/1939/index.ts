import type { Entity, HistoryEvent } from '../../data'
import { entities1939 } from './people'
import { cnEvents1939 } from './cn'
import { ukEvents1939 } from './uk'
import { geEvents1939 } from './ge'
import { jpEvents1939 } from './jp'
import { ruEvents1939 } from './ru'
import { usEvents1939 } from './us'
import { frEvents1939 } from './fr'

// 1939 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1939: Record<string, { name: string; url: string }> = {}

export const events1939: HistoryEvent[] = [
  ...cnEvents1939,
  ...ukEvents1939,
  ...geEvents1939,
  ...jpEvents1939,
  ...ruEvents1939,
  ...usEvents1939,
  ...frEvents1939,
]

export { entities1939 }
export type { Entity }
