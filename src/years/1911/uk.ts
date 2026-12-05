import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1911, 'britain')

export const ukSources1911 = {
  ukCoronation: { name: '英国王室官网 · 乔治五世加冕', url: 'https://www.royal.uk/george-v' },
  ukParliamentAct: { name: '英国立法数据库 · Parliament Act 1911', url: 'https://www.legislation.gov.uk/ukpga/Geo5/1-2/13/contents' },
  ukMansion: { name: '英国政府档案 · 1911年市政厅演说与阿加迪尔危机', url: 'https://www.nationalarchives.gov.uk/' },
  ukInsurance: { name: '英国立法数据库 · National Insurance Act 1911', url: 'https://www.legislation.gov.uk/ukpga/Geo5/1-2/55/contents' },
  ukDurbar: { name: '大英图书馆 · 1911年德里杜尔巴', url: 'https://www.bl.uk/' },
}

export const ukEvents1911: HistoryEvent[] = [
  record('coronation', 6, '政治', '乔治五世与玛丽王后加冕', '欧洲君主齐聚的帝国盛典。',
    '6月22日，[[georgev|乔治五世]]与玛丽王后在威斯敏斯特教堂加冕，这是英国君主首次以印度皇帝—皇后身份举行的加冕礼。欧洲各国王室大规模出席，被视为一战前君主制外交的最后展演之一；配套的帝国节庆与海军检阅同时向国内外展示大英帝国的实力。',
    'ukCoronation', secondaryNote, { day: 22, location: '伦敦 · 威斯敏斯特教堂', actors: ['georgev'] }),
  record('parliament-act', 8, '政治', '《议会法》获得御准', '上议院否决立法的权力被法律限制。',
    '经过两年宪政冲突与第二次大选，[[asquith|阿斯奎斯]]政府推动的《议会法》8月10日生效，规定财政法案上院不得否决、其他公法案下院连续三次通过即可呈请御准，议会最长任期由七年缩为五年。法案以成文方式确认下院至上，劳合·乔治的社会改革与爱尔兰自治从此少了上院的宪法障碍。',
    'ukParliamentAct', secondaryNote, { day: 10, location: '伦敦 · 威斯敏斯特', actors: ['asquith'] }),
  record('mansion-house-speech', 7, '外交', '劳合·乔治发表市政厅演说警告德国', '阿加迪尔危机中的英国强硬信号。',
    '7月21日，财政大臣[[lloydgeorge|劳合·乔治]]在伦敦市政厅晚宴演说中声明，若德国在摩洛哥问题上以武力威胁、置英国利益于不顾，英国将不惜以巨大代价维护其世界地位。演说原本针对国内听众，却被柏林解读为英国公开站在法国一边，德英海军与殖民对抗显著升温。',
    'ukMansion', secondaryNote, { day: 21, location: '伦敦 · 市政厅', actors: ['lloydgeorge'] }),
  record('national-insurance-act', 12, '经济', '《国民保险法》签署生效', '现代福利国家的重要基石。',
    '12月16日《国民保险法》获御准，分为健康保险与失业保险两部分：健康保险由工人、雇主与国家三方缴费、覆盖患病就医与病假工资；失业保险先在建筑、造船等周期性行业试行，是英国第一个强制性失业保障制度。自由党借此把社会福利从救济模式推进到保险模式。',
    'ukInsurance', secondaryNote, { day: 16, location: '伦敦' }),
  record('delhi-durbar', 12, '政治', '德里杜尔巴宣布印度首都迁移', '国王亲赴印度加冕为印度皇帝。',
    '12月12日，[[georgev|乔治五世]]与王后在德里德里杜尔巴接见印度土邦王公与官员，并当场宣布撤销孟加拉分治、把英属印度首都从加尔各答迁往德里。新德里的规划随即启动，此举意在以帝国仪式安抚民族主义情绪并强化中央统治，但国大党的自治诉求仍在上升。',
    'ukDurbar', secondaryNote, { day: 12, location: '英属印度 · 德里', actors: ['georgev'] }),
]
