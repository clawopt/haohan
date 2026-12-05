import type { Entity, HistoryEvent } from '../../data'
import { entities1944 } from './people'
import { cnEvents1944 } from './cn'
import { ukEvents1944 } from './uk'
import { geEvents1944 } from './ge'
import { jpEvents1944 } from './jp'
import { ruEvents1944 } from './ru'
import { usEvents1944 } from './us'
import { frEvents1944 } from './fr'

// 1944 卷：由原 data.ts 内联 ev() 条目迁入，按国家分文件管理；事件 id 保持旧规则不变，
// 来源键（wwii/china/chronicle/iwm/state/evian/ancient）沿用 data.ts 共享源。
export const sources1944: Record<string, { name: string; url: string }> = {}

export const events1944: HistoryEvent[] = [
  ...cnEvents1944,
  ...ukEvents1944,
  ...geEvents1944,
  ...jpEvents1944,
  ...ruEvents1944,
  ...usEvents1944,
  ...frEvents1944,
]

export { entities1944 }
export type { Entity }
