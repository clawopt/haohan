import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'italy')

export const itSources1921 = {
  itElection: { name: '英文维基百科 · 1921 Italian general election', url: 'https://en.wikipedia.org/wiki/1921_Italian_general_election' },
  itStrike: { name: '英文维基百科 · Biennio Rosso', url: 'https://en.wikipedia.org/wiki/Biennio_Rosso' },
  itPNF: { name: '英文维基百科 · National Fascist Party', url: 'https://en.wikipedia.org/wiki/National_Fascist_Party' },
  itBank: { name: '英文维基百科 · Banca Italiana di Sconto', url: 'https://en.wikipedia.org/wiki/Banca_Italiana_di_Sconto' },
}

export const itEvents1921: HistoryEvent[] = [
  record('giolitti-election-fascists-enter-parliament', 5, '政治', '大选把法西斯送进议会殿堂', '焦利蒂的“国家集团”招安策略反被黑衫运动利用。',
    '5月15日意大利举行战后第一次议会大选，老牌政治家焦利蒂把[[mussolini|墨索里尼]]的法西斯战斗团与自由派、民族主义者捆绑为“国家集团”参选，企图用选票招安街头暴力。结果社会党仍为第一大党、人民党居次，而法西斯获得35席，墨索里尼本人首次进入议会；招安没有驯化黑衫队，反而赋予法西斯合法议员身份和政治豁免，乡村的黑衫袭击在国家集团胜选后更加肆无忌惮，焦利蒂“制度化法西斯”的算计彻底落空。',
    'itElection', secondaryNote, { day: 15, location: '罗马 · 意大利全国', actors: ['mussolini'] }),
  record('labor-alliance-anti-fascist-strike-fails', 7, '社会', '劳动联盟反法西斯总罢工失败', '工人运动的最后一次协同反击被黑衫队和政府联手瓦解。',
    '7月，面对黑衫队对工会、合作社和社会党市政的持续袭击，铁路、码头、邮政等工会组成的“劳动联盟”在多地发起反法西斯总罢工，但各派工会号令不一、社会党与共产党互相拆台，工人响应度参差不齐。政府宣布罢工非法、调铁路与警察维持运输，黑衫队则趁机接管城市公共服务、袭击罢工据点，罢工几天内惨淡收场。这次失败证明分散的工人组织已无力遏制法西斯暴力，大批中产进一步倒向“秩序党”，街头主动权彻底易手。',
    'itStrike', monthOnlyNote, { location: '米兰 · 都灵 · 波河平原城市' }),
  record('pnf-founded-mussolini-leader', 11, '政治', '国家法西斯党正式成立，墨索里尼确立领袖地位', '从地方战斗团到全国性政党，进军罗马进入倒计时。',
    '11月7日至10日，各地法西斯组织在罗马召开第三次代表大会，正式把松散的“意大利战斗团”改组为中央集权的国家法西斯党（PNF），[[mussolini|墨索里尼]]当选领袖（Il Duce），党纲混合民族主义、反社会主义、劳资合作和对罗马帝国荣光的追忆。此时党员已从年初的数万人激增至三十余万，吸收了大量地主子弟、退伍军官和学生；黑衫民兵被编成军团式建制，法西斯从街头帮派跃升为可问鼎中央政权的全国性政治军事组织。',
    'itPNF', secondaryNote, { day: 9, location: '罗马', actors: ['mussolini'], featured: true }),
  record('banca-sconto-collapse', 12, '经济', '意大利贴现银行破产，金融脆弱性暴露', '军工巨头关联银行倒闭，战后经济的虚火开始出清。',
    '12月，曾大举贷款给造船巨头安萨尔多等战时企业的意大利贴现银行（Banca Italiana di Sconto）因坏账堆积、储户挤兑而破产清算，成为战后意大利最严重的银行倒闭事件，牵连大量存款人和配套企业，政府被迫组织银行联盟救助、由意大利商业银行和罗马银行接手其资产。倒闭暴露了战时信贷扩张和工业—银行交叉持股的脆弱结构，金融紧缩又加深了1921—1922年的经济萧条，为法西斯以“恢复秩序与经济民族主义”争取企业界支持提供了契机。',
    'itBank', monthOnlyNote, { location: '米兰 · 热那亚' }),
]
