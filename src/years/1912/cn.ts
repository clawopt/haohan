import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'china')

export const cnSources1912 = {
  cnRoc: { name: '中文维基百科 · 中华民国临时政府', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%8D%8E%E6%B0%91%E5%9B%BD%E4%B8%B4%E6%97%B6%E6%94%BF%E5%BA%9C' },
  cnAbdication: { name: '中文维基百科 · 清帝退位诏书', url: 'https://zh.wikipedia.org/wiki/%E6%B8%85%E5%B8%9D%E9%80%80%E4%BD%8D%E8%AF%8F%E4%B9%A6' },
  cnYuan: { name: '中文维基百科 · 袁世凯就任临时大总统', url: 'https://zh.wikipedia.org/wiki/%E8%A2%81%E4%B8%96%E5%87%AF' },
  cnConstitution: { name: '中文维基百科 · 中华民国临时约法', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E8%87%A8%E6%99%82%E7%B4%84%E6%B3%95' },
  cnEducation: { name: '中文维基百科 · 蔡元培与民国初年教育改革', url: 'https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9' },
  cnLoan: { name: '中文维基百科 · 善后大借款', url: 'https://zh.wikipedia.org/wiki/%E5%96%84%E5%90%8E%E5%A4%A7%E5%80%9F%E6%AC%BE' },
  cnParty: { name: '中文维基百科 · 国民党（1912年）', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E5%9C%8B%E6%B0%91%E9%BB%A8' },
  cnMongolia: { name: '中文维基百科 · 俄蒙协约', url: 'https://zh.wikipedia.org/wiki/%E4%BF%84%E8%92%99%E5%8D%94%E7%BA%A6' },
}

export const cnEvents1912: HistoryEvent[] = [
  record('provisional-government', 1, '政治', '中华民国临时政府在南京成立', '孙中山就任临时大总统，亚洲第一个共和国诞生。',
    '1月1日，[[sunyatsen|孙中山]]在南京宣誓就任中华民国临时大总统，宣告中华民国临时政府成立，改用公历、以中华民国纪年。南京临时政府随后发布一系列除旧布新法令，延续1911年辛亥革命的共和建国进程，中国两千余年的帝制进入尾声。',
    'cnRoc', secondaryNote, { day: 1, location: '江苏 · 南京', actors: ['sunyatsen'], featured: true }),
  record('qing-abdication', 2, '政治', '清帝颁布退位诏书，帝制终结', '隆裕太后代宣统颁布退位诏书，清王朝和平交出政权。',
    '2月12日，隆裕太后以宣统皇帝名义颁布《清帝退位诏书》，接受优待条件、宣告退位，授权[[yuanshikai|袁世凯]]组织临时共和政府。至此清朝二百六十余年统治、中国两千多年的君主专制制度终结，政权以相对和平的方式移交民国，避免了京城巷战。',
    'cnAbdication', secondaryNote, { day: 12, location: '北京', actors: ['yuanshikai'] }),
  record('yuan-inauguration', 3, '政治', '袁世凯在北京就任临时大总统', '首都之争落定，北洋集团掌握中央政权。',
    '依南北和谈约定，[[yuanshikai|袁世凯]]3月10日在北京宣誓就任中华民国第二任临时大总统，南京临时政府随后北迁。袁世凯以北洋军为后盾掌控中央，革命党人则试图以责任内阁与约法约束其权力，民国政治进入总统制与内阁制的角力。',
    'cnYuan', secondaryNote, { day: 10, location: '北京', actors: ['yuanshikai'] }),
  record('provisional-constitution', 3, '政治', '《中华民国临时约法》颁布', '以根本法形式确立主权在民与责任内阁。',
    '南京临时参议院3月11日公布《中华民国临时约法》，规定中华民国主权属于国民全体，人民一律平等并享有人身、言论、集会等自由，政府组织由总统制转向责任内阁制，试图以议会和内阁限制总统专权，是中国第一部具有资产阶级共和国宪法性质的文件。',
    'cnConstitution', secondaryNote, { day: 11, location: '南京 · 北京' }),
  record('education-reform', 3, '文化', '蔡元培主持民国初年教育改革', '废除忠君尊孔宗旨，建立现代学制。',
    '首任教育总长[[caiyuanpei|蔡元培]]3月间颁布《普通教育暂行办法》等法令，废除清末“忠君、尊孔”教育宗旨，禁用清末学部教科书，改学堂为学校、允许小学男女同校，并提出军国民教育、实利教育、公民道德、世界观与美育“五育并举”，现代教育体制由此奠基。',
    'cnEducation', monthOnlyNote, { location: '南京 · 北京', actors: ['caiyuanpei'] }),
  record('reorganization-loan-talks', 8, '经济', '善后大借款谈判与克利斯浦借款', '六国银行团以监督财政为条件，中方转向民间借款。',
    '为弥补财政缺口，北京政府与英、法、德、美、日、俄六国银行团谈判“善后大借款”，银行团要求垄断借款并监督中国财政与盐税，条件苛刻。谈判陷入僵局之际，中国8月与英国克利斯浦财团单独签订一笔英镑借款，列强随即施压阻挠，债款与财政主权之争贯穿全年。',
    'cnLoan', monthOnlyNote, { location: '北京' }),
  record('nationalist-party-founded', 8, '政治', '同盟会改组为国民党', '宋教仁推动政党政治，国民党成为国会大党。',
    '8月25日，中国同盟会联合统一共和党、国民公党等政团在北京改组为国民党，推举孙中山为理事长、实际由[[songjiaoren|宋教仁]]以代理理事长主持。国民党以政党内阁、地方自治和发展实业为纲领，在随后的国会选举中赢得多数席位，政党政治试验达到高潮。',
    'cnParty', secondaryNote, { day: 25, location: '北京', actors: ['songjiaoren'] }),
  record('russia-mongolia-agreement', 11, '外交', '《俄蒙协约》签署，中国拒绝承认', '俄国以条约形式把外蒙纳入势力范围。',
    '11月3日，俄国与外蒙地方当局在库伦签订《俄蒙协约》及商务专条，规定俄国扶助外蒙“自治”、俄人享通商、驻兵、领事裁判等特权，实质把外蒙变为俄国保护地。北京政府严正声明该约无效、不予承认，并与俄国展开谈判，外蒙主权之争成为民初最严峻的边疆外交危机。',
    'cnMongolia', secondaryNote, { day: 3, location: '外蒙古 · 库伦' }),
]
