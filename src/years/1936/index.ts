import type { Entity, HistoryEvent } from '../../data'
import { eventOrder1936 } from './order1936'
import { sourceOrder1936 } from './sourceOrder1936'
import { cnSources1936, cnEvents1936 } from './cn'
import { jpSources1936, jpEvents1936 } from './jp'
import { krSources1936, krEvents1936 } from './kr'
import { usSources1936, usEvents1936 } from './us'
import { ruSources1936, ruEvents1936 } from './ru'
import { geSources1936, geEvents1936 } from './ge'
import { ukSources1936, ukEvents1936 } from './uk'
import { frSources1936, frEvents1936 } from './fr'

// 1936 卷：9—12 月逐月国别记录按国家分文件管理 + 西安事变起始日内联条目；事件 id 沿用旧月度规则。
const mergedSources1936: Record<string, { name: string; url: string }> = {
  ...cnSources1936,
  ...jpSources1936,
  ...krSources1936,
  ...usSources1936,
  ...ruSources1936,
  ...geSources1936,
  ...ukSources1936,
  ...frSources1936,
}

// sources 键序决定 /sources/ 史料目录与 llms 文件的渲染次序；sourceOrder1936 冻结重构前次序，加载期断言键集合一致。
if (sourceOrder1936.length !== Object.keys(mergedSources1936).length
  || sourceOrder1936.some(key => !(key in mergedSources1936))) {
  throw new Error(`1936 sources 顺序冻结表与来源集合不一致：来源 ${Object.keys(mergedSources1936).length} 个，冻结表 ${sourceOrder1936.length} 个`)
}
export const sources1936: Record<string, { name: string; url: string }> = Object.fromEntries(
  sourceOrder1936.map(key => [key, mergedSources1936[key]]),
)

const mergedEvents1936: HistoryEvent[] = [
  ...cnEvents1936,
  ...jpEvents1936,
  ...krEvents1936,
  ...usEvents1936,
  ...ruEvents1936,
  ...geEvents1936,
  ...ukEvents1936,
  ...frEvents1936,
]

// 国别文件合并把“月主序、月内八国交错”的旧数组改成了国主序，渲染层稳定排序的平局次序依赖原始数组顺序。
// order1936.ts 逐字冻结重构前 sitemap 所录的全局数组次序；加载期断言表与事件集合一一对应，防止后续增删事件时静默漂移。
const orderIndex1936 = new Map<string, number>(eventOrder1936.map((id, index) => [id, index]))
if (orderIndex1936.size !== mergedEvents1936.length || mergedEvents1936.some(event => !orderIndex1936.has(event.id))) {
  throw new Error(`1936 顺序冻结表与事件集合不一致：事件 ${mergedEvents1936.length} 条，冻结表 ${orderIndex1936.size} 条`)
}
const orderOf1936 = (id: string): number => {
  const index = orderIndex1936.get(id)
  if (index === undefined) throw new Error(`1936 顺序冻结表缺少事件 id：${id}`)
  return index
}
export const events1936: HistoryEvent[] = mergedEvents1936.sort((a, b) => orderOf1936(a.id) - orderOf1936(b.id))

export const entities1936: Entity[] = []
export type { Entity }
