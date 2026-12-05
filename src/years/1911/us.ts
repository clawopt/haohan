import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'usa')

export const usSources1911 = {
  usTriangle: { name: '康奈尔大学工业与劳动关系学院 · 三角衬衫厂火灾', url: 'https://trianglefire.ilr.cornell.edu/' },
  usStandardOil: { name: '美国联邦最高法院 · Standard Oil Co. v. United States', url: 'https://www.supremecourt.gov/' },
  usTobacco: { name: '美国联邦最高法院 · United States v. American Tobacco Co.', url: 'https://www.supremecourt.gov/' },
  usJapanTreaty: { name: '美国国务院历史文献 · 1911年日美通商航海条约', url: 'https://history.state.gov/' },
  usCTR: { name: 'IBM 公司历史档案 · C-T-R 公司成立', url: 'https://www.ibm.com/history' },
}

export const usEvents1911: HistoryEvent[] = [
  record('triangle-fire', 3, '社会', '三角衬衫厂火灾致死一百四十六人', '工厂安全与劳工立法的转折点。',
    '3月25日，纽约曼哈顿三角女式衬衫厂发生火灾，厂方为防止工人擅离职守锁闭安全出口，大批年轻犹太、意大利裔女工无法逃生，146人被烧死或坠楼身亡。惨剧震动全国，国际妇女服装工人工会推动纽约州通过工厂消防、卫生与童工法案，美国现代职业安全立法与进步时代劳工改革由此加速。',
    'usTriangle', secondaryNote, { day: 25, location: '纽约' }),
  record('standard-oil-ruling', 5, '经济', '最高法院裁定拆分标准石油公司', '“合理原则”确立反垄断司法框架。',
    '5月15日联邦最高法院依据《谢尔曼反托拉斯法》裁定新泽西标准石油构成垄断，限令拆分为三十余家地区公司（后来的埃克森、美孚、雪佛龙等前身）。判决同时提出“合理原则”，即只有不合理限制贸易的垄断才违法，成为此后百年美国反垄断审查的核心标准。',
    'usStandardOil', secondaryNote, { day: 15, location: '华盛顿' }),
  record('tobacco-ruling', 5, '经济', '美国烟草公司被判拆分', '反垄断从石油扩展到消费托拉斯。',
    '5月29日最高法院裁定美国烟草公司通过排他性合同与持续兼并限制竞争，责令其拆分为雷诺兹、利吉特—迈尔斯、英美烟草等若干独立企业。与标准石油案并列，该案显示[[taft|塔夫脱]]政府在反垄断执法上比其前任更激进，却也加剧了共和党进步派与保守派的裂痕。',
    'usTobacco', secondaryNote, { day: 29, location: '华盛顿', actors: ['taft'] }),
  record('japan-commerce-treaty', 2, '外交', '日美通商航海条约续签', '排日移民矛盾以关税条款暂时搁置。',
    '2月21日美国与日本在华盛顿签署新的通商航海条约，相互给予最惠国待遇并确认日本关税自主，呼应日本与欧洲列强的改约。条约刻意回避加州正在升温的日裔学童隔离与土地所有权争议，移民摩擦被留作行政协商，为日后的“君子协定”执行留下隐患。',
    'usJapanTreaty', secondaryNote, { day: 21, location: '华盛顿', actors: ['taft'] }),
  record('ctr-founded', 6, '科技', '计算—制表—记录公司成立（IBM 前身）', '数据处理机器产业开始整合。',
    '6月16日，金融家查尔斯·弗林特把制表机公司、国际计时公司与计算秤公司合并为计算—制表—记录公司（C-T-R），主营打孔卡制表机、计时钟与商业衡器。公司1924年更名为国际商业机器公司（IBM），其打孔卡技术后来成为美国社会安全体系与二战后勤数据处理的基础。',
    'usCTR', secondaryNote, { day: 16, location: '纽约州 · 恩迪科特' }),
  record('canada-reciprocity-debate', 11, '经济', '美加互惠贸易协定引发政治风暴', '降低关税之争牵动两国选举。',
    '[[taft|塔夫脱]]政府11月与加拿大签署互惠贸易协定，互降农产品与自然资源关税。美国国内制造业保护派与共和党老卫士强烈反对，加拿大则因担心被美国经济吞并而在1911年选举中否决该协定、自由党政府倒台。事件加剧塔夫脱与共和党进步派的对立，为1912年共和党分裂埋下伏笔。',
    'usStandardOil', monthOnlyNote, { location: '华盛顿', actors: ['taft'] }),
]
