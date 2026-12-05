import { events1936, sources1936, entities1936 } from './years/1936'
import { events1937, sources1937, entities1937 } from './years/1937'
import { events1938, sources1938, entities1938 } from './years/1938'
import { events1939, sources1939, entities1939 } from './years/1939'
import { events1940, sources1940, entities1940 } from './years/1940'
import { events1941, sources1941, entities1941 } from './years/1941'
import { events1942, sources1942, entities1942 } from './years/1942'
import { events1943, sources1943, entities1943 } from './years/1943'
import { events1944, sources1944, entities1944 } from './years/1944'
import { events1945, sources1945, entities1945 } from './years/1945'
import { events1949, sources1949, entities1949 } from './years/1949'
import { yearCountryOrder } from './yearCountries'
import { events1910, sources1910, entities1910 } from './years/1910'
import { events1911, sources1911, entities1911 } from './years/1911'
import { events1912, sources1912, entities1912 } from './years/1912'
import { events1913, sources1913, entities1913 } from './years/1913'
import { events1914, sources1914, entities1914 } from './years/1914'
import { events1915, sources1915, entities1915 } from './years/1915'
import { events1916, sources1916, entities1916 } from './years/1916'
import { events1917, sources1917, entities1917 } from './years/1917'
import { events1918, sources1918, entities1918 } from './years/1918'
import { events1919, sources1919, entities1919 } from './years/1919'
import { events1920, sources1920, entities1920 } from './years/1920'
import { events1921, sources1921, entities1921 } from './years/1921'
import { events1922, sources1922, entities1922 } from './years/1922'
import { events1923, sources1923, entities1923 } from './years/1923'
import { events1924, sources1924, entities1924 } from './years/1924'
import { events1925, sources1925, entities1925 } from './years/1925'
import { events1926, sources1926, entities1926 } from './years/1926'
import { events1927, sources1927, entities1927 } from './years/1927'
import { events1928, sources1928, entities1928 } from './years/1928'
import { events1929, sources1929, entities1929 } from './years/1929'
import { events1930, sources1930, entities1930 } from './years/1930'
import { events1931, sources1931, entities1931 } from './years/1931'
import { events1932, sources1932, entities1932 } from './years/1932'
import { events1933, sources1933, entities1933 } from './years/1933'
import { events1934, sources1934, entities1934 } from './years/1934'
import { events1935, sources1935, entities1935 } from './years/1935'
import { events1946, sources1946, entities1946 } from './years/1946'
import { events1947, sources1947, entities1947 } from './years/1947'
import { events1948, sources1948, entities1948 } from './years/1948'
import { events1950, sources1950, entities1950 } from './years/1950'
import { attachTopicTags } from './topics'
import { biographySources, personProfiles } from './personProfiles'
import { personBiographies, personBiographyReferences, personBiographySources } from './personBiographies'
import { januaryPeople, januaryPeopleAliases, januaryPeopleSources } from './januaryPeople'
export { topicLabel, topicTags } from './topics'
export type { TopicTag } from './topics'

export type Category = '战役' | '军事' | '政治' | '经济' | '外交' | '文化' | '科技' | '社会'
export type CountryId = 'china' | 'britain' | 'germany' | 'japan' | 'korea' | 'ussr' | 'russia' | 'usa' | 'france' | 'italy' | 'austriahungary' | 'egypt' | 'greece' | 'rome' | 'persia' | 'abbasid' | 'ottoman'
export interface Milestone { date: string; text: string }
export interface BiographySection { title: string; period: string; text: string }
export interface Entity {
  id: string
  name: string
  type: '人物' | '国家' | '朝代' | '文明' | '派系' | '军队' | '机构'
  lifespan: string
  subtitle: string
  description: string
  milestones: Milestone[]
  sources?: string[]
  biographyNote?: string
  biography?: BiographySection[]
  biographySources?: string[]
}
export interface HistoryEvent {
  id: string
  year: number
  month: number
  country: CountryId
  date: string
  title: string
  summary: string
  detail: string
  category: Category
  entities: string[]
  source: string
  image?: 'bridge' | 'shanghai' | 'victory'
  featured?: boolean
  archive?: boolean
  day?: number
  endDay?: number
  precision?: 'day' | 'range' | 'approximate' | 'disputed' | 'month'
  location?: string
  factions?: string[]
  topicIds: string[]
  actions?: { actor: string; text: string }[]
  references?: string[]
  evidenceNote?: string
}
export interface Era {
  id: string
  name: string
  range: string
  year: number
  theme: 'earth' | 'jade' | 'gold' | 'war' | 'dawn'
  title: string
  subtitle: string
  world: CountryId[]
}
export const sources: Record<string, { name: string; url: string }> = {
  ...sources1936,
  ...sources1937,
  ...sources1938,
  ...sources1939,
  ...sources1940,
  ...sources1941,
  ...sources1942,
  ...sources1943,
  ...sources1944,
  ...sources1945,
  ...sources1949,
  ...sources1910,
  ...sources1911,
  ...sources1912,
  ...sources1913,
  ...sources1914,
  ...sources1915,
  ...sources1916,
  ...sources1917,
  ...sources1918,
  ...sources1919,
  ...sources1920,
  ...sources1921,
  ...sources1922,
  ...sources1923,
  ...sources1924,
  ...sources1925,
  ...sources1926,
  ...sources1927,
  ...sources1928,
  ...sources1929,
  ...sources1930,
  ...sources1931,
  ...sources1932,
  ...sources1933,
  ...sources1934,
  ...sources1935,
  ...sources1946,
  ...sources1947,
  ...sources1948,
  ...sources1950,
  ...biographySources,
  ...personBiographySources,
  ...januaryPeopleSources,
  china: { name: '中国人民抗日战争纪念馆 · 抗战大事记（人民网转载）', url: 'https://dangshi.people.com.cn/n/2015/0708/c395775-27272267.html' },
  chronicle: { name: '新华网资料 · 抗日战争重大记事（中国新闻网转载）', url: 'https://www.chinanews.com.cn/news/2005/2005-05-09/26/571773.shtml' },
  iwm: { name: '英国帝国战争博物馆 · 二战历史', url: 'https://www.iwm.org.uk/history/a-short-history-of-the-second-world-war' },
  state: { name: '美国国务院 · 1937—1945 年外交史', url: 'https://2001-2009.state.gov/r/pa/ho/time/wwii/' },
  wwii: { name: '美国国家二战博物馆 · 二战年表', url: 'https://www.nationalww2museum.org/war/topics/world-war-ii-timeline' },
  evian: { name: '美国大屠杀纪念馆 · 埃维昂会议', url: 'https://encyclopedia.ushmm.org/content/en/article/the-evian-conference' },
  ancient: { name: '大英百科全书 · 中国历史', url: 'https://www.britannica.com/place/China/History' },
  xianOrigin: { name: '中共中央党史和文献研究院网站 ·《百炼成钢》第十七集：西安事变', url: 'https://www.dswxyjy.org.cn/n1/2021/0415/c437209-32079141.html' },
}
const entity = (id: string, name: string, type: Entity['type'], lifespan: string, subtitle: string, description: string, milestones: Milestone[]): Entity =>
  ({ id, name, type, lifespan, subtitle, description, milestones })
