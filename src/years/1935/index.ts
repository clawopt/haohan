import type { Entity, HistoryEvent } from '../../data'
import { entities1935 } from './people'
import { cnEvents1935, cnSources1935 } from './cn'
import { jpEvents1935, jpSources1935 } from './jp'
import { krEvents1935, krSources1935 } from './kr'
import { ruEvents1935, ruSources1935 } from './ru'
import { ukEvents1935, ukSources1935 } from './uk'
import { geEvents1935, geSources1935 } from './ge'
import { frEvents1935, frSources1935 } from './fr'
import { usEvents1935, usSources1935 } from './us'
import { itEvents1935, itSources1935 } from './it'

// 1935 年沿用九国名单：遵义会议、四渡赤水、飞夺泸定桥与瓦窑堡会议，
// 法币改革、何梅协定与一二·九运动；日本天皇机关说事件、相泽事件、
// 冀东伪政权与伦敦海军会议退会；苏俄大清洗预审、莫斯科地铁与共产国际七大，
// 德国萨尔公投、恢复征兵制与纽伦堡法，法国人民阵线成立，美国第二新政，
// 意大利入侵埃塞俄比亚之年。
export const sources1935: Record<string, { name: string; url: string }> = {
  ...cnSources1935,
  ...jpSources1935,
  ...krSources1935,
  ...ruSources1935,
  ...ukSources1935,
  ...geSources1935,
  ...frSources1935,
  ...usSources1935,
  ...itSources1935,
}

export const events1935: HistoryEvent[] = [
  ...cnEvents1935,
  ...jpEvents1935,
  ...krEvents1935,
  ...ruEvents1935,
  ...ukEvents1935,
  ...geEvents1935,
  ...frEvents1935,
  ...usEvents1935,
  ...itEvents1935,
]

export { entities1935 }
export type { Entity }
