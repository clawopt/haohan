import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'germany')

export const geSources1915 = {
  geUboat: { name: '英文维基百科 · U-boat campaign (World War I)', url: 'https://en.wikipedia.org/wiki/U-boat_campaign_(World_War_I)' },
  geGas: { name: '英文维基百科 · Second Battle of Ypres', url: 'https://en.wikipedia.org/wiki/Second_Battle_of_Ypres' },
  geBlockade: { name: '英文维基百科 · Blockade of Germany (1914–1919)', url: 'https://en.wikipedia.org/wiki/Blockade_of_Germany_(1914%E2%80%931919)' },
}

export const geEvents1915: HistoryEvent[] = [
  record('unrestricted-submarine-warfare', 2, '军事', '德国发动无限制潜艇战', '把不列颠周边划为战区，中立国航运受到威胁。',
    '2月4日德国宣布不列颠群岛周边海域为战区，自2月18日起潜艇可不加警告地袭击该区域内的商船，企图以潜艇绞杀英国的海上补给。无差别攻击危及包括中立国在内的民用船只，5月英国客轮“卢西塔尼亚”号被击沉、大批美国人遇难，引发美国强烈抗议，德国后来一度被迫限制潜艇战，也为1917年美国参战埋下怨恨。',
    'geUboat', secondaryNote, { day: 4, location: '大西洋 · 不列颠周边海域' }),
  record('ypres-poison-gas', 4, '战役', '第二次伊普尔战役首大规模用毒气', '氯气开启化学战，前线伦理与技术为之一变。',
    '4月22日，德军在比利时伊普尔战线向法属殖民地军队阵地释放约160吨氯气，黄绿色烟雾造成数千人中毒、防线出现巨大缺口，这是现代战争中首次大规模使用化学武器。德军因预备队不足未能扩大战果，协约国随后赶制防毒面具并发展自己的化学武器，毒气战此后成为贯穿大战、贻害深远的新型战争形态。',
    'geGas', secondaryNote, { day: 22, location: '比利时 · 伊普尔' }),
  record('blockade-rationing', 11, '经济', '海上封锁下德国开始粮食统制', '英国封锁奏效，国内物资配给与替代经济起步。',
    '英国皇家海军对北海的远距离封锁切断了德国的海外原料与粮食进口，1915年起政府陆续实行粮食管制、面包配给和“替代材料”动员，征用城市空地种植蔬菜。封锁使化肥与饲料短缺、农业减产，平民营养恶化，到1916—1917年的“萝卜之冬”演变为严重饥荒，成为国内士气崩溃的重要根源。',
    'geBlockade', monthOnlyNote, { location: '德国' }),
]
