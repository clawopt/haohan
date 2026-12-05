import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'britain')

export const ukSources1913 = {
  ukUlster: { name: '英文维基百科 · Ulster Volunteers', url: 'https://en.wikipedia.org/wiki/Ulster_Volunteers' },
  ukSuffrage: { name: '英文维基百科 · Cat and Mouse Act', url: 'https://en.wikipedia.org/wiki/Cat_and_Mouse_Act' },
  ukDublin: { name: '英文维基百科 · Dublin Lock-out', url: 'https://en.wikipedia.org/wiki/Dublin_Lock-out' },
}

export const ukEvents1913: HistoryEvent[] = [
  record('ulster-volunteers', 1, '政治', '阿尔斯特志愿军组建', '爱尔兰自治争议滑向武装对峙。',
    '1月，爱尔兰北部新教联合派为反对自治法案，正式组建阿尔斯特志愿军并大规模进口武器、进行军训，扬言以武力抗拒都柏林统治。阿斯奎斯自由党政府依赖爱尔兰民族主义党议员支持，进退失据；南部随后组建爱尔兰义勇军针锋相对，爱尔兰在自治立法通过前已陷入准内战状态。',
    'ukUlster', secondaryNote, { day: 13, location: '爱尔兰 · 阿尔斯特', actors: ['asquith'] }),
  record('cat-and-mouse-act', 4, '社会', '《猫鼠法案》对付绝食女权运动者', '妇女参政斗争激化，政府以临时释放在押。',
    '4月，议会通过《囚犯（因健康暂时释放）法》，俗称“猫鼠法案”，允许把狱中绝食的妇女参政运动者保外就医、康复后再行收监，以取代引发公愤的强制喂食。法案反映出潘克赫斯特等领导的激进参政运动已使政府穷于应对，妇女投票权问题成为一战前最尖锐的社会改革议题之一。',
    'ukSuffrage', secondaryNote, { day: 25, location: '伦敦' }),
  record('dublin-lockout', 8, '社会', '都柏林大停工爆发', '爱尔兰劳工运动与资方联盟正面冲突。',
    '8月起，都柏林电车公司老板马丁·墨菲开除工会会员，运输与普通工人工会领袖吉姆·拉金号召罢工，资方联合停工封厂，持续数月的“都柏林大停工”造成上万工人家庭陷入贫困。英国工会大会募集物资支援，事件虽以工会受挫告终，却推动了爱尔兰工人组织化与公民权利意识，成为劳工史上的标志性冲突。',
    'ukDublin', monthOnlyNote, { location: '爱尔兰 · 都柏林' }),
]
