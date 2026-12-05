import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'italy')

export const itSources1911 = {
  itGiolitti: { name: '英文维基百科 · Giovanni Giolitti', url: 'https://en.wikipedia.org/wiki/Giovanni_Giolitti' },
  itWar: { name: '意大利外交部历史档案 · 意土战争', url: 'https://www.esteri.it/' },
  itTripoli: { name: '英文维基百科 · Italian invasion of Libya', url: 'https://en.wikipedia.org/wiki/Italo-Turkish_War' },
  itAviation: { name: '意大利空军官方历史 · 1911年首次军事航空行动', url: 'https://www.aeronautica.difesa.it/' },
  itAnnex: { name: '英文维基百科 · Italian annexation of Libya', url: 'https://en.wikipedia.org/wiki/Italian_Libya' },
}

export const itEvents1911: HistoryEvent[] = [
  record('giolitti-cabinet', 3, '政治', '焦利蒂第四次组阁', '自由派元老重新主导罗马政局。',
    '3月30日，[[giolitti|乔瓦尼·焦利蒂]]接替卢扎蒂出任首相，第四次组阁。他以灵活的议会手腕联合自由派、改良社会主义者与部分天主教温和派，把扩大男性普选、国家垄断人寿保险与对奥斯曼的殖民扩张列为议程，意大利进入“焦利蒂时代”的鼎盛阶段。',
    'itGiolitti', secondaryNote, { day: 30, location: '罗马', actors: ['giolitti'] }),
  record('war-declaration', 9, '军事', '意大利对奥斯曼帝国宣战', '意土战争爆发，的黎波里成为目标。',
    '在民族主义协会与报刊鼓动下，[[giolitti|焦利蒂]]政府以意大利侨民利益受损、奥斯曼向的黎波里增兵为由，9月29日向奥斯曼帝国发出最后通牒并随即宣战。意大利企图夺取奥斯曼在北非的最后领地的黎波里塔尼亚与昔兰尼加，把利比亚变成第二块殖民地。',
    'itWar', secondaryNote, { day: 29, location: '罗马与伊斯坦布尔', actors: ['giolitti'] }),
  record('tripoli-landing', 10, '军事', '意军在的黎波里登陆', '海军优势下的跨海远征。',
    '10月5日意大利远征军在海军舰炮掩护下于的黎波里城外登陆，迅速占领沿海城市，但奥斯曼正规军与本地部族武装退入内陆展开游击。意军约两万人据守海岸据点，无法深入沙漠，战争从速决战拖为长期占领，沿海与内陆的控制差距长期存在。',
    'itTripoli', secondaryNote, { day: 5, location: '的黎波里' }),
  record('first-aerial-recon', 11, '科技', '飞机首次执行实战侦察与投弹', '军事航空从试验走向战场。',
    '11月1日，意军飞行员皮亚扎驾驶布莱里奥单翼机在的黎波里—阿齐济耶之间完成人类战争史上首次有记录的飞机侦察；11月4日加沃蒂又从空中向土军阵地投掷手掷榴弹。飞机由观察平台升级为攻击平台的开端就此出现，各国武官随即密切关注这场战争中的航空应用。',
    'itAviation', secondaryNote, { day: 1, location: '的黎波里前线' }),
  record('libya-annexation', 11, '政治', '意大利宣布兼并的黎波里塔尼亚', '以单方面法令宣告主权，战争仍未结束。',
    '11月5日，意大利议会通过法案、国王签署，宣布正式兼并奥斯曼的的黎波里塔尼亚与昔兰尼加，改称“利比亚”。此时意军实际只控制沿海据点，内陆抵抗持续不断，兼并法令更多服务于国内民族主义动员；奥斯曼直到次年《乌契条约》才在法理上放弃主权。',
    'itAnnex', secondaryNote, { day: 5, location: '罗马' }),
  record('suffrage-reform', 6, '社会', '议会推进男性普选改革', '选举权门槛大幅降低。',
    '6月议会通过选举改革法案，把选民资格从有限的识字与财产门槛扩大到所有年满三十岁的男性，并降低识字者的年龄限制，选民人数增加约两倍。[[giolitti|焦利蒂]]意在以扩大参政吸纳工人与小资产阶级、削弱革命社会主义，但改革后的新选民也为天主教人民党与民族主义者提供了空间。',
    'itGiolitti', monthOnlyNote, { location: '罗马' }),
]
