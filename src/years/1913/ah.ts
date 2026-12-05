import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'austriahungary')

export const ahSources1913 = {
  ahAlbania: { name: '英文维基百科 · Principality of Albania', url: 'https://en.wikipedia.org/wiki/Principality_of_Albania_(1914%E2%80%931925)' },
  ahUltimatum: { name: '英文维基百科 · Serbia in the Balkan Wars', url: 'https://en.wikipedia.org/wiki/Serbia_in_the_Balkan_Wars' },
}

export const ahEvents1913: HistoryEvent[] = [
  record('london-conference-albania', 7, '外交', '伦敦大使会议确认阿尔巴尼亚独立', '奥匈以建立阿尔巴尼亚阻断塞尔维亚出海口。',
    '7月，英、俄、法、德、奥、意六国大使在伦敦会议上正式确认建立独立的阿尔巴尼亚公国，由列强选定君主并划定边界。[[berchtold|贝尔希托德]]主导的奥匈外交以此阻止塞尔维亚获得亚得里亚出海口、遏制其扩张，俄国则在保住塞尔维亚颜面的前提下妥协，巴尔干版图在列强协调下被重新安排。',
    'ahAlbania', secondaryNote, { day: 29, location: '伦敦', actors: ['berchtold'] }),
  record('ultimatum-to-serbia', 10, '军事', '奥匈就阿尔巴尼亚问题向塞尔维亚下通牒', '以战争威胁强迫塞军撤出占领区。',
    '10月，奥匈发现塞尔维亚军队仍滞留于划归阿尔巴尼亚的领土后，向塞尔维亚发出限期撤军的最后通牒并以战争相威胁。塞尔维亚在俄国劝说下屈服撤军，奥匈首次成功以军事恫吓压制塞尔维亚，维也纳决策层因此高估通牒效力、低估俄国1914年动武的决心，为七月危机的误判埋下伏笔。',
    'ahUltimatum', monthOnlyNote, { location: '维也纳 · 贝尔格莱德' }),
]
