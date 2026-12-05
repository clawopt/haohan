import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1916, 'japan')

export const jpSources1916 = {
  jpCabinet: { name: '日文维基百科 · 寺内正毅内閣', url: 'https://ja.wikipedia.org/wiki/%E5%AF%BA%E5%86%85%E6%AD%A3%E6%AF%85%E5%86%85%E9%96%A3' },
  jpRussia: { name: '日文维基百科 · 第四次日露協約', url: 'https://ja.wikipedia.org/wiki/%E7%AC%AC%E5%9B%9B%E6%AC%A1%E6%97%A5%E9%9C%B2%E5%8D%94%E7%B4%84' },
  jpBoom: { name: '日文维基百科 · 大戦景気', url: 'https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%88%A6%E6%99%AF%E6%B0%97' },
}

export const jpEvents1916: HistoryEvent[] = [
  record('okuma-fall-terauti-cabinet', 10, '政治', '大隈内阁总辞，寺内正毅组阁', '政党内阁退场，藩阀元老重新主导对华政策。',
    '10月9日，[[okuma|大隈重信]]因增设师团案受挫、党内后继无人而率内阁总辞职，元老会议推举陆军长老[[terauchi|寺内正毅]]出面组阁。寺内内阁标榜“超然主义”、排斥政党政治，对华改用资本渗透为主的“亲善”策略，次年推出西原借款与林权助—段祺瑞交涉，试图以经济绑定替代赤裸裸的武力威压。',
    'jpCabinet', secondaryNote, { day: 9, location: '东京', actors: ['okuma', 'terauchi'] }),
  record('fourth-russo-japanese-convention', 7, '外交', '第四次日俄密约缔结', '战时同盟化的密约把双方在华势力范围绑定。',
    '7月3日，日本与沙俄在彼得格勒签订第四次日俄密约，除重申各自在南满、北满的特殊利益外，首次写入互不侵犯条款，并约定一旦第三国在远东与两国为敌即采取共同措施、相互支援。密约使日俄在战时形成事实上的准同盟，巩固了日本在南满和东蒙的独占地位，也让中国东北的瓜分格局进一步制度化。',
    'jpRussia', secondaryNote, { day: 3, location: '彼得格勒' }),
  record('boom-shipping-shipbuilding', 9, '经济', '大战景气登顶，造船海运空前繁荣', '欧洲订单与运费暴涨把日本工业推向战时高峰。',
    '1916年大战景气达到顶峰：欧洲交战舰船大量损耗、中立国货位奇缺，海运运费成倍上涨，日本船厂订单排至数年之后，造船、钢铁、纺织与机械业全面扩张，出口额和贸易出超均创历史纪录，日本由战前债务国跃升为债权国，财阀资本与城市工人阶级同步壮大，也催生了战后产能过剩的泡沫。',
    'jpBoom', monthOnlyNote, { location: '日本' }),
]
