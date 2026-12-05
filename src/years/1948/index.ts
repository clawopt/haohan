import type { Entity, HistoryEvent } from '../../data'
import { entities1948 } from './people'
import { cnEvents1948, cnSources1948 } from './cn'
import { jpEvents1948, jpSources1948 } from './jp'
import { krEvents1948, krSources1948 } from './kr'
import { ruEvents1948, ruSources1948 } from './ru'
import { ukEvents1948, ukSources1948 } from './uk'
import { geEvents1948, geSources1948 } from './ge'
import { frEvents1948, frSources1948 } from './fr'
import { usEvents1948, usSources1948 } from './us'
import { itEvents1948, itSources1948 } from './it'

// 1948 年沿用九国名单：宜川、临汾、豫东、济南与辽沈淮海平津三大战役开局，
// 五一口号倡议新政协、九月会议定下胜利时间表，金圆券改革掏空国统区经济；
// 日本片山倒台、福井地震、昭和电工事件与吉田二次组阁、经济九原则；
// 朝鲜济州四三、南北分别建国与丽水顺天兵变；苏联布拉格政变、柏林封锁、
// 苏南决裂与李森科八月会议；英国铁路国有化、国民保健制度、国籍法与伦敦奥运；
// 德国货币改革、柏林空运与议会委员会；法国布鲁塞尔条约、舒曼组阁与秋季大罢工；
// 美国马歇尔计划立法、军队废隔离、柏林空运与杜鲁门翻盘；意大利宪法生效、4·18大选与陶里亚蒂遇刺。
export const sources1948: Record<string, { name: string; url: string }> = {
  ...cnSources1948,
  ...jpSources1948,
  ...krSources1948,
  ...ruSources1948,
  ...ukSources1948,
  ...geSources1948,
  ...frSources1948,
  ...usSources1948,
  ...itSources1948,
}

export const events1948: HistoryEvent[] = [
  ...cnEvents1948,
  ...jpEvents1948,
  ...krEvents1948,
  ...ruEvents1948,
  ...ukEvents1948,
  ...geEvents1948,
  ...frEvents1948,
  ...usEvents1948,
  ...itEvents1948,
]

export { entities1948 }
export type { Entity }
