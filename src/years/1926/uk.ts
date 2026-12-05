import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1926, 'britain')

export const ukSources1926 = {
  ukStrike26: { name: '英文维基百科 · 1926 United Kingdom general strike', url: 'https://en.wikipedia.org/wiki/1926_United_Kingdom_general_strike' },
  ukBalfour26: { name: '英文维基百科 · Balfour Declaration of 1926', url: 'https://en.wikipedia.org/wiki/Balfour_Declaration_of_1926' },
  ukPooh: { name: '英文维基百科 · Winnie-the-Pooh (book)', url: 'https://en.wikipedia.org/wiki/Winnie-the-Pooh_(book)' },
}

export const ukEvents1926: HistoryEvent[] = [
  record('general-strike-nine-days', 5, '社会', '英国爆发历史上首次全国总罢工', '火车停驶、报章停刊、码头冻结，三百万工人用九天时间演示了工业社会的停摆是什么样子。',
    '5月3日，在煤矿主以亏损为由宣布降薪并锁厂、政府补贴到期的背景下，英国职工大会总理事会发起全国总罢工，铁路、海运、码头、印刷、钢铁、建筑和电力行业约300万工人先后停工，英国经济社会生活骤然半瘫痪：火车班次寥寥、报纸几乎停刊、货物运输冻结，伦敦等城市由中产阶级志愿者驾驶卡车和巴士维持基本供应，政府则征召志愿人员、动用军队保护运输网，[[baldwin|鲍德温]]内阁把罢工定性为对宪政秩序的挑战，BBC在新闻广播中的亲政府立场让它第一次获得全国性影响力。罢工组织有序、几乎没有暴力，却因工会领袖担心被革命化、政府拒绝妥协，于5月12日由职工大会单方面宣布结束。煤矿工人独自坚持到11月，最终在饥寒中被迫接受降薪复工。总罢工失败后工会政治影响力长期受挫，1927年《行业争议法》进一步限制同情罢工，煤炭出口工业则在金本位高估和竞争挤压下继续衰退，英国工人运动进入长达十余年的守势期。',
    'ukStrike26', secondaryNote, { day: 3, location: '伦敦 · 英国各大工业城市', actors: ['baldwin'], featured: true }),
  record('balfour-declaration-dominion-equality', 11, '政治', '帝国会议通过《贝尔福宣言》，自治领获得平等地位', '“英联邦”第一次有了正式的身份定义：自治领不是殖民地，而是地位平等的共同体成员。',
    '11月，1926年帝国会议在伦敦闭幕，会议通过由枢密院议长贝尔福勋爵起草的宣言，正式界定英国与加拿大、澳大利亚、新西兰、南非、爱尔兰自由邦和纽芬兰之间的关系：各方都是大英帝国内部地位平等的自治实体，在内政和外交的任何方面都互不从属，仅以共同效忠君主为纽带、自由结合为英联邦成员。宣言承认自治领有权自设外交机构、独立缔约，英国政府不得再向其发布命令，总督也从伦敦的代理人变为礼仪性的君主代表。这份文件是1931年《威斯敏斯特法》的法理蓝本，标志着维多利亚式集权帝国正式向自愿联合的英联邦转型，加拿大、南非和爱尔兰的民族主义诉求由此获得制度出口；对伦敦而言，以法律松绑维系情感与防务纽带，也是国力相对衰退时代维持全球网络的现实选择。',
    'ukBalfour26', monthOnlyNote, { location: '伦敦' }),
  record('winnie-the-pooh-published', 10, '文化', '《小熊维尼》出版，百亩森林走进世界儿童文学', '一只以动物园真熊命名的玩具熊，把战后英国的温柔想象装进了精装书里。',
    '10月14日，英国作家艾伦·亚历山大·米尔恩的儿童故事集《小熊维尼》由梅休恩出版社在伦敦出版，欧内斯特·谢泼德的钢笔插图与文字一体问世。书名中的维尼来自伦敦动物园一只加拿大军官赠送的黑熊，主角群像则脱胎于米尔恩之子克里斯托弗·罗宾的毛绒玩具：小猪、屹耳、跳跳虎和百亩森林的伙伴们。作品以幽默、温情和淡淡的哲思著称，出版后迅速成为畅销书，至1930年代已售出数十万册并被译成多种语言，迪士尼后来的改编更让它成为全球性文化符号。在总罢工创伤、经济紧缩和欧陆阴云密布的1926年，百亩森林提供了一个秩序良善、人人被善待的想象世界，体现了英国儿童文学黄金时代的创作高度，也奠定了现代儿童读物中“玩具视角”这一持久的叙事传统。',
    'ukPooh', secondaryNote, { day: 14, location: '伦敦' }),
]
