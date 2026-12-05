import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1945 年日本：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1945-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const jpEvents1945: HistoryEvent[] = [
  legacyEvent(1945, 'japan', 8, '1945年8月6日 · 8月9日', '广岛与长崎原子弹轰炸', '战争末期的巨大人道灾难。', '[[usa|美国]]先后向广岛和长崎投下原子弹，造成大量平民伤亡及长期辐射伤害。8月15日日本宣布接受《波茨坦公告》。', '战役', ['usa', 'truman'], 'wwii'),
  legacyEvent(1945, 'japan', 9, '1945年9月2日', '签署投降书', '在“密苏里”号上正式向盟国投降。', '日本代表在东京湾[[usa|美国]]战列舰“密苏里”号上签署投降书，[[china|中国]]及其他盟国代表参加受降。正式签署与8月15日的广播宣布是不同节点。', '外交', ['usa', 'china', 'hirohito'], 'china'),
]
