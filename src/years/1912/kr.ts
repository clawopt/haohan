import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'korea')

export const krSources1912 = {
  krLand: { name: '韩国学中央研究院 · 朝鲜土地调查事业', url: 'https://www.aks.ac.kr/' },
  kr105: { name: '韩国国家记录院 · 105人事件', url: 'https://www.archives.go.kr/' },
  krRule: { name: '英文维基百科 · Korea under Japanese rule', url: 'https://en.wikipedia.org/wiki/Korea_under_Japanese_rule' },
}

export const krEvents1912: HistoryEvent[] = [
  record('105-verdict', 6, '社会', '“105人事件”一审宣判', '大规模冤狱确认，民族运动网络受重创。',
    '6月28日，朝鲜总督府裁判所对1911年起检举的“105人事件”作出一审判决，尹致昊、梁起铎等百余名基督教人士与新民会成员被以“图谋暗杀总督、颠覆统治”罪名判处长期徒刑。判决建立在刑讯逼供之上，后来的再审与史学研究确认其冤狱性质，武断统治的恐怖借此笼罩教会与学校网络。',
    'kr105', secondaryNote, { day: 28, location: '朝鲜 · 汉城' }),
  record('land-survey-ordinance', 8, '经济', '朝鲜土地调查事业全面启动', '以近代测量为名重塑殖民地土地产权。',
    '总督府8月公布《土地调查令》并在全境展开土地调查，要求申报土地所有权、经测量登记发证。大量缺乏书面契据的农民土地被判定“国有”并转入日本人与东洋拓殖会社之手，田税基础被重新划定，殖民地土地兼并与粮食掠夺的制度框架由此确立，调查持续至1918年。',
    'krLand', monthOnlyNote, { location: '朝鲜全境' }),
  record('gendarmerie-rule', 12, '社会', '宪兵警察武断统治强化', '宪兵兼任警察，言论结社自由被严密压制。',
    '1912年总督府继续推行武断统治，由宪兵司令官兼管警察、宪兵队遍布要地，对集会、结社、报刊实施严厉取缔，并以笞刑等体罚处置政治犯。在土地调查与105人事件的配合下，殖民地社会的自治空间被压缩到极低水平，民族意识被迫转入秘密结社与海外独立运动。',
    'krRule', monthOnlyNote, { location: '朝鲜全境' }),
]
