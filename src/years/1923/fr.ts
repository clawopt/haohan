import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1923, 'france')

export const frSources1923 = {
  frRuhr: { name: '英文维基百科 · Occupation of the Ruhr', url: 'https://en.wikipedia.org/wiki/Occupation_of_the_Ruhr' },
  frLausanne: { name: '英文维基百科 · Treaty of Lausanne', url: 'https://en.wikipedia.org/wiki/Treaty_of_Lausanne' },
  frEiffel: { name: '英文维基百科 · Gustave Eiffel', url: 'https://en.wikipedia.org/wiki/Gustave_Eiffel' },
}

export const frEvents1923: HistoryEvent[] = [
  record('poincare-orders-ruhr-occupation', 1, '外交', '普恩加莱下令出兵鲁尔，强制赔款政策达顶点', '“生产性抵押”从口号变成十万军队的实际占领。',
    '1月11日，[[poincare|普恩加莱]]政府同比利时联合出兵鲁尔，把1922年以来反复宣示的“生产性抵押”政策付诸实施：法比军队接管鲁尔的矿山、铁路和海关，直接征收煤炭和钢铁抵充赔款，并扶植莱茵分离势力。普恩加莱的逻辑是德国蓄意违约、法国只能自救，英国则公开反对、视之为破坏欧洲和解的单边冒险。占领初期法国国内民族主义舆论一片叫好，但德国消极抵抗引发的鲁尔停产、马克崩溃和国际孤立，使法国既没拿到预期赔款、又背上巨额占领军费，法郎信用与英法关系同时受损。这场豪赌的失败为1924年左翼胜选、赫里欧转向和解外交埋下伏笔，普恩加莱的强硬路线走到尽头。',
    'frRuhr', secondaryNote, { day: 11, location: '巴黎 · 鲁尔区', actors: ['poincare'] }),
  record('lausanne-treaty-ottoman-settlement', 7, '外交', '《洛桑条约》签署，正式终结东方问题', '协约国放弃《色佛尔条约》，新生土耳其以平等身份重回国际体系。',
    '7月24日，英法意日等协约国与凯末尔领导的土耳其在瑞士洛桑签署正式和约，取代1920年强加于奥斯曼帝国、从未生效的《色佛尔条约》。条约承认土耳其共和国的独立、主权和现有边界，取消列强在土的领事裁判权和财政管制，双方相互放弃战争索赔，并约定希腊与土耳其之间的人口交换。法国作为主要签约国保住了叙利亚托管地和部分债务安排，却不得不接受其战前巨额奥斯曼债权的大幅折损。洛桑是一战后唯一由战败方以平等地位谈判达成的和约，它为绵延一个多世纪的“东方问题”画上句号，也开创了以强制性人口交换处理民族争端的恶劣先例。',
    'frLausanne', secondaryNote, { day: 24, location: '瑞士 · 洛桑' }),
  record('gustave-eiffel-dies', 12, '文化', '古斯塔夫·埃菲尔逝世，工程巨人的时代落幕', '铁塔的建造者在争议与荣耀中走完九十年人生。',
    '12月27日，法国工程师、建筑师和企业家古斯塔夫·埃菲尔在巴黎家中去世，享年91岁。他因1889年世界博览会铁塔闻名于世，这座最初被文化界痛斥为“金属怪物”、预定20年后拆除的建筑，靠无线电通讯价值得以保留并成为巴黎地标；他还主持了自由女神像的内部铁架设计、推动了航空风洞实验，巴拿马运河公司丑闻曾令其名誉扫地、晚年淡出商界。埃菲尔的一生横跨铁路桥梁、金属结构与航空实验三个工程时代，他的逝世象征着19世纪工程师英雄主义的谢幕，而铁塔本身将在1925年起的现代主义浪潮中被重新奉为工业美学图腾。',
    'frEiffel', secondaryNote, { day: 27, location: '巴黎' }),
]
