import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'france')

export const frSources1915 = {
  frOffensive: { name: '英文维基百科 · Second Battle of Champagne', url: 'https://en.wikipedia.org/wiki/Second_Battle_of_Champagne' },
  frBriand: { name: '英文维基百科 · Aristide Briand', url: 'https://en.wikipedia.org/wiki/Aristide_Briand' },
}

export const frEvents1915: HistoryEvent[] = [
  record('champagne-artois-offensives', 9, '战役', '香槟与阿图瓦秋季攻势伤亡惨重', '堑壕火力下的正面强攻再次证明代价高昂。',
    '9月至10月，[[joffre|霞飞]]指挥法军在香槟、阿图瓦方向发动大规模秋季攻势，配合英军在洛斯的进攻，企图以密集步兵冲击突破德军堑壕防线。但德军依托纵深阵地、机枪与重炮大量杀伤进攻者，法军在数月中伤亡逾三十万却只取得零星进展，战争的消耗性质日益明显，国内对霞飞的信任开始动摇。',
    'frOffensive', monthOnlyNote, { location: '法国东北部战线', actors: ['joffre'] }),
  record('briand-cabinet', 10, '政治', '白里安出任总理组阁', '资深政治家接掌战时联合内阁。',
    '10月，维维亚尼内阁因战事僵持与军需压力辞职，[[briand|阿里斯蒂德·白里安]]受命组阁并兼任外长，维持包括社会党在内的“神圣联合”联合政府。白里安试图协调协约国统一指挥、推动巴尔干战线（萨洛尼卡远征），但在索姆河与凡尔登的巨大消耗和议会质疑下，其内阁也难以长期稳定。',
    'frBriand', secondaryNote, { day: 29, location: '巴黎', actors: ['briand'] }),
]
