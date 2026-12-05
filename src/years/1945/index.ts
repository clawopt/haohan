import type { Entity, HistoryEvent } from '../../data'
import { entities1945 } from './people'
import { cnEvents1945 } from './cn'
import { ukEvents1945 } from './uk'
import { geEvents1945 } from './ge'
import { jpEvents1945 } from './jp'
import { ruEvents1945 } from './ru'
import { usEvents1945 } from './us'
import { frEvents1945 } from './fr'

// 1945 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1945: Record<string, { name: string; url: string }> = {}

export const events1945: HistoryEvent[] = [
  ...cnEvents1945,
  ...ukEvents1945,
  ...geEvents1945,
  ...jpEvents1945,
  ...ruEvents1945,
  ...usEvents1945,
  ...frEvents1945,
]

export { entities1945 }
export type { Entity }