const m = (date: string, text: string): Milestone => ({ date, text })
export const entities: Record<string, Entity> = Object.fromEntries([
  entity('china', '中国', '国家', '文明绵延至今', '东亚 · 本长卷的时间原点', '中国的历史由多个朝代、政权和社会转型共同构成。国家、朝代与文明并非同一概念；此处以中国历史为主线，连接同时代的世界。', [m('约前2070年', '传统夏朝起年；具体年代和考古对应仍有讨论。'), m('前221年', '秦完成统一，建立中央集权的帝国。'), m('1912年1月1日', '中华民国临时政府成立。'), m('1949年10月1日', '中华人民共和国成立。')]),
  entity('roc', '中华民国', '国家', '1912年成立', '抗战时期的中国国家名称', '1912年成立。全面抗战期间，国民政府组织正面战场作战，并参与同盟国外交。1949年后，中华民国政府迁往台湾；1949年不是其宣布灭亡的日期。', [m('1912.01.01', '临时政府在南京成立，孙中山就任临时大总统。'), m('1927.04.18', '南京国民政府成立。'), m('1937.11.20', '国民政府宣布迁都重庆。'), m('1945.09.09', '中国战区受降仪式在南京举行。'), m('1949.12', '政府迁往台湾。')]),
  entity('prc', '中华人民共和国', '国家', '1949年10月1日—至今', '新中国 · 历史长卷的新篇', '1949年10月1日，中华人民共和国中央人民政府成立，开国大典在北京天安门广场举行。本 Demo 的中国时间轴在这一节点结束。', [m('1949.09.21', '中国人民政治协商会议第一届全体会议开幕。'), m('1949.09.27', '通过国都、纪年、国歌、国旗等决议。'), m('1949.10.01', '开国大典，中华人民共和国成立。')]),
  entity('britain', '英国', '国家', '1707年—至今（联合王国演变）', '欧洲 · 联合王国', '1707年英格兰与苏格兰合并为大不列颠王国，1801年与爱尔兰合并。1922年爱尔兰大部分地区脱离后，逐步形成今日的联合王国。英国在第二次世界大战中为主要同盟国。', [m('1707.05.01', '大不列颠王国成立。'), m('1801.01.01', '大不列颠及爱尔兰联合王国成立。'), m('1939.09.03', '对德国宣战。'), m('1940.05.10', '丘吉尔出任首相。'), m('1945.05.08', '欧洲胜利日。')]),
  entity('germany', '德国', '国家', '1871年统一—至今', '欧洲 · 1937—1945 年处于纳粹统治', '德国于1871年统一。1933—1945年为纳粹统治时期，发动侵略战争并实施大屠杀。1945年纳粹政权覆亡，德国战后分裂，1990年重新统一。政权覆亡不等于国家文明消失。', [m('1871.01.18', '德意志帝国成立。'), m('1933.01.30', '希特勒被任命为总理。'), m('1939.09.01', '入侵波兰，欧洲战事爆发。'), m('1945.05.08', '无条件投降生效，纳粹政权终结。'), m('1990.10.03', '德国重新统一。')]),
  entity('japan', '日本', '国家', '古代形成—至今', '东亚 · 近代帝国与战后转型', '日本近代在明治维新后建立帝国体制，走上对外侵略扩张道路。1931年发动九一八事变，1937年发动全面侵华战争，1945年投降。1947年新宪法生效，进入战后体制。', [m('1868年', '明治维新开始。'), m('1931.09.18', '发动九一八事变。'), m('1937.07.07', '制造卢沟桥事变，全面侵华。'), m('1945.08.15', '天皇广播宣布接受《波茨坦公告》。'), m('1945.09.02', '正式签署投降书。'), m('1947.05.03', '战后宪法生效。')]),
  entity('korea', '朝鲜', '国家', '1392年朝鲜王朝建立—1910年并入日本；1945年光复后南北分立', '东亚 · 1937年处于日本殖民统治之下', '朝鲜半岛的国家与文明经历朝鲜王朝、大韩帝国和日本殖民统治。1910年《日韩合并条约》后，朝鲜总督府在半岛实行殖民统治；1937年时半岛没有独立的国家政府，海外的独立运动团体在中国等地活动。1945年日本战败后，半岛南北分别建立政权。本长卷的“朝鲜”列同时记录殖民统治下的半岛与海外独立运动，不用它指代1948年后的任一政权。', [m('1392年', '朝鲜王朝建立。'), m('1897年', '改国号为大韩帝国。'), m('1910.08.29', '《日韩合并条约》公布，朝鲜总督府开始统治。'), m('1919.03.01', '三一运动爆发。'), m('1937.01.10', '朝鲜民族革命党在南京召开全党代表大会。'), m('1945.08.15', '日本投降，朝鲜光复。'), m('1948年', '半岛南北分别成立政权。')]),
  entity('ussr', '苏联', '国家', '1922.12.30—1991.12.26', '欧亚 · 苏维埃社会主义共和国联盟', '苏联由多个加盟共和国组成，1922年成立，1991年解体。二战中承担对德战争的主要陆上战场之一，并于1945年8月对日宣战。', [m('1922.12.30', '苏联成立。'), m('1939.08.23', '签订《苏德互不侵犯条约》。'), m('1941.06.22', '遭德国入侵，苏德战争爆发。'), m('1945.08.08', '对日本宣战。'), m('1991.12.26', '苏联正式解体。')]),
  entity('usa', '美国', '国家', '1776.07.04—至今', '北美 · 美利坚合众国', '美国于1776年宣布独立。二战前期逐渐由中立转向援助同盟国，1941年珍珠港事件后正式参战，并向中国等国提供军事与物资援助。', [m('1776.07.04', '通过《独立宣言》。'), m('1789.04.30', '华盛顿就任首任总统。'), m('1941.03.11', '《租借法案》签署。'), m('1941.12.08', '对日宣战。'), m('1945.09.02', '接受日本投降。')]),
  entity('france', '法国', '国家', '历经王国与共和国—至今', '欧洲 · 法兰西', '法国国家形态经历王国、帝国与多个共和国。1940年法国战败，维希政权与自由法国并存；1944年巴黎解放，1946年第四共和国成立。', [m('1789.07.14', '法国大革命的重要节点：攻占巴士底狱。'), m('1870.09.04', '第三共和国成立。'), m('1940.06.22', '与德国签订停战协定。'), m('1944.08.25', '巴黎解放。'), m('1958.10.04', '第五共和国宪法生效。')]),
  entity('chiang', '蒋介石', '人物', '1887.10.31—1975.04.05', '国民政府军事委员会委员长', '全面抗战期间担任国民政府军事委员会委员长，组织正面战场和对外外交；1943年参与开罗会议。其生平也与国共关系的合作、冲突及战后内战密切相连。', [m('1887.10.31', '生于浙江奉化。'), m('1924年', '出任黄埔军校校长。'), m('1937.07.17', '发表庐山谈话，表明抗战立场。'), m('1943.11', '参加开罗会议。'), m('1949年', '迁往台湾。'), m('1975.04.05', '在台北去世。')]),
  entity('mao', '毛泽东', '人物', '1893.12.26—1976.09.09', '中国共产党领导人', '中国共产党主要领导人之一。抗战时期参与制定抗日民族统一战线与持久战战略，1938年发表《论持久战》。1949年宣告中华人民共和国成立。', [m('1893.12.26', '生于湖南湘潭韶山。'), m('1921.07', '参加中国共产党第一次全国代表大会。'), m('1938.05—06', '在延安作《论持久战》讲演。'), m('1945.04—06', '参加中共七大。'), m('1949.10.01', '宣告中华人民共和国成立。'), m('1976.09.09', '在北京去世。')]),
  entity('zhouenlai', '周恩来', '人物', '1898.03.05—1976.01.08', '政治家 · 统一战线与外交', '中国共产党领导人，抗战时期参与推动国共合作，并长期在国民党统治区开展统战工作。新中国成立后任国务院总理。', [m('1898.03.05', '生于江苏淮安。'), m('1924年', '任黄埔军校政治部主任。'), m('1936.12', '参与和平解决西安事变。'), m('1937年', '参与第二次国共合作谈判。'), m('1949年', '任政务院总理兼外交部长。'), m('1976.01.08', '在北京去世。')]),
  entity('zhu', '朱德', '人物', '1886.12.01—1976.07.06', '八路军总指挥 · 总司令', '中国人民军队的重要领导人。1937年红军改编为八路军后，任总指挥，后改称第十八集团军总司令，率部进入华北抗日前线。', [m('1886.12.01', '生于四川仪陇。'), m('1928.04', '与毛泽东所部在井冈山会师。'), m('1937.08.25', '任八路军总指挥。'), m('1945.08', '发布受降与对日反攻命令。'), m('1976.07.06', '在北京去世。')]),
  entity('peng', '彭德怀', '人物', '1898.10.24—1974.11.29', '八路军副总指挥 · 百团大战指挥者', '中国人民军队领导人。抗战中任八路军副总指挥，组织指挥百团大战，在华北敌后开展大规模交通破袭。', [m('1898.10.24', '生于湖南湘潭。'), m('1928.07', '领导平江起义。'), m('1937.08', '任八路军副总指挥。'), m('1940.08.20', '指挥发动百团大战。'), m('1974.11.29', '在北京去世。')]),
  entity('lin', '林彪', '人物', '1907.12.05—1971.09.13', '抗战时任八路军第一一五师师长', '抗战初期任八路军第一一五师师长，参与指挥平型关战斗。其后曾赴苏联疗伤，战后在东北等地统率部队。', [m('1907.12.05', '生于湖北黄冈。'), m('1925年', '进入黄埔军校。'), m('1937.09.25', '所部在平型关伏击日军。'), m('1955年', '被授予元帅军衔。'), m('1971.09.13', '在蒙古坠机身亡。')]),
  entity('li', '李宗仁', '人物', '1891.08.13—1969.01.30', '第五战区司令长官', '抗战时任第五战区司令长官，参与指挥徐州会战和台儿庄战役。台儿庄的胜利成为抗战初期振奋军民的重要事件。', [m('1891.08.13', '生于广西临桂。'), m('1937年', '任第五战区司令长官。'), m('1938.04', '指挥取得台儿庄战役胜利。'), m('1949年', '任中华民国代总统。'), m('1965.07', '回到北京。'), m('1969.01.30', '在北京去世。')]),
  entity('zhang', '张自忠', '人物', '1891.08.11—1940.05.16', '第三十三集团军总司令', '中国抗日将领，曾参与临沂、徐州、随枣等战役。1940年枣宜会战中在湖北宜城南瓜店一带阵亡，是抗战中殉国的高级将领。', [m('1891.08.11', '生于山东临清。'), m('1937年', '在华北参与抗战。'), m('1938年', '参加徐州会战。'), m('1940.05.16', '在枣宜会战中殉国。')]),
  entity('dai', '戴安澜', '人物', '1904.11.25—1942.05.26', '中国远征军第二〇〇师师长', '1942年率第二〇〇师入缅作战，参加同古保卫战。在撤退中负伤，随后在缅甸茅邦村殉国。', [m('1904.11.25', '生于安徽无为。'), m('1939.12', '参加昆仑关战役。'), m('1942.03', '指挥同古保卫战。'), m('1942.05.26', '因伤殉国。')]),
  entity('sun', '孙立人', '人物', '1900.12.08—1990.11.19', '中国远征军将领', '抗战时期参与缅甸战场作战，所部在仁安羌救援作战中支援被围英军。后率中国驻印军参与缅北反攻。', [m('1900.12.08', '生于安徽庐江。'), m('1942.04', '率部参与仁安羌救援。'), m('1943—1945年', '参加缅北反攻。'), m('1990.11.19', '在台湾去世。')]),
  entity('churchill', '温斯顿·丘吉尔', '人物', '1874.11.30—1965.01.24', '英国战时首相', '1940年出任英国首相，领导英国抵抗纳粹德国，参与大西洋宪章、开罗会议等同盟国外交。战后曾再次出任首相。', [m('1874.11.30', '生于英国布伦海姆宫。'), m('1940.05.10', '出任英国首相。'), m('1940.06.04', '发表“我们将在海滩上战斗”演说。'), m('1943.11', '参加开罗与德黑兰会议。'), m('1945.07', '大选后卸任首相。'), m('1965.01.24', '在伦敦去世。')]),
  entity('roosevelt', '富兰克林·罗斯福', '人物', '1882.01.30—1945.04.12', '美国第三十二任总统', '1933年就任美国总统，推动新政。二战中签署《租借法案》，领导美国参战并参与构建战后国际秩序，在战争结束前去世。', [m('1882.01.30', '生于纽约州海德帕克。'), m('1933.03.04', '就任美国总统。'), m('1941.03.11', '签署《租借法案》。'), m('1941.12.08', '请求国会对日宣战。'), m('1943.11', '参加开罗与德黑兰会议。'), m('1945.04.12', '在佐治亚州去世。')]),
  entity('hitler', '阿道夫·希特勒', '人物', '1889.04.20—1945.04.30', '纳粹德国独裁者', '1933年成为德国总理，建立纳粹独裁统治，发动第二次世界大战并对犹太人等群体实施系统性迫害和大屠杀。1945年在柏林自杀。', [m('1889.04.20', '生于奥匈帝国布劳瑙。'), m('1933.01.30', '被任命为德国总理。'), m('1939.09.01', '发动对波兰的侵略。'), m('1941.06.22', '发动对苏联的侵略。'), m('1945.04.30', '在柏林自杀。')]),
  entity('stalin', '约瑟夫·斯大林', '人物', '1878.12.18—1953.03.05', '苏联领导人', '苏联主要领导人，二战中领导对德作战并参加德黑兰、雅尔塔与波茨坦会议。其统治也伴随大规模政治镇压。', [m('1878.12.18', '生于格鲁吉亚哥里；采用公历日期。'), m('1922.04', '任俄共（布）中央总书记。'), m('1941.06', '德国入侵苏联。'), m('1943.11', '参加德黑兰会议。'), m('1945.02', '参加雅尔塔会议。'), m('1953.03.05', '去世。')]),
  entity('hirohito', '裕仁', '人物', '1901.04.29—1989.01.07', '日本昭和天皇', '1926年即位，年号昭和。其在位期间日本发动侵略战争；1945年8月15日通过广播宣布接受《波茨坦公告》。', [m('1901.04.29', '生于东京。'), m('1926.12.25', '即位，改元昭和。'), m('1945.08.15', '广播宣布接受《波茨坦公告》。'), m('1989.01.07', '在东京去世。')]),
  entity('chamberlain', '内维尔·张伯伦', '人物', '1869.03.18—1940.11.09', '英国首相 · 1937—1940', '1937年出任英国首相，1938年签署《慕尼黑协定》。1939年德国入侵波兰后，其政府对德宣战，1940年辞去首相职务。', [m('1869.03.18', '生于伯明翰。'), m('1937.05.28', '出任首相。'), m('1938.09.30', '签署《慕尼黑协定》。'), m('1939.09.03', '宣布英国对德国宣战。'), m('1940.05.10', '辞任首相。'), m('1940.11.09', '去世。')]),
  entity('george', '乔治六世', '人物', '1895.12.14—1952.02.06', '英国国王 · 1936—1952', '1936年即位，第二次世界大战期间为英国国王，留在伦敦并访问受轰炸地区。', [m('1895.12.14', '生于桑德林厄姆。'), m('1936.12.11', '即位。'), m('1937.05.12', '举行加冕典礼。'), m('1939.09.03', '发表战时广播。'), m('1952.02.06', '去世。')]),
  entity('wang', '汪精卫', '人物', '1883.05.04—1944.11.10', '南京汪伪政权首脑', '早年参与反清革命，抗战期间转向与日本合作。1940年在南京建立受日本扶植的傀儡政权，1944年在日本去世。', [m('1883.05.04', '生于广东三水。'), m('1938.12', '离开重庆，走向对日妥协。'), m('1940.03.30', '南京汪伪政权成立。'), m('1944.11.10', '在日本名古屋去世。')]),
  entity('xian', '冼星海', '人物', '1905.06.13—1945.10.30', '作曲家 · 《黄河大合唱》', '中国作曲家。抗战期间在延安创作《黄河大合唱》，作品由光未然作词，成为鼓舞民族抗战的重要音乐作品。', [m('1905.06.13', '生于澳门。'), m('1935年', '从法国回国。'), m('1939.03', '在延安创作《黄河大合唱》。'), m('1945.10.30', '在莫斯科去世。')]),
  entity('yet', '叶挺', '人物', '1896.09.10—1946.04.08', '新四军军长', '中国人民军队创建者之一。1937年任新四军军长，1941年皖南事变后被扣押，1946年获释，同年因飞机失事遇难。', [m('1896.09.10', '生于广东惠阳。'), m('1926年', '率独立团参加北伐。'), m('1937.10', '任新四军军长。'), m('1941.01', '皖南事变后被扣押。'), m('1946.04.08', '飞机失事遇难。')]),
  entity('degaulle', '夏尔·戴高乐', '人物', '1890.11.22—1970.11.09', '自由法国领导人', '1940年法国战败后在伦敦发出抵抗呼吁，领导自由法国运动。战后参与建立第五共和国并担任总统。', [m('1890.11.22', '生于里尔。'), m('1940.06.18', '发表抵抗广播。'), m('1944.08', '返回解放后的巴黎。'), m('1959.01', '就任第五共和国总统。'), m('1970.11.09', '去世。')]),
  entity('truman', '哈里·杜鲁门', '人物', '1884.05.08—1972.12.26', '美国第三十三任总统', '1945年罗斯福去世后继任美国总统。参加波茨坦会议，在任期间美国向日本使用原子弹，二战结束。', [m('1884.05.08', '生于密苏里州。'), m('1945.04.12', '继任美国总统。'), m('1945.07', '参加波茨坦会议。'), m('1953.01', '卸任。'), m('1972.12.26', '去世。')]),
  entity('egypt', '古埃及', '国家', '约前3100—前30年（王朝时代）', '尼罗河流域 · 古代文明', '古埃及在尼罗河流域发展出王朝国家。传统划分包括古王国、中王国和新王国，前30年托勒密王朝结束，埃及被罗马吞并。', [m('约前3100年', '早期王朝形成。'), m('约前2055年', '中王国时期开始。'), m('约前1550年', '新王国时期开始。'), m('前30年', '托勒密王朝灭亡，成为罗马行省。')]),
  entity('greece', '爱琴文明', '文明', '约前3000—前1100年（青铜时代）', '克里特与希腊大陆 · 非统一国家', '夏朝时期的爱琴海区域主要处于米诺斯文明发展阶段，后来出现迈锡尼文明。它们不是现代意义上的统一希腊国家，年代来自考古分期，通常只能精确到世纪。', [m('约前3000年', '早期爱琴青铜时代。'), m('约前2000年', '克里特早期宫殿出现。'), m('约前1600年', '迈锡尼文明兴起。'), m('约前1100年', '迈锡尼宫殿文明衰落。')]),
  entity('rome', '罗马', '国家', '前753年（传统纪年）—1453年', '地中海 · 王政、共和国与帝国', '罗马历经王政、共和国与帝国。西罗马帝国于476年终结，东罗马帝国延续至1453年。这不是一个国家制度连续不变的两千年时期。', [m('前753年', '传统的罗马建城年。'), m('前509年', '传统的共和国起年。'), m('前27年', '奥古斯都时代开始。'), m('476年', '西罗马帝国终结。'), m('1453.05.29', '君士坦丁堡陷落，东罗马帝国终结。')]),
  entity('persia', '波斯', '国家', '前550—前330年（阿契美尼德王朝）', '西亚 · 阿契美尼德帝国', '居鲁士二世建立的阿契美尼德帝国是古代西亚重要帝国。前330年前后被亚历山大征服；此后波斯地区又经历多个王朝。', [m('前550年', '居鲁士二世建立阿契美尼德帝国。'), m('前539年', '征服巴比伦。'), m('前330年', '王朝覆亡。')]),
  entity('abbasid', '阿拔斯王朝', '朝代', '750—1258年（巴格达时期）', '西亚 · 伊斯兰文明', '阿拔斯王朝以巴格达为中心，在学术、贸易和翻译活动中发挥重要作用。1258年蒙古军攻陷巴格达，巴格达的阿拔斯统治结束。', [m('750年', '王朝建立。'), m('762年', '巴格达建城。'), m('1258年2月', '蒙古军攻陷巴格达。')]),
  entity('ottoman', '奥斯曼帝国', '国家', '约1299—1922年', '西亚与欧洲 · 跨洲帝国', '奥斯曼帝国兴起于安纳托利亚，1453年攻占君士坦丁堡。1922年苏丹制废除，1923年土耳其共和国成立。', [m('约1299年', '奥斯曼政权兴起。'), m('1453.05.29', '攻占君士坦丁堡。'), m('1922.11.01', '苏丹制废除。'), m('1923.10.29', '土耳其共和国成立。')]),
].map(item => [item.id, item]))

