import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1926, 'russia')

export const ruSources1926 = {
  ruBerlin: { name: '英文维基百科 · Treaty of Berlin (1926)', url: 'https://en.wikipedia.org/wiki/Treaty_of_Berlin_(1926)' },
  ruOpp26: { name: '英文维基百科 · United Opposition', url: 'https://en.wikipedia.org/wiki/United_Opposition' },
  ruGrain26: { name: '英文维基百科 · Collectivization in the Soviet Union', url: 'https://en.wikipedia.org/wiki/Collectivization_in_the_Soviet_Union' },
  ruDnepr: { name: '英文维基百科 · Dnieper Hydroelectric Station', url: 'https://en.wikipedia.org/wiki/Dnieper_Hydroelectric_Station' },
}

export const ruEvents1926: HistoryEvent[] = [
  record('berlin-treaty-neutrality-germany', 4, '外交', '《柏林条约》签署，苏德关系延续拉巴洛路线', '洛迦诺的西方保证墨迹未干，德国就用一份中立条约向莫斯科表明不会参与反苏阵线。',
    '4月24日，苏联与德国在柏林签署友好与中立条约，双方重申1922年《拉巴洛条约》确立的关系基础，约定缔约一方遭第三国攻击时另一方保持中立，并承诺不参加针对对方的经济或财政抵制集团。条约的背景是洛迦诺公约签订后苏联对德国西向靠拢、加入国联的强烈疑虑，而德国也需要在向西方妥协的同时保留东方筹码，避免在凡尔赛体系中陷入孤立。对[[stalin|斯大林]]领导层而言，条约暂时稳住了西部边境、打破了英国撮合反苏联合的外交想象；对德国军方而言，拉巴洛开辟的秘密军事合作渠道得以延续。它是魏玛“东西方平衡外交”的顶峰之作，也让波兰等东欧小国再次感到安全承诺的不可靠。这份脆弱的中立安排将在1933年希特勒上台后被彻底抛弃，但在1926年，它确实使苏联避免了洛迦诺之后的外交孤立。',
    'ruBerlin', secondaryNote, { day: 24, location: '柏林' }),
  record('united-opposition-defeated-central-committee', 10, '政治', '联合反对派溃败，托洛茨基被逐出政治局', '季诺维也夫、加米涅夫与托派合流的最后一搏，在组织表决面前迅速土崩瓦解。',
    '10月23日，联共（布）中央委员会和中央监察委员会联席全会作出决议，解除[[trotsky|托洛茨基]]的政治局委员职务，季诺维也夫也被撤掉共产国际执行委员会主席之职，联合反对派在党内的核心阵地尽失。这一年里，托洛茨基派与季诺维也夫、加米涅夫的新反对派正式结盟，在工厂支部散发宣言、抨击[[stalin|斯大林]]、布哈林路线的“富农化”倾向和党内民主萎缩，七月事变时甚至有人在莫斯科街头组织示威。斯大林一方则牢牢控制组织局、书记处和地方党委，以党纪、撤职和逮捕支持者逐级切割，使反对派始终无法在组织通道内形成多数。溃败之后，托洛茨基次年被开除党籍、流放阿拉木图，1929年更被驱逐出境；党内最后一支能在中央层面挑战总书记的力量瓦解，一国社会主义路线成为不可争议的总路线，布尔什维克传统中的党内辩论空间就此封闭。',
    'ruOpp26', secondaryNote, { day: 23, location: '莫斯科', actors: ['trotsky', 'stalin'] }),
  record('grain-procurement-crisis-first-warning', 10, '经济', '粮食收购危机初现，NEP路线亮起红灯', '城市粮店排起长队的时候，农民正在把粮食囤起来等待更高的市价。',
    '1926年秋收之后，国家粮食收购量首次出现大幅滑坡：小麦和黑麦的采购计划连续数月完不成，莫斯科、列宁格勒等大城市的面粉供应重新出现紧张。根源在于工农业产品价格剪刀差——工业品稀缺昂贵、粮食相对价低，农民与其按国家定价出售，不如囤粮待价、转为饲料或流向私商市场，耐普曼中间商则借机囤积居奇。危机在1927年底进一步恶化，直接触发斯大林1928年初的乌拉尔、西伯利亚“非常措施”征粮，并成为强制集体化的导火索。1926年的这次警讯虽然被布哈林等NEP维护者解释为价格政策的技术性问题，斯大林却从中读出了“富农囤积、阶级敌人卡苏维埃脖子”的政治结论。新经济政策赖以运转的工农市场联盟开始松动，围绕粮食问题的路线争论很快将以组织手段而非经济手段收场。',
    'ruGrain26', monthOnlyNote, { location: '莫斯科 · 乌克兰 · 北高加索' }),
  record('dnieper-dam-approved-goelro-flagship', 11, '科技', '第聂伯河水电站方案获批，工业化旗舰工程上马', '国家电气化计划最大的一块拼图落定，苏联人要在急流上筑起欧洲最大的水坝。',
    '11月，苏联劳动国防委员会正式批准第聂伯河水电站建设方案，工程进入施工准备，翌年全面动工。这座水电站是俄罗斯国家电气化计划（GOELRO）的旗舰项目，选址扎波罗热附近的第聂伯急流段，设计装机容量达56万千瓦，建成后将是当时欧洲最大的水电站，配套建设冶金、铝厂和化工联合体，把廉价电力输送到顿巴斯—第聂伯工业走廊。工程汇集了本国工程师与美国、德国的技术顾问，大量采用进口水轮机组，大坝同时承担改善航运的任务。它不仅是一项电力工程，更是第一个五年计划“赶超资本主义国家”叙事的图腾：宣传中，社会主义制度被描绘为能够调动举国资源、完成市场资本无力承担的超大型技术工程。1932年首台机组发电时，这座水坝确实把苏联的工业地理和技术民族主义同时推上了一个新台阶。',
    'ruDnepr', monthOnlyNote, { location: '乌克兰 · 扎波罗热' }),
]
