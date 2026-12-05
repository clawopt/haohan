import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'france')

export const frSources1911 = {
  frChampagne: { name: '法国国家图书馆 · 1911年香槟区暴动', url: 'https://www.bnf.fr/' },
  frFez: { name: '法国外交档案 · 占领非斯与摩洛哥保护国', url: 'https://www.diplomatie.gouv.fr/' },
  frCaillaux: { name: '英文维基百科 · Joseph Caillaux', url: 'https://en.wikipedia.org/wiki/Joseph_Caillaux' },
  frJoffre: { name: '法国国防部历史处 · 霞飞与最高军事委员会', url: 'https://www.servicehistorique.sga.defense.gouv.fr/' },
}

export const frEvents1911: HistoryEvent[] = [
  record('champagne-riots', 1, '社会', '香槟区葡萄农暴动', '中间商压价与假酒泛滥点燃乡村怒火。',
    '1月至4月，马恩省与奥布省的葡萄农因连年虫灾、价格暴跌和大酒商以外地葡萄冒充香槟而暴动，数千人捣毁酒商仓库、拦截运酒车，奥布河畔巴尔一度实行戒严。政府随后划定香槟法定产区、加强原产地监管，这场危机也成为法国葡萄酒原产地命名控制（AOC）制度的重要推手。',
    'frChampagne', monthOnlyNote, { location: '法国香槟区' }),
  record('fez-occupation', 5, '军事', '法军进占摩洛哥非斯', '保护侨民为名，扩张保护国之实。',
    '借摩洛哥内乱与苏丹求援，法国5月以保护欧洲侨民为由向非斯派出远征军并占领该城，随后控制摩洛哥主要城市。军事行动突破了1906年阿尔赫西拉斯会议对法国行动的限制，直接给德国制造阿加迪尔危机提供借口，第二次摩洛哥危机由此爆发。',
    'frFez', secondaryNote, { location: '摩洛哥 · 非斯' }),
  record('caillaux-cabinet', 6, '政治', '卡约受命组阁', '财政专家主导对德妥协谈判。',
    '6月27日，激进党领袖[[caillaux|约瑟夫·卡约]]出任总理兼内政部长。他主张通过殖民地交易缓和对德关系，在阿加迪尔危机中亲自与柏林谈判，最终以割让法属刚果部分领土换取德国承认法国对摩洛哥的保护权，妥协在国内引发“牺牲殖民地”的批评。',
    'frCaillaux', secondaryNote, { day: 27, location: '巴黎', actors: ['caillaux'] }),
  record('joffre-appointment', 7, '军事', '霞飞出掌最高军事委员会', '法军开始制定对德进攻作战计划。',
    '7月，[[joffre|约瑟夫·霞飞]]被任命为最高军事委员会主席、翌年正式成为总参谋长与战时总司令人选。他整顿动员体系、强化铁路运兵，并主持制定以阿尔萨斯—洛林方向主动进攻为核心的第十七号计划，该计划的进攻崇拜后来在1914年边境战役中付出惨重代价。',
    'frJoffre', secondaryNote, { location: '巴黎', actors: ['joffre'] }),
  record('morocco-protectorate', 11, '外交', '法国确立对摩洛哥的保护权', '危机以法国扩张、德国孤立收场。',
    '11月德法条约签订后，法国获得在摩洛哥自由行动的外交空间，次年3月正式通过《非斯条约》把摩洛哥变为保护国。摩洛哥苏丹保留宗教地位，实际行政、军事与财政由法国总督掌控，北非帝国版图基本定型，法国在协约国阵营中的分量随之上升。',
    'frFez', monthOnlyNote, { location: '巴黎与摩洛哥' }),
]