// Secondary figures and countries mentioned in event text also have linked archives.
const secondaryEntities = [
  entity('chenyi', '陈毅', '人物', '1901.08.26—1972.01.06', '新四军领导人', '皖南事变后出任新四军代理军长，继续领导华中抗战。新中国成立后曾任上海市市长、外交部长。', [m('1901.08.26', '生于四川乐至。'), m('1937年', '参与新四军组建。'), m('1941.01.20', '任新四军代理军长。'), m('1972.01.06', '在北京去世。')]),
  entity('liushaoqi', '刘少奇', '人物', '1898.11.24—1969.11.12', '中共领导人 · 新四军政治委员', '抗战时期参与华北、华中敌后工作，1941年任重建后的新四军政治委员。', [m('1898.11.24', '生于湖南宁乡。'), m('1936年', '任中共中央北方局书记。'), m('1941.01.20', '任新四军政治委员。'), m('1969.11.12', '在开封去世。')]),
  entity('guangweiran', '光未然', '人物', '1913.11.01—2002.01.28', '诗人 · 《黄河大合唱》词作者', '原名张光年。抗战时期创作《黄河大合唱》歌词，由冼星海谱曲，作品成为民族抗战的重要艺术表达。', [m('1913.11.01', '生于湖北光化。'), m('1939年', '创作《黄河大合唱》歌词。'), m('2002.01.28', '在北京去世。')]),
  entity('heyinqin', '何应钦', '人物', '1890.04.02—1987.10.21', '中国战区受降代表', '国民政府高级军事将领。1945年在南京代表中方接受中国战区日军投降。', [m('1890.04.02', '生于贵州兴义。'), m('1930年', '出任军政部长。'), m('1945.09.09', '在南京主持中国战区受降。'), m('1987.10.21', '在台北去世。')]),
  entity('xuyongchang', '徐永昌', '人物', '1887.12.15—1959.07.12', '中国参加盟国受降的代表', '国民政府军事将领。1945年9月2日作为中国代表，在“密苏里”号上签署日本投降书。', [m('1887.12.15', '生于山西崞县。'), m('1945.09.02', '代表中国签署受降文件。'), m('1959.07.12', '在台北去世。')]),
  entity('okamura', '冈村宁次', '人物', '1884.05.15—1966.09.02', '日本中国派遣军总司令', '日本侵华战争中的高级将领，1944年任中国派遣军总司令。1945年在南京签署中国战区投降书。', [m('1884.05.15', '生于东京。'), m('1944年', '任中国派遣军总司令。'), m('1945.09.09', '在南京向中国战区投降。'), m('1966.09.02', '在东京去世。')]),
  entity('abe', '阿部规秀', '人物', '1886.09.08—1939.11.07', '日本侵华军队旅团长', '日本侵华军队高级军官。在黄土岭战斗中死亡，是中国敌后战场的重要战果之一。', [m('1886.09.08', '生于日本青森。'), m('1939年', '率部在华北作战。'), m('1939.11.07', '在黄土岭战斗中死亡。')]),
  entity('hand', '韩德勤', '人物', '1891—1988', '国民党军事将领', '抗战时在江苏地区掌握部队，1940年与新四军在黄桥发生军事冲突。此档案以年份记载生卒。', [m('1891年', '出生。'), m('1940.10', '所部参加黄桥战役。'), m('1988年', '去世。')]),
  entity('picasso', '巴勃罗·毕加索', '人物', '1881.10.25—1973.04.08', '画家 · 《格尔尼卡》', '西班牙画家。1937年在格尔尼卡遭轰炸后创作同名作品，表现战争造成的苦难。', [m('1881.10.25', '生于西班牙马拉加。'), m('1937年', '创作《格尔尼卡》。'), m('1973.04.08', '在法国去世。')]),
  entity('franco', '弗朗西斯科·佛朗哥', '人物', '1892.12.04—1975.11.20', '西班牙军事独裁者', '西班牙内战中的国民军领导人，获得纳粹德国和意大利支持。内战获胜后长期统治西班牙。', [m('1892.12.04', '生于费罗尔。'), m('1936年', '参加反共和国的军事叛乱。'), m('1939年', '内战结束，独裁统治确立。'), m('1975.11.20', '在马德里去世。')]),
  entity('baldwin', '斯坦利·鲍德温', '人物', '1867.08.03—1947.12.14', '英国首相', '英国保守党政治家，多次担任首相，1937年退休后由张伯伦接任。', [m('1867.08.03', '生于英国。'), m('1935年', '再次出任首相。'), m('1937.05.28', '辞任首相。'), m('1947.12.14', '去世。')]),
  entity('blum', '莱昂·布鲁姆', '人物', '1872.04.09—1950.03.30', '法国人民阵线政府首脑', '法国社会主义政治家，1936年领导人民阵线政府，推动劳工改革。', [m('1872.04.09', '生于巴黎。'), m('1936.06', '出任政府首脑。'), m('1937.06.22', '政府辞职。'), m('1950.03.30', '在法国去世。')]),
  entity('daladier', '爱德华·达拉第', '人物', '1884.06.18—1970.10.10', '法国总理', '法国政治家，1938年代表法国签署《慕尼黑协定》，1939年领导法国对德国宣战。', [m('1884.06.18', '生于法国。'), m('1938.04', '出任总理。'), m('1938.09.30', '签署《慕尼黑协定》。'), m('1970.10.10', '在巴黎去世。')]),
  entity('attlee', '克莱门特·艾德礼', '人物', '1883.01.03—1967.10.08', '英国首相 · 1945—1951', '英国工党政治家，1945年大选后出任首相，主持战后福利制度和重建。', [m('1883.01.03', '生于伦敦。'), m('1945.07.26', '出任首相。'), m('1951.10', '卸任。'), m('1967.10.08', '在伦敦去世。')]),
  entity('italy', '意大利', '国家', '1861年统一—至今', '欧洲 · 从王国到共和国', '1861年意大利王国成立，二战期间处于法西斯统治。1943年法西斯政府倒台，停战后仍经历德国占领与战争。1946年成为共和国。', [m('1861.03.17', '意大利王国成立。'), m('1940.06.10', '参加第二次世界大战。'), m('1943.09.08', '与盟军停战的消息公布。'), m('1946.06.02', '公投选择共和制度。')]),
  entity('spain', '西班牙', '国家', '王国逐步形成—至今', '欧洲 · 伊比利亚半岛', '西班牙国家是在中世纪多个王国逐步联合的过程中形成的，不宜指定一个无争议的建国日。1936—1939年经历内战。', [m('1469年', '卡斯蒂利亚与阿拉贡王室联姻。'), m('1931.04.14', '第二共和国成立。'), m('1936—1939年', '西班牙内战。'), m('1975年', '佛朗哥去世后开始政治转型。')]),
  entity('finland', '芬兰', '国家', '1917.12.06—至今', '北欧 · 芬兰共和国', '1917年宣布独立，1939—1940年与苏联进行冬季战争，1941—1944年又经历继续战争。', [m('1917.12.06', '宣布独立。'), m('1939.11.30', '冬季战争开始。'), m('1940.03.12', '签署莫斯科和平条约。')]),
  entity('canada', '加拿大', '国家', '1867年联邦成立—至今', '北美 · 英联邦国家', '1867年加拿大联邦成立，国家独立地位此后逐步发展。二战期间参与大西洋、意大利和诺曼底等战场。', [m('1867.07.01', '联邦成立。'), m('1931年', '《威斯敏斯特法令》确立自治领地位。'), m('1939.09.10', '对德国宣战。'), m('1944.06.06', '参加诺曼底登陆。')]),
  entity('india', '印度', '国家', '1947.08.15独立—至今', '南亚 · 战时仍处英国殖民统治', '二战时期印度处于英国殖民统治之下，为盟军提供兵员、基地与补给。1947年独立，1950年共和国宪法生效。', [m('1858年', '英国王室直接统治印度开始。'), m('1942年', '中国驻印军在印度整训。'), m('1947.08.15', '独立。'), m('1950.01.26', '共和国宪法生效。')]),
  entity('burma', '缅甸', '国家', '1948.01.04独立—至今', '东南亚 · 抗战国际通道', '二战时缅甸先受英国殖民统治，后被日本占领。中国远征军、英军等在这里开展作战，1948年缅甸独立。', [m('1937年', '从英属印度分离为单独殖民地。'), m('1942年', '日本占领缅甸大部分地区。'), m('1945年', '盟军重新控制缅甸。'), m('1948.01.04', '独立。')]),
  entity('modern-egypt', '埃及', '国家', '1922.02.28宣布独立—至今', '北非 · 开罗会议所在地', '现代埃及于1922年宣布独立，但英国继续保持重要影响。1943年开罗成为中美英首脑讨论对日战争的会议地点。它与古埃及王朝不属于同一政治实体。', [m('1922.02.28', '宣布独立。'), m('1943.11', '开罗会议举行。'), m('1953.06.18', '共和国成立。')]),
  entity('mongolia', '蒙古', '国家', '1924年人民共和国成立；1992年体制转型', '亚洲 · 蒙古高原', '蒙古地区的历史与蒙古帝国、清代统治及二十世纪国家发展相连。1924年蒙古人民共和国成立，1939年参与诺门罕作战。', [m('1911年', '宣布脱离清朝。'), m('1924.11.26', '蒙古人民共和国成立。'), m('1939年', '参与诺门罕作战。'), m('1992年', '新宪法生效，国号改为蒙古国。')]),
  entity('manchukuo', '伪满洲国', '国家', '1932—1945（日本扶植的傀儡政权）', '中国东北 · 傀儡政权', '日本占领中国东北后扶植的傀儡政权，不能等同于获得普遍承认的主权国家。1945年日本战败后瓦解。', [m('1932.03.01', '宣布成立。'), m('1934.03.01', '溥仪被立为傀儡皇帝。'), m('1945.08', '政权瓦解。')]),
  entity('poland', '波兰', '国家', '国家形成于中世纪—至今', '欧洲 · 二战欧洲战事起点', '波兰曾经历王国、被瓜分及恢复独立。1918年恢复独立，1939年遭德国与苏联进攻，二战后重建国家。', [m('1918.11', '恢复独立。'), m('1939.09.01', '德国入侵。'), m('1939.09.17', '苏军进入波兰东部。'), m('1945年', '战争结束，疆界发生重大变化。')]),
  entity('austria', '奥地利', '国家', '共和国成立于1918年—至今', '欧洲 · 阿尔卑斯地区', '奥匈帝国解体后建立共和国，1938年被纳粹德国吞并，1945年恢复独立，1955年结束盟国占领。', [m('1918.11.12', '共和国成立。'), m('1938.03', '遭德国吞并。'), m('1945.04.27', '宣布恢复共和国。'), m('1955.05.15', '签署国家条约。')]),
  entity('czechoslovakia', '捷克斯洛伐克', '国家', '1918.10.28—1992.12.31（其间遭占领与分裂）', '中欧 · 慕尼黑危机', '1918年成立，1938年慕尼黑协定后失去苏台德地区，1939年被占领与分裂。战后恢复，1993年分为捷克和斯洛伐克。', [m('1918.10.28', '成立。'), m('1938.09.30', '慕尼黑协定损害领土主权。'), m('1939.03', '被占领和分裂。'), m('1945年', '战后恢复。'), m('1993.01.01', '捷克与斯洛伐克成为独立国家。')]),
  entity('russia', '俄罗斯', '国家', '1721—1917 帝国；1917—1922 苏俄', '欧亚 · 从帝国到苏维埃', '1910 年时仍为俄罗斯帝国，1917 年二月革命推翻帝制，临时政府继续对德作战；十月革命后建立苏维埃政权，1922 年苏联成立，此后事件改用 ussr 实体。', [m('1721年', '俄罗斯帝国宣告建立。'), m('1917.03', '二月革命推翻帝制。'), m('1917.11', '十月革命建立苏维埃政权。'), m('1922.12.30', '苏联成立，本 id 的叙事由 ussr 接续。')]),
  entity('austriahungary', '奥匈帝国', '国家', '1867—1918年', '中欧 · 二元君主国', '奥地利与匈牙利组成的二元帝国，1908 年兼并波斯尼亚—黑塞哥维那，1914 年斐迪南遇刺成为第一次世界大战导火索，1918 年战败解体。', [m('1867年', '二元体制建立。'), m('1908.10', '兼并波斯尼亚—黑塞哥维那。'), m('1914.06.28', '萨拉热窝事件，斐迪南遇刺。'), m('1918.11', '帝国解体，衍生多个民族国家。')]),
  entity('italy', '意大利', '国家', '1861年统一—至今', '南欧 · 地中海强国', '1861 年完成统一，1911 年发动意土战争夺取的黎波里，1915 年加入协约国参战；1922 年墨索里尼建立法西斯统治，1940 年卷入第二次世界大战，1946 年改制为共和国。', [m('1861.03.17', '意大利王国宣告成立。'), m('1911.09', '对奥斯曼帝国宣战，意土战争爆发。'), m('1922.10', '墨索里尼进军罗马。'), m('1946.06.02', '公投废除君主制，共和国成立。')]),
]
secondaryEntities.forEach(item => { entities[item.id] = item })
// 1910 年起逐年工程的人物/机构实体，按年文件注册，避免与既有实体冲突。
for (const item of entities1910) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1911) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1912) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1913) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1914) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1915) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1916) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1917) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1918) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1919) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1920) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1921) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1922) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1923) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1924) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1925) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1926) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1927) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1928) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1929) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1930) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1931) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1932) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1933) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1934) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1935) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1946) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1947) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1948) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1950) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1936) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1938) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1939) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1940) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1941) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1942) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1943) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1944) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1945) {
  if (!entities[item.id]) entities[item.id] = item
}
for (const item of entities1949) {
  if (!entities[item.id]) entities[item.id] = item
}
export const entityAliases: Record<string, string> = {
  佛朗哥: 'franco', 毕加索: 'picasso', 鲍德温: 'baldwin', 布鲁姆: 'blum', 达拉第: 'daladier',
  艾德礼: 'attlee', 罗斯福: 'roosevelt', 丘吉尔: 'churchill', 张伯伦: 'chamberlain', 斯大林: 'stalin',
  伪满洲国: 'manchukuo',
  ...Object.fromEntries(entities1937.map(item => [item.name, item.id])),
  国民政府: 'nanjing-government', 中共中央: 'cpc-central', 十七路军: 'army17',
  红五军: 'red5', 西路军: 'west-red', 抗大: 'kangda', 罗迈: 'liweihan', 洛甫: 'zhangwentian',
  ...januaryPeopleAliases,
}
for (const item of entities1937) {
  const existing = entities[item.id]
  if (existing?.type === '人物' && item.type === '人物') {
    const milestones = [...existing.milestones, ...item.milestones]
    entities[item.id] = { ...existing,
      milestones: milestones.filter((point, index) =>
        milestones.findIndex(candidate => candidate.date === point.date && candidate.text === point.text) === index),
      sources: [...new Set([...(existing.sources ?? []), ...(item.sources ?? [])])],
    }
  } else entities[item.id] = item
}
for (const [id, profile] of Object.entries(personProfiles)) {
  const existing = entities[id]
  if (existing?.type !== '人物') continue
  const milestones = [...existing.milestones, ...profile.milestones]
  entities[id] = { ...existing, ...profile,
    milestones: milestones.filter((point, index) =>
      milestones.findIndex(candidate => candidate.date === point.date && candidate.text === point.text) === index),
    sources: [...new Set([...(existing.sources ?? []), ...(profile.sources ?? [])])],
  }
}
for (const [id, biography] of Object.entries(personBiographies)) {
  const existing = entities[id]
  if (existing?.type !== '人物') continue
  entities[id] = { ...existing, biography,
    biographySources: [...new Set([...(personProfiles[id]?.sources ?? []), ...(personBiographyReferences[id] ?? [])])] }
}
for (const item of januaryPeople) entities[item.id] = item

