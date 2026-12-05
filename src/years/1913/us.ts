import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1913, 'usa')

export const usSources1913 = {
  usInauguration: { name: '英文维基百科 · Woodrow Wilson', url: 'https://en.wikipedia.org/wiki/Woodrow_Wilson' },
  usAmendments: { name: '英文维基百科 · Sixteenth and Seventeenth Amendments', url: 'https://en.wikipedia.org/wiki/Constitutional_amendments' },
  usFed: { name: '英文维基百科 · Federal Reserve Act', url: 'https://en.wikipedia.org/wiki/Federal_Reserve_Act' },
  usTariff: { name: '英文维基百科 · Revenue Act of 1913', url: 'https://en.wikipedia.org/wiki/Revenue_Act_of_1913' },
}

export const usEvents1913: HistoryEvent[] = [
  record('income-tax-amendment', 2, '政治', '第十六、十七条宪法修正案批准', '联邦所得税合法化，参议员改为直选。',
    '2月3日第十六修正案获足够州批准，授权联邦在不分摊人口的情况下征收所得税，为联邦政府扩张财力奠定宪法基础；4月8日第十七修正案生效，联邦参议员由各州议会选举改为选民直接选举，削弱党魁与企业对参议院的控制。两项改革集中体现进步时代改造代议制与财政制度的方向。',
    'usAmendments', secondaryNote, { day: 3, location: '华盛顿' }),
  record('wilson-inauguration', 3, '政治', '威尔逊就任第28任总统', '民主党主导的“新自由”改革开启。',
    '3月4日，[[wilson|伍德罗·威尔逊]]宣誓就任总统，结束共和党十六年的连续执政。他在就职演说中呼吁改革关税、银行与垄断制度，随后亲自赴国会发表国情咨文，恢复了一个多世纪来总统直面国会的传统，强力推动一系列进步主义立法，重塑联邦政府的经济角色。',
    'usInauguration', secondaryNote, { day: 4, location: '华盛顿', actors: ['wilson'] }),
  record('underwood-tariff', 10, '经济', '安德伍德关税法大幅降税', '降低保护关税并引入累进所得税。',
    '10月3日威尔逊签署《安德伍德—西蒙斯关税法》，把平均进口税率由约四成大幅降至约二成七，并依据第十六修正案首次在和平时期开征累进个人所得税以弥补关税损失。法案削弱了保护性关税对托拉斯的庇护，是“新自由”纲领重塑竞争秩序的关键一步。',
    'usTariff', secondaryNote, { day: 3, location: '华盛顿', actors: ['wilson'] }),
  record('federal-reserve-act', 12, '经济', '《联邦储备法》建立中央银行体系', '联邦储备系统成立，货币调控走向制度化。',
    '12月23日威尔逊签署《联邦储备法》，在经过多年关于银行制度的争论后建立联邦储备系统：设立中央决策的联邦储备委员会与十二个地区性储备银行，发行弹性货币、充当最后贷款人并监管商业银行。法案在政府监督与私人银行参与之间取得平衡，奠定了现代美国金融体系的基本框架。',
    'usFed', secondaryNote, { day: 23, location: '华盛顿', actors: ['wilson'] }),
]
