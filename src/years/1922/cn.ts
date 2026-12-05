import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1922, 'china')

export const cnSources1922 = {
  cnSeamen: { name: '中文维基百科 · 香港海員大罷工', url: 'https://zh.wikipedia.org/wiki/%E9%A6%99%E6%B8%AF%E6%B5%B7%E5%93%A1%E5%A4%A7%E7%BD%B7%E5%B7%A5' },
  cnZhiliFengtian: { name: '中文维基百科 · 第一次直奉戰爭', url: 'https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%B8%80%E6%AC%A1%E7%9B%B4%E5%A5%89%E6%88%B0%E7%88%AD' },
  cnJune16: { name: '中文维基百科 · 六一六事變', url: 'https://zh.wikipedia.org/wiki/%E5%85%AD%E4%B8%80%E5%85%AD%E4%BA%8B%E8%AE%8A' },
  cnCPC2: { name: '中文维基百科 · 中國共產黨第二次全國代表大會', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E5%85%B1%E7%94%A2%E9%BB%A8%E7%AC%AC%E4%BA%8C%E6%AC%A1%E5%85%A8%E5%9C%8B%E4%BB%A3%E8%A1%A8%E5%A4%A7%E6%9C%83' },
  cnSchool: { name: '中文维基百科 · 壬戌學制', url: 'https://zh.wikipedia.org/wiki/%E5%A3%AC%E6%88%8C%E5%AD%B8%E5%88%B6' },
}

export const cnEvents1922: HistoryEvent[] = [
  record('hongkong-seamen-strike', 1, '社会', '香港海员大罢工，工人运动迎来第一次高潮', '苏兆征、林伟民领导的罢工逼出港英当局让步。',
    '1月12日，香港中华海员工业联合总会因英国轮船公司拒绝增加工资，领导海员举行大罢工，罢工人数迅速增至十余万，香港航运瘫痪、物资告急，港英当局封闭工会并制造“沙田惨案”。在全国工人和广东政府支援下，罢工坚持56天，3月港英当局被迫取消封禁令、同意增加工资15%至30%并释放被捕工人。这是中国工人阶级第一次取得重大胜利的大规模罢工，拉开了1922—1923年第一次工人运动高潮的序幕，也显示了新式产业工人的组织能量。',
    'cnSeamen', secondaryNote, { day: 12, location: '香港 · 广州', featured: true }),
  record('first-zhili-fengtian-war', 4, '战役', '第一次直奉战争，奉军兵败退出山海关', '直系独霸北京政府，北洋进入吴佩孚时代。',
    '4月29日，[[zhangzuolin|张作霖]]率奉军十二万入关，与[[wupeifu|吴佩孚]]指挥的直系军队在长辛店、马厂和京津铁路沿线展开激战，5月上旬奉军西路溃败、东线动摇，战死与溃散者逾两万。5月5日张作霖下令全线撤退，10日北京政府下令免除其本兼各职，奉军凭山海关天险退守东北、宣布东三省自治。战争使直系独揽北京政府，[[wupeifu|吴佩孚]]声望达到顶点，而张作霖在关外整军经武、酝酿复仇，两年后的第二次直奉战争由此埋下伏笔。',
    'cnZhiliFengtian', secondaryNote, { day: 29, location: '长辛店 · 马厂 · 山海关', actors: ['zhangzuolin', 'wupeifu'] }),
  record('chen-jiongming-june16-coup', 6, '政治', '六一六兵变，陈炯明炮轰广州总统府', '孙中山的北伐与护法事业遭遇最惨重的内部背叛。',
    '6月16日凌晨，[[chenjiongming|陈炯明]]部将叶举率粤军围攻广州观音山总统府并炮击[[sunyatsen|孙中山]]寓所，要求孙中山下野、停止北伐，孙中山事先得报登上永丰舰（后改名中山舰），在珠江水面指挥海军与叛军对峙五十余日，8月被迫离穗赴沪。第二次护法运动宣告失败，孙中山痛切认识到依靠一派军阀打倒另一派军阀毫无出路，转而认真考虑苏俄顾问提出的“联俄、联共、扶助农工”道路，国民党改组由此提上日程。',
    'cnJune16', secondaryNote, { day: 16, location: '广州 · 珠江永丰舰', actors: ['chenjiongming', 'sunyatsen'], featured: true }),
  record('cpc-second-congress', 7, '政治', '中共二大制定反帝反封建民主革命纲领', '中国革命第一次有了分阶段的完整路线图。',
    '7月16日至23日，中国共产党第二次全国代表大会在上海南成都路召开，12名代表代表全国195名党员。大会通过党的第一个章程和《世界大势与中国共产党》等决议，第一次明确提出反帝反封建的民主革命纲领——最高纲领是实现共产主义，最低纲领是打倒军阀、推翻国际帝国主义压迫、统一中国为真正的民主共和国，并决定加入共产国际。纲领把五四以来“救亡”的模糊诉求转化为清晰的革命对象与阶段划分，成为此后国共合作的政治基础。',
    'cnCPC2', secondaryNote, { day: 16, location: '上海' }),
  record('renxu-school-system-reform', 11, '文化', '壬戌学制颁布，确立六三三现代学制', '美国模式取代日本模式，现代中国教育体系定型。',
    '11月1日，北洋政府教育部以全国教育会联合会历年草案为基础，颁布《学校系统改革案》（因岁在壬戌称“壬戌学制”），参照美国模式把学校教育划分为初等六年（初小四年、高小二年）、中等六年（初中三年、高中三年）和高等四至六年，俗称“六三三学制”，并规定男女同校、注重职业教育和儿童本位。新学制摆脱了清末民初仿日体系的窠臼，其基本框架一直沿用至今，是中国教育现代化影响最深远的一次制度变革。',
    'cnSchool', secondaryNote, { day: 1, location: '北京' }),
]
