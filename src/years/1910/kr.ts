import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('korea')

export const krSources1910 = {
  krAhn: { name: '韩国独立纪念馆 · 安重根生平资料', url: 'https://www.815.or.kr/' },
  krAnnex: { name: '韩国国家记录院 · 韩日合并条约档案', url: 'https://www.archives.go.kr/' },
  krGov: { name: '韩国国立中央图书馆 · 朝鲜总督府官报集成', url: 'https://www.nl.go.kr/' },
  krRighteous: { name: '韩国学中央研究院 · 义兵运动资料集', url: 'https://www.aks.ac.kr/' },
  krLand: { name: '英文维基百科 · Oriental Development Company and land survey', url: 'https://en.wikipedia.org/wiki/History_of_land_surveying_in_Korea' },
}

export const krEvents1910: HistoryEvent[] = [
  record('ahn-prison-writing', 1, '文化', '安重根在旅顺狱中撰写《东洋和平论》', '待死之囚留下东亚和平构想。',
    '[[anjunggeun|安重根]]1909年击毙伊藤博文后被关押于旅顺监狱，1910年初在狱中动笔撰写《东洋和平论》，主张中、日、韩三国平等联合、共同抵御列强。文稿因刑期仓促未能完成，仅存序与前两章，后成为韩国独立运动思想的重要文献。',
    'krAhn', monthOnlyNote, { location: '中国 · 旅顺监狱', actors: ['anjunggeun'] }),
  record('ahn-execution', 3, '政治', '安重根在旅顺就义', '三十一岁的独立运动家从容赴死。',
    '关东都督府地方法院此前以杀人罪判处[[anjunggeun|安重根]]死刑，3月26日上午在旅顺监狱内执行绞刑。他在法庭陈述中将刺杀定性为韩国独立军人的正义行动，并留下“国权恢复后埋骨祖国”的遗愿；遗骸当时未能归还，韩国方面长期进行遗骨发掘呼吁。',
    'krAhn', secondaryNote, { day: 26, location: '中国 · 旅顺监狱', actors: ['anjunggeun'] }),
  record('righteous-resistance', 7, '军事', '义兵在合并前夕坚持武装抵抗', '日军以“南韩大讨伐”压缩义兵根据地。',
    '面对统监府与日军的持续围剿，朝鲜义兵在咸镜道、平安道及间岛（中国延边）一带继续游击战。1910年夏日军实施大规模讨伐，义兵主力被迫向间岛与苏联沿海州转移，部分队伍在合并后仍坚持跨境抵抗，成为独立军的前身。',
    'krRighteous', monthOnlyNote, { location: '朝鲜北部与间岛' }),
  record('treaty-approved', 8, '外交', '纯宗被迫认可日韩合并条约', '末代皇帝在统监府压力下用印。',
    '8月22日李完用内阁与寺内正毅签署合并条约后，[[sunjong|纯宗]]在统监府的军事压力与内阁劝逼下被迫认可。条约签署过程未经过任何民选机构同意，韩国舆论以“国耻”称之，8月29日条约公布日后来被定为“国耻日”。',
    'krAnnex', secondaryNote, { day: 22, location: '汉城 · 昌德宫', actors: ['sunjong', 'terauchi'] }),
  record('empire-ends', 8, '政治', '大韩帝国终结，殖民统治开始', '统监府改为朝鲜总督府。',
    '8月29日合并条约生效，延续十四年的大韩帝国国号终止，朝鲜成为日本帝国的一部分。总督府即日发布第一道令，解散韩国军队残余、接管司法与警察，[[sunjong|纯宗]]被降为“李王”幽居昌德宫，旧皇室财产被大量没收。',
    'krGov', secondaryNote, { day: 29, location: '朝鲜 · 汉城', actors: ['sunjong', 'terauchi'] }),
  record('land-survey', 9, '经济', '土地调查事业筹备启动', '殖民地产权制度重塑的开端。',
    '朝鲜总督府着手筹备大规模土地调查，要求土地所有者申报地权、丈量地籍，未申报或凭证不全者土地收归国有。调查的正式法令1912年颁布、事业持续至1918年，为日本人地主与东洋拓殖公司取得土地提供制度通道，大量自耕农沦为佃农。',
    'krLand', '1910年仅有筹备与机构设置的月份级记载，正式土地调查令在1912年，本条不把后续法令日期前移。', {
      location: '朝鲜全境',
    }),
  record('gendarme-rule', 12, '社会', '宪兵警察统治覆盖全国', '武断政治以恐怖维持治安。',
    '总督府把日军宪兵与普通警察合并为“宪兵警察”体系，赋予其即决处罚权，并推行《出版法》《治安维持法》类管制，朝鲜语报刊几乎全部停刊。结社、集会与夜间通行受到限制，告密制度深入街区，殖民当局以此压制合并后的反抗与义兵联络。',
    'krGov', monthOnlyNote, { location: '朝鲜全境' }),
]
