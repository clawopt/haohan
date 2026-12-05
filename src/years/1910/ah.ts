import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('austriahungary')

export const ahSources1910 = {
  ahFriedjung: { name: '英文维基百科 · Friedjung Trial', url: 'https://en.wikipedia.org/wiki/Friedjung_Trial' },
  ahBosnia: { name: '英文维基百科 · Bosnia and Herzegovina under Austro-Hungarian rule', url: 'https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_(1908%E2%80%9318)' },
  ahAehrenthal: { name: '奥地利国家档案馆 · 埃伦塔尔外交档案', url: 'https://www.oesta.gv.at/' },
  ahHungaryVote: { name: '英文维基百科 · 1910 Hungarian parliamentary election', url: 'https://en.wikipedia.org/wiki/1910_Hungarian_parliamentary_election' },
  ahSabor: { name: '波黑国家档案馆 · 1910年邦议会资料', url: 'https://www.arhivbih.gov.ba/' },
  ahVienna: { name: '维也纳市政府历史资料 · 工人运动与选举权', url: 'https://www.wien.gv.at/' },
  ahCensus: { name: '奥地利国家统计局 · 1910年人口普查', url: 'https://www.statistik.at/' },
}

export const ahEvents1910: HistoryEvent[] = [
  record('friedjung-verdict', 1, '政治', '弗里德永审判案以政府信誉受挫收场', '伪造文件丑闻动摇对塞强硬路线。',
    '历史学家弗里德永根据外交大臣[[aehrenthal|埃伦塔尔]]提供的材料，公开指控塞尔维亚政客勾结奥境内南斯拉夫人谋反。1月的审判中，被告律师证明大量“文件”系贝尔格莱德伪造，弗里德永被迫撤诉并赔偿。案件让[[aehrenthal|埃伦塔尔]]的巴尔干外交与官方宣传同时蒙羞，却没有改变对南斯拉夫民族运动的高压政策。',
    'ahFriedjung', '审判跨年进行，1月以撤诉与和解告终，具体宣判日各资料不一，按月内节点记录并在正文说明。', {
      location: '维也纳', actors: ['aehrenthal'],
    }),
  record('bosnia-statute', 2, '政治', '波斯尼亚—黑塞哥维那邦法规颁布', '兼并之后的制度安排落地。',
    '皇帝[[franzjoseph|弗朗茨·约瑟夫一世]]2月17日颁布邦法规（宪法），为1908年兼并的波斯尼亚—黑塞哥维那设立中央政府、地区议会和司法体系，并规定宗教平等。实权仍掌握在维也纳任命的财政大臣与地方长官手中，邦议会（Sabor）仅有咨询权限，塞尔维亚族与克罗地亚族的民族诉求并未得到满足。',
    'ahBosnia', secondaryNote, { day: 17, location: '维也纳与萨拉热窝', actors: ['franzjoseph'] }),
  record('foreign-ministry-repair', 3, '外交', '埃伦塔尔着手修复兼并危机后的外交', '对俄关系缓和，对塞压力不减。',
    '弗里德永案与1908年兼并危机后，[[aehrenthal|埃伦塔尔]]3月通过外交渠道向俄国释放缓和信号，双方就海峡与巴尔干现状交换照会，欧洲大战风险暂时下降。但对塞尔维亚，维也纳继续要求其解散爱国社团、停止反奥宣传，贝尔格莱德与维也纳之间的敌意转入更深层的军备与情报对抗。',
    'ahAehrenthal', monthOnlyNote, { location: '维也纳', actors: ['aehrenthal'] }),
  record('hungary-election', 6, '政治', '匈牙利议会选举，政府派获胜', '独立党受挫，二元体制暂时稳住。',
    '匈牙利6月1日至11日举行议会选举，亲奥的“国家劳动党”在库恩-海代尔瓦里政府运作下取得多数，主张脱离奥地利、独立建军的独立党席位锐减。选举确保了与维也纳合作的预算与共同军费安排，但克罗地亚、罗马尼亚等少数民族代表的抗议持续，匈牙利境内的民族压迫问题没有缓解。',
    'ahHungaryVote', secondaryNote, { day: 1, endDay: 11, location: '布达佩斯', precision: 'range' }),
  record('bosnia-sabor', 6, '政治', '波斯尼亚邦议会首次召开', '三个宗教社群的有限代表实验。',
    '按2月邦法规选出的波斯尼亚邦议会6月22日在萨拉热窝首次召开，议员按东正教、伊斯兰教、天主教社群分配名额，并保留少量犹太代表。议会主要审议地方预算与教育事务，开幕仪式强调对哈布斯堡皇室的忠诚，但塞尔维亚青年运动在会场外继续传播统一南部斯拉夫的主张。',
    'ahSabor', secondaryNote, { day: 22, location: '萨拉热窝' }),
  record('vienna-labor', 10, '社会', '维也纳工人运动推动市政改革', '社会民主党借普选成果扩大影响。',
    '在1907年男性普选的基础上，奥地利社会民主党10月在维也纳组织大型集会，要求失业保险、八小时工作制与房租管制，并与基督教社会党的市政当局博弈。工人保险与劳动保护立法在帝国议会继续推进，维也纳此后逐渐形成“红色维也纳”的政治与社会基础。',
    'ahVienna', monthOnlyNote, { location: '维也纳' }),
  record('czech-conflict', 10, '社会', '捷克与德意志民族摩擦持续', '波希米亚语言争端困扰议会运作。',
    '波希米亚的捷克人与德意志人围绕学校语言、行政用语与大学划分持续对抗，10月布拉格街头多次发生双方社团对峙，帝国议会中的民族议员互相阻挠议事。语言问题与地方财政僵局交织，使维也纳的立法效率进一步下降，二元帝国内部的民族结构张力继续累积。',
    'ahVienna', monthOnlyNote, { location: '波希米亚 · 布拉格' }),
  record('cisleithania-census', 12, '社会', '奥地利半区举行人口普查', '多民族帝国的人口结构再量化。',
    '12月31日，内莱塔尼亚（奥地利半区）实施人口普查，统计民族语言、宗教与职业。结果显示德语人口已不足全区三分之一，斯拉夫语人口合计占优，工业人口集中于捷克与奥地利阿尔卑斯地区。普查数据被各民族政党用来争夺议席与教育资源，也为后世理解帝国末年社会结构留下基准。',
    'ahCensus', secondaryNote, { day: 31, location: '奥匈帝国奥地利半区' }),
]
