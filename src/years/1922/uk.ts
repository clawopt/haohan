import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1922, 'britain')

export const ukSources1922 = {
  ukGandhi: { name: '英文维基百科 · Non-cooperation movement (1920–1922)', url: 'https://en.wikipedia.org/wiki/Non-cooperation_movement_(1920%E2%80%931922)' },
  ukIrishCivil: { name: '英文维基百科 · Irish Civil War', url: 'https://en.wikipedia.org/wiki/Irish_Civil_War' },
  ukCarlton: { name: '英文维基百科 · Carlton Club meeting', url: 'https://en.wikipedia.org/wiki/Carlton_Club_meeting' },
}

export const ukEvents1922: HistoryEvent[] = [
  record('chauri-chaura-gandhi-arrested', 3, '社会', '乔里乔拉事件后甘地入狱，不合作运动中止', '殖民地司法以煽动罪审判最温和的民族主义领袖。',
    '2月4日印度北方乔里乔拉镇民众与警察冲突，愤怒的示威者烧毁警察局、22名警察葬身火海，[[gandhi|甘地]]认为群众暴力违背非暴力原则，2月12日宣布中止全国不合作运动，令基层民族主义者深感意外。英国殖民当局随即在3月10日以煽动罪逮捕甘地、判处六年监禁（1924年因病提前获释）。运动虽戛然而止，却已把国大党从精英社团改造为扎根农民的群众组织，印度民族主义的动员深度再难逆转。',
    'ukGandhi', secondaryNote, { day: 10, location: '英属印度 · 乔里乔拉 · 艾哈迈达巴德', actors: ['gandhi'] }),
  record('irish-civil-war-erupts', 6, '军事', '爱尔兰内战爆发，条约派与共和派兵戎相见', '对英妥协的代价是昔日独立战友自相残杀。',
    '6月28日，爱尔兰自由邦临时政府以英军提供的火炮轰击反对英爱条约的共和派占据的都柏林四法院，爱尔兰内战正式爆发。共和派以德·瓦勒拉为政治领袖、坚持共和国底线，条约派则以柯林斯等人为首、主张先接受自治领再谋独立。战争持续到1923年5月，共和派弹尽粮绝下令停火，估计数千人战死、更多人被拘押处决，独立运动的一代精英在内讧中消耗殆尽，南北爱尔兰的边界与政党格局也在此期间固化。',
    'ukIrishCivil', secondaryNote, { day: 28, location: '爱尔兰都柏林 · 四法院' }),
  record('lloyd-george-falls-bonar-law', 10, '政治', '卡尔顿俱乐部决裂，劳合·乔治政府倒台', '保守党单飞终结了战时联合内阁，自由党从此边缘化。',
    '10月19日保守党议员在卡尔顿俱乐部会议上以压倒多数投票决定退出以[[lloydgeorge|劳合·乔治]]为首的联合内阁，首相当晚被迫辞职，这是英国议会史上罕见的后座议员推翻本党首相的事件。保守党人博纳·劳随即组阁并在11月大选中获胜，成为首位出身加拿大的英国首相。联合内阁的瓦解标志着自由党分裂后的不可逆衰落，工党正式成为保守党之外的两大党之一，英国政党政治进入保守党—工党轮流坐庄的新格局。',
    'ukCarlton', secondaryNote, { day: 19, location: '伦敦 · 卡尔顿俱乐部', actors: ['lloydgeorge'] }),
]
