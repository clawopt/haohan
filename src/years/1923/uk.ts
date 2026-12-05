import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1923, 'britain')

export const ukSources1923 = {
  ukBaldwin: { name: '英文维基百科 · Stanley Baldwin', url: 'https://en.wikipedia.org/wiki/Stanley_Baldwin' },
  ukWembley: { name: '英文维基百科 · British Empire Exhibition', url: 'https://en.wikipedia.org/wiki/British_Empire_Exhibition' },
  ukImperial: { name: '英文维基百科 · 1923 Imperial Conference', url: 'https://en.wikipedia.org/wiki/1923_Imperial_Conference' },
  ukGenElection1923: { name: '英文维基百科 · 1923 United Kingdom general election', url: 'https://en.wikipedia.org/wiki/1923_United_Kingdom_general_election' },
}

export const ukEvents1923: HistoryEvent[] = [
  record('wembley-empire-exhibition-opens', 4, '文化', '温布利大英帝国博览会开幕，帝国叙事的巅峰展演', '国王亲自揭幕的“帝国橱窗”，两年吸引2700万参观者。',
    '4月23日，大英帝国博览会在伦敦温布利由国王[[georgev|乔治五世]]亲自宣布开幕，这是英国历史上规模最大的殖民博览会：56个殖民地和自治领修建了各自的展馆，展示原料、物产与“文明教化”成果，印度馆的大理石拱门、加拿大馆的黄油雕塑和澳大利亚的冷冻水果令人目不暇接，配套建成的温布利体育场在此后一个世纪成为英国体育圣殿。博览会1924年续展一年、参观者累计约2700万人次，它以消费景观把帝国认同植入大众日常生活，却也恰逢自治领分离意识上升的年代，帝国的荣光展演与体系的松散化同时进入高潮。',
    'ukWembley', secondaryNote, { day: 23, location: '伦敦 · 温布利', actors: ['georgev'] }),
  record('baldwin-succeeds-bonar-law', 5, '政治', '博纳·劳病逝，鲍德温意外继任首相', '一位默默无闻的中层议员登上保守党权力之巅。',
    '5月20日，因喉癌无法视事的首相博纳·劳辞职，23日在党内并无显赫声望的前财政大臣[[baldwin|斯坦利·鲍德温]]被国王任命为首相。博纳·劳本人于10月30日病逝。鲍德温以温和、务实和善于利用新媒体（尤其是广播）著称，上台后面临百万级失业和对美战债压力，却在关税问题上误判形势、于12月主动提前大选。他的长期执政将塑造两次大战之间的英国：压制1926年大罢工、推动印度问题谈判、在重整军备问题上饱受争议，而1923年这场意外接班正是其政治生涯的起点。',
    'ukBaldwin', secondaryNote, { day: 23, location: '伦敦 · 唐宁街', actors: ['baldwin'] }),
  record('imperial-conference-dominion-autonomy', 10, '外交', '帝国会议磋商自治领地位，英联邦雏形浮现', '自治领要求独立缔约权，伦敦被迫承认帝国外交不再是一言堂。',
    '10月1日至11月8日，1923年帝国会议在伦敦召开，英国与加拿大、澳大利亚、新西兰、南非、爱尔兰自由邦和纽芬兰的总理齐聚一堂。加拿大等自治领强烈要求获得独立缔约和驻外代表权，会议虽未形成正式宪章，却确认了自治领可与外国单独签约、英国条约不再自动约束自治领的惯例，并决定1926年再次会议专门厘定地位问题。这次会议是1926年《贝尔福宣言》和1931年《威斯敏斯特法》的关键铺垫，以伦敦为单一中心的旧帝国外交结构实质上已经松动，英联邦的联邦化方向不可逆转。',
    'ukImperial', secondaryNote, { day: 1, location: '伦敦' }),
  record('december-election-hung-parliament', 12, '政治', '12月大选失去多数，工党首次执政大门打开', '鲍德温为关税保护豪赌失败，悬浮议会改写两党格局。',
    '12月6日英国举行大选，[[baldwin|鲍德温]]为争取关税保护授权而提前解散议会，结果保守党虽保住第一大党地位却失去过半议席（258席），自由党两派合计158席、首次在全国大选获得191席的工党成为决定性力量。自由党领袖阿斯奎斯决定支持工党组阁而非复活保守党联合政府，1924年1月英国历史上第一个工党政府应运而生。这次选举确认了自由党让位、保守党—工党轮流坐庄的两党新格局，也让工党从街头抗议者变为有执政能力的全国性政党。',
    'ukGenElection1923', secondaryNote, { day: 6, location: '英国全境', actors: ['baldwin'] }),
]
