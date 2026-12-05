import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1922, 'japan')

export const jpSources1922 = {
  jpNaval: { name: '日文维基百科 · ワシントン海軍軍縮条約', url: 'https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E6%B5%B7%E8%BB%8D%E8%BB%8D%E7%B8%AE%E6%9D%A1%E7%B4%84' },
  jpKato: { name: '日文维基百科 · 加藤友三郎', url: 'https://ja.wikipedia.org/wiki/%E5%8A%A0%E8%97%A4%E5%8F%8B%E4%B8%89%E9%83%8E' },
  jpJCP: { name: '日文维基百科 · 日本共産党', url: 'https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E5%85%B1%E7%94%A3%E5%85%9A' },
}

export const jpEvents1922: HistoryEvent[] = [
  record('washington-treaties-signed-shandong-return', 2, '外交', '华盛顿条约签署，中日签约归还山东', '海军比例落锤、山东权益归还，协调外交达到顶峰。',
    '2月4日，中日在华盛顿签署《解决山东悬案条约》，日本把胶州湾德国旧租借地和胶济铁路交还中国、从山东撤军，五四拒签留下的悬案在华盛顿体系内了结；6日，美、英、日、法、意签署《限制海军军备条约》，确定主力舰5:5:3:1.75:1.75比例并冻结部分要塞建设。日本以条约方式接受了对华“门户开放”和海军次强地位，协调外交达到顶峰，但海军舰队派和右翼民族主义者把妥协视为屈辱，条约体系从生效之日起就承受着国内的持续攻击。',
    'jpNaval', secondaryNote, { day: 6, location: '华盛顿 · 东京' }),
  record('kato-tomosaburo-cabinet', 6, '政治', '加藤友三郎组阁，海军大将主持裁军行政', '条约派军人首相把华盛顿承诺转化为国内整顿。',
    '6月12日，海军大将[[katotomosaburo|加藤友三郎]]受命组阁，这位华盛顿会议首席代表上台后忠实履行海军条约，中止部分造舰计划、裁减海军兵员，并推动从西伯利亚分批撤兵和行政财政整顿。内阁以军方重臣身份压制了舰队派的反对声浪，使裁军暂时成为国家政策；但加藤1923年病逝后，协调派失去稳重的军方支柱，政党内阁与军部的张力在关东大地震和护宪三派运动中重新激化。',
    'jpKato', secondaryNote, { day: 12, location: '东京', actors: ['katotomosaburo'] }),
  record('jcp-founded-underground', 7, '政治', '日本共产党在非法状态下秘密成立', '治安警察法网中的红色政党从诞生即转入地下。',
    '7月15日，堺利彦、山川均、德田球一等社会主义者在东京涩谷召开日本共产党第一次代表大会，在共产国际指导下秘密建党，因《治安警察法》禁止秘密结社，党从成立之日起就处于非法状态，以工厂支部和理论刊物为主要活动方式。建党标志着日本工人运动从工团主义、无政府主义转向布尔什维克式组织路线，也使政府把“赤色”威胁与殖民地独立运动并列为镇压对象，1923年关东大地震后的龟户事件和大杉荣虐杀已在此时埋下伏笔。',
    'jpJCP', monthOnlyNote, { location: '东京 · 涩谷' }),
]
