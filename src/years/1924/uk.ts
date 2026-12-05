import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1924, 'britain')

export const ukSources1924 = {
  ukLabourGov: { name: '英文维基百科 · First MacDonald ministry', url: 'https://en.wikipedia.org/wiki/First_MacDonald_ministry' },
  ukZinoviev: { name: '英文维基百科 · Zinoviev letter', url: 'https://en.wikipedia.org/wiki/Zinoviev_letter' },
}

export const ukEvents1924: HistoryEvent[] = [
  record('first-labour-government-takes-office', 1, '政治', '麦克唐纳组成英国历史上首届工党政府', '工人阶级的政党合法进入白金汉宫的权力核心。',
    '1月22日，在1923年12月悬浮议会格局下，保守党政府落败，自由党选择支持工党，[[macdonald|拉姆齐·麦克唐纳]]觐见国王乔治五世后出任首相兼外相，英国历史上第一个工党少数政府诞生。内阁成员多为工会干部和费边社知识分子，伦敦上流社会充满疑虑，麦克唐纳却以稳健施政打消市场恐慌：政府大幅增加住宅建设拨款、改善失业救济、放松对工会的司法限制。工党首次执政证明社会主义政党可以在君主立宪框架内治国，英国政治完成了从自由党主导向工党—保守党两强格局的最终切换，虽为少数政府、施政处处受制，其象征意义仍不亚于一场和平革命。',
    'ukLabourGov', secondaryNote, { day: 22, location: '伦敦 · 唐宁街', actors: ['macdonald'] }),
  record('de-jure-recognition-of-soviet-union', 2, '外交', '英国正式承认苏联，西方大国率先破冰', '麦克唐纳用一纸承认打开对苏贸易，也招来保守党“亲赤”攻击。',
    '2月1日，[[macdonald|麦克唐纳]]政府正式给予苏联法律承认，成为继1923年周边小国之后第一个承认莫斯科的西方主要大国，两国随后互派大使并展开债务与通商谈判。工党政府的逻辑是现实主义的：英国工业需要苏联的木材、石油和粮食订单，外交孤立无法改变苏维埃政权存在的事实。承认引发保守党和自由党右翼的激烈批评，舆论场中“布尔什维克威胁”叙事升温，麦克唐纳不得不把对苏妥协控制在谨慎范围内。英国破冰后意大利、法国、日本等相继跟进，苏联由此重返欧洲国际社会，拉巴洛以来的外交孤立局面基本瓦解。',
    'ukLabourGov', secondaryNote, { day: 1, location: '伦敦 · 莫斯科', actors: ['macdonald'] }),
  record('anglo-soviet-general-treaty-signed', 8, '外交', '英苏签署总条约与商务协定，对苏缓和达顶点', '两个制度对立的国家尝试用贸易和贷款协定捆住彼此。',
    '8月8日，英苏在伦敦签署两项总条约和一项商务条约，规定相互给予最惠国待遇、安排英国债权人与苏联政府的债务谈判，并附带一笔英国对苏贷款的意向性安排，[[macdonald|麦克唐纳]]亲自兼任外相主导谈判。条约是工党对苏缓和路线的最高成果，却在国内成为反对派的靶子：保守党攻击政府拿纳税人的钱补贴布尔什维克，自由党也在议会程序上作梗，条约始终未获英国议会批准。随着秋季大选工党下台，协定被新政府搁置，英苏关系短暂的蜜月期戛然而止，莫斯科对工党改良路线的评价也随之转向怀疑。',
    'ukLabourGov', secondaryNote, { day: 8, location: '伦敦', actors: ['macdonald'] }),
  record('zinoviev-letter-election-defeat', 10, '政治', '季诺维也夫信件事件，工党大选落败', '一封真伪存疑的赤色信件，在投票前四天引爆舆论。',
    '10月25日，即大选投票前四天，英国媒体公布一封据称由共产国际主席季诺维也夫致英国共产党的信件，要求在军队和工人中筹备武装革命、建立支部，外交部还罕见地向苏联使馆发出抗议照会，[[macdonald|麦克唐纳]]政府被对手描绘为对莫斯科软弱的同谋。信件后来被广泛认为是白俄流亡者伪造的情报赝品，但在当时极大煽动了中产选民的恐赤情绪；29日大选保守党赢得过半议席，工党失去执政地位，鲍德温再度组阁。事件展示了大众媒体时代情报操弄对选举的杀伤力，也使英苏关系重新跌入长期冷淡，工党的对苏缓和实验以失败告终。',
    'ukZinoviev', secondaryNote, { day: 25, location: '伦敦', actors: ['macdonald'] }),
]
