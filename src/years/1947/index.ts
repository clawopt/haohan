import type { Entity, HistoryEvent } from '../../data'
import { entities1947 } from './people'
import { cnEvents1947, cnSources1947 } from './cn'
import { jpEvents1947, jpSources1947 } from './jp'
import { krEvents1947, krSources1947 } from './kr'
import { ruEvents1947, ruSources1947 } from './ru'
import { ukEvents1947, ukSources1947 } from './uk'
import { geEvents1947, geSources1947 } from './ge'
import { frEvents1947, frSources1947 } from './fr'
import { usEvents1947, usSources1947 } from './us'
import { itEvents1947, itSources1947 } from './it'

// 1947 年沿用九国名单：莱芜、黄金风潮、二二八、撤出延安、孟良崮、五二〇、
// 挺进大别山、土地法大纲、石家庄与十二月会议；日本二一大罢工禁令、教育基本法、
// 新宪法下首次大选、宪法施行与财阀解体；朝鲜北部人民委员会、济州三一枪击与联大决议；
// 苏联巴黎和约、莫洛托夫计划、情报局成立与货币改革；英国煤炭国有化、极寒冬燃料危机与印度独立；
// 德国四国外长会议破裂、西占区纳入马歇尔计划与克虏伯审判；法国戴高乐组党、法共被逐、
// 马歇尔计划与印度支那战争；美国杜鲁门主义、忠诚调查、马歇尔计划、塔夫脱—哈特利法与国家安全法；
// 意大利意共被逐、共和国宪法颁布与马歇尔援助。
export const sources1947: Record<string, { name: string; url: string }> = {
  ...cnSources1947,
  ...jpSources1947,
  ...krSources1947,
  ...ruSources1947,
  ...ukSources1947,
  ...geSources1947,
  ...frSources1947,
  ...usSources1947,
  ...itSources1947,
}

export const events1947: HistoryEvent[] = [
  ...cnEvents1947,
  ...jpEvents1947,
  ...krEvents1947,
  ...ruEvents1947,
  ...ukEvents1947,
  ...geEvents1947,
  ...frEvents1947,
  ...usEvents1947,
  ...itEvents1947,
]

export { entities1947 }
export type { Entity }
