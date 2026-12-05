import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1911, 'korea')

export const krSources1911 = {
  krEducation: { name: '韩国学中央研究院 · 朝鲜教育令资料', url: 'https://www.aks.ac.kr/' },
  kr105: { name: '韩国国家记录院 · 105人事件档案', url: 'https://www.archives.go.kr/' },
  krCompany: { name: '英文维基百科 · Korea under Japanese rule (1911 company ordinance)', url: 'https://en.wikipedia.org/wiki/Korea_under_Japanese_rule' },
}

export const krEvents1911: HistoryEvent[] = [
  record('education-ordinance', 8, '文化', '第一次朝鲜教育令颁布', '殖民教育以日语与“忠良国民”为纲。',
    '朝鲜总督府8月颁布第一次《朝鲜教育令》，把学校体系分为普通学校、实业学校与少量高等课程，强化日语教学与殖民伦理，刻意限制朝鲜人接受高等教育与社会科学训练。法令取代旧韩国学政，成为武断统治时期塑造顺民、压制民族教育的制度工具。',
    'krEducation', monthOnlyNote, { location: '朝鲜全境' }),
  record('company-ordinance', 12, '经济', '朝鲜公司令压制民族资本', '企业设立由登记制改为许可制。',
    '总督府12月颁布《朝鲜公司令》，规定在朝鲜设立公司须经总督府许可，官方可任意撤销或限制经营。法令意在把朝鲜经济纳入日本本土资本主导的分工，限制朝鲜人自办近代企业，与土地调查筹备相配合，重塑殖民地的产权与产业结构。',
    'krCompany', secondaryNote, { location: '朝鲜全境' }),
  record('105-incident', 12, '社会', '“105人事件”在朝鲜全面展开', '教会与学校网络遭到整肃。',
    '继日本本土与东北的检举后，总督府12月在平壤、汉城、宣川等地大规模逮捕基督教徒、新民会会员与私立学校教师，逼取“暗杀总督、图谋独立”的口供。朝鲜民间的民族教育与教会自治网络因此遭受重创，案件的冤狱性质在后来的再审与史学研究中得到确认。',
    'kr105', monthOnlyNote, { location: '朝鲜平壤、宣川等地' }),
]
