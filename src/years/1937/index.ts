import type { Entity, HistoryEvent } from '../../data'
import { entities1937 } from './people'
import { eventOrder1937 } from './order1937'
import { sourceOrder1937 } from './sourceOrder1937'
import { cnSources1937, cnEvents1937 } from './cn'
import { jpSources1937, jpEvents1937 } from './jp'
import { krSources1937, krEvents1937 } from './kr'
import { usSources1937, usEvents1937 } from './us'
import { ruSources1937, ruEvents1937 } from './ru'
import { geSources1937, geEvents1937 } from './ge'
import { ukSources1937, ukEvents1937 } from './uk'
import { frSources1937, frEvents1937 } from './fr'

// 1937 卷：1—12 月逐月国别记录按国家分文件管理（含 1 月档案实体与全面抗战主线内联条目）；事件 id 沿用旧月度规则。
const mergedSources1937: Record<string, { name: string; url: string }> = {
  ...cnSources1937,
  ...jpSources1937,
  ...krSources1937,
  ...usSources1937,
  ...ruSources1937,
  ...geSources1937,
  ...ukSources1937,
  ...frSources1937,
}

// sources 键序决定 /sources/ 史料目录与 llms 文件的渲染次序；sourceOrder1937 冻结重构前次序，加载期断言键集合一致。
if (sourceOrder1937.length !== Object.keys(mergedSources1937).length
  || sourceOrder1937.some(key => !(key in mergedSources1937))) {
  throw new Error(`1937 sources 顺序冻结表与来源集合不一致：来源 ${Object.keys(mergedSources1937).length} 个，冻结表 ${sourceOrder1937.length} 个`)
}
export const sources1937: Record<string, { name: string; url: string }> = Object.fromEntries(
  sourceOrder1937.map(key => [key, mergedSources1937[key]]),
)

const mergedEvents1937: HistoryEvent[] = [
  ...cnEvents1937,
  ...jpEvents1937,
  ...krEvents1937,
  ...usEvents1937,
  ...ruEvents1937,
  ...geEvents1937,
  ...ukEvents1937,
  ...frEvents1937,
]

// 国别文件合并改变了同日期事件的原始相邻关系，而渲染层稳定排序的平局次序完全依赖本数组顺序。
// order1937.ts 逐字冻结重构前 timeline 月页的渲染顺序；加载期断言表与事件集合一一对应，防止后续增删事件时静默漂移。
const orderIndex1937 = new Map<string, number>(eventOrder1937.map((id, index) => [id, index]))
if (orderIndex1937.size !== mergedEvents1937.length || mergedEvents1937.some(event => !orderIndex1937.has(event.id))) {
  throw new Error(`1937 顺序冻结表与事件集合不一致：事件 ${mergedEvents1937.length} 条，冻结表 ${orderIndex1937.size} 条`)
}
const orderOf1937 = (id: string): number => {
  const index = orderIndex1937.get(id)
  if (index === undefined) throw new Error(`1937 顺序冻结表缺少事件 id：${id}`)
  return index
}
export const events1937: HistoryEvent[] = mergedEvents1937.sort((a, b) => orderOf1937(a.id) - orderOf1937(b.id))

export { entities1937 }
export type { Entity }
