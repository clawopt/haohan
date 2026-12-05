import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1921, 'usa')

export const usSources1921 = {
  usInauguration: { name: '英文维基百科 · Presidency of Warren G. Harding', url: 'https://en.wikipedia.org/wiki/Presidency_of_Warren_G._Harding' },
  usQuota: { name: '英文维基百科 · Emergency Quota Act', url: 'https://en.wikipedia.org/wiki/Emergency_Quota_Act' },
  usWashington: { name: '英文维基百科 · Washington Naval Conference', url: 'https://en.wikipedia.org/wiki/Washington_Naval_Conference' },
}

export const usEvents1921: HistoryEvent[] = [
  record('harding-inauguration-normalcy', 3, '政治', '哈定就职，“回归常态”正式开启', '俄亥俄帮入主华盛顿，进步主义时代画上句号。',
    '3月4日[[harding|哈定]]宣誓就任第29任总统，就职演说宣告美国“不渴求主导世界、不追求庞大军力”，随即签署决议与德国、奥地利单独媾和，彻底撇开国联。内阁兼具能臣（国务卿休斯、商务部长胡佛、财政部长梅隆）与后来曝出贪腐的“俄亥俄帮”亲信，国内政策转向减税、高关税、放松管制和扶持大企业，威尔逊式的理想主义与改革热情被保守主义治理全面取代。',
    'usInauguration', secondaryNote, { day: 4, location: '华盛顿', actors: ['harding'] }),
  record('emergency-quota-act', 5, '社会', '《紧急配额法》首次按国籍限制移民', '红色恐慌与本土主义合流，东欧南欧移民潮被掐断。',
    '5月19日国会通过、哈定签署《紧急配额法》（又称《临时配额法》），首次以国籍为标准量化限制入境：各国年度移民配额按1910年在美外籍人口的3%计算，明显偏向西北欧、压制东南欧和亚洲移民，配合排华法案构成等级化的移民管制体系。法案是红色恐慌、工会排外和新教本土主义的共同产物，1924年《约翰逊—里德法》进一步把门槛收紧到1890年基数的2%，美国从传统的“移民熔炉”转向选择性封闭。',
    'usQuota', secondaryNote, { day: 19, location: '华盛顿 · 埃利斯岛' }),
  record('washington-conference-convened', 11, '外交', '哈定政府召集华盛顿海军会议', '以裁军和门户开放重建太平洋秩序的美国式方案。',
    '11月12日，国务卿休斯在[[harding|哈定]]政府授权下召集美、英、日、法、意、中、荷、比、葡九国会议，开幕即出人意料地提出按比例拆毁主力舰的具体方案，最终达成《五国海军条约》（主力舰5:5:3:1.75:1.75）、《四国条约》（废止英日同盟）和《九国公约》（尊重中国门户开放与领土完整）。这是美国首次在本土主导全球性裁军与安全安排，以国际条约而非国联理事会锁定太平洋均势，日本扩张暂时被条约体系约束，日美矛盾却在妥协中继续累积。',
    'usWashington', secondaryNote, { day: 12, location: '华盛顿', actors: ['harding'], featured: true }),
]