export const personNames: Record<string, string> = {
  ...Object.fromEntries(Object.values(entities).filter(item => item.type === '人物').map(item => [item.name, item.id])),
  ...Object.fromEntries(Object.entries(entityAliases).filter(([, id]) => entities[id]?.type === '人物')),
}
const escapedPersonNames = Object.keys(personNames).sort((a, b) => b.length - a.length).map(name => {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // Initials and Latin names must not link fragments inside another word.
  return /[A-Za-z]/.test(name) ? `(?<![A-Za-z])${escaped}(?![A-Za-z])` : escaped
})
const personPattern = new RegExp(escapedPersonNames.join('|'), 'g')
const protectedNamePattern = /格鲁吉亚|考德贝克|吕贝克/g
export interface PersonTextPart { text: string; personId?: string }
export function personTextParts(text: string): PersonTextPart[] {
  return text.split(/(\[\[[^\]]+\]\])/g).flatMap(part => {
    const explicit = part.match(/^\[\[([^\]|]+)\|([^\]]+)\]\]$/)
    if (explicit) return [{ text: explicit[2], personId: entities[explicit[1]]?.type === '人物' ? explicit[1] : undefined }]
    const pieces: PersonTextPart[] = []
    const protectedRanges = [...part.matchAll(protectedNamePattern)].map(match => [match.index, match.index + match[0].length])
    let end = 0
    for (const match of part.matchAll(personPattern)) {
      const start = match.index
      if (start > end) pieces.push({ text: part.slice(end, start) })
      const next = part.slice(start + match[0].length)
      // A name in a named institution or ship is not a mention of its namesake.
      const institution = /^(?:总统图书馆|基金会|研究所|图书馆|青年团|学校|学会|公司|剧院|内阁|宪法|号)/.test(next)
      const place = protectedRanges.some(([from, to]) => start >= from && start < to)
      pieces.push({ text: match[0], personId: institution || place ? undefined : personNames[match[0]] })
      end = start + match[0].length
    }
    if (end < part.length) pieces.push({ text: part.slice(end) })
    return pieces
  })
}

