import type { Entity, HistoryEvent } from '../../data'
import { entities1950 } from './people'
import { cnEvents1950, cnSources1950 } from './cn'
import { jpEvents1950, jpSources1950 } from './jp'
import { krEvents1950, krSources1950 } from './kr'
import { ruEvents1950, ruSources1950 } from './ru'
import { ukEvents1950, ukSources1950 } from './uk'
import { geEvents1950, geSources1950 } from './ge'
import { frEvents1950, frSources1950 } from './fr'
import { usEvents1950, usSources1950 } from './us'
import { itEvents1950, itSources1950 } from './it'

// 1950 年沿用九国名单：中苏同盟、统一财经、海南战役、婚姻法与土改法，
// 昌都战役打开西藏门户、镇反巩固基层，志愿军入朝并连打两次战役扭转朝鲜战局；
// 日本赤色整肃、警察预备队、特需景气、夏普税制与媾和启动；
// 朝鲜战争爆发、釜山防御圈、仁川登陆与志愿军入朝；苏联签署中苏同盟、
// 四五计划收官并秘密空军参战；英国承认新中国、工党险胜、拒绝舒曼计划并参加朝鲜战争；
// 德国响应舒曼计划、加入欧洲委员会、重新武装辩论与东德单选；
// 法国发表舒曼计划、印度支那四号公路惨败与塔西尼赴越；
// 美国氢弹决定、麦卡锡演讲、NSC-68、第七舰队入台海与威克岛会晤；
// 意大利加入煤钢谈判、设立南方基金并推行土改。
export const sources1950: Record<string, { name: string; url: string }> = {
  ...cnSources1950,
  ...jpSources1950,
  ...krSources1950,
  ...ruSources1950,
  ...ukSources1950,
  ...geSources1950,
  ...frSources1950,
  ...usSources1950,
  ...itSources1950,
}

export const events1950: HistoryEvent[] = [
  ...cnEvents1950,
  ...jpEvents1950,
  ...krEvents1950,
  ...ruEvents1950,
  ...ukEvents1950,
  ...geEvents1950,
  ...frEvents1950,
  ...usEvents1950,
  ...itEvents1950,
]

export { entities1950 }
export type { Entity }
