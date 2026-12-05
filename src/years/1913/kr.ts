import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'korea')

export const krSources1913 = {
  kr105: { name: '韩国国家记录院 · 105人事件再审', url: 'https://www.archives.go.kr/' },
  krLand: { name: '韩国学中央研究院 · 土地调查与东洋拓殖', url: 'https://www.aks.ac.kr/' },
  krCompany: { name: '英文维基百科 · Korea under Japanese rule', url: 'https://en.wikipedia.org/wiki/Korea_under_Japanese_rule' },
}

export const krEvents1913: HistoryEvent[] = [
  record('105-retrial', 3, '社会', '“105人事件”复审大规模改判', '冤狱真相暴露，被告陆续减刑出狱。',
    '3月间，复审法院在缺乏实据、舆论压力上升的情况下推翻一审的重判，多数被告改判短期徒刑或缓刑，尹致昊等知名人士随后陆续获释。案件的反转暴露了刑讯逼供与武断统治的专横，总督府虽未认错，但其镇压合法性受到沉重打击，海外独立运动获得更多同情。',
    'kr105', secondaryNote, { location: '朝鲜 · 汉城' }),
  record('land-survey-progress', 6, '经济', '土地调查与东洋拓殖加速兼并', '测量登记推进，日资大规模取得农地。',
    '土地调查事业在1913年全面推进，总督府依据测量发证确认产权，大量未登记的公地、民地被收归国有并低价出售；东洋拓殖会社等日资机构借机取得大片水田，建立以稻米出口日本为导向的殖民地农业结构。朝鲜自耕农加速佃农化，为日后的米谷掠夺与农村破产埋下根源。',
    'krLand', monthOnlyNote, { location: '朝鲜全境' }),
  record('industrial-curb', 12, '经济', '公司令继续压制民族工商业', '许可制把朝鲜产业纳入日本资本分工。',
    '1913年总督府依据《朝鲜公司令》持续以许可、撤销与资金限制压制朝鲜人自办企业，优先保障日本本土资本在碾米、纺织、采矿与金融领域的支配地位。民族资本被挤压在小型商业与零散加工，近代工业的关键部门掌握在日人手中，殖民地经济的依附性进一步固化。',
    'krCompany', monthOnlyNote, { location: '朝鲜全境' }),
]
