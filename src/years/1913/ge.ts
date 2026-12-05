import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'germany')

export const geSources1913 = {
  geArmy: { name: '英文维基百科 · German Army (German Empire)', url: 'https://en.wikipedia.org/wiki/German_Army_(German_Empire)' },
  geZabern: { name: '英文维基百科 · Zabern Affair', url: 'https://en.wikipedia.org/wiki/Zabern_Affair' },
}

export const geEvents1913: HistoryEvent[] = [
  record('army-expansion-law', 7, '军事', '帝国通过扩军法案', '平时陆军兵力大幅增加，应对法俄军备。',
    '7月，帝国议会通过陆军扩充法案，把平时陆军员额提高到约八十七万人并增加常备兵团，以应对法国三年兵役法和俄国的军备恢复。扩军由[[bethmann|贝特曼]]政府与军方共同推动，伴随巨额军事拨款，进一步抬高欧洲大陆的军备水位，使德国在1914年动员时拥有一支规模庞大、训练精良的陆军。',
    'geArmy', secondaryNote, { day: 4, location: '柏林', actors: ['bethmann'] }),
  record('zabern-affair', 11, '政治', '阿尔萨斯扎本事件引发宪政争议', '军队蔑视文官与居民，帝国体制的专横暴露。',
    '11月，阿尔萨斯小镇扎本（萨韦尔讷）的驻军军官辱骂当地居民、非法拘押示威者，军队在街头以刺刀威胁平民，而军方与皇帝拒不容忍批评。帝国议会随后以不信任投票谴责宰相，贝特曼却依靠皇帝支持拒绝下台。事件凸显军队凌驾文官政府、帝国议会缺乏问责能力，加深了南德与新边区对普鲁士军国主义的反感。',
    'geZabern', monthOnlyNote, { location: '阿尔萨斯 · 扎本' }),
]
