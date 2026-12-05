import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'usa')

export const usSources1915 = {
  usLusitania: { name: '英文维基百科 · Sinking of the RMS Lusitania', url: 'https://en.wikipedia.org/wiki/Sinking_of_the_RMS_Lusitania' },
  usTrade: { name: '英文维基百科 · Economic history of World War I', url: 'https://en.wikipedia.org/wiki/Economic_history_of_World_War_I' },
}

export const usEvents1915: HistoryEvent[] = [
  record('lusitania-sinking', 5, '外交', '“卢西塔尼亚”号被德潜艇击沉', '千余人死亡含百余名美国人，美德关系骤紧。',
    '5月7日，英国库纳德航运公司客轮“卢西塔尼亚”号在爱尔兰外海被德国U-20潜艇不加警告击沉，约1198人罹难，其中包括128名美国人。[[wilson|威尔逊]]政府连续向德国发出照会、要求为非武装民用船只的损失负责并停止无差别潜艇战，美国舆论的亲协约国倾向显著增强，事件成为美德关系恶化、最终走向断交参战的重要节点。',
    'usLusitania', secondaryNote, { day: 7, location: '爱尔兰外海', actors: ['wilson'] }),
  record('wartime-trade-loans', 10, '经济', '对协约国战争贸易与贷款激增', '中立表象下美国经济深度绑定协约国。',
    '随着英国封锁把德国排除在美国市场之外，1915年起美国对英法俄的军火、粮食与钢铁出口猛增，华尔街银行为协约国发行大额公债、提供数十亿美元贷款，而对同盟国的贸易近乎中断。经济利益的单向绑定，使美国的“中立”在事实上日益偏向协约国，也为1917年参战准备了金融与工业基础。',
    'usTrade', monthOnlyNote, { location: '纽约 · 华盛顿' }),
]
