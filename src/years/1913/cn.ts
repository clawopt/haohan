import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'china')

export const cnSources1913 = {
  cnSong: { name: '中文维基百科 · 宋教仁遇刺案', url: 'https://zh.wikipedia.org/wiki/%E5%AE%8B%E6%95%99%E4%BB%81' },
  cnLoan: { name: '中文维基百科 · 善后大借款', url: 'https://zh.wikipedia.org/wiki/%E5%96%84%E5%90%8E%E5%A4%A7%E5%80%9F%E6%AC%BE' },
  cnSecond: { name: '中文维基百科 · 二次革命', url: 'https://zh.wikipedia.org/wiki/%E4%BA%8C%E6%AC%A1%E9%9D%A9%E5%91%BD' },
  cnYuan: { name: '中文维基百科 · 袁世凯', url: 'https://zh.wikipedia.org/wiki/%E8%A2%81%E4%B8%96%E5%87%AF' },
  cnMongolia: { name: '中文维基百科 · 中俄声明文件', url: 'https://zh.wikipedia.org/wiki/%E5%A4%96%E8%92%99%E5%8F%A4%E7%8B%AC%E7%AB%8B' },
  cnPhonetic: { name: '中文维基百科 · 注音符号', url: 'https://zh.wikipedia.org/wiki/%E6%B3%A8%E9%9F%B3%E7%AC%A6%E8%99%9F' },
}

export const cnEvents1913: HistoryEvent[] = [
  record('phonetic-unification', 3, '文化', '读音统一会拟定注音字母', '以国家力量统一汉字读音，现代国语运动起步。',
    '3月间，教育部召集的读音统一会在北京开会，经各省代表表决审定六千五百余字的“国音”，并在章太炎纽文、韵文基础上拟定第一套注音字母（后定名注音符号）。会议为汉语标准音与扫盲教育提供工具，是国语统一运动和现代语言规划的重要起点。',
    'cnPhonetic', monthOnlyNote, { location: '北京' }),
  record('songjiaoren-assassination', 3, '政治', '宋教仁在上海遇刺身亡', '宪政明星遇害，政党政治的和平希望受挫。',
    '3月20日晚，国民党代理理事长[[songjiaoren|宋教仁]]在上海沪宁火车站准备北上组阁时遭枪击，22日不治身亡。调查线索直指北洋政府内务系统与总理赵秉钧，[[yuanshikai|袁世凯]]受到舆论强烈怀疑。宋案粉碎了国民党以国会多数组阁、约束总统的设想，革命党与北洋的合作彻底破裂。',
    'cnSong', secondaryNote, { day: 20, location: '上海', actors: ['songjiaoren', 'yuanshikai'] }),
  record('reorganization-loan-signed', 4, '经济', '善后大借款合同签订', '五国银行团以盐税抵押借款，财政主权受损。',
    '4月26日，北京政府绕开国会，与英、法、德、俄、日五国银行团签订《善后借款合同》，借款二千五百万英镑、年息五厘，以盐税、关税余额作抵押并由外人稽核盐务。美国因不满监督条件此前退出银行团。合同被国民党视为违法丧权，直接激化了南北对立，为二次革命提供了导火索。',
    'cnLoan', secondaryNote, { day: 26, location: '北京' }),
  record('second-revolution', 7, '战役', '二次革命（赣宁之役）爆发', '李烈钧湖口起兵讨袁，国民党武装反袁。',
    '7月12日，江西都督[[lilejun|李烈钧]]在湖口宣布独立、组织讨袁军，二次革命爆发；黄兴随即在南京就任江苏讨袁军总司令，安徽、上海、广东、福建、湖南等地相继响应。但北洋军兵力占优、内部又缺乏协同，讨袁军节节失利，9月各地独立先后取消，[[sunyatsen|孙中山]]、黄兴等再度流亡日本。',
    'cnSecond', secondaryNote, { day: 12, location: '江西 · 湖口', actors: ['lilejun', 'huangxing', 'sunyatsen'], featured: true }),
  record('yuan-formal-president', 10, '政治', '袁世凯当选正式大总统并解散国民党', '以军警压迫国会，随后取缔反对党、瘫痪议会。',
    '10月6日，国会在数千名军警与“公民团”包围下投票，[[yuanshikai|袁世凯]]经三轮投票当选中华民国第一任正式大总统；11月4日他下令解散国民党、取消国民党籍议员资格，国会因不足法定人数无法开会而名存实亡。责任内阁与议会政党政治的试验被北洋集权取代，民初民主制度严重倒退。',
    'cnYuan', secondaryNote, { day: 6, location: '北京', actors: ['yuanshikai'] }),
  record('sino-russian-declaration', 11, '外交', '中俄就外蒙问题签署声明文件', '中国保留宗主权，外蒙获得“自治”。',
    '11月5日，中俄在北京签署《声明文件》，俄国承认外蒙古为中国领土之一部分、中国拥有宗主权，中国则承认外蒙“自治”、不得驻军设官移民，并容许俄国继续享有《俄蒙协约》商务特权。文件以含糊的自治安排暂时缓和危机，实际使外蒙处于俄国影响之下，呼伦贝尔与西藏问题也随之牵动边疆格局。',
    'cnMongolia', secondaryNote, { day: 5, location: '北京' }),
]
