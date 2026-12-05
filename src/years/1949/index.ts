import type { Entity, HistoryEvent } from '../../data'
import { entities1949 } from './people'
import { cnEvents1949 } from './cn'
import { usEvents1949 } from './us'
import { ruEvents1949 } from './ru'
import { ukEvents1949 } from './uk'
import { frEvents1949 } from './fr'

// 1949 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1949: Record<string, { name: string; url: string }> = {}

export const events1949: HistoryEvent[] = [
  ...cnEvents1949,
  ...usEvents1949,
  ...ruEvents1949,
  ...ukEvents1949,
  ...frEvents1949,
]

export { entities1949 }
export type { Entity }
