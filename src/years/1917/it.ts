import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1917, 'italy')

export const itSources1917 = {
  itCaporetto: { name: '英文维基百科 · Battle of Caporetto', url: 'https://en.wikipedia.org/wiki/Battle_of_Caporetto' },
  itOrlando: { name: '英文维基百科 · Vittorio Emanuele Orlando', url: 'https://en.wikipedia.org/wiki/Vittorio_Emanuele_Orlando' },
}

export const itEvents1917: HistoryEvent[] = [
  record('caporetto-disaster', 10, '战役', '卡波雷托惨败，意军全线溃退', '德军毒气突击与渗透战术打穿伊松佐战线。',
    '10月24日，德奥联军在卡波雷托方向以毒气弹、风暴突击队渗透和炮火急袭发动猛攻，意军防线瞬间崩溃，被俘约28万人、丢失全部伊松佐河战果，残部溃退一百多公里至皮亚韦河，险些丢掉威尼斯。惨败暴露卡多尔纳的残暴指挥和军队士气问题，他随即被解职，英法紧急派兵援意，意大利民族情绪反而因外敌压境凝聚，战线在皮亚韦河勉强稳住。',
    'itCaporetto', secondaryNote, { day: 24, location: '意奥边境 · 卡波雷托', featured: true }),
  record('orlando-cabinet', 10, '政治', '博塞利倒台，奥兰多组阁', '惨败催生举国战时内阁与联军统一指挥。',
    '10月30日，博塞利联合内阁因卡波雷托惨败失去议会信任而辞职，内政大臣奥兰多接任首相，组建更集中的战时内阁并撤换卡多尔纳、以迪亚斯接任总参谋长。新政府稳定后方、争取英法援军并推动协约国建立最高军事委员会，意大利在濒临崩溃后完成战争机器的重整，奥兰多也将作为意方首脑出席1919年巴黎和会。',
    'itOrlando', secondaryNote, { day: 30, location: '罗马' }),
]
