import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'china')

export const cnSources1914 = {
  cnConstitution: { name: '中文维基百科 · 中华民国约法', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%B4%84%E6%B3%95' },
  cnBailang: { name: '中文维基百科 · 白朗起义', url: 'https://zh.wikipedia.org/wiki/%E7%99%BD%E6%9C%97%E8%B5%B7%E4%B9%89' },
  cnNeutrality: { name: '中文维基百科 · 中国与第一次世界大战', url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9C%8B%E8%88%87%E7%AC%AC%E4%B8%80%E6%AC%A1%E4%B8%96%E7%95%8C%E5%A4%A7%E6%88%B0' },
}

export const cnEvents1914: HistoryEvent[] = [
  record('yuan-constitutional-compact', 5, '政治', '袁世凯颁布《中华民国约法》', '以“袁记约法”取代临时约法，确立总统集权。',
    '5月1日，袁世凯公布由约法会议起草的《中华民国约法》，废除责任内阁制，规定总统总揽统治权、有权解散立法院与宣布紧急命令，并废除国务院、设总统府政事堂。配合此前解散国会、停办地方自治，民国初年的议会与内阁制衡被彻底架空，袁世凯向个人独裁迈出关键一步。',
    'cnConstitution', secondaryNote, { day: 1, location: '北京', actors: ['yuanshikai'] }),
  record('bailang-rebellion-end', 8, '军事', '白朗起义失败，领袖病死', '民初最大规模的农民武装被北洋军围剿扑灭。',
    '河南农民白朗率领的武装自1911年起事，以“讨袁”和均贫富为号召，转战豫、鄂、皖、陕、甘五省，一度号称数万，牵动北洋军主力。1914年北洋政府调集重兵围剿并实行清乡，起义军8月间溃散，白朗本人率残部返回河南后战死（一说病死）。起义暴露了北洋统治下农村的深重危机。',
    'cnBailang', monthOnlyNote, { location: '豫鄂皖陕甘五省' }),
  record('wwi-neutrality', 8, '外交', '中国宣布对欧战中立', '北洋政府宣告局外中立，却难阻列强在华交兵。',
    '第一次世界大战爆发后，北京政府8月6日颁布《局外中立条规》，宣布中国保持中立，并要求交战国不得在中国领土、领海交战。但日本随即以英日同盟为名准备对德作战、把战火烧到山东，软弱的中立立场无法约束列强在华军事行动，为日本出兵胶州湾和随后的“二十一条”埋下伏笔。',
    'cnNeutrality', secondaryNote, { day: 6, location: '北京' }),
]
