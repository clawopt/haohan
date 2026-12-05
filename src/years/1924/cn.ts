import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1924, 'china')

export const cnSources1924 = {
  cnKMT1: { name: '中文维基百科 · 中國國民黨第一次全國代表大會', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E5%9C%8B%E6%B0%91%E9%BB%A8%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%85%A8%E5%9C%8B%E4%BB%A3%E8%A1%A8%E5%A4%A7%E6%9C%83' },
  cnWhampoa: { name: '中文维基百科 · 黃埔軍校', url: 'https://zh.wikipedia.org/wiki/%E9%BB%83%E5%9F%94%E8%BB%8D%E6%A0%A1' },
  cnZhili2: { name: '中文维基百科 · 第二次直奉戰爭', url: 'https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%BA%8C%E6%AC%A1%E7%9B%B4%E5%A5%89%E6%88%B0%E7%88%AD' },
  cnCoup: { name: '中文维基百科 · 北京政變', url: 'https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E6%94%BF%E8%AE%8A' },
  cnDuan: { name: '中文维基百科 · 段祺瑞', url: 'https://zh.wikipedia.org/wiki/%E6%AE%B5%E7%A5%BA%E7%91%9E' },
}

export const cnEvents1924: HistoryEvent[] = [
  record('kmt-first-congress-united-front', 1, '政治', '国民党一大召开，第一次国共合作正式形成', '联俄联共扶助农工写入党纲，革命政党获得全新组织形态。',
    '1月20日至30日，中国国民党第一次全国代表大会在广州高等师范学校礼堂召开，165名代表中有[[sunyatsen|孙中山]]指定的共产党员[[zhouenlai|周恩来]]、李大钊、毛泽东等20余人。大会通过《中国国民党第一次全国代表大会宣言》，重新解释三民主义、确立“联俄、联共、扶助农工”三大政策，同意共产党员以个人身份加入国民党，选出的中央执行委员会中共产党人占据多个要职。国民党由此从松散的革命精英联盟改组为有工农基层、有苏俄顾问和政治工作制度的列宁式革命政党，广州成为国民革命的大本营，反帝反军阀的大革命序幕正式拉开。',
    'cnKMT1', secondaryNote, { day: 20, location: '广州', actors: ['sunyatsen', 'zhouenlai'], featured: true }),
  record('whampoa-academy-founded', 6, '军事', '黄埔军校开学，党军体制奠基', '孙中山要以这所学校的学生做革命军的骨干，彻底告别依靠军阀的老路。',
    '在苏俄顾问和中共帮助下，中国国民党陆军军官学校在广州黄埔长洲岛创立，6月16日举行开学典礼，[[sunyatsen|孙中山]]任总理、[[chiang|蒋介石]]任校长、廖仲恺任党代表，[[zhouenlai|周恩来]]出任政治部主任并建立起中国军队最早的政治工作制度。军校采用军事与政治并重、理论与实践结合的方针，苏俄提供经费和枪械，教官中有加伦将军等顾问，前六期学员近万人，共产党员和共青团员是骨干力量。黄埔师生随即投入平定商团叛乱、两次东征和北伐，成为国民革命军的军官摇篮，也为国共两党培养了一代决定中国命运的军事将领。',
    'cnWhampoa', secondaryNote, { day: 16, location: '广州 · 黄埔长洲岛', actors: ['chiang', 'zhouenlai'], featured: true }),
  record('second-zhili-fengtian-war', 9, '战役', '第二次直奉战争爆发，四十万大军山海关鏖战', '张作霖整军经武两年后卷土重来，直系的霸主地位面临总决战。',
    '9月15日，[[zhangzuolin|张作霖]]亲率奉军约25万分六路向山海关、热河推进，[[wupeifu|吴佩孚]]指挥直系约20万军队迎战，双方在长城沿线展开火炮和机枪主导的惨烈攻防，九门口、石门寨阵地反复易手。正当直军主力被牵制在前线之际，直系第三军总司令[[fengyuxiang|冯玉祥]]与奉方秘密达成倒戈协议，战局骤然逆转。这场战争是北洋史上规模最大的内战之一，军费和征发给直奉两省百姓造成深重灾难，而冯玉祥的回师北京不仅断送了吴佩孚的胜局，也把曹锟政府和整个北洋法统推入末路。',
    'cnZhili2', secondaryNote, { day: 15, location: '山海关 · 热河 · 九门口', actors: ['zhangzuolin', 'wupeifu'] }),
  record('beijing-coup-puyi-expelled', 10, '政治', '冯玉祥北京政变，曹锟被囚、溥仪被逐出宫', '回师的一旅之兵掀翻了贿选政府，也终结了紫禁城里的小朝廷。',
    '10月23日，[[fengyuxiang|冯玉祥]]在第二次直奉战争前线突然率部回师北京，一夜之间控制京城、切断交通，24日囚禁总统[[caokun|曹锟]]、迫其下令停战并免去吴佩孚本兼各职，直系主力因此土崩瓦解、吴佩孚浮海南逃。11月5日冯玉祥派鹿钟麟带兵入紫禁城，宣布修改清室优待条件，限末代皇帝溥仪三小时内迁出皇宫，存在13年的“紫禁城内小朝廷”被彻底清除，大量宫廷文物随后得以系统清点保护。政变后冯玉祥改所部为中华民国国民军、电邀[[sunyatsen|孙中山]]北上共商国是，同时为平衡局势又请[[duanqirui|段祺瑞]]出山，北京政局进入新一轮三角博弈。',
    'cnCoup', secondaryNote, { day: 23, location: '北京 · 紫禁城', actors: ['fengyuxiang', 'caokun'] }),
  record('duan-provisional-government-sun-northward', 11, '政治', '段祺瑞就任临时执政，孙中山应邀北上', '南北和谈的最后希望与国民会议的口号一同北上。',
    '11月24日，[[duanqirui|段祺瑞]]在张作霖、冯玉祥妥协下就任中华民国临时执政，集总统与总理职权于一身，却已无当年北洋系领袖的实际军力；新政府宣布筹备“善后会议”和国民会议，试图以法统重组收束时局。[[sunyatsen|孙中山]]接受冯玉祥电邀，11月10日发表《北上宣言》，提出废除不平等条约、召开国民会议的主张，随后经日本、天津于12月底扶病抵达北京，受到十万民众欢迎。但段祺瑞善后会议排斥工农代表、与孙中山的国民会议路线针锋相对，南北和解希望渺茫，而孙中山本人已病入膏肓，次年3月即在北京逝世。',
    'cnDuan', monthOnlyNote, { location: '北京 · 天津 · 上海', actors: ['duanqirui', 'sunyatsen'] }),
]
