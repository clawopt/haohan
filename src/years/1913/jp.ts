import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1913, 'japan')

export const jpSources1913 = {
  jpTaisho: { name: '日文维基百科 · 大正政变', url: 'https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%AD%A3%E6%94%BF%E5%8B%95' },
  jpYamamoto: { name: '日文维基百科 · 第一次山本权兵卫内阁', url: 'https://ja.wikipedia.org/wiki/%E5%B1%B1%E6%9C%AC%E6%A8%A9%E5%85%B5%E8%A1%9B' },
  jpLoan: { name: '日文维基百科 · 善后借款', url: 'https://ja.wikipedia.org/wiki/%E5%96%84%E5%BE%8C%E5%80%9F%E6%AC%BE' },
}

export const jpEvents1913: HistoryEvent[] = [
  record('taisho-political-change', 2, '政治', '大正政变推翻第三次桂内阁', '护宪舆论与民众骚乱逼退藩阀首相。',
    '2月，[[katsura|桂太郎]]第三次内阁因动用敕诏压制议会、拒绝政党要求，引发东京、大阪等地大规模护宪示威与骚乱，立宪政友会、国民党与报刊齐声讨伐。2月11日桂太郎被迫辞职，史称“大正政变”。这是日本近代首次由民众舆论直接推倒内阁，藩阀元老的权威受到重挫，政党政治声势高涨。',
    'jpTaisho', secondaryNote, { day: 11, location: '东京', actors: ['katsura'] }),
  record('yamamoto-cabinet-reform', 2, '政治', '山本权兵卫组阁并改革武官制', '放宽军部大臣现役限制，回应护宪诉求。',
    '2月20日，海军出身的[[yamamotogonnohyoe|山本权兵卫]]受命组阁，吸收政友会人物入阁、削减行政开支，并于6月修改军部大臣现役武官制，允许预备役、后备役将官出任陆海军大臣，削弱军部以拒绝派大臣倒阁的权力。改革顺应了大正护宪潮流，但未根本改变军部独立于内阁的制度根基。',
    'jpYamamoto', secondaryNote, { day: 20, location: '东京', actors: ['yamamotogonnohyoe'] }),
  record('join-china-loan-consortium', 4, '外交', '日本加入五国银行团对华借款', '以资本输出扩大在华政治与财政影响。',
    '4月，日本作为五国银行团成员参与对华《善后借款合同》，与英、法、德、俄共同把持借款条件并取得盐税稽核权。美国退出后，日本在银行团中的发言权上升，借此把资本输出与在满蒙、长江流域的扩张相结合，对华经济外交由个别权益争夺转向列强协同的财政控制。',
    'jpLoan', secondaryNote, { day: 26, location: '东京 · 北京' }),
]
