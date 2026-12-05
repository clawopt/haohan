import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1914, 'usa')

export const usSources1914 = {
  usNeutral: { name: '英文维基百科 · United States non-interventionism (WWI)', url: 'https://en.wikipedia.org/wiki/American_entry_into_World_War_I' },
  usFed: { name: '英文维基百科 · Federal Reserve System', url: 'https://en.wikipedia.org/wiki/Federal_Reserve_System' },
  usPanama: { name: '英文维基百科 · Panama Canal', url: 'https://en.wikipedia.org/wiki/Panama_Canal' },
}

export const usEvents1914: HistoryEvent[] = [
  record('panama-canal-opening', 8, '科技', '巴拿马运河正式通航', '十年工程打通两洋，重塑全球航运与战略格局。',
    '8月15日，在美国主导下开凿逾十年、克服黄热病与巨型船闸工程难题的巴拿马运河正式通航，首艘货轮通过船闸往返大西洋与太平洋。运河把美国东西海岸间的航程缩短约一半，极大强化了美国的两洋海军投送能力和全球贸易地位，是20世纪初最具代表性的巨型基础设施工程成就。',
    'usPanama', secondaryNote, { day: 15, location: '巴拿马 · 运河区', featured: true }),
  record('proclamation-neutrality', 8, '外交', '美国宣布对欧战保持中立', '威尔逊以中立为名，同时维持对协约国的贸易倾斜。',
    '8月4日威尔逊总统发表中立宣言，呼吁美国人在思想与行动上均保持不偏不倚。中立既反映孤立主义传统和多族裔选民的分歧，也让美国得以承接欧洲订货、扩大出口。但伦敦对德海上封锁与纽约银行对协约国的贷款，使实际经贸联系日益偏向英法，为1917年参战埋下伏笔。',
    'usNeutral', secondaryNote, { day: 4, location: '华盛顿', actors: ['wilson'] }),
  record('fed-banks-open-wartime', 11, '经济', '联邦储备银行正式开业', '新中央银行在战争金融动荡中投入运行。',
    '11月16日，依据1913年《联邦储备法》设立的十二家联邦储备银行正式开业，联邦储备系统开始运作。此前欧战爆发曾迫使纽约证券交易所短暂关闭、欧洲抽回资本引发金融恐慌，新体系通过弹性货币和最后贷款人职能稳定了银行与汇兑，并为日后战时公债融资和货币扩张搭建了制度平台。',
    'usFed', secondaryNote, { day: 16, location: '华盛顿 · 纽约' }),
]
