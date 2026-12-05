import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('china')

export const cnSources1910 = {
  cnPetition: { name: '中文维基百科 · 国会请愿运动', url: 'https://zh.wikipedia.org/wiki/%E5%9B%BD%E4%BC%9A%E8%AF%B7%E6%84%BF%E8%BF%90%E5%8A%A8' },
  cnXiong: { name: '中文维基百科 · 熊成基', url: 'https://zh.wikipedia.org/wiki/%E7%86%8A%E6%88%90%E5%9F%BA' },
  cnNewArmy: { name: '中文维基百科 · 庚戌新军起义', url: 'https://zh.wikipedia.org/wiki/%E5%BA%9A%E6%88%8C%E6%96%B0%E5%86%9B%E8%B5%B7%E4%B9%89' },
  cnWang: { name: '中文维基百科 · 汪精卫', url: 'https://zh.wikipedia.org/wiki/%E6%B1%AA%E7%B2%BE%E5%8D%AB' },
  cnRice: { name: '中文维基百科 · 长沙抢米风潮', url: 'https://zh.wikipedia.org/wiki/%E9%95%BF%E6%B2%99%E6%8A%A2%E7%B1%B3%E9%A3%8E%E6%BD%AE' },
  cnExpo: { name: '中文维基百科 · 南洋劝业会', url: 'https://zh.wikipedia.org/wiki/%E5%8D%97%E6%B4%8B%E5%8A%9D%E4%B8%9A%E4%BC%9A' },
  cnZizheng: { name: '中文维基百科 · 资政院', url: 'https://zh.wikipedia.org/wiki/%E8%B5%84%E6%94%BF%E9%99%A2' },
  cnPlague: { name: '中文维基百科 · 1910—1911年东北鼠疫', url: 'https://zh.wikipedia.org/wiki/1910%E2%80%941911%E5%B9%B4%E4%B8%9C%E5%8C%97%E9%BC%A0%E7%96%AB' },
  cnWu: { name: '中文维基百科 · 伍连德', url: 'https://zh.wikipedia.org/wiki/%E4%BC%8D%E8%BF%9E%E5%BE%B7' },
  cnLaiyang: { name: '中文维基百科 · 莱阳抗捐运动', url: 'https://zh.wikipedia.org/wiki/%E8%8E%B1%E9%98%B3%E6%8A%97%E7%A8%8E%E6%96%97%E4%BA%89' },
}