export const eras: Era[] = [
  { id: 'xia', name: '夏', range: '约前2070—前1600', year: -2070, theme: 'earth', title: '文明初醒，九州始定。', subtitle: '在传世记载与考古遗存之间，追寻早期国家的轮廓。', world: ['china', 'egypt', 'greece'] },
  { id: 'shang', name: '商', range: '约前1600—前1046', year: -1600, theme: 'earth', title: '青铜铸礼，甲骨记事。', subtitle: '王朝、祭祀与文字，共同刻下文明的最初记忆。', world: ['china', 'egypt', 'greece'] },
  { id: 'zhou', name: '周', range: '约前1046—前256', year: -1046, theme: 'earth', title: '礼乐千载，百家争鸣。', subtitle: '从分封天下到诸子争鸣，思想在变局中生长。', world: ['china', 'egypt', 'greece'] },
  { id: 'qin', name: '秦', range: '前221—前207', year: -221, theme: 'gold', title: '六合一统，山河同轨。', subtitle: '一个短暂却深刻的王朝，重塑中国的政治尺度。', world: ['china', 'rome', 'egypt'] },
  { id: 'han', name: '汉', range: '前202—220', year: -202, theme: 'gold', title: '大汉雄风，丝路初开。', subtitle: '帝国秩序与远方贸易，将东西两端的文明相连。', world: ['china', 'rome', 'egypt'] },
  { id: 'three', name: '三国', range: '220—280', year: 220, theme: 'war', title: '群雄逐鹿，天下三分。', subtitle: '汉室落幕，魏、蜀、吴在战争中重新划定疆域。', world: ['china', 'rome'] },
  { id: 'jin', name: '晋', range: '265—420', year: 265, theme: 'jade', title: '短暂归一，衣冠南渡。', subtitle: '统一、分裂与迁徙，改变了中国社会的地理重心。', world: ['china', 'rome'] },
  { id: 'southnorth', name: '南北朝', range: '420—589', year: 420, theme: 'jade', title: '南北相望，万象交融。', subtitle: '不同政权并立，民族、制度与文化持续交流。', world: ['china', 'rome'] },
  { id: 'sui', name: '隋', range: '581—618', year: 581, theme: 'gold', title: '运河贯通，南北再合。', subtitle: '结束长久分裂，为盛唐铺下制度与交通的基石。', world: ['china', 'rome'] },
  { id: 'tang', name: '唐', range: '618—907', year: 618, theme: 'gold', title: '长安万国，盛世如歌。', subtitle: '从丝路商旅到诗歌乐舞，开放的帝国汇聚四方。', world: ['china', 'rome'] },
  { id: 'five', name: '五代十国', range: '907—979', year: 907, theme: 'war', title: '王朝更迭，江山未定。', subtitle: '中原政权频繁更替，南方诸国发展各自的经济与文化。', world: ['china', 'abbasid', 'rome'] },
  { id: 'song', name: '宋', range: '960—1279', year: 960, theme: 'jade', title: '市井繁华，文脉长流。', subtitle: '商业、技术与文人世界，在城市的灯火中展开。', world: ['china', 'abbasid', 'rome'] },
  { id: 'yuan', name: '元', range: '1271—1368', year: 1271, theme: 'earth', title: '驿路万里，四海相接。', subtitle: '蒙古帝国背景下的中国，连接广阔的欧亚交流网络。', world: ['china', 'rome'] },
  { id: 'ming', name: '明', range: '1368—1644', year: 1368, theme: 'gold', title: '重整山河，帆向远洋。', subtitle: '新的王朝制度与海上航路，续写中国和世界的交往。', world: ['china', 'ottoman', 'rome'] },
  { id: 'qing', name: '清', range: '1644—1912', year: 1644, theme: 'earth', title: '帝国余晖，风云渐起。', subtitle: '辽阔帝国走入近代，面对不断变化的世界秩序。', world: ['china', 'ottoman', 'britain', 'france'] },
  { id: 'roc', name: '民国', range: '1912—1949（大陆时期）', year: 1912, theme: 'jade', title: '旧制落幕，新途未明。', subtitle: '共和理想与现实动荡，在世纪之交寻找新的道路。', world: ['china', 'japan', 'britain', 'usa', 'germany'] },
  { id: 'modern', name: '近世风云', range: '1910—1935', year: 1910, theme: 'jade', title: '变局环生，救亡图存。', subtitle: '从清末新政到两次大战之间，中国与世界在革命、战争与萧条中重塑秩序。', world: ['china', 'japan', 'russia', 'britain', 'germany', 'france', 'usa', 'italy', 'austriahungary', 'ottoman', 'korea'] },
  { id: 'prelude1936', name: '西安事变', range: '1936年', year: 1936, theme: 'war', title: '停止内战，共同抗日。', subtitle: '1936年西安事变的起始节点，与1937年善后记录衔接。', world: ['china', 'japan', 'korea', 'usa', 'ussr', 'germany', 'britain', 'france'] },
  { id: 'war', name: '全面抗战', range: '1937—1945', year: 1937, theme: 'war', title: '山河破碎，烽火未息。', subtitle: '从卢沟桥的枪声到胜利的曙光，中国与世界的命运在此交汇。', world: ['china', 'japan', 'usa', 'ussr', 'germany', 'britain', 'france'] },
  { id: 'prc', name: '新中国成立', range: '1949年10月1日', year: 1949, theme: 'dawn', title: '长夜已尽，山河新生。', subtitle: '历史翻开新的篇章，中华人民共和国宣告成立。', world: ['china', 'ussr', 'usa', 'britain', 'france'] },
  { id: 'postwar', name: '战后与冷战', range: '1946—1948', year: 1946, theme: 'jade', title: '铁幕落下，山河易辙。', subtitle: '二战硝烟散去，冷战阵营成形；中国在和谈与内战之间走向1949年的历史转折。', world: ['china', 'japan', 'korea', 'usa', 'ussr', 'britain', 'germany', 'france', 'italy'] },
  { id: 'earlyprc', name: '建国初期', range: '1950年', year: 1950, theme: 'dawn', title: '百废待兴，保家卫国。', subtitle: '新政权巩固、经济重建与抗美援朝开局，中国与世界一同进入冷战深处。', world: ['china', 'japan', 'korea', 'usa', 'ussr', 'britain', 'germany', 'france', 'italy'] },
]
eras.forEach(era => {
  if (entities[era.id] || era.id === 'war' || era.id === 'prelude1936' || era.id === 'modern' || era.id === 'postwar' || era.id === 'earlyprc') return
  entities[era.id] = entity(era.id, `${era.name}${['夏', '商', '周', '秦', '汉', '隋', '唐', '宋', '元', '明', '清'].includes(era.name) ? '朝' : ''}`, '朝代', era.range, '中国历史 · 王朝节点', era.subtitle, [
    m(era.range.split('—')[0] + '年', `${era.name}时期开始；以本长卷采用的常见纪年为准。`),
    m(era.range.split('—')[1]?.replace('（大陆时期）', '') + '年', `${era.name}时期结束。部分时期包含多个并立政权。`),
  ])
})
entities.qing.lifespan = '1636—1912（1644年入主中原）'
entities.qing.milestones = [m('1636年', '皇太极改国号为“大清”。'), m('1644年', '清军入关，取得北京。'), m('1912.02.12', '清帝退位。')]
entities.qing.description = '清朝国号确立于1636年，1644年清军入关后逐步统一中原。长卷以1644年作为入主中原的节点，不能将其与建国时间混同。1912年清帝退位，王朝终结。'

