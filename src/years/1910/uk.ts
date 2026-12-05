import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('britain')

export const ukSources1910 = {
  ukElection: { name: '英国议会 · 1910年1月与12月大选资料', url: 'https://www.parliament.uk/about/how/elections-and-voting/general/election-results/' },
  ukBudget: { name: '英国立法数据库 · Finance Act 1910', url: 'https://www.legislation.gov.uk/ukpga/Geo5/1910/8/contents' },
  ukEdward: { name: '英国王室官网 · 爱德华七世', url: 'https://www.royal.uk/edward-vii' },
  ukGeorge: { name: '英国王室官网 · 乔治五世', url: 'https://www.royal.uk/george-v' },
  ukSouthAfrica: { name: '英文维基百科 · Union of South Africa', url: 'https://en.wikipedia.org/wiki/Union_of_South_Africa' },
  ukConference: { name: '英文维基百科 · 1910 Constitutional Conference', url: 'https://en.wikipedia.org/wiki/Parliament_Act_1911' },
  ukTonypandy: { name: '英文维基百科 · Tonypandy riots', url: 'https://en.wikipedia.org/wiki/Tonypandy_riots' },
  ukBlackFriday: { name: '英国议会 · 妇女参政运动史', url: 'https://www.parliament.uk/about/how/elections-and-voting/women/' },
}

