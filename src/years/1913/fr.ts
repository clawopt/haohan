import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'france')

export const frSources1913 = {
  frThreeYear: { name: '英文维基百科 · Three-Year Law of 1913', url: 'https://en.wikipedia.org/wiki/Three-Year_Law_of_1913' },
  frCabinet: { name: '英文维基百科 · Raymond Poincaré', url: 'https://en.wikipedia.org/wiki/Raymond_Poincar%C3%A9' },
}

export const frEvents1913: HistoryEvent[] = [
  record('cabinet-reshuffles', 3, '政治', '普恩加莱主导下的内阁更替', '总统强势介入组阁，强化对德强硬路线。',
    '1913年初白里安内阁因选举改革分歧倒台，[[poincare|普恩加莱]]总统先后任命巴尔都等人组阁，把总统职位变为塑造外交与国防政策的积极中心。各届内阁寿命短暂、财政与税制争议不断，但在总统主导下保持了重振民族主义、巩固法俄同盟和对德不妥协的总方向。',
    'frCabinet', monthOnlyNote, { location: '巴黎', actors: ['poincare'] }),
  record('three-year-service-law', 8, '军事', '三年兵役法通过', '把服役期延长至三年，抵消德国人口优势。',
    '8月，议会在[[poincare|普恩加莱]]和军方强烈推动下通过新兵役法，把现役服役期由两年延长至三年，使法国平时可征召的兵力接近德国水平、弥补人口增长较慢的劣势。法案引发社会党与总工会的大规模抗议，却标志法国在战前完成军事动员体制的关键升级，也使法德军备竞赛进一步升级。',
    'frThreeYear', secondaryNote, { day: 7, location: '巴黎', actors: ['poincare'] }),
]
