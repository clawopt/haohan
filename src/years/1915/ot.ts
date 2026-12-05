import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1915, 'ottoman')

export const otSources1915 = {
  otDardanelles: { name: '英文维基百科 · Naval operations in the Dardanelles campaign', url: 'https://en.wikipedia.org/wiki/Naval_operations_in_the_Dardanelles_campaign' },
  otArmenian: { name: '英文维基百科 · Armenian genocide', url: 'https://en.wikipedia.org/wiki/Armenian_genocide' },
}

export const otEvents1915: HistoryEvent[] = [
  record('dardanelles-gallipoli-defense', 3, '战役', '奥斯曼军守住达达尼尔与加里波利', '海峡水雷击退舰队，半岛鏖战挡住协约国登陆。',
    '3月18日，英法舰队强闯达达尼尔海峡时触发奥斯曼布下的水雷阵、多艘主力舰触雷沉没，被迫放弃纯海军突破；4月25日协约国转而在加里波利半岛登陆，奥斯曼军在穆斯塔法·凯末尔等指挥下据守高地、反复反击，把联军压制在滩头。这场成功的防御战保住了帝国首都门户，也造就了凯末尔的军事声望，联军最终于1916年初撤离。',
    'otDardanelles', secondaryNote, { day: 18, location: '达达尼尔海峡 · 加里波利', featured: true }),
  record('armenian-deportations', 4, '社会', '亚美尼亚人遭大规模驱逐与屠杀', '战时安纳托利亚东部发生惨烈的人道灾难。',
    '4月24日，青年土耳其党政府在君士坦丁堡逮捕大批亚美尼亚精英，随后以萨勒卡默什战败和通敌嫌疑为由，通过《临时驱逐法》把安纳托利亚东部的亚美尼亚人向叙利亚沙漠强制迁徙，沿途伴随屠杀、饥饿与疾病，遇难者以数十万计（史学界主流估计达百万量级）。这一事件被众多学者和多国议会认定为种族灭绝，土耳其官方至今拒绝这一定性。',
    'otArmenian', secondaryNote, { day: 24, location: '安纳托利亚 · 叙利亚沙漠' }),
]
