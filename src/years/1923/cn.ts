import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1923, 'china')

export const cnSources1923 = {
  cnFeb7: { name: '中文维基百科 · 二七大罷工', url: 'https://zh.wikipedia.org/wiki/%E4%BA%8C%E4%B8%83%E5%A4%A7%E7%BD%B7%E5%B7%A5' },
  cnJoffe: { name: '中文维基百科 · 孫文越飛聯合宣言', url: 'https://zh.wikipedia.org/wiki/%E5%AD%AB%E6%96%87%E8%B6%8A%E9%A3%9B%E8%81%AF%E5%90%88%E5%AE%A3%E8%A8%80' },
  cnCPC3: { name: '中文维基百科 · 中國共產黨第三次全國代表大會', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E5%85%B1%E7%94%A2%E9%BB%A8%E7%AC%AC%E4%B8%89%E6%AC%A1%E5%85%A8%E5%9C%8B%E4%BB%A3%E8%A1%A8%E5%A4%A7%E6%9C%83' },
  cnCaokun: { name: '中文维基百科 · 曹錕', url: 'https://zh.wikipedia.org/wiki/%E6%9B%B9%E9%8C%9A' },
  cnMarshal: { name: '中文维基百科 · 廣州中華民國政府', url: 'https://zh.wikipedia.org/wiki/%E5%BB%A3%E5%B7%9E%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E6%94%BF%E5%BA%9C' },
}

export const cnEvents1923: HistoryEvent[] = [
  record('sun-joffe-manifesto', 1, '外交', '《孙文越飞联合宣言》发表，联俄政策落地', '苏俄承诺不输出苏维埃制度，孙中山获得革命外援。',
    '1月26日，[[sunyatsen|孙中山]]与苏俄全权代表[[joffe|越飞]]在上海联名发表宣言，双方确认共产组织和苏维埃制度不能引用于中国、苏俄愿抛弃沙俄时代对华不平等条约与特权，并声明中东铁路问题另行协商、苏俄无意使外蒙古脱离中国。宣言是国民党“联俄”政策的正式起点，苏俄随后派出鲍罗廷等顾问帮助改组国民党、筹建军校，而中共党员以个人身份加入国民党的“党内合作”模式也由此获得莫斯科的明确支持。',
    'cnJoffe', secondaryNote, { day: 26, location: '上海', actors: ['sunyatsen', 'joffe'], featured: true }),
  record('feb7-strike', 2, '社会', '京汉铁路二七大罢工，林祥谦等殉难', '第一次工人运动高潮在军阀枪口下悲壮收场。',
    '2月1日京汉铁路总工会在郑州召开成立大会，遭[[wupeifu|吴佩孚]]军警强行阻挠，4日全线两万多工人举行总同盟罢工、京汉铁路瘫痪。7日吴佩孚下令汉口、长辛店军警血腥镇压，江岸分会委员长林祥谦被绑在电线杆上连砍数刀、拒下复工令后壮烈牺牲，总工会法律顾问施洋随后遇害，全路死者52人、被捕入狱和流亡者数以千计。二七大惨案使中共认识到工人阶级孤军奋战难以战胜武装军阀，建立革命统一战线和革命武装的任务变得空前迫切。',
    'cnFeb7', secondaryNote, { day: 7, location: '郑州 · 汉口江岸 · 长辛店', actors: ['wupeifu'] }),
  record('sun-returns-guangzhou-marshal', 2, '政治', '孙中山重返广州就任陆海军大元帅', '讨贼军逐走陈炯明，革命根据地在废墟上重建。',
    '1月滇桂讨贼联军攻入广州、[[chenjiongming|陈炯明]]残部退往惠州，2月21日[[sunyatsen|孙中山]]离沪返穗，3月2日正式建立陆海军大元帅大本营、就任大元帅，这是他第三次在广州建立政权。大元帅府不再挂护法旗号，而以改组国民党、建立党军和准备北伐为核心任务，随后设立黄埔军校筹备处、聘请苏俄军事顾问，广州从此成为国民革命的策源地，与北京的直系政府形成南北两个革命与反革命中心。',
    'cnMarshal', secondaryNote, { day: 21, location: '广州', actors: ['sunyatsen', 'chenjiongming'] }),
  record('cpc-third-congress-united-front', 6, '政治', '中共三大确定国共党内合作方针', '从拒绝联合到主动加入国民党，革命策略完成关键调整。',
    '6月12日至20日，中国共产党第三次全国代表大会在广州东山召开，30余名代表代表全国420余名党员。大会在[[maring|马林]]传达的共产国际指示下，经过激烈争论通过《关于国民运动及国民党问题的议决案》，决定共产党员以个人身份加入国民党、同时保持共产党在组织和政治上的独立性，把国民党改造为工人、农民、城市小资产阶级和民族资产阶级的革命联盟。三大为次年国民党一大和第一次国共合作奠定了组织基础，也埋下了统一战线领导权之争的伏笔。',
    'cnCPC3', secondaryNote, { day: 12, location: '广州', actors: ['maring'] }),
  record('caokun-bribery-election', 10, '政治', '曹锟贿选总统，国会信誉彻底破产', '每张选票五千元，北洋法统沦为公开买卖的商品。',
    '6月直系先以军警恐吓和“逼宫”手段把总统黎元洪逐走天津，制造总统空位；10月5日国会选举时，[[caokun|曹锟]]以每票五千元至一万元的公开支票收买议员，在大批“猪仔议员”捧场下以480票“当选”大总统，10日就职并公布仓促制定的《中华民国宪法》。贿选费用据称达1350余万元，举国舆论哗然，孙中山下令讨伐、奉张和皖系卢永祥也通电反对，直系在道义上自我孤立，北洋议会政治的合法性资源被挥霍一空，一年后的北京政变已在这场闹剧中埋下引信。',
    'cnCaokun', secondaryNote, { day: 5, location: '北京', actors: ['caokun'] }),
]
