import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'germany')

export const geSources1914 = {
  geJuly: { name: '英文维基百科 · German entry into World War I', url: 'https://en.wikipedia.org/wiki/German_entry_into_World_War_I' },
  geMarne: { name: '英文维基百科 · First Battle of the Marne', url: 'https://en.wikipedia.org/wiki/First_Battle_of_the_Marne' },
  geBurgfrieden: { name: '英文维基百科 · Burgfriedenspolitik', url: 'https://en.wikipedia.org/wiki/Burgfriedenspolitik' },
}

export const geEvents1914: HistoryEvent[] = [
  record('burgfrieden', 8, '政治', '德国形成“城堡和平”政治休战', '社会民主党转而支持战争拨款，国内短暂团结。',
    '8月开战之际，包括社会民主党在内的各党派在帝国议会一致通过战争公债，宣布国内政治分歧让位于民族团结，史称“城堡和平”。工会承诺罢工休战，政府则放松对工人组织的限制。这种超越阶级对立的战时团结建立在“防御性战争”的叙事上，随着伤亡扩大与物资匮乏，到1916年后逐渐瓦解。',
    'geBurgfrieden', monthOnlyNote, { location: '柏林' }),
  record('schlieffen-invasion', 8, '军事', '德国入侵比利时，施里芬计划启动', '以假道中立国换取西线速胜，英国因此参战。',
    '8月1日德国对俄宣战、3日对法宣战，4日大军越过比利时边境，企图凭借施里芬计划以右翼大迂回在六周内击败法国，再回师对付动员较慢的俄国。对比利时中立的侵犯直接把英国拖入战争，而列日要塞的顽强抵抗和比军、英军的迟滞，使德军严格的进军时间表开始脱节。',
    'geJuly', secondaryNote, { day: 4, location: '比利时 · 列日', actors: ['wilhelmii'] }),
  record('marne-schlieffen-fails', 9, '战役', '马恩河战役使速决战计划破产', '德军被击退，西线转入堑壕对峙。',
    '9月5日至12日，英法联军在马恩河一线发动反攻，德军右翼因兵力抽调、补给拉长和指挥犹豫出现缺口，被迫后撤至埃纳河一线。马恩河会战终结了施里芬计划六周速胜法国的设想，双方随后展开“奔向大海”的迂回机动，挖掘战壕，西线演变为持续四年、伤亡惊人的阵地堑壕战。',
    'geMarne', secondaryNote, { day: 5, location: '法国 · 马恩河', featured: true }),
]
