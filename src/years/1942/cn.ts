import type { HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1942 年中国：由原 data.ts 内联 ev() 条目迁入，事件 id 保持旧规则 `${country}-1942-${month}-${title}` 不变；来源沿用 data.ts 共享源。
export const cnEvents1942: HistoryEvent[] = [
  legacyEvent(1942, 'china', 1, '1942年1月1日', '签署《联合国家宣言》', '二十六国确立共同抗击轴心国的立场。', '[[china|中国]]与[[usa|美国]]、[[britain|英国]]、[[ussr|苏联]]等26国在华盛顿签署《联合国家宣言》，承诺集中军事、经济资源打击轴心国，不单独议和。这一宣言成为战后联合国名称和合作理念的重要来源。', '外交', ['usa', 'britain', 'ussr', 'roc'], 'china', { featured: true }),
  legacyEvent(1942, 'china', 2, '1942年2月25日', '中国远征军入缅', '走出国境，协同盟军抗击日军。', '中国远征军开赴缅甸，与[[britain|英国]]等盟军协同对[[japan|日军]]作战，力图保卫滇缅公路补给线。战局随后恶化，部队经历艰苦撤退。[[dai|戴安澜]]、[[sun|孙立人]]等参加了这一战场的作战。', '战役', ['dai', 'sun', 'britain'], 'china'),
  legacyEvent(1942, 'china', 4, '1942年4月17日—19日', '仁安羌救援作战', '中国军队在缅甸支援被围英军。', '[[sun|孙立人]]所部新三十八师参与仁安羌救援，支援受[[japan|日军]]威胁的[[britain|英军]]。战斗是第一次缅甸战役中中国军队的重要行动，体现了跨国协同作战。', '战役', ['sun', 'britain'], 'chronicle'),
  legacyEvent(1942, 'china', 5, '1942年5月1日起', '冀中“五一大扫荡”', '敌后根据地进入最艰难的时期。', '[[japan|日伪军]]对冀中抗日根据地发动大规模“扫荡”，对军民造成重大伤害。根据地被分割，部队与群众在极端困难中坚持游击战和生存生产。', '战役', ['zhu'], 'chronicle'),
]
