import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1943 年中国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1943-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const cnEvents1943: HistoryEvent[] = [
  legacyEvent(1943, 'china', 1, '1943年1月11日', '中美、中英签订新约', '废除一系列在华治外法权及特权。', '[[roc|中国政府]]分别与[[usa|美国]]、[[britain|英国]]签署新约，废除两国在华治外法权和相关特权。新约是中国近代争取国家主权与平等外交关系的重要节点。', '外交', ['roc', 'usa', 'britain'], 'china'),
  legacyEvent(1943, 'china', 10, '1943年10月24日', '中国驻印军开始缅北反攻', '重建陆上国际补给线。', '中国驻印军向缅北[[japan|日军]]展开反攻，[[sun|孙立人]]等参与指挥。此后与滇西反攻的中国远征军相配合，逐步打开中印公路。', '战役', ['sun'], 'chronicle'),
  legacyEvent(1943, 'china', 11, '1943年11月22日—26日', '开罗会议', '中国参与讨论战后东亚秩序。', '[[chiang|蒋介石]]、[[roosevelt|罗斯福]]、[[churchill|丘吉尔]]在埃及开罗会晤，讨论对[[japan|日本]]作战及战后安排。12月1日公开发表的《开罗宣言》提出，日本窃取的中国领土，包括东北、台湾、澎湖，应归还中国。会议日期与宣言公开日期应当区分。', '外交', ['chiang', 'roosevelt', 'churchill', 'japan'], 'china', { featured: true }),
  legacyEvent(1943, 'china', 11, '1943年11月2日—12月20日', '常德会战', '湘北重镇的坚守与争夺。', '中国军队在湖南常德地区抵抗[[japan|日军]]进攻，城市攻防十分惨烈。中国军队在后续反击中收复常德。战役反映了战略相持阶段正面战场持续进行的高强度作战。', '战役', ['roc'], 'chronicle'),
]
