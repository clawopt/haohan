import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'ottoman')

export const otSources1912 = {
  otBalkan: { name: '英文维基百科 · First Balkan War', url: 'https://en.wikipedia.org/wiki/First_Balkan_War' },
  otLuleburgaz: { name: '英文维基百科 · Battle of Lule Burgas', url: 'https://en.wikipedia.org/wiki/Battle_of_Lule_Burgas' },
  otOuchy: { name: '英文维基百科 · Treaty of Ouchy', url: 'https://en.wikipedia.org/wiki/Treaty_of_Ouchy' },
}

export const otEvents1912: HistoryEvent[] = [
  record('ouchy-loss-libya', 10, '外交', '奥斯曼签约割让利比亚', '意土战争失利暴露帝国军事虚弱。',
    '10月15日，奥斯曼在瑞士乌契与意大利签约，正式放弃对利比亚的黎波里塔尼亚与昔兰尼加的主权。这场战争中奥斯曼守军在本地部族支持下虽长期坚持内陆游击战，但中央政府无力跨海增援，战败暴露出军队现代化滞后与交通后勤的短板，直接刺激巴尔干诸邻国联手发难。',
    'otOuchy', secondaryNote, { day: 15, location: '瑞士 · 乌契' }),
  record('first-balkan-war-outbreak', 10, '战役', '第一次巴尔干战争爆发', '巴尔干联盟四面进攻，帝国在欧洲的领土崩解。',
    '10月18日，塞尔维亚、保加利亚、希腊与黑山组成的巴尔干联盟向奥斯曼宣战，四国军队从西、北、南多个方向攻入马其顿与色雷斯。奥斯曼主力尚未从意土战争中恢复，兵力分散、指挥混乱，开战仅数周即全线后撤，帝国在欧洲经营数百年的领土面临全面崩解。',
    'otBalkan', secondaryNote, { day: 18, location: '巴尔干半岛', featured: true }),
  record('lule-burgas-defeat', 11, '军事', '卢勒·布尔加斯战役惨败', '色雷斯防线崩溃，联军直逼君士坦丁堡。',
    '10月底至11月初，奥斯曼军在色雷斯的卢勒·布尔加斯与保加利亚军队连日血战，最终防线崩溃、被迫退向恰塔尔贾防线，距首都君士坦丁堡仅数十公里。此役是当时欧洲规模最大的战役之一，与马其顿方向的连败共同震动朝野，青年土耳其党人借机酝酿新的政治夺权。',
    'otLuleburgaz', monthOnlyNote, { location: '色雷斯 · 卢勒·布尔加斯' }),
]
