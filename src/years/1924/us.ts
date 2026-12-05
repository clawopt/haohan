import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1924, 'usa')

export const usSources1924 = {
  usImmigration24: { name: '英文维基百科 · Immigration Act of 1924', url: 'https://en.wikipedia.org/wiki/Immigration_Act_of_1924' },
  usIndian: { name: '英文维基百科 · Indian Citizenship Act', url: 'https://en.wikipedia.org/wiki/Indian_Citizenship_Act' },
  usElection24: { name: '英文维基百科 · 1924 United States presidential election', url: 'https://en.wikipedia.org/wiki/1924_United_States_presidential_election' },
  usRoaring: { name: '英文维基百科 · Roaring Twenties', url: 'https://en.wikipedia.org/wiki/Roaring_Twenties' },
}

export const usEvents1924: HistoryEvent[] = [
  record('johnson-reed-immigration-act', 5, '社会', '《约翰逊—里德移民法》确立国籍配额，日本移民被明文排斥', '科学种族主义写入联邦法律，太平洋两岸的民族情绪同时被点燃。',
    '5月26日，[[coolidge|柯立芝]]签署《1924年移民法》（约翰逊—里德法），彻底改变美国移民政策：法案以1890年人口普查为基数设定各国年度配额，把东南欧移民压到极低水平，并以“不符合公民资格的外国人”条款明文禁止一切日本和其他亚裔移民入境。排日条款引发日本举国抗议、东京爆发示威，日美友好人士多年经营的“君子协定”被单方面撕毁，日本国内的反美民族主义情绪显著升温，被军部和右翼用来论证西方列强的种族虚伪。法案同时切断了华工自1882年排华法后仅存的少量通道，美国移民大门由此对亚洲和南欧几乎关闭，配额体系一直延续到1965年。',
    'usImmigration24', secondaryNote, { day: 26, location: '华盛顿' }),
  record('indian-citizenship-act', 6, '政治', '《印第安公民法》赋予全体原住民美国国籍', '出生公民权迟到了一百五十年，投票权却仍被各州层层截留。',
    '6月2日，柯立芝签署《印第安公民法》，宣布在美国境内出生的所有印第安人自动成为美国公民，约12.5万名原住民由此获得国籍，其中许多人曾在第一次世界大战中志愿服役却长期没有公民身份。法案是原住民权利团体和退伍军人组织多年游说的成果，象征着对“国内依附民族”旧法律地位的终结；但公民权并不自动等于投票权，许多州继续以人头税、文化测试和恐吓手段阻止印第安人投票，这一障碍直到1948年司法判决和1965年《投票权法》才被逐步清除。法案的同化逻辑与保留地自治之间的张力，也成为此后美国原住民政策长期争论的焦点。',
    'usIndian', secondaryNote, { day: 2, location: '华盛顿' }),
  record('coolidge-wins-landslide-election', 11, '政治', '柯立芝大选压倒性胜选，繁荣政治获得背书', '“美国的事业就是商业”成为选票认可的国家信条。',
    '11月4日美国举行大选，[[coolidge|柯立芝]]以“冷静持重、保持繁荣”为号召，赢得54%普选票和382张选举人票，民主党候选人戴维斯仅获136张，代表农民和左翼的第三党候选人拉福莱特取得13张。共和党把哈定丑闻与现任总统切割、突出减税和经济增长政绩，而民主党因禁酒、三K党和宗教议题陷入分裂。胜选确认了选民对小政府、低税收和企业自由路线的支持，柯立芝得以在完整任期内继续推行放松管制和减税政策，汽车、电器、广播和分期付款消费全面扩张；但农业萧条、股市投机和银行体系脆弱等隐忧被繁荣表象掩盖，1929年的崩塌正在这条放任路线上累积能量。',
    'usElection24', secondaryNote, { day: 4, location: '美国全境', actors: ['coolidge'] }),
  record('model-t-ten-million-consumer-boom', 6, '经济', '第1000万辆T型车下线，流水线经济进入鼎盛期', '汽车、电器和分期付款把工业社会推入大众消费时代。',
    '6月，福特汽车第1000万辆T型车在高地公园工厂下线，距1908年首款问世仅16年，汽车从富人奢侈品变为普通工薪家庭可负担的交通工具，全美汽车保有量突破1500万辆、平均每五人一辆。流水线、五美元日薪和垂直整合制造把工业生产率推上前所未有的高度，通用汽车则以年度改款和消费信贷争夺市场，收音机、电冰箱、吸尘器等家电产量同步飙升，分期付款第一次成为主流消费方式。1924年前后的“咆哮二十年代”景气以城市中产为中心，农业却在战后粮价低迷中持续萧条，传统工业和农村地区被排除在繁荣之外，这种结构性分化与信贷膨胀一起，为1929年的总清算埋下伏笔。',
    'usRoaring', monthOnlyNote, { location: '底特律 · 美国工业带' }),
]
