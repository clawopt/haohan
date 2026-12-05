import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1923, 'japan')

export const jpSources1923 = {
  jpQuake: { name: '日文维基百科 · 関東大震災', url: 'https://ja.wikipedia.org/wiki/%E9%96%A2%E6%9D%B1%E5%A4%A7%E9%9C%87%E7%81%BD' },
  jpYamamoto23: { name: '日文维基百科 · 山本権兵衛', url: 'https://ja.wikipedia.org/wiki/%E5%B1%B1%E6%9C%AC%E6%A8%A9%E5%85%B5%E8%A1%9B' },
  jpToranomon: { name: '日文维基百科 · 虎ノ門事件', url: 'https://ja.wikipedia.org/wiki/%E8%99%8E%E3%83%8E%E9%96%80%E4%BA%8B%E4%BB%B6' },
}

export const jpEvents1923: HistoryEvent[] = [
  record('great-kanto-earthquake', 9, '社会', '关东大地震，东京横滨毁于震火', '十万人罹难的国难同时引爆屠杀朝鲜人的流言暴力。',
    '9月1日正午，相模湾西北部发生7.9级强震，东京、横滨在震后大火中化为焦土，倒塌与烧毁房屋约57万栋，死亡及失踪者逾10.5万人，灾民逾340万。震后政府以“朝鲜人趁乱放火投毒”的流言放任自警团和军警施暴，约6000至上万名在日朝鲜人被虐杀，无政府主义者大杉荣夫妇和7岁外甥被宪兵甘粕正彦等人勒死（甘粕事件），龟户警察署还枪杀了多名工会活动家（龟户事件）。震灾成为日本社会排外与治安高压的转折点，也为军部和右翼扩张“非常时期”话语权提供了契机。',
    'jpQuake', secondaryNote, { day: 1, location: '东京 · 横滨 · 关东地区', featured: true }),
  record('second-yamamoto-cabinet', 9, '政治', '第二次山本权兵卫内阁在震灾中上台', '元老再度推出海军重臣，政党内阁的连续性被打断。',
    '8月24日[[katotomosaburo|加藤友三郎]]病逝后内阁总辞，9月2日即关东大地震次日，海军元老[[yamamotogonnohyoe|山本权兵卫]]第二次组阁，首要任务是救灾、维持治安和处理震灾财政。内阁起用后藤新平主持帝都复兴院、规划东京的现代化重建，但在野党和舆论抨击其救灾迟缓、纵容屠朝暴力；12月摄政裕仁遭狙击的虎门事件发生后，山本内阁以治安责任总辞职。政友会、宪政会的政党轮替节奏被元老提名的重臣内阁打断，藩阀政治的回光返照与大正民主的衰退同时显现。',
    'jpYamamoto23', secondaryNote, { day: 2, location: '东京', actors: ['yamamotogonnohyoe'] }),
  record('toranomon-incident', 12, '政治', '虎门事件，难波大助狙击摄政宫', '针对皇太子的子弹击碎了“国体安稳”的神话。',
    '12月27日，摄政宫裕仁（后来的昭和天皇）乘车出席第48届帝国议会开幕式途中，在东京虎门附近遭青年难波大助持霰弹枪狙击，子弹打碎车窗、裕仁本人未受伤，难波当场被捕、次年被判处死刑。事件震动日本统治层，政府以“思想善导”为名强化治安立法和对左翼、朝鲜人、自由主义者的监控，第二次山本内阁为此总辞职。难波出身议员家庭、受无政府主义和社会主义思想影响，其个人恐怖行动反映出大正民主表层下日益尖锐的社会对立。',
    'jpToranomon', secondaryNote, { day: 27, location: '东京 · 虎门' }),
  record('earthquake-bills-reconstruction-finance', 11, '经济', '震灾票据制度与帝都复兴财政启动', '政府兜底坏账避免金融崩溃，却把风险转移到国家财政。',
    '震灾后东京横滨工商业大面积瘫痪、企业间票据无法兑付，11月政府出台“震灾票据”制度，由日本银行对震区约20亿日元的呆滞票据进行再贴现兜底，同时发行帝都复兴公债、投入巨额财政重建道路、桥梁、水道和公园。救济政策避免了即时金融崩溃，却把银行坏账风险转移到央行和国家财政，这些悬而未决的震灾票据在1927年昭和金融恐慌中集中暴露，成为拖垮多家银行的隐性炸药。',
    'jpYamamoto23', monthOnlyNote, { location: '东京 · 横滨' }),
]
