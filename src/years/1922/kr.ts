import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1922, 'korea')

export const krSources1922 = {
  krEducation: { name: '日文维基百科 · 朝鮮教育令', url: 'https://ja.wikipedia.org/wiki/%E6%9C%9D%E9%AE%AE%E6%95%99%E8%82%B2%E4%BB%A4' },
  krUiyeol: { name: '韩国学中央研究院 · 义烈团与独立运动', url: 'https://www.aks.ac.kr/' },
  krRice2: { name: '韩国国家记录院 · 日据殖民农业政策', url: 'https://www.archives.go.kr/' },
}

export const krEvents1922: HistoryEvent[] = [
  record('revised-education-ordinance', 2, '社会', '朝鲜教育令修订，怀柔与同化并行', '"文化政治"以有限扩校缓和民族不满，却不改殖民底色。',
    '2月，朝鲜总督府公布修订后的《朝鲜教育令》，把普通学校修业年限延长、增加职业教育科目并有限放宽朝鲜人升学限制，一批私立学校和女子学校在此前后获准设立。修订是三一运动后"文化政治"的组成部分，意在以教育怀柔消解独立意识；但教科书内容强化日语和"内鲜一体"叙事，朝鲜人进入中等、高等教育的比例仍远低于在朝日人，教育扩张同时成为制度性同化的工具。',
    'krEducation', secondaryNote, { day: 1, location: '朝鲜 · 京城' }),
  record('uiyeoldan-urban-armed-struggle', 3, '政治', '义烈团转向城市暗杀与爆破斗争', '武装主力受挫后，独立运动以恐怖行动打击殖民首脑。',
    '1922年，在间岛独立军主力遭自由市惨变打击后，以金元凤等人为核心的义烈团把斗争重心转入京城、东京、上海等城市，策划针对朝鲜总督、警视厅高官和殖民机构的暗杀、炸弹袭击，团员以必死决心执行任务、多在行动后被捕或自尽。这类行动虽未能撼动殖民统治，却在沉闷的"文化政治"年代维持了独立斗争的声势，并迫使总督府强化高等警察和思想检控，独立运动由此进入合法启蒙与城市暴力并行的阶段。',
    'krUiyeol', monthOnlyNote, { location: '京城 · 东京 · 上海' }),
  record('rice-plan-first-year-export', 10, '经济', '产米增殖计划首期推进，米粮外运激增', '水利组合扩张背后是佃农负担和饥饿输出的加深。',
    '1922年产米增殖计划进入全面实施期，总督府扶持灌溉组合大量兴修水利、鼓励日人资本圈占土地，朝鲜稻米产量和对日输出量同步攀升，而米价在日本本土需求牵引下持续走高，朝鲜农户被迫把精米出售、以杂粮维生。土地调查确权后的地主—佃农体系使兼并加速，佃农纠纷和减租运动在全罗、庆尚道明显增多，殖民农业"增产在朝鲜、消费在日本"的结构性矛盾进一步暴露。',
    'krRice2', monthOnlyNote, { location: '全罗道 · 庆尚道 · 京城' }),
]
