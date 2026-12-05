import type { Entity, HistoryEvent } from '../../data'
import { entities1934 } from './people'
import { cnEvents1934, cnSources1934 } from './cn'
import { jpEvents1934, jpSources1934 } from './jp'
import { krEvents1934, krSources1934 } from './kr'
import { ruEvents1934, ruSources1934 } from './ru'
import { ukEvents1934, ukSources1934 } from './uk'
import { geEvents1934, geSources1934 } from './ge'
import { frEvents1934, frSources1934 } from './fr'
import { usEvents1934, usSources1934 } from './us'
import { itEvents1934, itSources1934 } from './it'

// 1934 年沿用九国名单：中央红军长征开始与湘江血战、新生活运动、白银风潮，
// 日本溥仪称帝、天羽声明与废除海军条约，苏俄十七大、基洛夫遇刺与加入国联，
// 德国长刀之夜与元首合并，法国二月危机与马赛刺杀，美国SEC与尘暴，意大利社团法与瓦尔瓦尔冲突之年。
export const sources1934: Record<string, { name: string; url: string }> = {
  ...cnSources1934,
  ...jpSources1934,
  ...krSources1934,
  ...ruSources1934,
  ...ukSources1934,
  ...geSources1934,
  ...frSources1934,
  ...usSources1934,
  ...itSources1934,
}

export const events1934: HistoryEvent[] = [
  ...cnEvents1934,
  ...jpEvents1934,
  ...krEvents1934,
  ...ruEvents1934,
  ...ukEvents1934,
  ...geEvents1934,
  ...frEvents1934,
  ...usEvents1934,
  ...itEvents1934,
]

export { entities1934 }
export type { Entity }
