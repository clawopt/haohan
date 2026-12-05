import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1940 年英国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1940-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const ukEvents1940: HistoryEvent[] = [
  legacyEvent(1940, 'britain', 5, '1940年5月10日', '丘吉尔出任首相', '英国进入新的战时领导阶段。', '[[churchill|丘吉尔]]接替[[chamberlain|张伯伦]]出任首相。同日[[germany|德国]]进攻西欧，英国面临严峻军事危机。', '政治', ['churchill', 'chamberlain', 'germany'], 'iwm'),
  legacyEvent(1940, 'britain', 5, '1940年5月26日—6月4日', '敦刻尔克撤退', '从法国海岸撤出盟军。', '英国组织“发电机行动”，从敦刻尔克撤出大量英法等盟军。撤退保存了有生力量，但也反映了盟军在法国战场的严重失利。', '战役', ['churchill', 'france'], 'iwm'),
  legacyEvent(1940, 'britain', 7, '1940年7月10日—10月31日', '不列颠之战', '英国上空的防卫战。', '英国皇家空军抵抗[[germany|德国]]空军攻势。德国未能获得入侵英国所需的制空权。此日期范围采用英国常用战役纪年。', '战役', ['churchill', 'germany'], 'iwm'),
]
