import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1922, 'usa')

export const usSources1922 = {
  usTreaties: { name: '英文维基百科 · Washington Naval Treaty', url: 'https://en.wikipedia.org/wiki/Washington_Naval_Treaty' },
  usStrike: { name: '英文维基百科 · Great Railroad Strike of 1922', url: 'https://en.wikipedia.org/wiki/Great_Railroad_Strike_of_1922' },
  usTariff: { name: '英文维基百科 · Fordney–McCumber Tariff', url: 'https://en.wikipedia.org/wiki/Fordney%E2%80%93McCumber_Tariff' },
}

export const usEvents1922: HistoryEvent[] = [
  record('washington-treaties-ratified', 2, '外交', '五国海军条约与九国公约正式签署', '哈定政府把裁军和门户开放写进国际条约网络。',
    '2月6日，华盛顿会议的三大条约在华盛顿正式签署：五国海军条约把美英日法意主力舰吨位锁定在5:5:3:1.75:1.75并规定主力舰十年停建期，四国条约以协商机制取代英日同盟，九国公约则确认中国门户开放和领土行政完整。[[harding|哈定]]政府以此证明美国无需加入国联也能主导世界秩序，条约在参议院高票通过；但条约没有限制巡洋舰、潜艇等辅助舰种，日本海军随即以辅助舰扩张弥补主力舰劣势，太平洋均势的根基并不牢固。',
    'usTreaties', secondaryNote, { day: 6, location: '华盛顿', actors: ['harding'] }),
  record('great-railroad-strike', 7, '社会', '全国铁路修理厂工人大罢工，法庭禁令镇压', '四十万工人的集体行动遭遇政府和资方的联手压制。',
    '7月1日，铁路劳工委员会宣布削减修理厂工人工资后，约40万铁路机修和车间工人举行全国罢工，铁路公司以工贼替代、地方警察和私人警卫护运，联邦地区法院则援引反托拉斯法和《克莱顿法》例外条款发布禁令，宣布罢工鼓动非法、工会领导人可被监禁。8月伊利诺伊州赫林发生工贼与罢工者武装冲突、致20余人死亡。罢工在9月基本失败，多数工人在工资削减条件下复工，这是20年代美国工会遭遇的最沉重打击，开放工厂运动此后在全国推进。',
    'usStrike', secondaryNote, { day: 1, location: '芝加哥 · 赫林 · 美国铁路网' }),
  record('fordney-mccumber-tariff', 9, '经济', '福德尼—麦坎伯关税法筑起高关税壁垒', '保护农业与工业的诉求推高关税，欧洲战债偿还更趋艰难。',
    '9月21日[[harding|哈定]]签署福德尼—麦坎伯关税法，把进口商品平均关税率提高到约38.5%、部分农产品和工业品税率更高，并授权总统可按生产成本差异调整税率。法案初衷是保护战时扩张的美国农业和制造业免受欧洲低价倾销冲击，却招致欧洲国家报复性关税，并使盟国难以通过对美出口赚取偿还战债的美元，战债—赔款—关税的恶性循环因此强化，与十年后《斯姆特—霍利关税法》的灾难构成同一条保护主义脉络。',
    'usTariff', secondaryNote, { day: 21, location: '华盛顿' }),
]
