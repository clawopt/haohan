import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1924, 'italy')

export const itSources1924 = {
  itMussolini24: { name: '英文维基百科 · Benito Mussolini', url: 'https://en.wikipedia.org/wiki/Benito_Mussolini' },
  itElection24: { name: '英文维基百科 · 1924 Italian general election', url: 'https://en.wikipedia.org/wiki/1924_Italian_general_election' },
  itMatteotti: { name: '英文维基百科 · Assassination of Giacomo Matteotti', url: 'https://en.wikipedia.org/wiki/Assassination_of_Giacomo_Matteotti' },
  itPucciniDeath: { name: '英文维基百科 · Giacomo Puccini', url: 'https://en.wikipedia.org/wiki/Giacomo_Puccini' },
}

export const itEvents1924: HistoryEvent[] = [
  record('italy-recognizes-soviet-union', 2, '外交', '意大利正式承认苏联，墨索里尼抢下西方第二席', '法西斯政权以现实主义抢跑，换取贸易订单和外交主动权。',
    '2月7日，[[mussolini|墨索里尼]]政府正式给予苏联法律承认，仅次于英国（2月1日）、成为第二个承认莫斯科的西方大国，两国随后签署通商条约、互换大使。墨索里尼不受意识形态反布尔什维克口号束缚，他看重的是苏联的石油、粮食订单和牵制英法的外交筹码，意大利企业随后获得一批对苏出口合同。此举也服务于其塑造“法西斯意大利能玩转大国博弈”的国内宣传。承认苏联后，意苏关系在1920年代维持了出人意料的热络，两国还在1933年签订友好中立条约，直到埃塞俄比亚战争和西班牙内战才彻底转向，法西斯外交的机会主义本质在这次抢跑中已暴露无遗。',
    'itMussolini24', secondaryNote, { day: 7, location: '罗马 · 莫斯科', actors: ['mussolini'] }),
  record('acerbo-election-fascist-landslide', 4, '政治', '阿切尔博法下首次大选，法西斯攫取三分之二议席', '黑衫暴力与多数奖制度联手，完成了独裁所需的合法包装。',
    '4月6日意大利举行阿切尔博选举法生效后的首次大选，[[mussolini|墨索里尼]]的法西斯党主导执政联盟名单，选前黑衫队在各地袭击反对派集会、控制投票站，许多反对派候选人无法正常竞选。结果执政名单获得约65%选票、依法独占众议院三分之二议席，社会党和人民党席位大幅缩水，法西斯从混合内阁中的强势派别变为掌握绝对多数的执政党。墨索里尼随即推动新议会授权进一步集权，反对派把希望寄托于议会辩论和舆论揭露。这场选举在形式上完全合法，却以普遍的恐吓和舞弊为底色，魏玛式的民主表决再次成为独裁的通行证，两个月后马泰奥蒂之死将撕下最后的遮羞布。',
    'itElection24', secondaryNote, { day: 6, location: '意大利全境', actors: ['mussolini'] }),
  record('matteotti-murder-aventine-crisis', 6, '政治', '马泰奥蒂遇刺，反对派退上阿文廷山', '社会党议员的尸体震惊欧洲，法西斯独裁的伪装被鲜血撕开。',
    '6月10日，社会党年轻议员、议会反法西斯最有力的演说家贾科莫·马泰奥蒂在罗马街头被法西斯民兵绑架杀害，他此前刚发表长篇演讲揭露4月大选的系统性舞弊。证据迅速指向墨索里尼亲信控制的秘密打手组织“契卡”，全国舆论哗然，100多名反对派议员集体退出众议院、退守阿文廷山组成抵制联盟，史称阿文廷分裂，要求查清真相、解散法西斯民兵。墨索里尼起初推诿，1925年1月在压力下公开承担政治责任并借机宣布一党集权，反对派抵制未能发动国王和军队干预，反而把议会舞台拱手让人。马泰奥蒂之死成为意大利议会民主的葬礼，也让世界第一次看清法西斯政权的恐怖本质。',
    'itMatteotti', secondaryNote, { day: 10, location: '罗马', featured: true }),
  record('puccini-dies-turandot-unfinished', 11, '文化', '普契尼病逝，《图兰朵》成为未完成的绝唱', '真实主义歌剧的最后一位大师把中国公主的故事留在了最后一幕之前。',
    '11月29日，意大利歌剧作曲家贾科莫·普契尼因喉癌术后并发症在布鲁塞尔去世，享年65岁，遗作《图兰朵》尚未写完第三幕最后二重唱。普契尼是威尔第之后意大利歌剧的支柱，《波希米亚人》《托斯卡》《蝴蝶夫人》《西部女郎》以细腻的管弦色彩和生活化的悲情旋律统治着世界各大歌剧院，他晚年受中国民间曲调“茉莉花”启发创作《图兰朵》，把东方题材推向意大利真实主义的巅峰。1926年托斯卡尼尼指挥《图兰朵》首演，在普契尼停笔处放下指挥棒、宣布“大师在此搁笔”，后续段落由学生阿尔法诺续写。他的去世标志着意大利伟大歌剧传统的终结，此后再无人能以同样的舞台影响力接续这条文脉。',
    'itPucciniDeath', secondaryNote, { day: 29, location: '布鲁塞尔' }),
]
