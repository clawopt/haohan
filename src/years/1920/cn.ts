import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1920, 'china')

export const cnSources1920 = {
  cnLeague: { name: '中文维基百科 · 国际联盟', url: 'https://zh.wikipedia.org/wiki/%E5%9B%BD%E9%99%85%E8%81%94%E7%9B%9F' },
  cnZhiliAnhui: { name: '中文维基百科 · 直皖战争', url: 'https://zh.wikipedia.org/wiki/%E7%9B%B4%E7%9A%96%E6%88%98%E4%BA%89' },
  cnGroups: { name: '中文维基百科 · 共产主义小组', url: 'https://zh.wikipedia.org/wiki/%E5%85%B1%E4%BA%A7%E4%B8%BB%E4%B9%89%E5%B0%8F%E7%BB%84' },
  cnHufa2: { name: '中文维基百科 · 护法运动', url: 'https://zh.wikipedia.org/wiki/%E6%8A%A4%E6%B3%95%E8%BF%90%E5%8A%A8' },
  cnFamine: { name: '中文维基百科 · 1920年华北大旱灾', url: 'https://zh.wikipedia.org/wiki/1920%E5%B9%B4%E5%8D%8E%E5%8C%97%E5%A4%A7%E6%97%B1%E7%81%BE' },
}

export const cnEvents1920: HistoryEvent[] = [
  record('league-founding-member', 1, '外交', '国际联盟成立，中国位列创始会员国', '拒签对德和约后仍以国际组织席位重返世界舞台。',
    '1月10日，凡尔赛和约生效、国际联盟在日内瓦正式成立，中国虽未签署对德和约，却因签署对奥和约而成为国联创始会员国，并入选国联理事会非常任理事国。北京政府把国联视为公理外交的新平台，此后连年参与国联大会与裁军、卫生、劳工合作；然而国联在山东问题和后续日本侵华事件中的软弱，也让中国知识界对“集体安全”的幻想逐年降温。',
    'cnLeague', secondaryNote, { day: 10, location: '日内瓦 · 北京' }),
  record('zhili-anhui-war', 7, '战役', '直皖战争爆发，皖系五天土崩瓦解', '北洋强人政治的第一场大规模内战改写派系格局。',
    '7月14日，直系[[wupeifu|吴佩孚]]任讨逆军前敌总司令，联合奉系张作霖对把持北京政府的皖系[[duanqirui|段祺瑞]]开战，战场在涿州、高碑店和京津铁路沿线展开。吴佩孚亲率迂回奇兵奔袭皖军西路司令部、生擒师长曲同丰，奉军又在东线压境，皖军短短五天即全线崩溃。19日段祺瑞通电辞职，安福系解散，北京政府从此落入直奉两系共管之手，地方军阀割据的态势进一步固化。',
    'cnZhiliAnhui', secondaryNote, { day: 14, location: '河北涿州 · 高碑店 · 京津铁路', actors: ['wupeifu', 'duanqirui'], featured: true }),
  record('communist-groups-established', 8, '政治', '上海发起组带动各地共产主义小组建立', '建党从思想传播进入组织筹备阶段。',
    '8月，[[chenduxiu|陈独秀]]在上海法租界《新青年》编辑部成立中国第一个共产主义小组（上海发起组），并函约各地建党；10月[[lidazhao|李大钊]]在北京成立共产主义小组，随后武汉、长沙、济南、广州以及旅日、旅法华人小组相继建立。各组创办《共产党》月刊、组建社会主义青年团、深入工人夜校宣传，上海小组还承担了联络各地、筹备全国代表大会的中枢职能，中国共产党的组织网络在一年内基本成型。',
    'cnGroups', monthOnlyNote, { location: '上海 · 北京 · 武汉 · 长沙 · 广州', actors: ['chenduxiu', 'lidazhao'] }),
  record('guangdong-recovered-hufa-restored', 11, '政治', '粤军回粤，孙中山重建广州护法军政府', '陈炯明驱桂迎孙，第二次护法拉开序幕。',
    '10月[[chenjiongming|陈炯明]]率援闽粤军回师广东、驱逐桂系陆荣廷，29日攻克广州；11月28日[[sunyatsen|孙中山]]重返广州，随即重建护法军政府、召开非常国会，第二次护法运动启动。孙中山此番决心以广东为北伐基地武力统一中国，而陈炯明主张“联省自治”、暂缓北伐，革命阵营内部的路线裂痕从合作之初就已埋下，两年后演变为炮轰总统府的公开决裂。',
    'cnHufa2', secondaryNote, { day: 28, location: '广州', actors: ['sunyatsen', 'chenjiongming'] }),
  record('north-china-great-famine', 9, '社会', '华北五省大旱灾，灾民数以千万计', '兵燹与天灾叠加，华洋义赈会成为近代赈务标杆。',
    '1920年夏秋，直隶、山东、河南、山西、陕西华北五省遭遇数十年罕见大旱，河流断流、禾苗枯死，灾区三百余县、灾民约两千万，冻饿致死者以数十万计，正值直皖战后人祸连绵、赈款无着。北京政府无力独力应对，中外人士合组华洋义赈会，以工代赈、修路筑堤并发动海外募捐，成为近代中国最具影响力的联合赈务机构；灾荒也把乡村破产和军阀治理失败的现实暴露在全国舆论面前。',
    'cnFamine', monthOnlyNote, { location: '直隶 · 山东 · 河南 · 山西 · 陕西' }),
]
