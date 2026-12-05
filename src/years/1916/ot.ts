import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1916, 'ottoman')

export const otSources1916 = {
  otGallipoli: { name: '英文维基百科 · Gallipoli campaign', url: 'https://en.wikipedia.org/wiki/Gallipoli_campaign' },
  otKut: { name: '英文维基百科 · Siege of Kut', url: 'https://en.wikipedia.org/wiki/Siege_of_Kut' },
  otArab: { name: '英文维基百科 · Arab Revolt', url: 'https://en.wikipedia.org/wiki/Arab_Revolt' },
}

export const otEvents1916: HistoryEvent[] = [
  record('gallipoli-evacuation', 1, '战役', '加里波利协约国全军撤退', '防御战全胜，帝国守住首都门户。',
    '1月9日，最后一批协约国部队在夜色掩护下从加里波利半岛撤离，持续近九个月的加里波利战役以奥斯曼的全胜告终。联军以精巧的撤退伪装实现几乎零伤亡撤离，但整个战役伤亡超过三十万、打通海峡援助俄国的战略目标彻底失败；奥斯曼军守住了首都伊斯坦布尔门户，穆斯塔法·凯末尔的将星声誉进一步上升。',
    'otGallipoli', secondaryNote, { day: 9, location: '加里波利半岛' }),
  record('kut-siege-victory', 4, '战役', '库特之围迫降英军万人', '美索不达米亚战场英军遭遇开战最耻辱一降。',
    '4月29日，被围于巴格达以南库特城的英印军队约1.3万人在弹尽粮绝后向奥斯曼第六集团军投降，司令汤申德被俘。这是协约国在中东战场最大规模的投降，奥斯曼与德国借此大力宣传圣战成效；英国随后增兵换将、重整美索不达米亚战线，于次年反攻夺回巴格达，但库特的震动推动其重新规划整个中东战略。',
    'otKut', secondaryNote, { day: 29, location: '美索不达米亚 · 库特' }),
  record('arab-revolt', 6, '政治', '麦加谢里夫发动阿拉伯大起义', '英国支持下哈希姆家族挑战苏丹的阿拉伯统治权。',
    '6月5日，麦加埃米尔、哈希姆家族的侯赛因在英国许诺支持阿拉伯独立（麦克马洪—侯赛因通信）后，以青年土耳其党突厥化政策和战时高压为由，在汉志发动反奥斯曼起义，其子费萨尔率领部落武装并由劳伦斯等英国军官协助，转战红海沿岸与叙利亚沙漠。起义从内部撕裂帝国，也埋下战后英法瓜分阿拉伯领土、许诺互相矛盾的祸根。',
    'otArab', secondaryNote, { day: 5, location: '汉志 · 麦加' }),
]