export const ukEvents1910: HistoryEvent[] = [
  record('parliament-dissolved', 1, '政治', '议会解散，1910年第一次大选启动', '“人民预算”之争直接触发选举。',
    '自由党政府的“人民预算”1909年遭保守党主导的上议院否决，[[asquith|阿斯奎斯]]首相请国王解散议会。1月10日议会正式解散，各党围绕上议院权限、自由贸易与社会改革展开竞选，这是英国宪政史上第一次因财政法案触发的大选。',
    'ukElection', secondaryNote, { day: 10, location: '英国全境', actors: ['asquith', 'lloydgeorge'] }),
  record('january-result', 2, '政治', '1月大选产生悬峙议会', '自由党失去多数，转向爱尔兰议员借力。',
    '投票自1月15日起分选区进行，2月10日基本揭晓：自由党与统一党议席接近，任何一党都无法单独过半。[[asquith|阿斯奎斯]]依靠爱尔兰民族主义党与工党支持继续执政，代价是把爱尔兰自治问题推上议程，上议院改革的宪政冲突并未因选举结束。',
    'ukElection', '选举投票跨多日，本条以结果基本揭晓日2月10日立条；议席具体数字各资料口径略有差异，不并列。', {
      day: 10, location: '英国', actors: ['asquith'],
    }),
  record('budget-enacted', 4, '政治', '“人民预算”终获通过成为法律', '上议院放弃对财政法案的否决权。',
    '大选民意背书后，下议院再次通过[[lloydgeorge|劳合·乔治]]主持的财政法案，规定提高遗产税、累进所得税与土地税，为养老金和海军造舰筹资。4月29日法案获御准，上议院默认了不得否决财政法案的宪政惯例，为次年《议会法》成文限制上院权力铺平道路。',
    'ukBudget', secondaryNote, { day: 29, location: '伦敦 · 威斯敏斯特', actors: ['lloydgeorge', 'asquith'] }),
  record('edward-death', 5, '政治', '爱德华七世病逝，乔治五世继位', '“协约国国王”之死改变欧洲外交氛围。',
    '[[edwardvii|爱德华七世]]因支气管炎引发心脏病，5月6日在白金汉宫去世，终年68岁。其在位九年推动英法协约、英俄协约，塑造了协约国外交网络。次子约克公爵当日即位，是为[[georgev|乔治五世]]，欧洲九国君主齐聚葬礼，成为一战前王室外交的最后一次盛大展演。',
    'ukEdward', secondaryNote, { day: 6, location: '伦敦 · 白金汉宫', actors: ['edwardvii', 'georgev'] }),
  record('south-africa-union', 5, '政治', '南非联邦成立为英国自治领', '四个殖民地合并，种族隔离制度埋下伏笔。',
    '英国议会通过的《南非法》生效，开普、纳塔尔、德兰士瓦与奥兰治河四个殖民地合并为南非联邦，5月31日正式成立，获得与加拿大、澳大利亚并列的自治领地位。联邦宪法把政治权利主要保留给白人，开普省有限的非白人选举权此后不断被压缩。',
    'ukSouthAfrica', secondaryNote, { day: 31, location: '南非 · 比勒陀利亚' }),
  record('constitutional-conference', 6, '政治', '宪政会议尝试化解上下院僵局', '党魁闭门谈判最终破裂。',
    '6月起，自由党、统一党领袖与新国王[[georgev|乔治五世]]的代表召开宪政会议，试图就上议院否决权与爱尔兰自治达成妥协。谈判持续至11月，双方在爱尔兰问题上互不相让，会议无果而终，阿斯奎斯政府转而准备第二次大选并酝酿《议会法》。',
    'ukConference', monthOnlyNote, { location: '伦敦', actors: ['georgev', 'asquith'] }),
  record('tonypandy-riot', 11, '社会', '南威尔士托尼潘迪矿工骚乱', '矿工与矿主、警察的街头冲突。',
    '南威尔士煤矿主压低工资、封锁矿场，11月8日晚托尼潘迪镇的矿工与罢工破坏者及警察发生冲突，店铺被砸、街垒燃起。内政大臣丘吉尔调集军队进驻但限制其行动，骚乱未出人命即被控制，“托尼潘迪”此后成为工党叙事中自由党劳资立场的象征事件。',
    'ukTonypandy', secondaryNote, { day: 8, location: '威尔士 · 托尼潘迪' }),
  record('black-friday', 11, '社会', '妇女参政运动“黑色星期五”冲突', '三百名妇女在议会广场遭驱打。',
    '为抗议议会搁置妇女选举权法案，妇女社会政治联盟（WSPU）组织约300名妇女11月18日向议会游行，与警察和围观者在议会广场爆发数小时冲突，多人受伤、上百人被捕。因当天的粗暴驱离，运动将其命名为“黑色星期五”，此后激进行动（砸窗、纵火）明显升级。',
    'ukBlackFriday', secondaryNote, { day: 18, location: '伦敦 · 议会广场' }),
  record('december-poll', 12, '政治', '第二次大选开始投票', '自由党与统一党再度势均力敌。',
    '宪政会议破裂后，[[asquith|阿斯奎斯]]再次请国王解散议会。投票自12月3日起分选区进行，竞选焦点集中在上议院改革与爱尔兰自治。国王已私下承诺在必要时晋封足够的自由党贵族，以确保限制上院权力的法案通过，这一秘密承诺当时未公开。',
    'ukElection', secondaryNote, { day: 3, location: '英国', actors: ['asquith', 'georgev'] }),
  record('december-result', 12, '政治', '12月大选结果揭晓，两党再陷僵持', '自由党继续靠爱尔兰议员执政。',
    '12月19日结果基本揭晓：自由党与统一党议席再度接近，工党与爱尔兰民族主义党掌握关键少数。阿斯奎斯政府得以继续执政，但必须向爱尔兰民族主义党兑现自治承诺，《议会法》与爱尔兰自治从此成为1911年政治的两条主线。',
    'ukElection', secondaryNote, { day: 19, location: '英国', actors: ['asquith'] }),
  record('india-reforms', 12, '政治', '印度事务改革酝酿扩大立法会议', '英印政府回应民族主义压力。',
    '继1909年莫利—明托改革落地后，印度事务部与总督府1910年继续推进立法会议扩容，允许有限的印度人选举代表，并在各省引入行政会议印度成员。改革以“分而治之”为底色，为穆斯林设立单独选区，国大党内的激进派则认为让步远不足以回应自治诉求。',
    'ukConference', monthOnlyNote, { location: '英属印度与伦敦' }),
]
