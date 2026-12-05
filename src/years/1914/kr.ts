import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote } from '../factory'

const record = createRecorder(1914, 'korea')

export const krSources1914 = {
  krWartime: { name: '韩国学中央研究院 · 第一次世界大战与朝鲜经济', url: 'https://www.aks.ac.kr/' },
  krRule: { name: '英文维基百科 · Korea under Japanese rule', url: 'https://en.wikipedia.org/wiki/Korea_under_Japanese_rule' },
}

export const krEvents1914: HistoryEvent[] = [
  record('wartime-mobilization-economy', 9, '经济', '大战爆发牵动朝鲜殖民经济', '米谷增产与军需导向被进一步强化。',
    '第一次世界大战爆发后，日本把朝鲜纳入战时物资体系，鼓励稻米、棉布与矿产增产以供本土和军需，借海运与汇兑管制强化经济统制。土地调查后集中于日人之手的水田成为米谷输出基地，朝鲜农民承受更高租税与征购，殖民地经济的依附性和军需属性明显增强。',
    'krWartime', monthOnlyNote, { location: '朝鲜全境' }),
  record('gendarmerie-continued', 12, '社会', '武断统治与同化政策延续', '战时警备加强，民间结社与言论继续受压。',
    '1914年总督府延续宪兵警察主导的武断统治，借欧洲战事加强沿海警备与“不逞团”取缔，对民间教育、宗教集会和海外联系保持高压。土地调查造成的失地农民与无产者增多，社会矛盾在表面平静下积累，为1919年三一运动的总爆发积蓄了能量。',
    'krRule', monthOnlyNote, { location: '朝鲜全境' }),
]
