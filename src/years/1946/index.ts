import type { Entity, HistoryEvent } from '../../data'
import { entities1946 } from './people'
import { cnEvents1946, cnSources1946 } from './cn'
import { jpEvents1946, jpSources1946 } from './jp'
import { krEvents1946, krSources1946 } from './kr'
import { ruEvents1946, ruSources1946 } from './ru'
import { ukEvents1946, ukSources1946 } from './uk'
import { geEvents1946, geSources1946 } from './ge'
import { frEvents1946, frSources1946 } from './fr'
import { usEvents1946, usSources1946 } from './us'
import { itEvents1946, itSources1946 } from './it'

// 1946 年沿用九国名单：政协会议、较场口事件、四平保卫战、五四指示、中原突围、
// 苏中七战七捷、李闻惨案、制宪国大与恶性通胀；日本人间宣言、战后首次大选、
// 东京审判开庭、新宪法公布与农地改革；朝鲜共同委员会僵局、北部土改与大邱十月事件；
// 苏联四五计划、伊朗危机、巴黎和会与日丹诺夫整肃；英国央行国有化、铁幕演说与国民保险法；
// 德国统一社会党成立、纽伦堡宣判与工业拆迁；法国戴高乐辞职、宪法公投与莫内计划；
// 美国罢工潮、就业法、ENIAC、菲律宾独立与中期选举；意大利共和公投与陶里亚蒂大赦。
export const sources1946: Record<string, { name: string; url: string }> = {
  ...cnSources1946,
  ...jpSources1946,
  ...krSources1946,
  ...ruSources1946,
  ...ukSources1946,
  ...geSources1946,
  ...frSources1946,
  ...usSources1946,
  ...itSources1946,
}

export const events1946: HistoryEvent[] = [
  ...cnEvents1946,
  ...jpEvents1946,
  ...krEvents1946,
  ...ruEvents1946,
  ...ukEvents1946,
  ...geEvents1946,
  ...frEvents1946,
  ...usEvents1946,
  ...itEvents1946,
]

export { entities1946 }
export type { Entity }
