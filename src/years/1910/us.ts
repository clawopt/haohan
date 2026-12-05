import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('usa')

export const usSources1910 = {
  usCherry: { name: '美国国家公园管理局 · 樱花树史', url: 'https://www.nps.gov/subjects/cherryblossom/history-of-the-trees.htm' },
  usPinchot: { name: '美国森林局 · 平肖与巴林杰之争', url: 'https://www.fs.usda.gov/about-agency/history' },
  usBsa: { name: '美国童子军官网 · 组织史', url: 'https://www.scouting.org/about/' },
  usGlacier: { name: '美国国家公园管理局 · 冰川国家公园', url: 'https://www.nps.gov/glac/learn/historyculture/index.htm' },
  usHukuang: { name: '美国国务院历史文献 · 1909—1911年中国事务', url: 'https://history.state.gov/' },
  usMann: { name: '美国司法部 · 《曼恩法》立法背景', url: 'https://www.justice.gov/history' },
  usJohnson: { name: '史密森尼学会 · 1910年“世纪拳赛”', url: 'https://www.si.edu/' },
  usRoosevelt: { name: '西奥多·罗斯福总统图书馆 · 新国家主义演说', url: 'https://www.theodorerooseveltcenter.org/' },
  usLatimes: { name: '英文维基百科 · Los Angeles Times bombing', url: 'https://en.wikipedia.org/wiki/Los_Angeles_Times_bombing' },
  usMidterm: { name: '美国众议院历史档案 · 1910年选举', url: 'https://history.house.gov/' },
  usDollar: { name: '美国国务院 · 金元外交概述', url: 'https://history.state.gov/milestones' },
}

