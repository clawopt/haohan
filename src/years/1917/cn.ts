import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'china')

export const cnSources1917 = {
  cnNishihara: { name: '中文维基百科 · 西原借款', url: 'https://zh.wikipedia.org/wiki/%E8%A5%BF%E5%8E%9F%E5%80%9F%E6%AC%BE' },
  cnWar: { name: '中文维基百科 · 第一次世界大战中的中国', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E4%B8%8E%E7%AC%AC%E4%B8%80%E6%AC%A1%E4%B8%96%E7%95%8C%E5%A4%A7%E6%88%98' },
  cnRestoration: { name: '中文维基百科 · 张勋复辟', url: 'https://zh.wikipedia.org/wiki/%E5%BC%B5%E5%8B%8B%E5%BE%A9%E8%BE%9F' },
  cnHufa: { name: '中文维基百科 · 护法运动', url: 'https://zh.wikipedia.org/wiki/%E8%AD%B7%E6%B3%95%E8%BF%90%E5%8A%A8' },
}

export const cnEvents1917: HistoryEvent[] = [
  record('nishihara-loans-begin', 1, '经济', '西原借款启动，日资深度绑定北京政府', '寺内内阁以贷款替代领土强夺，攫取路矿与金融权益。',
    '1月起，寺内正毅内阁特使西原龟三与[[duanqirui|段祺瑞]]政府磋商，先后向交通银行等机构提供多笔借款，此后一年多内西原借款系列累计达1.45亿日元，名义用于铁路、电报、金矿与参战练兵，实际多被挪作皖系军费。日本以资本渗透取得吉会、满蒙铁路与山东权益的优先权，比“二十一条”更隐蔽地加深了中国财政对日依赖。',
    'cnNishihara', monthOnlyNote, { location: '北京 · 东京' }),
  record('submarine-protest', 2, '外交', '就无限制潜艇战向德国提出抗议', '府院之争在参战问题上全面公开化。',
    '2月9日，北京政府就德国恢复无限制潜艇战向德方提出抗议，[[duanqirui|段祺瑞]]主张借机对德绝交、宣战以提高国际地位并换取日本支持，总统[[liyuanhong|黎元洪]]与国会内国民党系议员则担心段祺瑞借参战扩张北洋武力、架空法统。美国2月邀请中立国一致对德断交的照会，使府院之间的参战政争迅速白热化。',
    'cnWar', secondaryNote, { day: 9, location: '北京', actors: ['duanqirui', 'liyuanhong'] }),
  record('break-with-germany', 3, '外交', '中国对德绝交', '在日本态度转变与内阁施压下迈出参战第一步。',
    '3月初段祺瑞因参战案受阻一度出走天津施压，回京后内阁通过对德绝交案，14日北京政府正式宣布与德国断绝外交关系，收回天津、汉口德租界并停付德国部分庚子赔款。绝交之后，段祺瑞继续推动宣战，而国会与总统府的抵抗并未停止，府院之争继续向解散国会、张勋入京的方向演化。',
    'cnWar', secondaryNote, { day: 14, location: '北京', actors: ['duanqirui'] }),
  record('zhangxun-restoration', 7, '政治', '张勋复辟，十二日而亡', '辫帅借调停府院之争拥戴溥仪复位，共和再经考验。',
    '7月1日，[[zhangxun|张勋]]率辫子军入京后突然拥戴12岁的废帝溥仪复辟，改元宣统九年，自封议政大臣，解散民国国会并恢复清朝官制。[[duanqirui|段祺瑞]]在天津马厂誓师组织讨逆军，12日攻入北京，张勋逃入荷兰使馆，溥仪再次退位。复辟闹剧仅十二天即败，却使民国法统与旧国会进一步瓦解，段祺瑞以“再造共和”功臣重掌内阁。',
    'cnRestoration', secondaryNote, { day: 1, location: '北京', actors: ['zhangxun', 'duanqirui'], featured: true }),
  record('declare-war-germany', 8, '外交', '北京政府对德奥宣战', '十四万华工赴欧，中国跻身战胜国之列。',
    '8月14日，段祺瑞政府正式对德国、奥匈帝国宣战，宣布废除德奥在华领事裁判权、收回租界并停付两国庚子赔款，同时以“以工代兵”方式向欧洲战场输送约14万华工从事运输、筑路与战地勤务。参战改善了中国的外交地位，为日后以战胜国身份出席巴黎和会、提出收回山东权益埋下伏笔，但内战与军阀割据并未因参战而缓和。',
    'cnWar', secondaryNote, { day: 14, location: '北京', actors: ['duanqirui'] }),
  record('hufa-military-government', 9, '政治', '护法军政府在广州成立', '孙中山以维护临时约法为旗号另立南方政权。',
    '张勋复辟后段祺瑞拒绝恢复被解散的国会和《临时约法》，9月1日南下的[[sunyatsen|孙中山]]在广州联合西南军阀召开非常国会、当选中华民国军政府海陆军大元帅，形成与北京北洋政府对峙的南方护法政权。护法运动以“护法”合法性对抗北洋“毁法”，但军政府实权掌握在桂系、滇系军阀手中，孙中山很快陷入有政府无军队的困境。',
    'cnHufa', secondaryNote, { day: 1, location: '广州', actors: ['sunyatsen'] }),
  record('hufa-war-begins', 10, '战役', '护法战争爆发，南北开战', '湖南成为南北两军拉锯的主战场。',
    '10月，北洋政府派兵南下进攻湖南，护法军政府组织湘、桂、粤联军迎战，护法战争（南北战争）正式爆发。战场主要在湖南、四川一线展开，南北双方时战时停，北洋军内部直皖矛盾也随战事暴露，直系曹锟、吴佩孚部在攻占衡阳后顿兵主和，段祺瑞的武力统一政策受挫，军阀混战与南北分裂的格局就此固化。',
    'cnHufa', monthOnlyNote, { location: '湖南 · 四川' }),
]