const ev = (year: number, country: CountryId, month: number, date: string, title: string, summary: string, detail: string, category: Category, ids: string[] = [], source = 'wwii', extra: Partial<HistoryEvent> = {}): HistoryEvent => ({
  id: `${country}-${year}-${month}-${title}`, year, country, month, date, title, summary, detail, category,
  entities: [...new Set([country, ...ids])], source, ...extra,
  topicIds: extra.topicIds ?? [],
})
export const events: HistoryEvent[] = [
  ...events1910,
  ...events1911,
  ...events1912,
  ...events1913,
  ...events1914,
  ...events1915,
  ...events1916,
  ...events1917,
  ...events1918,
  ...events1919,
  ...events1920,
  ...events1921,
  ...events1922,
  ...events1923,
  ...events1924,
  ...events1925,
  ...events1926,
  ...events1927,
  ...events1928,
  ...events1929,
  ...events1930,
  ...events1931,
  ...events1932,
  ...events1933,
  ...events1934,
  ...events1935,
  ...events1946,
  ...events1947,
  ...events1948,
  ...events1950,
  ...events1936,
  ...events1937,
  ...events1938,
  ...events1939,
  ...events1940,
  ...events1941,
  ...events1942,
  ...events1943,
  ...events1944,
  ...events1945,
  // 王朝长卷采用代表性节点；远古年代保留其真实精度。
  ev(-2070, 'china', 1, '约公元前2070年（传统纪年）', '夏：早期王朝的历史记忆', '禹、启与早期国家的形成。', '传世文献将[[xia|夏]]视为中国早期王朝，叙述禹治水及启继位的故事。约前2070年的起年是传统纪年方案，不是精确到年的同期记录。夏与考古文化的具体对应仍有学术讨论。', '政治', ['xia'], 'ancient', { featured: true }),
  ev(-2070, 'egypt', 1, '约公元前21世纪', '第一中间期的埃及', '尼罗河流域经历分裂与重整。', '古埃及在这一时期经历古王国结束后的政治分裂。约前2055年，中王国时期开始。此处用世纪和约年呈现，避免把考古分期误写成精确日期。', '政治', ['egypt'], 'ancient'),
  ev(-2070, 'greece', 1, '约公元前21世纪', '米诺斯文明发展', '爱琴海世界走向宫殿时代。', '克里特岛米诺斯文明在青铜时代发展，约前2000年出现早期宫殿中心。这一时期应称爱琴或米诺斯文明，不能直接对应现代希腊国家。', '文化', ['greece'], 'ancient'),
  ev(-1600, 'china', 1, '约公元前1600年', '商王朝兴起', '青铜时代的王朝与礼制。', '[[shang|商]]兴起于中国青铜时代。商代晚期甲骨文为研究早期国家、祭祀和王室活动提供了同时代的文字证据。此节点起年采用通行的约年纪法。', '政治', ['shang'], 'ancient', { featured: true }),
  ev(-1600, 'egypt', 1, '约公元前17世纪', '埃及第二中间期', '多个政治中心并存。', '古埃及处于第二中间期，希克索斯等力量在尼罗河三角洲活动，随后进入新王国时期。', '政治', [], 'ancient'),
  ev(-1600, 'greece', 1, '约公元前1600年', '迈锡尼文明兴起', '希腊大陆青铜文明发展。', '迈锡尼文明在希腊大陆兴起，与克里特文明及东地中海世界发生交流。它由多个宫殿中心构成。', '文化', [], 'ancient'),
  ev(-1046, 'china', 1, '约公元前1046年', '牧野之战与周的建立', '商周更替，礼制与分封展开。', '周武王率军在牧野击败商军，[[zhou|周]]王朝建立。具体纪年采用常用断代方案；西周逐步形成分封与礼制秩序。', '战役', ['zhou'], 'ancient', { featured: true }),
  ev(-1046, 'egypt', 1, '约公元前11世纪', '埃及进入第三中间期', '新王国之后的政治重组。', '新王国时期终结后，古埃及进入第三中间期，地方力量与不同统治集团并存。', '政治', [], 'ancient'),
  ev(-1046, 'greece', 1, '约公元前11世纪', '爱琴世界的转型', '宫殿文明之后的重建。', '迈锡尼宫殿体系衰落后，希腊地区经历人口、聚落与社会结构变化，进入早期铁器时代。', '文化', [], 'ancient'),
  ev(-221, 'china', 1, '公元前221年', '秦完成统一', '书同文，车同轨，建立帝国秩序。', '[[qin|秦]]灭齐，完成对六国的统一，秦王政称始皇帝。统一文字、度量衡等措施和郡县制度对后世产生深远影响。', '政治', ['qin'], 'ancient', { featured: true }),
  ev(-221, 'rome', 1, '公元前221年', '罗马处于共和国时代', '第二次布匿战争前夕。', '罗马共和国已成为地中海西部强国，与迦太基的矛盾继续发展。第二次布匿战争在前218年爆发。', '政治', [], 'ancient'),
  ev(-221, 'egypt', 1, '公元前221年', '托勒密四世即位', '希腊化埃及的王朝更替。', '托勒密四世成为埃及统治者，托勒密王朝是亚历山大征服之后形成的希腊化王朝之一。', '政治', [], 'ancient'),
  ev(-202, 'china', 1, '公元前202年', '汉朝建立', '楚汉战争结束，新的帝国开始。', '刘邦在楚汉战争中获胜，建立[[han|汉]]朝。此后帝国逐步恢复经济，并发展形成新的制度与对外交往。', '政治', ['han'], 'ancient', { featured: true }),
  ev(-202, 'rome', 10, '公元前202年', '扎马战役', '罗马击败迦太基。', '罗马军队在扎马战役击败汉尼拔，第二次布匿战争走向结束，罗马在地中海西部的优势进一步巩固。', '战役', [], 'ancient'),
  ev(-202, 'egypt', 1, '约公元前202年', '托勒密五世统治时期', '埃及处于希腊化王朝。', '托勒密五世年幼即位后的埃及面临内部动荡和外部战争。此处为同期概况，并非特指这一年发生的单一事件。', '政治', [], 'ancient'),
  ev(220, 'china', 10, '公元220年（农历十月）', '曹丕代汉，曹魏建立', '东汉终结，三国时代展开。', '曹丕接受汉献帝禅让，建立曹魏。221年刘备建立蜀汉，229年孙权称帝，魏蜀吴三国格局逐渐形成。', '政治', ['three'], 'ancient', { featured: true }),
  ev(220, 'rome', 1, '公元220年', '罗马塞维鲁王朝时期', '埃拉伽巴路斯统治下的帝国。', '罗马此时由埃拉伽巴路斯统治，处于塞维鲁王朝时期。此节点为当年政治概况。', '政治', [], 'ancient'),
  ev(265, 'china', 12, '公元265年末（传统纪年）', '西晋建立', '司马炎代魏，建立晋朝。', '司马炎取代曹魏，建立[[jin|晋]]朝，传统纪年记为265年，禅代对应的公历转换可落在266年初。280年灭吴后，短暂统一中国。', '政治', ['jin'], 'ancient', { featured: true }),
  ev(265, 'rome', 1, '公元265年', '罗马处于三世纪危机', '帝国面对内战与边境压力。', '罗马在三世纪经历频繁帝位更替和军事危机，同时存在高卢帝国等分离政权。此节点为同期概况。', '政治', [], 'ancient'),
  ev(420, 'china', 6, '公元420年', '刘宋建立', '东晋结束，南朝开始。', '刘裕代晋建立刘宋，开启南朝宋齐梁陈的更替。北方则存在不同政权，形成南北分立局面。', '政治', ['southnorth'], 'ancient', { featured: true }),
  ev(420, 'rome', 1, '公元420年', '东西罗马并立', '罗马帝国的东西部道路渐异。', '罗马帝国自395年后由东西两部分分别统治。420年西部由霍诺留、东部由狄奥多西二世统治。', '政治', [], 'ancient'),
  ev(581, 'china', 2, '公元581年', '隋朝建立', '杨坚代周，统一进程开启。', '杨坚取代北周建立[[sui|隋]]朝。589年灭陈后，中国结束长期南北分裂。', '政治', ['sui'], 'ancient', { featured: true }),
  ev(581, 'rome', 1, '公元581年', '东罗马与波斯交战', '地中海东部的帝国竞争。', '东罗马帝国处于提比略二世统治时期，与萨珊波斯的战争持续进行。此节点为同期概况。', '战役', [], 'ancient'),
  ev(618, 'china', 6, '公元618年', '唐朝建立', '李渊在长安称帝。', '李渊建立[[tang|唐]]朝，随后逐步统一全国。制度、交通和文化交流的发展使唐代成为中国历史的重要阶段。', '政治', ['tang'], 'ancient', { featured: true }),
  ev(618, 'rome', 1, '公元618年', '希拉克略时代的东罗马', '帝国与萨珊波斯战争持续。', '东罗马在希拉克略统治下经历与萨珊波斯的严重战争危机，随后在620年代进行反攻。阿拔斯王朝此时尚未建立。', '战役', [], 'ancient'),
  ev(907, 'china', 4, '公元907年', '唐亡与后梁建立', '五代十国时期展开。', '朱温代唐建立后梁。中原先后经历后梁、后唐、后晋、后汉、后周，南方及其他地区多个政权并立。', '政治', ['five', 'tang'], 'ancient', { featured: true }),
  ev(907, 'abbasid', 1, '公元907年', '阿拔斯王朝的巴格达', '穆克塔迪尔统治时期。', '巴格达的阿拔斯王朝此时由穆克塔迪尔统治，中央权力和地方王朝关系持续变化。此节点为同期概况。', '政治', [], 'ancient'),
  ev(907, 'rome', 1, '公元907年', '东罗马马其顿王朝', '利奥六世统治时期。', '东罗马此时由利奥六世统治，宫廷、法律与边境战争共同塑造帝国社会。此节点为同期概况。', '政治', [], 'ancient'),
  ev(960, 'china', 2, '公元960年（农历正月）', '陈桥兵变，北宋建立', '赵匡胤黄袍加身。', '赵匡胤通过陈桥兵变取得政权，建立[[song|宋]]朝。北宋此后逐步结束中原和南方的多国分立，辽等政权仍与宋并立。', '政治', ['song'], 'ancient', { featured: true }),
  ev(960, 'abbasid', 1, '公元960年', '白益王朝控制巴格达', '阿拔斯哈里发保留宗教地位。', '白益王朝掌握巴格达实际权力，阿拔斯哈里发继续存在。这里区分名义上的王朝延续与实际政治控制。', '政治', [], 'ancient'),
  ev(960, 'rome', 1, '公元960年—961年', '东罗马进攻克里特', '地中海上的军事扩张。', '东罗马军队远征克里特，961年攻占岛上主要据点。', '战役', [], 'ancient'),
  ev(1271, 'china', 11, '公元1271年', '忽必烈定国号为“大元”', '元朝正式确立国号。', '忽必烈将国号定为“大元”。[[yuan|元]]朝在蒙古帝国背景下形成，1279年南宋灭亡后完成对中国的统一。', '政治', ['yuan', 'song'], 'ancient', { featured: true }),
  ev(1271, 'rome', 1, '公元1271年', '东罗马巴列奥略王朝', '收复君士坦丁堡后的帝国。', '米海尔八世在1261年收复君士坦丁堡后重建东罗马统治。此节点为1271年的同期概况。', '政治', [], 'ancient'),
  ev(1368, 'china', 1, '公元1368年', '明朝建立', '朱元璋称帝，建都南京。', '朱元璋建立[[ming|明]]朝，同年明军攻占元大都，元朝在中原的统治结束，蒙古高原上的政权仍继续存在。', '政治', ['ming', 'yuan'], 'ancient', { featured: true }),
  ev(1368, 'ottoman', 1, '公元1368年', '穆拉德一世时期', '奥斯曼向巴尔干扩展。', '奥斯曼帝国在穆拉德一世统治下逐步扩大在巴尔干的控制。此节点为同期概况。', '政治', [], 'ancient'),
  ev(1368, 'rome', 1, '公元1368年', '东罗马晚期', '疆域缩减，面临奥斯曼扩张。', '东罗马疆域和实力已大幅缩减，巴尔干与安纳托利亚的政治环境持续变化。此节点为同期概况。', '政治', [], 'ancient'),
  ev(1644, 'china', 6, '公元1644年', '清军入关', '明清更替，战争持续。', '李自成进入北京、明崇祯帝自缢后，清军入关并取得北京。[[qing|清]]朝建立于1636年，1644年是其入主中原的重要节点；南明等抵抗仍延续多年。', '战役', ['qing', 'ming'], 'ancient', { featured: true }),
  ev(1644, 'britain', 7, '1644年7月2日', '马斯顿荒原战役', '英国内战中的重要战斗。', '英国此时仍是英格兰、苏格兰等王国，尚未形成1707年的大不列颠王国。英国内战中议会派及苏格兰盟军在马斯顿荒原取得胜利。', '战役', [], 'ancient'),
  ev(1644, 'france', 1, '公元1644年', '路易十四幼年时期', '法国处于摄政与三十年战争。', '路易十四于1643年即位，1644年仍由摄政与马扎然掌握主要政治事务。法国继续参与三十年战争。', '政治', [], 'ancient'),
  ev(1644, 'ottoman', 1, '公元1644年', '易卜拉欣统治时期', '奥斯曼帝国仍横跨欧亚。', '奥斯曼帝国此时由易卜拉欣统治，次年与威尼斯的克里特战争爆发。此节点为同期概况。', '政治', [], 'ancient'),
  ...events1949,
]

