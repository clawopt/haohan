import type { Entity, HistoryEvent } from '../../data'
import { entities1940 } from './people'
import { cnEvents1940 } from './cn'
import { ukEvents1940 } from './uk'
import { geEvents1940 } from './ge'
import { jpEvents1940 } from './jp'
import { ruEvents1940 } from './ru'
import { usEvents1940 } from './us'
import { frEvents1940 } from './fr'

// 1940 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1940: Record<string, { name: string; url: string }> = {}

export const events1940: HistoryEvent[] = [
  ...cnEvents1940,
  ...ukEvents1940,
  ...geEvents1940,
  ...jpEvents1940,
  ...ruEvents1940,
  ...usEvents1940,
  ...frEvents1940,
]

export { entities1940 }
export type { Entity }
