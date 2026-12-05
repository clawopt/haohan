import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'china')

export const cnSources1919 = {
  cnParis: { name: '中文维基百科 · 巴黎和会', url: 'https://zh.wikipedia.org/wiki/%E5%B7%B4%E9%BB%8E%E5%92%8C%E4%BC%9A' },
  cnPeace: { name: '中文维基百科 · 南北和平会议', url: 'https://zh.wikipedia.org/wiki/%E5%8D%97%E5%8C%97%E5%92%8C%E5%B9%B3%E4%BC%9A%E8%AE%AE' },
  cnMay4: { name: '中文维基百科 · 五四运动', url: 'https://zh.wikipedia.org/wiki/%E4%BA%94%E5%9B%9B%E8%BF%90%E5%8A%A8' },
  cnMarx: { name: '中文维基百科 · 马克思主义在中国的传播', url: 'https://zh.wikipedia.org/wiki/%E9%A9%AC%E5%85%8B%E6%80%9D%E4%B8%BB%E4%B9%89%E5%9C%A8%E4%B8%AD%E5%9B%BD%E7%9A%84%E4%BC%A0%E6%92%AD' },
  cnKMT: { name: '中文维基百科 · 中国国民党', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A' },
}

export const cnEvents1919: HistoryEvent[] = [
  record('paris-peace-conference-hopes', 1, '外交', '巴黎和会开幕，中国提出收回山东诉求', '战胜国代表团携公理战胜强权的期待赴会。',
    '1月18日巴黎和会在凡尔赛宫开幕，北京政府派出以外交总长陆徵祥为团长、顾维钧等为骨干的代表团，提出收回德国在山东的特权、取消列强在华势力范围和不平等条约、废除“二十一条”等正当要求。顾维钧在十人会上以“山东为中国文化圣地、耶路撒冷式的象征”雄辩陈述，一度赢得舆论同情，但和会实际由英法美日四强把持，中国作为弱国的席位与话语权处处受限。',
    'cnParis', secondaryNote, { day: 18, location: '巴黎 · 凡尔赛', featured: true }),
  record('shanghai-north-south-conference', 2, '政治', '上海南北和平会议召开', '列强斡旋下的议和最终不欢而散。',
    '2月20日，在英美等国斡旋和国内停战呼声下，北京安福政府与广州护法军政府的代表在上海召开南北和平会议，讨论停战、裁军、借款和恢复国会等问题。但皖系坚持武力统一、南方内部派系林立，加上陕西停战和参战军存废等争执无法调和，会议5月破裂、无果而终。议和失败证明北洋法统之争已无政治解决空间，军阀混战与革命新路的探索同时加速。',
    'cnPeace', secondaryNote, { day: 20, location: '上海' }),
  record('may-fourth-movement', 5, '社会', '五四运动爆发，学生火烧赵家楼', '山东转让的消息点燃全国性爱国浪潮。',
    '5月4日，巴黎和会决定把德国在山东的权益转让给日本的消息传回北京，北京十三所大专学校三千余名学生在天安门前集会游行，高呼“外争主权、内除国贼”“还我青岛”，痛打驻日公使章宗祥并火烧交通总长曹汝霖的赵家楼住宅，军警逮捕学生三十余人。运动迅速席卷全国，学生罢课、商人罢市、工人罢工相互呼应，标志着中国工人阶级登上政治舞台，也成为新民主主义革命的开端。',
    'cnMay4', secondaryNote, { day: 4, location: '北京 · 天安门', actors: ['chenduxiu', 'lidazhao'], featured: true }),
  record('refuse-versailles-signature', 6, '外交', '中国代表团拒签凡尔赛和约', '民众压力下开创战胜国不签和约的先例。',
    '6月28日凡尔赛和约签字日，在国内五四运动和旅法华人请愿的强大压力下，中国代表团拒绝出席签字仪式、拒绝对德和约签字，这是近代中国第一次对列强说“不”的外交行动。拒签使山东问题成为悬案，直到1922年华盛顿会议才以中日双边条约方式让日本归还山东权益；运动也迫使北京政府罢免曹汝霖、章宗祥、陆宗舆，驻巴黎公使的民意外交成为弱国外交的新范式。',
    'cnParis', secondaryNote, { day: 28, location: '巴黎 · 凡尔赛' }),
  record('marxism-debate-spread', 7, '文化', '马克思主义广泛传播与“问题与主义”论战', '新文化运动营垒分化，救国道路之争走向深入。',
    '7月，胡适发表《多研究些问题，少谈些主义》，主张点滴改良、反对根本改造，[[lidazhao|李大钊]]随即发表《再论问题与主义》回应，强调以社会主义原则整体解决中国问题，论争推动新文化运动营垒分化。同期李大钊在《新青年》主编“马克思主义研究专号”、发表《我的马克思主义观》，[[chenduxiu|陈独秀]]出狱后也转向马克思主义，唯物史观、阶级斗争和苏俄革命经验在进步青年中迅速传播，为中国共产党的建立作了思想准备。',
    'cnMarx', monthOnlyNote, { location: '北京 · 上海', actors: ['lidazhao', 'chenduxiu'] }),
  record('kmt-reorganized', 10, '政治', '中华革命党改组为中国国民党', '孙中山以新党名整合革命力量，继续护法事业。',
    '10月10日，[[sunyatsen|孙中山]]在上海把1914年成立的中华革命党正式改组为中国国民党，公布规约，以“巩固共和、实行三民主义”为宗旨，放弃此前按指模、立誓约等秘密会党式组织方式，试图广泛吸收党员、重建革命中坚。此时国民党仍以护法和议会道路为主要斗争形式，但其组织更新与五四运动后新兴社会力量的结合，将在1924年改组为联俄联共的革命政党时结出果实。',
    'cnKMT', secondaryNote, { day: 10, location: '上海', actors: ['sunyatsen'] }),
]
