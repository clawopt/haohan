import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1915, 'italy')

export const itSources1915 = {
  itLondon: { name: '英文维基百科 · Treaty of London (1915)', url: 'https://en.wikipedia.org/wiki/Treaty_of_London_(1915)' },
  itIsonzo: { name: '英文维基百科 · Battles of the Isonzo', url: 'https://en.wikipedia.org/wiki/Battles_of_the_Isonzo' },
}

export const itEvents1915: HistoryEvent[] = [
  record('london-pact-declare-war', 5, '外交', '伦敦密约后意大利对奥匈宣战', '以领土承诺为筹码，从同盟国倒向协约国。',
    '4月26日，意大利与英、法、俄在伦敦签订秘密条约，协约国许诺战后把特伦蒂诺、的里雅斯特、伊斯特拉乃至达尔马提亚部分领土割给意大利；5月23日意大利正式对奥匈宣战（次年对德宣战）。首相萨兰德拉把这一选择称为“神圣的利己”，意大利由此抛弃三国同盟、以约30万军队投入对奥作战。',
    'itLondon', secondaryNote, { day: 23, location: '伦敦 · 罗马' }),
  record('first-isonzo-battles', 6, '战役', '伊松佐河战线的血腥消耗开始', '意军在阿尔卑斯山地反复强攻，进展甚微。',
    '6月23日起，意军总司令卡多尔纳在东北部伊松佐河与阿尔卑斯山地向奥匈守军发动攻势，至年底连续发起四次伊松佐战役。面对据险而守的奥军和恶劣地形，意军以密集步兵冲锋换取极小的战线推进，伤亡惨重却未能突破，北部山地由此演变为长达两年半、吞噬大量生命的僵持战线。',
    'itIsonzo', secondaryNote, { day: 23, location: '意奥边境 · 伊松佐河' }),
]
