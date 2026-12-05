import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'italy')

export const itSources1912 = {
  itDodecanese: { name: '英文维基百科 · Italo-Turkish War', url: 'https://en.wikipedia.org/wiki/Italo-Turkish_War' },
  itOuchy: { name: '英文维基百科 · Treaty of Ouchy', url: 'https://en.wikipedia.org/wiki/Treaty_of_Ouchy' },
  itSuffrage: { name: '英文维基百科 · Giovanni Giolitti', url: 'https://en.wikipedia.org/wiki/Giovanni_Giolitti' },
}

export const itEvents1912: HistoryEvent[] = [
  record('universal-suffrage-reform', 6, '政治', '男性普选改革法案通过', '选民人数大幅扩大，焦利蒂争取改良派支持。',
    '6月间议会通过选举改革，把成年男性选举权的财产与文化门槛大幅降低，选民由约三百万增至逾八百万人，几乎实现全体成年男性普选。[[giolitti|焦利蒂]]政府以此安抚改良社会主义者、扩大自由派执政基础，但改革也改变了此后选举政治的动员结构，为战后大众政治与法西斯崛起准备了条件。',
    'itSuffrage', monthOnlyNote, { location: '罗马', actors: ['giolitti'] }),
  record('seize-dodecanese', 5, '军事', '意军占领多德卡尼斯群岛', '海军把战火扩大到爱琴海东部。',
    '5月间，意大利海军为迫使奥斯曼在利比亚停战，出兵攻占爱琴海东部的多德卡尼斯群岛，包括罗得岛等希腊人聚居岛屿。意军切断奥斯曼与北非的海上联系，却长期滞留不撤，使群岛归属成为战后东地中海争端的焦点，直到1923年洛桑条约才确认意大利的统治。',
    'itDodecanese', monthOnlyNote, { location: '爱琴海 · 罗得岛' }),
  record('ouchy-treaty', 10, '外交', '《乌契条约》结束意土战争', '奥斯曼割让利比亚，意大利获得北非殖民地。',
    '10月15日，意大利与奥斯曼在瑞士乌契（洛桑附近）签订条约，奥斯曼苏丹放弃对的黎波里塔尼亚与昔兰尼加的主权、意大利则归还多德卡尼斯群岛（实际未履行）。意大利由此获得利比亚殖民地，战争中飞机与无线电的实战应用受到各国武官关注，而奥斯曼的虚弱直接诱发了随后的巴尔干战争。',
    'itOuchy', secondaryNote, { day: 15, location: '瑞士 · 乌契' }),
]
