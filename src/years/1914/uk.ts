import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1914, 'britain')

export const ukSources1914 = {
  ukWar: { name: '英文维基百科 · United Kingdom entry into World War I', url: 'https://en.wikipedia.org/wiki/United_Kingdom_in_World_War_I' },
  ukMarne: { name: '英文维基百科 · Great Retreat (First World War)', url: 'https://en.wikipedia.org/wiki/Great_Retreat_(First_World_War)' },
  ukHomeRule: { name: '英文维基百科 · Government of Ireland Act 1914', url: 'https://en.wikipedia.org/wiki/Government_of_Ireland_Act_1914' },
}

export const ukEvents1914: HistoryEvent[] = [
  record('declaration-of-war', 8, '外交', '英国因比利时中立对德宣战', '自由党内阁以条约义务和均势为由参战。',
    '8月4日，德国拒绝尊重1839年《伦敦条约》保障的比利时中立、军队越过比境，英国在发出最后通牒无果后于当日午夜对德宣战。阿斯奎斯内阁与外相格雷把参战理由界定为维护条约信用与阻止德国独霸欧陆，[[churchill|丘吉尔]]主导的海军随即开始动员，大英帝国各自治领随之卷入，战争升级为真正的全球性冲突。',
    'ukWar', secondaryNote, { day: 4, location: '伦敦', actors: ['asquith', 'churchill'] }),
  record('bef-retreat-marne', 9, '战役', '英国远征军从蒙斯退向马恩河', '小规模精锐陆军在撤退中迟滞德军推进。',
    '8月23日英国远征军在蒙斯与德军首次接战，随后随法军大撤退且战且退，9月初退守巴黎东南马恩河一线。这支职业军队规模虽小、训练有素，在勒卡托等后卫战中给德军造成损失，并在9月的马恩河反攻中参与堵住德军右翼，为施里芬计划的失败贡献了关键力量。',
    'ukMarne', secondaryNote, { day: 5, location: '法国 · 蒙斯至马恩河' }),
  record('home-rule-enacted-suspended', 9, '政治', '爱尔兰自治法通过即被搁置', '内战危机被战争暂时冻结。',
    '9月18日，乔治五世签署第三次爱尔兰自治法案，使其正式成为法律，但议会随即通过暂停法，规定自治在战争结束前不予实施。阿尔斯特联合派与南部民族主义者都表态支持对德作战、组建志愿军赴欧，爱尔兰的尖锐对立被战时团结暂时掩盖，战后却以更激烈的独立战争形式爆发。',
    'ukHomeRule', secondaryNote, { day: 18, location: '伦敦', actors: ['georgev'] }),
]
