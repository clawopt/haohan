import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote } from '../factory'

const record = createRecorder(1916, 'korea')

export const krSources1916 = {
  krRice: { name: '韩国学中央研究院 · 朝鲜米谷增产计划', url: 'https://www.aks.ac.kr/' },
  krReligion: { name: '韩国国家记录院 · 日据时期宗教结社档案', url: 'https://www.archives.go.kr/' },
}

export const krEvents1916: HistoryEvent[] = [
  record('rice-increase-export', 6, '经济', '米谷增产计划扩大对日输出', '朝鲜农业被进一步纳入日本本土粮食供应体系。',
    '土地调查完成后，总督府在1916年全面推行米谷增产计划，通过水利组合改良、良种推广和东洋拓殖等日资会社圈地，扩大水稻种植并定向输出日本本土。增产成果大量外运，朝鲜农民反而以杂粮充饥，形成“越增产越饥饿”的结构性贫困，地主—佃农矛盾和渡日、赴满的移民潮同步加剧。',
    'krRice', monthOnlyNote, { location: '朝鲜农村' }),
  record('religious-underground-network', 11, '社会', '宗教界反日联络在高压下潜行', '天道教、基督教与佛教的秘密串联为三一运动蓄势。',
    '武断统治下公开结社被严禁，天道教、基督教和佛教界人士借教会、道场与学校网络保持联络，传播民族意识并秘密募集资金，天道教教权层开始酝酿以宗教团体为掩护的集体诉求。这种跨教派的组织网络在两年后的三一独立运动中成为发起和平示威的核心力量，1916年正是其潜行集结的关键阶段。',
    'krReligion', monthOnlyNote, { location: '朝鲜 · 汉城 · 平壤' }),
]