export const cnEvents1910: HistoryEvent[] = [
  record('parliament-petition-1', 1, '政治', '第一次国会请愿代表赴都察院呈递请愿书', '立宪派要求一年内召开国会。',
    '由直隶谘议局议员[[sunhongyi|孙洪伊]]等领衔，各省谘议局代表组成的请愿代表团向都察院呈递请愿书，要求清政府速开国会、设立责任内阁。都察院随后代奏，清廷以“筹备既未完全”为由拒绝，但允许各省绅民继续陈情。',
    'cnPetition', secondaryNote, {
      day: 16, location: '北京 · 都察院', actors: ['sunhongyi', 'zaifeng'],
    }),
  record('xiong-arrest', 1, '政治', '革命党人熊成基在哈尔滨被捕', '谋刺载洵事泄，安庆起义领导者落入清廷之手。',
    '[[xiongchengji|熊成基]]1908年发动安庆马炮营起义失败后流亡日本，1910年初受命回国，在哈尔滨谋刺赴俄考察归来的海军大臣载洵，因叛徒出卖被捕。他在供词中陈述革命主张，后被押往长春。',
    'cnXiong', secondaryNote, { day: 30, location: '吉林 · 哈尔滨', actors: ['xiongchengji'] }),
  record('xiong-execution', 2, '政治', '熊成基就义于长春', '年仅二十三岁的革命党人从容赴死。',
    '[[xiongchengji|熊成基]]被押解至长春后，经吉林提法使审讯判以死刑，2月27日在长春巴尔虎门外就义。其遗言“今生已矣，愿继我而起者大有徒也”在革命党人中流传，成为清末革命叙事的重要符号。',
    'cnXiong', '就义日期中文维基百科与长春地方史资料均作2月27日；供词原文未校读，遗言转引据二手传记。', {
      day: 27, location: '吉林 · 长春', actors: ['xiongchengji'],
    }),
  record('guangzhou-new-army', 2, '军事', '庚戌广州新军起义，倪映典阵亡', '同盟会策动的新军起义当日失败。',
    '[[niyingdian|倪映典]]等同盟会员趁广州新军与警察冲突、军心浮动之机，于2月12日在城郊燕塘率新军约三千人起义，分路进攻广州城。清军早有防备，倪映典在谈判时被枪击牺牲，义军溃散，百余人被捕或战死。',
    'cnNewArmy', secondaryNote, { day: 12, location: '广东 · 广州燕塘', actors: ['niyingdian'] }),
  record('wang-bomb-plot', 4, '政治', '汪精卫等谋刺摄政王载沣事泄被捕', '什刹海旁的炸药案惊动清廷。',
    '[[wangjingwei1910|汪精卫]]、黄复生、喻培伦等革命党人在北京什刹海银锭桥附近埋设炸药，谋刺监国摄政王[[zaifeng|载沣]]。4月初事机泄露，军警循制造铁罐的线索追查，4月16日汪精卫、黄复生被捕。法部判处终身监禁，武昌起义后二人获释。',
    'cnWang', '埋设与发现日期在4月初，逮捕日期各资料多作4月16日；本条以逮捕日立条，正文保留两个环节，不把发现日写成逮捕日。', {
      day: 16, location: '北京 · 什刹海', actors: ['wangjingwei1910', 'zaifeng'],
    }),
  record('changsha-rice-riot', 4, '社会', '长沙抢米风潮爆发', '米价腾贵引燃民变，巡抚衙门被焚。',
    '洞庭湖沿岸连年灾荒，湖南米价飞涨，长沙城外饥民买米受挫。4月13日民众聚集巡警公所与巡抚衙门要求平粜，遭开枪镇压后事态扩大，教堂、洋行与巡抚衙门先后被焚。清廷调集湖北等地新军镇压，至18日逐渐平息，护理巡抚岑春蓂被革职。',
    'cnRice', secondaryNote, { day: 13, endDay: 18, location: '湖南 · 长沙', precision: 'range' }),
  record('nanyang-expo', 6, '经济', '南洋劝业会在南京开幕', '中国首次全国性博览会持续半年。',
    '由两江总督端方、张人骏先后主持，官商合办的南洋劝业会在南京鼓楼附近开幕，设农业、医药、武备、机械、美术等馆及各省陈列馆，展出来自全国及南洋华侨的展品约百万件，至11月闭幕，观众达数十万人次，是清末实业振兴的标志性活动。',
    'cnExpo', '开幕日6月5日据维基条目与南京地方志；展品种类与数量各资料口径不一，只作概括描述。', {
      day: 5, location: '江苏 · 南京',
    }),
  record('parliament-petition-2', 6, '政治', '第二次国会请愿代表团呈递请愿书', '十个团体联名，清廷再次拒绝速开国会。',
    '在[[sunhongyi|孙洪伊]]等联络下，各省谘议局、商会、学会、华侨代表组成十团体请愿代表团，6月16日向都察院第二次呈递请愿书。清廷坚持九年预备立宪期限，颁谕称“仍俟九年预备完全再行降旨”，请愿代表团随即酝酿第三次行动。',
    'cnPetition', secondaryNote, { day: 16, location: '北京', actors: ['sunhongyi'] }),
  record('laiyang-tax', 7, '社会', '山东莱阳抗捐斗争高涨', '曲诗文率众围城，反对苛捐杂税。',
    '莱阳知县朱槐之借新政名目加征捐税，又侵吞乡民寄存的“社仓”积谷。塾师曲诗文联合各乡联庄会，7月率数万乡民围城要求减免捐税、归还积谷。山东巡抚孙宝琦调新军镇压，乡民死伤惨重，曲诗文流亡，抗捐余波持续至次年。',
    'cnLaiyang', monthOnlyNote, { location: '山东 · 莱阳' }),
  record('zizheng-opening', 10, '政治', '资政院第一次常年会开幕', '中国第一个全国性代议机构开议。',
    '根据《资政院院章》，钦选与民选议员各半的资政院在北京召开第一次常年会，会期近三个月。会议讨论预算、公债、法律与地方请愿案，并在国会请愿推动下通过奏请速开国会的议案，与军机处之间多次发生权限争执。',
    'cnZizheng', secondaryNote, { day: 3, location: '北京 · 资政院' }),
  record('parliament-petition-3', 10, '政治', '第三次国会请愿，资政院奏请速开国会', '督抚联名与民间请愿形成合力。',
    '第三次请愿得到多数省份督抚与谘议局呼应，10月22日资政院通过速开国会的奏稿，随后与各省督抚联名电奏相互配合。请愿代表团还在北京组织群众集会，要求次年即开国会，立宪运动达到高潮。',
    'cnPetition', '资政院通过奏稿日期作10月22日；各地集会日期不一，本条只记议院节点，不并列地方日期。', {
      day: 22, location: '北京', actors: ['sunhongyi'],
    }),
  record('court-compromise', 11, '政治', '清廷改于宣统五年开设国会', '上谕缩短预备期限，同时斥退请愿代表。',
    '面对资政院与十八省督抚的压力，清廷11月4日颁谕，将预备立宪期限由九年缩为五年，定于宣统五年（1913年）开设国会，并先设责任内阁；同日谕令请愿代表“即日散归”，奉天、天津等地的第四次请愿随后被强制解散。',
    'cnZizheng', secondaryNote, { day: 4, location: '北京', actors: ['zaifeng'] }),
  record('manchuria-plague', 10, '社会', '东北鼠疫沿铁路线蔓延', '满洲里首发的肺鼠疫直逼哈尔滨。',
    '10月下旬，内蒙古满洲里附近猎獭工人中出现烈性传染病，随中东铁路向南传播，哈尔滨傅家甸（今道外）成为重灾区。疫情初期地方官府缺乏检疫能力，棺木与尸体沿户累积，俄、日租界各自设防，外交与防疫压力同时涌向清廷。',
    'cnPlague', '首发时间在10月下旬，具体日期各资料不一，按月级记录；传播路径据维基条目与防疫史综述。', {
      location: '东北 · 满洲里至哈尔滨',
    }),
  record('wu-harbin', 12, '社会', '伍连德抵达哈尔滨主持防疫', '剑桥医学博士临危受命。',
    '经外务部施肇基举荐，天津陆军军医学堂副监督[[wuliande|伍连德]]被任命为全权总医官，12月24日携学生抵达哈尔滨。他随后通过尸检确认病原为鼠疫杆菌、判定经飞沫传播，推动佩戴口罩、分区隔离、征用列车设隔离营与集中火化尸体等措施，疫情至1911年4月得到控制。',
    'cnWu', '抵达日期12月24日据伍连德回忆录与维基条目；具体防控成效的统计数字不在此条罗列。', {
      day: 24, location: '吉林 · 哈尔滨', actors: ['wuliande'],
    }),
  record('parliament-petition-4', 12, '政治', '天津学生发起第四次国会请愿', '年轻学生走上前台，遭清廷压制。',
    '不满于宣统五年的期限，奉天、天津等地学生与谘议局人士12月再组请愿，天津学界推代表进京，并在全国学界发起罢课声援。清廷下令严查，直隶总督陈夔龙派兵解散请愿机构、押解代表回籍，清末立宪运动的温和路线由此失去不少青年支持。',
    'cnPetition', monthOnlyNote, { location: '直隶 · 天津' }),
]
