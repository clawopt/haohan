import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'korea')

export const krSources1915 = {
  krLand: { name: '韩国学中央研究院 · 土地调查事业', url: 'https://www.aks.ac.kr/' },
  krExpo: { name: '韩国国家记录院 · 朝鲜物产共进会', url: 'https://www.archives.go.kr/' },
}

export const krEvents1915: HistoryEvent[] = [
  record('land-survey-final-phase', 9, '经济', '土地调查进入收尾与产权固化阶段', '殖民地税体系与日资地权基本成型。',
    '土地调查事业在1915年进入大面积复核与发证阶段，总督府据此重建地税台账、提高征税效率，确认归属日资和东洋拓殖的大片水田。随着朝鲜稻米被纳入日本本土粮食供应，米谷增产计划与地主—佃农结构被固定下来，失地农民或沦为佃户、或渡日赴满谋生，殖民地农业秩序基本定型。',
    'krLand', monthOnlyNote, { location: '朝鲜全境' }),
  record('chosun-industrial-fair', 9, '社会', '总督府举办朝鲜物产共进会', '以殖产兴业展示包装殖民统治的正当性。',
    '9月至10月，总督府在汉城景福宫旧址举办“朝鲜物产共进会”，陈列朝鲜农产品、工矿制品与日本内地工业成果，向内外宣传殖民统治带来的“殖产兴业”与秩序安定。展会刻意淡化民族压迫、把朝鲜定位为帝国产业链的原料供应地，其庆典叙事与民间日益积累的民族意识形成尖锐对照。',
    'krExpo', secondaryNote, { day: 11, location: '朝鲜 · 汉城' }),
]
