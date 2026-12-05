import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1916, 'china')

export const cnSources1916 = {
  cnHuguo: { name: '中文维基百科 · 护国战争', url: 'https://zh.wikipedia.org/wiki/%E6%8A%A4%E5%9B%BD%E6%88%98%E4%BA%89' },
  cnMonarchy: { name: '中文维基百科 · 袁世凯', url: 'https://zh.wikipedia.org/wiki/%E8%A2%81%E4%B8%96%E5%87%AF' },
  cnParliament: { name: '中文维基百科 · 中华民国国会', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E5%9C%8B%E6%9C%83' },
  cnLaoxikai: { name: '中文维基百科 · 老西开事件', url: 'https://zh.wikipedia.org/wiki/%E8%80%81%E8%A5%BF%E9%96%8B%E4%BA%8B%E4%BB%B6' },
}

export const cnEvents1916: HistoryEvent[] = [
  record('huguo-sichuan-battles', 2, '战役', '护国军入川，棉花坡血战', '蔡锷以弱旅牵制北洋精锐，川南成为护国战争主战场。',
    '1月[[caie|蔡锷]]率护国军第一军北上入川，2月起在泸州以南棉花坡、纳溪一带与曹锟、张敬尧统率的北洋军反复争夺，堑壕拉锯四十余日。护国军兵力与火力均居劣势，却依托山地顽强坚守、屡挫敌军，连同贵州、广西相继独立的声势，使北洋军速战速决的计划落空，护国战争由此形成南北对峙的战略相持。',
    'cnHuguo', monthOnlyNote, { location: '四川 · 泸州 · 纳溪', actors: ['caie'] }),
  record('yuan-abandons-monarchy', 3, '政治', '袁世凯被迫取消帝制', '众叛亲离下洪宪帝制仅存八十三天即告夭折。',
    '护国军兴后贵州、广西、广东、浙江等省相继独立，北洋内部冯国璋等将领也联名劝缓帝制，列强拒绝承认，军费与军心同时崩溃。3月22日，[[yuanshikai|袁世凯]]被迫下令撤销“承认帝位案”、恢复民国纪年，仍自称大总统，洪宪帝制从改元到取消仅八十三天，但其政治信用已彻底破产。',
    'cnMonarchy', secondaryNote, { day: 22, location: '北京', actors: ['yuanshikai'] }),
  record('yuan-shikai-death', 6, '政治', '袁世凯病死，黎元洪继任大总统', '强人政治终结，北洋集团走向公开分裂。',
    '6月6日，袁世凯在内外交困与尿毒症中病死，南方坚持其退位、北洋群龙无首，副总统[[liyuanhong|黎元洪]]依法继任大总统，[[duanqirui|段祺瑞]]出任国务总理。袁世凯之死结束了北洋集团的强人统合，段祺瑞皖系、冯国璋直系与关外张作霖奉系各据一方，民国进入军阀割据与府院政争的新阶段。',
    'cnMonarchy', secondaryNote, { day: 6, location: '北京', actors: ['yuanshikai', 'liyuanhong', 'duanqirui'], featured: true }),
  record('parliament-restored-duan-cabinet', 8, '政治', '国会恢复，段祺瑞组阁理政', '法统恢复表象下，府院之争迅速抬头。',
    '8月1日，被袁世凯解散的国会在北京复会，继续审议民国宪法，南方取消独立、全国在形式上重归统一。但[[duanqirui|段祺瑞]]以内阁实权自居、视国会与总统为障碍，[[liyuanhong|黎元洪]]则依托国会和南方势力抗衡，双方在人事、军费尤其是对德参战问题上尖锐对立，府院之争成为此后一年政局的主线。',
    'cnParliament', secondaryNote, { day: 1, location: '北京', actors: ['duanqirui', 'liyuanhong'] }),
  record('laoxikai-incident', 11, '外交', '天津老西开事件激发反法抗争', '租界扩张图谋遭遇市民长期抵制。',
    '法国领事机构以“推广租界”为名，派兵强占天津法租界毗邻的老西开地区、拆毁中国警署，北京政府交涉软弱。天津商会、学生与市民随即掀起罢工、罢课、罢市和抵制法货运动，坚持数月迫使法方未能完成正式吞并，老西开维持中法共管的僵持状态，成为民初市民外交抗争的代表性事件。',
    'cnLaoxikai', monthOnlyNote, { location: '天津' }),
]
