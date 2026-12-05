import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1920, 'france')

export const frSources1920 = {
  frTours: { name: '英文维基百科 · Tours Congress', url: 'https://en.wikipedia.org/wiki/Tours_Congress' },
  frMaysalun: { name: '英文维基百科 · Battle of Maysalun', url: 'https://en.wikipedia.org/wiki/Battle_of_Maysalun' },
  frPresident: { name: '英文维基百科 · 1920 French presidential election', url: 'https://en.wikipedia.org/wiki/1920_French_presidential_election' },
}

export const frEvents1920: HistoryEvent[] = [
  record('maysalun-syria-mandate', 7, '外交', '梅萨伦战役，法国进驻大马士革接管叙利亚', '费萨尔的阿拉伯王国被武力改写为法国托管地。',
    '7月24日，法国远征军在大马士革以西的梅萨伦山口击败费萨尔埃米尔仓促组建的阿拉伯军队，叙利亚战争部长优素福·阿兹迈战死，次日法军兵不血刃进入大马士革，终结了费萨尔在叙利亚建立的阿拉伯王国。法国随后按圣雷莫会议安排正式行使叙利亚和黎巴嫩委任统治权，拆分出大马士革、阿勒颇、黎巴嫩等多个政治实体。这场战役把阿拉伯民族主义对英法“双重标准”的仇恨固化为长期记忆，也使法国在中东背上持续二十余年的绥靖与镇压成本。',
    'frMaysalun', secondaryNote, { day: 24, location: '叙利亚梅萨伦山口 · 大马士革' }),
  record('presidential-rotation-millerand', 9, '政治', '总统病退更迭，米勒兰入主爱丽舍宫', '克列孟梭退隐后法国政治进入务实派时代。',
    '1月总统选举中，[[clemenceau|克列孟梭]]因议会恩怨惨败而彻底退出政坛，温和派德沙内尔当选；后者就职后精神疾病发作、多次行为失常，9月被迫辞职，9月23日前总理米勒兰经议会选举接任总统。短短八个月内的总统轮替加上1919年议会的“蓝色地平线”保守多数，使法国政府转向以赔款催收和对德强硬为核心的务实路线，克列孟梭式的强人政治色彩明显消退。',
    'frPresident', monthOnlyNote, { location: '巴黎 · 凡尔赛' }),
  record('tours-congress-pcf-born', 12, '政治', '图尔代表大会分裂，法国共产党诞生', '加入共产国际的条件把社会党切成革命与改良两半。',
    '12月25日至30日，法国社会党（SFIO）在图尔召开代表大会，围绕是否接受共产国际“二十一条”、是否与改良派决裂展开激烈辩论，加香等左翼推动加入第三国际，勃鲁姆领导的少数派坚持留在重建的第二国际。投票后加香、弗罗萨尔率领的多数派宣布成立法国共产党（共产国际法国支部），约三分之二党员随多数派出走，社会党元气大伤。这次分裂是西欧工人运动“一战后革命季节”的标志性结果，法国左翼此后二十余年在反共与联共之间反复拉扯。',
    'frTours', secondaryNote, { day: 25, location: '图尔' }),
]
