import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote } from '../factory'

const record = createRecorder(1918, 'korea')

export const krSources1918 = {
  krRice: { name: '韩国学中央研究院 · 朝鲜米谷输出政策', url: 'https://www.aks.ac.kr/' },
  krIndependence: { name: '韩国国家记录院 · 三一运动前夜独立运动档案', url: 'https://www.archives.go.kr/' },
}

export const krEvents1918: HistoryEvent[] = [
  record('rice-export-squeeze', 7, '经济', '米谷输出扩大与朝鲜本土粮荒', '日本米骚动以更多朝鲜米外运为解药。',
    '日本国内米骚动后，总督府加大对朝鲜稻米的征购和输出以平抑本土米价，朝鲜米外运量在1918年达到新高，而朝鲜农户被迫以杂粮和野菜充饥，本地米价同步上涨、饥荒报告增多。增产—输出的殖民农业逻辑把宗主国的通胀危机转嫁给殖民地农民，农村的普遍怨愤与民族压迫感交织，成为次年三一运动深厚的社会土壤。',
    'krRice', monthOnlyNote, { location: '朝鲜农村 · 釜山港' }),
  record('independence-preparation', 12, '社会', '独立运动在国内外加速集结', '威尔逊民族自决与朝鲜青年的海外奔走合流。',
    '第一次世界大战结束和[[wilson|威尔逊]]十四点原则中民族自决的主张，通过留日、留美学生和教会网络传入朝鲜，国内外韩人团体秘密联络，天道教、基督教、佛教领袖开始协商联合行动，上海、海参崴、东京的韩人留学生分别发表独立呼吁。年底的秘密筹备把宗教网络、青年学生和海外侨民拧成一股力量，1919年1月光武皇帝李熙突然去世成为总爆发的直接引信。',
    'krIndependence', monthOnlyNote, { location: '汉城 · 东京 · 上海 · 海参崴' }),
]
