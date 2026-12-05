import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1921, 'china')

export const cnSources1921 = {
  cnCPC1: { name: '中文维基百科 · 中国共产党第一次全国代表大会', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%85%A8%E5%9B%BD%E4%BB%A3%E8%A1%A8%E5%A4%A7%E4%BC%9A' },
  cnGuangzhou: { name: '中文维基百科 · 广州中华民国政府', url: 'https://zh.wikipedia.org/wiki/%E5%B9%BF%E5%B7%9E%E4%B8%AD%E5%8D%8E%E6%B0%91%E5%9B%BD%E6%94%BF%E5%BA%9C' },
  cnWashington: { name: '中文维基百科 · 华盛顿会议', url: 'https://zh.wikipedia.org/wiki/%E5%8D%8E%E7%9B%9B%E9%A1%BF%E4%BC%9A%E8%AE%AE' },
  cnYueGui: { name: '中文维基百科 · 粤桂战争', url: 'https://zh.wikipedia.org/wiki/%E7%B2%A4%E6%A1%82%E6%88%98%E4%BA%89' },
  cnLiterature: { name: '中文维基百科 · 文学研究会', url: 'https://zh.wikipedia.org/wiki/%E6%96%87%E5%AD%A6%E7%A0%94%E7%A9%B6%E4%BC%9A' },
}

export const cnEvents1921: HistoryEvent[] = [
  record('cpc-first-congress', 7, '政治', '中共一大召开，中国共产党正式成立', '石库门与南湖红船上，中国革命有了统一的无产阶级政党。',
    '7月23日，中国共产党第一次全国代表大会在上海法租界望志路石库门召开，[[maring|马林]]等共产国际代表列席，13名代表代表全国五十余名党员，[[mao|毛泽东]]作为长沙代表出席；会议因密探干扰转移到浙江嘉兴南湖游船上闭幕。大会通过党纲，确定名称为中国共产党、以无产阶级革命和无产阶级专政为目标，选举陈独秀为中央局书记。中国共产党的诞生把此前分散的共产主义小组整合为统一组织，中国革命从此有了全新的领导核心。',
    'cnCPC1', secondaryNote, { day: 23, location: '上海 · 嘉兴南湖', actors: ['mao', 'maring'], featured: true }),
  record('sun-extraordinary-president', 5, '政治', '孙中山就任广州非常大总统', '以正式政府对抗北洋法统，第二次护法进入高潮。',
    '4月7日广州非常国会通过《中华民国政府组织大纲》，选举[[sunyatsen|孙中山]]为非常大总统，5月5日正式就职并任命陈炯明为陆军部长兼内政部长，广州中华民国政府成立，与北京政府公开对峙。孙中山随即主张以两广为基地整军北伐、用武力结束军阀割据，但陈炯明坚持联省自治、反对北伐，政府内部的路线矛盾随桂系平定后迅速表面化，为次年六一六兵变埋下祸根。',
    'cnGuangzhou', secondaryNote, { day: 5, location: '广州', actors: ['sunyatsen'] }),
  record('yue-army-pacifies-guangxi', 6, '军事', '粤军入桂平定旧桂系，陆荣廷下野', '北伐基地暂时稳固，粤系地盘扩张埋下新矛盾。',
    '6月，[[chenjiongming|陈炯明]]率粤军分三路攻入广西，响应孙中山“援桂”号令，旧桂系陆荣廷所部迅速瓦解，南宁、桂林相继易手，7月陆荣廷通电下野、避居上海。第一次粤桂战争以广州政府全胜告终，两广暂时统一于护法政府旗帜下，北伐的后方基地看似稳固；但桂系残余散而为匪、粤军将领争夺地盘，陈炯明与孙中山的分歧也在胜利后加速激化。',
    'cnYueGui', monthOnlyNote, { location: '广西南宁 · 桂林' }),
  record('washington-conference-china', 11, '外交', '华盛顿会议开幕，中国力争收回山东', '九国公约框架下弱国的门户开放与有限维权。',
    '11月12日，美国发起的华盛顿限制军备会议开幕，北京政府派出施肇基、顾维钧、王宠惠等组成的代表团，提出尊重中国领土主权完整、废止二十一条、收回山东权益和关税自主等“十项原则”。会议最终通过《九国公约》确认门户开放原则，并促成中日会外谈判解决山东悬案（次年2月签约归还）。中国的部分诉求得以兑现，但关税自主、租借地收回等核心要求仍被列强搁置，“公理”再次让位于大国均势。',
    'cnWashington', secondaryNote, { day: 12, location: '华盛顿' }),
  record('new-literature-societies', 1, '文化', '文学研究会成立，新文学社团竞相涌现', '新文化运动从思想批判转向创作实绩与流派建构。',
    '1月4日，郑振铎、沈雁冰（茅盾）、叶绍钧等在北京成立文学研究会，接办《小说月报》、提倡“为人生而艺术”的现实主义；7月郭沫若、郁达夫、成仿吾等留日学生在上海成立创造社，崇尚浪漫主义与自我表现。两大社团与随后的新月社、语丝社等共同构成五四后新文学的第一波团体高峰，现代小说、新诗和话剧从此有了稳定的发表阵地和流派争鸣，白话文学真正成为文坛主流。',
    'cnLiterature', secondaryNote, { day: 4, location: '北京 · 上海' }),
]