export const usEvents1910: HistoryEvent[] = [
  record('cherry-trees-arrive', 1, '外交', '日本赠送的首批樱花树苗运抵华盛顿', '两千余株树苗后因检疫被销毁。',
    '作为日美友好外交的一部分，日本东京市赠送的首批樱花树苗1月6日运抵华盛顿。农业部检疫发现树苗感染根瘤蚜与线虫，[[taft|塔夫脱]]总统听取意见后同意全部销毁，日方随后重新培育，1912年第二批健康树苗由第一夫人海伦·塔夫脱与珍田夫人共同种下，即今日波托马克河畔樱花林的起源。',
    'usCherry', secondaryNote, { day: 6, location: '华盛顿', actors: ['taft'] }),
  record('pinchot-dismissed', 1, '政治', '塔夫脱解除平肖林业局局长职务', '进步派与共和党保守派公开决裂。',
    '国家林业局局长[[pinchot|吉福德·平肖]]长期反对内政部长巴林杰向私人财团开放阿拉斯加公有煤田，1月7日[[taft|塔夫脱]]以“破坏行政纪律、越级向国会申诉”为由将其解职。平肖去职被进步主义阵营视为总统背弃罗斯福资源保护路线的标志，共和党内部裂痕在1912年大选中彻底表面化。',
    'usPinchot', secondaryNote, { day: 7, location: '华盛顿', actors: ['pinchot', 'taft'] }),
  record('boy-scouts', 2, '社会', '美国童子军正式成立', '英国模式移植为全国性青年组织。',
    '2月8日，美国童子军（BSA）在华盛顿注册成立，借鉴英国贝登堡的童子军模式，结合美国边疆传统，向男孩提供户外技能、公民品德与急救训练。组织迅速获得教会、学校与商界支持，数年内会员扩展到数十万，并在1916年获得国会特许状。',
    'usBsa', secondaryNote, { day: 8, location: '华盛顿特区' }),
  record('glacier-park', 5, '政治', '冰川国家公园设立', '蒙大拿山区纳入联邦国家公园体系。',
    '国会通过法案、[[taft|塔夫脱]]5月11日签署，把蒙大拿州落基山分水岭一带的保护地正式设为冰川国家公园。公园与加拿大沃特顿湖公园后来在1932年合组成世界首个国际和平公园，设立过程也伴随着对黑脚族传统领地的征用。',
    'usGlacier', secondaryNote, { day: 11, location: '蒙大拿州', actors: ['taft'] }),
  record('hukuang-loan', 5, '经济', '美国银行团加入湖广铁路借款谈判', '金元外交伸向中国内地铁路。',
    '在国务院推动下，摩根公司等美国银行5月加入英、法、德银行团对中国湖广铁路（川汉、粤汉线）的四国借款谈判，以资本输出扩大在华影响力。借款后来在1911年签约，引发四川保路运动，成为武昌起义的直接导火索之一，是“金元外交”与中国政局联动的典型案例。',
    'usHukuang', monthOnlyNote, { location: '华盛顿与北京' }),
  record('mann-act', 6, '政治', '《曼恩法》签署生效', '联邦权力介入跨州道德管制。',
    '国会6月通过、塔夫脱签署《曼恩法》（白奴贩运法），禁止以卖淫或其他“不道德目的”跨州运送妇女。法案以进步时代反卖淫运动为背景，此后解释被不断扩大，也被用于惩罚跨州同居等私人行为，反映联邦治安权在商业条款下的扩张。',
    'usMann', secondaryNote, { day: 25, location: '华盛顿', actors: ['taft'] }),
  record('fight-of-century', 7, '文化', '“世纪拳赛”引发全国种族骚乱', '黑人拳王卫冕，白人至上叙事受挫。',
    '黑人重量级拳王杰克·约翰逊7月4日在内华达里诺第15回合击倒白人挑战者吉姆·杰弗里斯。赛事通过电报与新闻片同步传遍全国，许多城市的白人种族主义者借机袭击庆祝的黑人，造成数十人死亡。这场比赛把体育、种族与大众传媒第一次如此紧密地缠在一起。',
    'usJohnson', secondaryNote, { day: 4, location: '内华达州 · 里诺' }),
  record('new-nationalism', 8, '政治', '西奥多·罗斯福发表“新国家主义”演说', '前总统为进步主义改革定调。',
    '西奥多·罗斯福8月31日在堪萨斯州奥萨沃托米的废奴主义者纪念仪式上发表“新国家主义”演说，主张联邦政府规制大企业、保护劳工与自然资源、以社会公平校正财富集中。演说被视为他与塔夫脱决裂、为1912年竞选铺路的纲领性文件。',
    'usRoosevelt', secondaryNote, { day: 31, location: '堪萨斯州 · 奥萨沃托米' }),
  record('la-times-bombing', 10, '社会', '《洛杉矶时报》大楼爆炸案', '劳资冲突以恐怖袭击方式升级。',
    '10月1日凌晨，反工会立场强硬的《洛杉矶时报》大楼发生爆炸并引发火灾，21名印刷工人死亡。调查指向钢铁工人工会雇佣的麦克纳马拉兄弟，二人后来在著名律师克拉伦斯·达罗辩护下改认罪。案件重创美国工会的公众形象，也成为进步时代劳资暴力的分水岭事件。',
    'usLatimes', secondaryNote, { day: 1, location: '加利福尼亚 · 洛杉矶' }),
  record('midterm-election', 11, '政治', '中期选举民主党夺回众议院', '共和党执政十余年首次失势。',
    '11月8日中期选举，民主党借助党内进步派叛离、关税争议与平肖事件的余波，赢得众议院多数，共和党仅勉强保住参议院。这是1894年以来民主党首次控制众议院，威尔逊通往1912年总统选举的道路被打开，塔夫脱成为实际跛脚鸭。',
    'usMidterm', secondaryNote, { day: 8, location: '美国全境', actors: ['taft'] }),
  record('dollar-diplomacy', 12, '外交', '金元外交在拉美与东亚推进', '以银行贷款替代军舰的扩张路线。',
    '塔夫脱政府12月继续推动“金元外交”：在尼加拉瓜、洪都拉斯安排海关担保贷款，在加勒比扩大美国银行控制权，在中国则坚持加入铁路与币制借款。政策以财政影响力换取政治效忠，却激化当地反美情绪，也为后来的军事干预埋下伏笔。',
    'usDollar', monthOnlyNote, { location: '华盛顿、加勒比与中国' }),
]
