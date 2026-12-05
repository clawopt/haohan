import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1912, 'usa')

export const usSources1912 = {
  usStates: { name: '英文维基百科 · Admission to the Union', url: 'https://en.wikipedia.org/wiki/Admission_to_the_Union' },
  usElection: { name: '英文维基百科 · 1912 United States presidential election', url: 'https://en.wikipedia.org/wiki/1912_United_States_presidential_election' },
  usChildren: { name: '英文维基百科 · United States Children\'s Bureau', url: 'https://en.wikipedia.org/wiki/United_States_Children%27s_Bureau' },
}

export const usEvents1912: HistoryEvent[] = [
  record('new-mexico-arizona-states', 1, '政治', '新墨西哥与亚利桑那加入联邦', '本土相连的四十八州格局成型。',
    '1月6日新墨西哥成为美国第47个州，2月14日亚利桑那成为第48个州，美国本土相连的四十八州格局就此完整（阿拉斯加与夏威夷迟至1959年才加入）。两州在进步主义浪潮下制定了包含创制、复决、罢免等直接民主条款的宪法，反映了这一时期改革派限制政党机器、扩大公民参与的诉求。',
    'usStates', secondaryNote, { day: 6, location: '美国西南部' }),
  record('childrens-bureau', 4, '社会', '联邦儿童局成立', '联邦政府首次专设机构保护儿童福利。',
    '4月9日，联邦政府设立隶属于劳工部的儿童局，负责调查婴儿死亡率、童工、孤儿院与儿童健康状况并推动立法。这是进步时代社会改革的标志性成果，由塔夫脱总统签署成立，为日后限制童工的宪法修正案与母婴福利法案提供了数据和机构基础。',
    'usChildren', secondaryNote, { day: 9, location: '华盛顿' }),
  record('wilson-elected', 11, '政治', '威尔逊赢得总统选举', '共和党分裂，民主党重返白宫。',
    '11月5日，民主党候选人、新泽西州州长[[wilson|伍德罗·威尔逊]]在总统选举中胜出。前总统西奥多·罗斯福因与现任总统塔夫脱决裂、另组进步党（俗称“公麋党”）参选，导致共和党选票一分为二，威尔逊以未过半数普选票却压倒性选举人票当选，进步主义改革的领导权随之转入民主党手中。',
    'usElection', secondaryNote, { day: 5, location: '美国', actors: ['wilson'] }),
]
