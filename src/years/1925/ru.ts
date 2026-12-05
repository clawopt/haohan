import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1925, 'russia')

export const ruSources1925 = {
  ruLeftOpp: { name: '英文维基百科 · Left Opposition', url: 'https://en.wikipedia.org/wiki/Left_Opposition' },
  ruNEP: { name: '英文维基百科 · New Economic Policy', url: 'https://en.wikipedia.org/wiki/New_Economic_Policy' },
  ruFrunze: { name: '英文维基百科 · Mikhail Frunze', url: 'https://en.wikipedia.org/wiki/Mikhail_Frunze' },
  ruCongress14: { name: '英文维基百科 · 14th Congress of the All-Union Communist Party (Bolsheviks)', url: 'https://en.wikipedia.org/wiki/14th_Congress_of_the_All-Union_Communist_Party_(Bolsheviks)' },
}

export const ruEvents1925: HistoryEvent[] = [
  record('trotsky-removed-war-commissar', 1, '政治', '托洛茨基被解除军职，左派反对派转入守势', '红军缔造者失去枪杆子，斯大林的组织机器再下一城。',
    '1月，俄共（布）中央全会通过决议，解除托洛茨基的陆海军人民委员和革命军事委员会主席职务，改任电力技术管理局局长、国家计划委员会委员这类闲职，其红军领导权由伏龙芝接替。这是《十月的教训》论战的直接后果：季诺维也夫和加米涅夫本想把托洛茨基开除出党，[[stalin|斯大林]]却以“治病救人”的温和姿态保留其中央委员身份，既除掉主要政敌的兵权，又避免激化党内反弹。托洛茨基在红军中的政委网络被逐步清洗，反对派失去武装依托，只能在理论刊物和党内会议上抗争。斯大林由此证明他可以用组织程序而非街头或枪决来处置元老，总书记职位对全党机器的控制力第一次得到完整展示，季诺维也夫很快意识到自己也将成为下一个目标。',
    'ruLeftOpp', monthOnlyNote, { location: '莫斯科' }),
  record('nep-recovery-nepmen-prosper', 6, '经济', '新经济政策进入黄金期，耐普曼与农村复兴', '市场和私商救活了经济，也让布尔什维克正统派忧心资本主义复辟。',
    '1925年苏联经济恢复到接近战前水平：农业总产量基本恢复到1913年的九成以上，粮食重新进入城市和出口渠道，工业在租让制和经济核算制下复苏，消费品供应明显改善。被称为“耐普曼”的私商和小业主承担了零售流通的大部分份额，农村富农和中农的比重上升，城市餐馆、商铺和娱乐业重新繁荣，布哈林提出“发财吧”的口号鼓励农民积累。但新经济政策的社会代价同样刺眼：失业人口增加、产业工人比重下降、党内对“富农化”和投机泛滥的批评日益尖锐。[[stalin|斯大林]]此时仍与布哈林结盟维护NEP，把左翼反对派的超工业化主张斥为冒险；正是在NEP的繁荣表象下，一年后粮食收购危机将引爆农业集体化的激变。',
    'ruNEP', monthOnlyNote, { location: '莫斯科 · 苏联城乡' }),
  record('frunze-military-reforms-and-death', 10, '军事', '伏龙芝军事改革与猝逝，红军正规化定型', '一位内战名将的手术刀疑云，为军内权力洗牌再添迷雾。',
    '接替托洛茨基主持军事的米哈伊尔·伏龙芝在1925年推行系统改革：以常备军与地方民兵相结合重建红军编制，恢复一长制、整顿军纪和军衔体系，建立正规化的军事学院和参谋训练制度，并把内战时期的游击习气改造为现代职业军队，其《统一的军事学说》奠定了苏军早期建设理论。然而10月31日，年仅40岁的伏龙芝在一次本不必要的胃溃疡手术中因麻醉意外死在手术台上，党内传闻与[[stalin|斯大林]]的医疗安排有关，但始终没有确凿证据。伏龙芝死后，忠于斯大林的伏罗希洛夫接任陆海军人民委员，红军高层完成忠于总书记的人事更替；以他命名的伏龙芝军事学院此后成为苏军将校摇篮，国共两党许多将领包括中国留学生都曾在此受训。',
    'ruFrunze', monthOnlyNote, { location: '莫斯科' }),
  record('fourteenth-congress-one-country-socialism', 12, '政治', '联共十四大确立一国社会主义，新反对派失败', '党改名“全联盟共产党”，季诺维也夫和加米涅夫公开与斯大林决裂。',
    '12月18日至31日，联共（布）第十四次代表大会在莫斯科召开，大会决定把党更名为全联盟共产党（布尔什维克），即联共（布），并正式把[[stalin|斯大林]]提出的“一国社会主义”理论写入党的总路线，主张在资本主义包围下依靠苏联自身力量建成社会主义，以此否定托洛茨基的“不断革命论”。列宁格勒党组织首领季诺维也夫和加米涅夫组成“新反对派”，在会上公开抨击党内书记处独裁和富农政策，却被中央机器以压倒性表决击败，列宁格勒省委被清洗、季诺维也夫被解除领导职务。大会标志着斯大林从三驾马车中的后来者变为无可争议的中央主导者，失败的反对派随后与托洛茨基派合流，1926年将组成联合反对派作最后一搏，党内民主的空间已所剩无几。',
    'ruCongress14', secondaryNote, { day: 18, location: '莫斯科', actors: ['stalin'] }),
]
