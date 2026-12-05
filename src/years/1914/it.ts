import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'italy')

export const itSources1914 = {
  itNeutral: { name: '英文维基百科 · Italy in World War I', url: 'https://en.wikipedia.org/wiki/Italy_in_World_War_I' },
  itMussolini: { name: '英文维基百科 · Benito Mussolini', url: 'https://en.wikipedia.org/wiki/Benito_Mussolini' },
}

export const itEvents1914: HistoryEvent[] = [
  record('neutrality-declared', 8, '外交', '意大利宣布中立，暂不参加同盟国作战', '援引同盟条约的防御性质，转向待价而沽。',
    '8月2日，尽管意大利是德奥三国同盟成员，萨兰德拉政府仍宣布中立，理由是同盟针对的是防御性战争、而奥匈对塞尔维亚的进攻不属条约义务。意大利同时与协约国秘密接触，试图以参战换取奥匈境内意大利语地区，这种被首相称为“神圣的利己”的现实主义，为1915年伦敦秘密条约和倒向协约国铺路。',
    'itNeutral', secondaryNote, { day: 2, location: '罗马' }),
  record('mussolini-interventionist', 11, '政治', '墨索里尼与社会党决裂转向干涉主义', '主战派舆论兴起，法西斯领袖的政治转向开始。',
    '11月，社会党机关报《前进报》主编[[mussolini|贝尼托·墨索里尼]]因公开主张意大利应参战、反对党的反战立场而被开除出党，随即在主战派与法方资金支持下创办《意大利人民报》，宣扬民族主义与干涉主义。他的转向标志激进左翼民族主义化的开端，与邓南遮等民族主义者共同推动意大利走向参战。',
    'itMussolini', monthOnlyNote, { location: '米兰', actors: ['mussolini'] }),
]
