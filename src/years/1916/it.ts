import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1916, 'italy')

export const itSources1916 = {
  itIsonzo: { name: '英文维基百科 · Battles of the Isonzo', url: 'https://en.wikipedia.org/wiki/Battles_of_the_Isonzo' },
  itCabinet: { name: '英文维基百科 · Paolo Boselli', url: 'https://en.wikipedia.org/wiki/Paolo_Boselli' },
}

export const itEvents1916: HistoryEvent[] = [
  record('gorizia-capture', 8, '战役', '第六次伊松佐战役攻克戈里齐亚', '开战以来唯一像样的战果提振了国内士气。',
    '8月4日至16日，卡多尔纳趁奥匈主力被布鲁西洛夫攻势牵制，集中兵力发动第六次伊松佐战役，8月8日意军攻入边境重镇戈里齐亚。这是意大利参战以来首次夺取较大城市，举国振奋、政府顺势对德宣战，但战役整体仍是高伤亡低推进的山地消耗，此后第七至第九次伊松佐战役再度陷入僵持，兵员与后勤压力持续累积。',
    'itIsonzo', secondaryNote, { day: 8, location: '意奥边境 · 戈里齐亚' }),
  record('boselli-coalition', 6, '政治', '萨兰德拉倒台，博塞利联合组阁', '战事不利迫使内阁升级为跨党举国政府。',
    '6月，萨兰德拉内阁因特伦蒂诺方向遭奥匈突袭、战况不利而失去议会支持，老牌议员博塞利受命组建包括自由党、保守派与改良社会党在内的联合政府，把国内政治进一步绑定在战争目标上。联合内阁维持了参战共识，却无法改变前线的消耗局面，卡多尔纳的僵硬指挥与军政矛盾继续积累，直到1917年卡波雷托惨败才总清算。',
    'itCabinet', monthOnlyNote, { location: '罗马' }),
]
