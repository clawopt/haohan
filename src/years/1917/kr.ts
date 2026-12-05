import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote } from '../factory'

const record = createRecorder(1917, 'korea')

export const krSources1917 = {
  krControl: { name: '韩国学中央研究院 · 日据战时经济统制', url: 'https://www.aks.ac.kr/' },
  krRevolution: { name: '韩国国家记录院 · 俄殖地域韩人独立运动档案', url: 'https://www.archives.go.kr/' },
}

export const krEvents1917: HistoryEvent[] = [
  record('wartime-economic-control', 5, '经济', '战时经济统制强化与米谷管制', '殖民当局把朝鲜全面绑上日本战时经济轨道。',
    '随着日本国内物资管制升级，总督府1917年在朝鲜强化稻米、棉布、金属和燃料的统制，扩充金融组合与产业组合，强制摊派军需物资和储蓄，米谷输出被纳入更严格的征购体系。朝鲜农户的口粮被进一步抽走，黑市粮价上涨，普通民众在“增产报国”名义下承担越来越重的实物与劳役负担，殖民地经济的战时依附程度显著加深。',
    'krControl', monthOnlyNote, { location: '朝鲜全境' }),
  record('russian-revolution-echo', 11, '社会', '俄国革命消息激荡韩人独立运动', '十月革命给滨海州与中朝边境的韩人带来新希望。',
    '二月革命与十月革命的消息通过远东俄侨、报纸和边境往来传入朝鲜及中国东北、俄国滨海州的韩人社区，推翻沙皇的“革命”叙事与民族自决口号极大鼓舞了独立运动者，滨海州韩人纷纷组织苏维埃和武装团体，国内天道教、基督教网络也加速秘密串联。革命浪潮与即将召开的巴黎和会相互激荡，为1919年三一运动提供了重要的外部刺激和组织信心。',
    'krRevolution', monthOnlyNote, { location: '朝鲜 · 滨海州 · 间岛' }),
]