for (const item of events) {
  if (item.year !== 1937) continue
  const mentioned = [item.title, item.summary, item.detail].flatMap(text => personTextParts(text)
    .flatMap(part => part.personId ? [part.personId] : []))
  item.entities = [...new Set([...item.entities, ...mentioned])]
}
attachTopicTags(events)

export const yearChapters: Record<number, { name: string; line: string }> = {
  1937: { name: '烽火初燃', line: '卢沟桥的枪声划破长夜，全民族抗战拉开序幕。' },
  1938: { name: '血战山河', line: '从台儿庄到武汉，在苦战中寻找持久抵抗的道路。' },
  1939: { name: '长夜不屈', line: '中国坚持抗战之时，欧洲也被战争的阴影笼罩。' },
  1940: { name: '百团出击', line: '华北铁路线上硝烟四起，海峡彼岸亦在抵御空袭。' },
  1941: { name: '世界同战', line: '战火延伸至太平洋，各个战场的命运更加紧密相连。' },
  1942: { name: '远征绝境', line: '跨越国境与丛林，在最艰难的时刻守住希望。' },
  1943: { name: '曙光渐近', line: '从缅北到开罗，中国参与塑造战后的世界。' },
  1944: { name: '黎明之前', line: '反攻与失利并存，胜利之前仍有漫长的苦战。' },
  1945: { name: '山河重光', line: '八年全面抗战迎来胜利，让牺牲被铭记，让和平被珍惜。' },
}
export function countriesFor(era: Era, year: number): CountryId[] {
  // 1910 年起按年度名单跟踪：入选看世界主舞台影响力，列序看与中国关联度。
  const yearly = yearCountryOrder[year]
  if (yearly) return yearly
  if (era.id !== 'war') return era.world
  // 中国固定在首位，其余按当年与中国关系的密切程度排列。
  const orders: Record<number, CountryId[]> = {
    1937: ['china', 'japan', 'korea', 'usa', 'ussr', 'germany', 'britain', 'france'],
    1938: ['china', 'japan', 'ussr', 'usa', 'britain', 'france', 'germany'],
    1939: ['china', 'japan', 'ussr', 'usa', 'britain', 'france', 'germany'],
    1940: ['china', 'japan', 'usa', 'ussr', 'britain', 'france', 'germany'],
    1941: ['china', 'japan', 'usa', 'britain', 'ussr', 'france', 'germany'],
    1942: ['china', 'japan', 'usa', 'britain', 'ussr', 'france', 'germany'],
    1943: ['china', 'japan', 'usa', 'britain', 'ussr', 'france', 'germany'],
    1944: ['china', 'japan', 'usa', 'britain', 'ussr', 'france', 'germany'],
    1945: ['china', 'japan', 'usa', 'ussr', 'britain', 'france', 'germany'],
  }
  return orders[year] ?? era.world
}
export function formatYear(year: number) { return year < 0 ? `前 ${Math.abs(year)}` : `${year}` }
export function plainText(text: string) { return text.replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1') }
export function eventDay(event: HistoryEvent) {
  return event.day ?? Number(event.date.match(/(?:月|[.．])(\d{1,2})(?:日|[—–～]|$)/)?.[1] ?? 0)
}
export function undatedPeriod(event: HistoryEvent) {
  if (/月初|上旬|初旬/.test(event.date)) return '月初'
  if (/中旬|月中/.test(event.date)) return '中旬'
  if (/下旬|月末|月底/.test(event.date)) return '下旬'
  return '月内'
}
// An undated record's display position is not its historical occurrence date.
export function eventDisplayDay(event: HistoryEvent) {
  if (event.precision !== 'month') return eventDay(event)
  const period = undatedPeriod(event)
  if (period === '月初') return 1
  if (period === '中旬') return 10
  if (period === '下旬') return new Date(event.year, event.month, 0).getDate()
  return 15
}
// 同一天内按政治、军事、战役、外交、经济、文化、科技、社会排序；同类别保持资料录入顺序。
const categoryOrder: Record<Category, number> = {
  '政治': 0, '军事': 1, '战役': 2, '外交': 3, '经济': 4, '文化': 5, '科技': 6, '社会': 7,
}
export function dateOrder(event: HistoryEvent) {
  return event.month * 100 + eventDisplayDay(event) + (event.precision === 'month' ? .5 : 0) + categoryOrder[event.category] / 100
}
export function onDay(event: HistoryEvent, day: number) {
  const start = eventDay(event)
  return start > 0 && day >= start && day <= (event.endDay ?? start)
}
export function onDisplayDay(event: HistoryEvent, day: number) {
  return event.precision === 'month' ? eventDisplayDay(event) === day : onDay(event, day)
}
export function inCategory(event: HistoryEvent, category: '全部' | Category) {
  return category === '全部' || event.category === category
}
const generated = (prompt: string, size = 'landscape_16_9') => `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`
export const images = {
  hero: generated('Cinematic panoramic northern China landscape in the late 1930s, ancient stone watchtower and Great Wall on a mountain ridge, distant layered mountains, windswept dry reeds, overcast smoky dawn, muted sepia olive charcoal colors, weathered archival film grain, dramatic atmospheric historical strategy game key art, wide composition tower on the right and open dark landscape on the left for typography, highly detailed realistic, no text, no logos, no flags'),
  bridge: generated('Cinematic realistic historical illustration of Lugou Bridge in northern China in 1937, old stone arched bridge with carved stone lion balustrades, distant ancient city walls, misty river and reeds at dawn, empty bridge, desaturated archival sepia monochrome photograph aesthetic, subtle film grain, dramatic side light, atmospheric solemn mood, no text no logos'),
  shanghai: generated('Historical cinematic illustration of Shanghai waterfront in 1937, distant old European style stone buildings and a smoky overcast sky, old river and silhouettes of wooden boats, weathered desaturated sepia black and white archival film grain aesthetic, solemn atmosphere, no text, no logos, no modern skyscrapers'),
  victory: generated('Historical cinematic illustration of an ancient Chinese city gate at peaceful dawn after the war in 1945, soft warm sunlight breaking through clouds, old weathered brick walls, calm empty foreground, hopeful solemn atmosphere, muted gold olive sepia archival film texture, realistic detailed, no text, no logos, no flags'),
  ancient: generated('Cinematic ancient Chinese bronze age landscape, terraced fields beside a winding river, distant ancient earthen settlement and dramatic misty mountains, soft early morning sunlight, earthy olive bronze tones, atmospheric historical strategy game key art, panoramic realistic matte painting, no text no logos'),
}
