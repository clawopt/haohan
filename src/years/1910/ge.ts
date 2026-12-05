import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('germany')

export const geSources1910 = {
  geSuffrage: { name: '英文维基百科 · Prussian three-class franchise and 1910 protests', url: 'https://en.wikipedia.org/wiki/Prussian_three-class_franchise' },
  geReichstag: { name: '德国联邦议院历史资料 · 德意志帝国议会', url: 'https://www.bundestag.de/en/history' },
  geZeppelin: { name: '齐柏林飞艇基金会 · 1910年纪事', url: 'https://www.zeppelin-museum.de/en' },
  geMahler: { name: '巴伐利亚广播电台古典音乐资料库 · 马勒第八交响曲首演', url: 'https://www.br-klassik.de/' },
  gePotsdam: { name: '英文维基百科 · Potsdam Agreement (1910)', url: 'https://en.wikipedia.org/wiki/Baghdad_Railway' },
  geCensus: { name: '德国联邦统计局 · 历史人口普查', url: 'https://www.destatis.de/EN/Home/_node.html' },
  geSPD: { name: '弗里德里希·艾伯特基金会 · 社民党编年史', url: 'https://www.fes.de/archiv' },
}

export const geEvents1910: HistoryEvent[] = [
  record('prussian-suffrage-protest', 2, '社会', '普鲁士选举权改革抗议席卷多城', '社民党动员数十万人上街。',
    '普鲁士三级选举制按纳税额分级分配选票，工人阶层代表性极低。2月间，社会民主党与工会在柏林、汉堡等地组织大规模街头集会，要求平等、秘密的普选，柏林的抗议活动被称为“红色周”。[[bethmann|贝特曼-霍尔维格]]政府只愿作有限让步，普鲁士议会的改革提案最终被保守党多数搁置。',
    'geSuffrage', monthOnlyNote, { location: '柏林、汉堡等城市' }),
  record('reichstag-budget', 3, '政治', '帝国议会围绕海军与财政预算交锋', '世界政策的账单进入立法攻防。',
    '帝国议会春季会期审议1910年度预算，海军扩张、陆军员额与阿尔萨斯—洛林铁路国有化开支构成主要增量。中央党、自由党与社民党围绕直接税改革争吵，[[bethmann|贝特曼-霍尔维格]]宰相靠跨党派松散多数维持施政，德皇[[wilhelmii|威廉二世]]多次在幕后干预军事预算节奏。',
    'geReichstag', monthOnlyNote, { location: '柏林', actors: ['bethmann', 'wilhelmii'] }),
  record('zeppelin-crash', 6, '科技', '齐柏林飞艇“德意志号”坠毁', '商业飞艇热遭遇第一次重大挫折。',
    '6月28日，载客飞艇LZ 7“德意志号”在条顿堡林山附近遭遇强雷暴，发动机失效后迫降受损，艇体最终报废，所幸乘客与艇员无一死亡。事故迫使齐柏林公司改进艇身强度与气象规避程序，也促使公众以更审慎的态度看待定期飞艇客运。',
    'geZeppelin', secondaryNote, { day: 28, location: '条顿堡林山' }),
  record('zeppelin-schwaben', 7, '科技', '飞艇“施瓦本号”投入观光客运', '飞艇航运在德国南部恢复运营。',
    'LZ 10“施瓦本号”7月完成首飞并很快投入法兰克福周边的观光航班，采用更可靠的发动机与加大的客舱，在随后一年多里安全运送上万名乘客。齐柏林借此把“德意志号”事故的信任危机转化为新的商业示范，航空工业与地方政府的补贴竞赛同步升温。',
    'geZeppelin', monthOnlyNote, { location: '法兰克福' }),
  record('mahler-premiere', 9, '文化', '马勒《第八交响曲》在慕尼黑首演', '千人编制的“千人交响曲”轰动一时。',
    '9月12日，[[mahler|古斯塔夫·马勒]]在慕尼黑新音乐展览厅亲自指挥《降E大调第八交响曲》世界首演，联合多个合唱团与管弦乐团，演出者逾千人，故得“千人交响曲”之名。首演获得罕见的舆论成功，也是马勒生前最后一次公开的胜利——他次年5月病逝于维也纳。',
    'geMahler', secondaryNote, { day: 12, location: '慕尼黑', actors: ['mahler'] }),
  record('spd-growth', 10, '社会', '社民党成为帝国议会最大党势头巩固', '工人政治与帝国体制的紧张加深。',
    '在2月选举权抗议的余波中，社民党10月借多地补选继续扩大议席，并在工会会员数、党报发行量上稳居欧洲工人政党之首。党内在改良派与激进派之间围绕“参与帝国预算投票”持续争论，官方意识形态仍坚持马克思主义纲领，实际运作则日益工会化、选举化。',
    'geSPD', monthOnlyNote, { location: '柏林' }),
  record('potsdam-meeting', 11, '外交', '德俄首脑在波茨坦会晤', '巴格达铁路与波斯问题的利益试探。',
    '[[wilhelmii|威廉二世]]与沙皇尼古拉二世11月4日至5日在波茨坦会晤，德方试图以承认俄国在波斯北部的势力范围，换取俄国不阻挠巴格达铁路计划及其在波斯湾的延伸。会晤产生的口头默契未形成稳固同盟，俄国外交主力仍维系与英法的协约，德国的“铁路外交”效果有限。',
    'gePotsdam', secondaryNote, { day: 4, endDay: 5, location: '波茨坦', precision: 'range', actors: ['wilhelmii'] }),
  record('reichsbank-credit', 11, '经济', '德意志银行体系扩张海外信贷', '金融与世界政策相互捆绑。',
    '德意志银行主导的财团11月继续为巴格达铁路项目安排债券与设备信贷，并与奥斯曼国债管理署协调担保安排。柏林的大银行把铁路、矿业与对奥斯曼贸易打包放贷，资本输出成为德国“世界政策”的支柱，也加深了英德在近东的战略猜忌。',
    'geReichstag', monthOnlyNote, { location: '柏林与伊斯坦布尔' }),
  record('empire-census', 12, '社会', '德意志帝国举行全国人口普查', '工业化与城市化程度有了新标尺。',
    '12月1日帝国统计办公室实施全国人口与职业普查，结果显示德国总人口继续快速增长，鲁尔、柏林与萨克森城市带的人口聚集程度显著提高，农业就业比重持续下降。普查数据被用于重新划分选区、规划学校与兵役，也为社会政策辩论提供了量化材料。',
    'geCensus', secondaryNote, { day: 1, location: '德意志帝国全境' }),
]
