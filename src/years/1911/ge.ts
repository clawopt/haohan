import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'germany')

export const geSources1911 = {
  geAgadir: { name: '德国联邦档案馆 · 阿加迪尔危机（豹号事件）', url: 'https://www.bundesarchiv.de/' },
  geMoroccoTreaty: { name: '英文维基百科 · Morocco–Congo Treaty of 1911', url: 'https://en.wikipedia.org/wiki/Morocco%E2%80%93Congo_Treaty_of_1911' },
  geAlsace: { name: '英文维基百科 · Constitution of Alsace-Lorraine (1911)', url: 'https://en.wikipedia.org/wiki/Alsace%E2%80%93Lorraine' },
  geNavy: { name: '德国历史博物馆 · 第二次摩洛哥危机与英德海军竞赛', url: 'https://www.dhm.de/' },
}

export const geEvents1911: HistoryEvent[] = [
  record('panther-agadir', 7, '外交', '“豹号事件”引发阿加迪尔危机', '德国派炮舰摩洛哥示威，欧洲濒临冲突。',
    '7月1日，德国以保护当地德国商人为名，把炮舰“豹号”派往摩洛哥阿加迪尔港，随后巡洋舰“柏林号”接替。[[bethmann|贝特曼-霍尔维格]]政府想借第二次摩洛哥危机逼迫法国割让刚果殖民地作补偿，并试探英法协约的牢固程度。英国公开挺法，德国国际孤立，危机持续四个月。',
    'geAgadir', secondaryNote, { day: 1, location: '摩洛哥 · 阿加迪尔', actors: ['bethmann', 'wilhelmii'] }),
  record('morocco-congo-treaty', 11, '外交', '德法签订摩洛哥—刚果条约', '德国承认法国保护摩洛哥，换得刚果领地。',
    '11月4日德法在柏林签约，德国承认法国对摩洛哥的保护权，法国则把法属刚果的两块领土割让给德国（并入德属喀麦隆）。德国舆论普遍认为所得远不抵外交孤立的代价，[[wilhelmii|威廉二世]]的世界政策威信受挫，英法协约反而因共同对德而更加紧密。',
    'geMoroccoTreaty', secondaryNote, { day: 4, location: '柏林' }),
  record('alsace-lorraine-constitution', 5, '政治', '阿尔萨斯—洛林获得邦级宪法', '帝国直辖领地首次拥有本地议会。',
    '5月帝国议会通过阿尔萨斯—洛林宪法，把这块1871年取得的“帝国直辖领地”提升为接近邦的地位，设立由两级选举产生的本地议会与驻斯特拉斯堡的总督。改革意在缓和当地亲法情绪，但外交、军事与帝国财政仍由柏林掌握，地方自治空间有限。',
    'geAlsace', secondaryNote, { location: '阿尔萨斯—洛林' }),
  record('naval-rivalry', 10, '军事', '英德海军竞赛在危机中加速', '提尔皮茨的造舰计划继续扩张。',
    '阿加迪尔危机使英国确信德国海军是对其海上霸权的直接挑战。10月起，英国海军大臣丘吉尔推动维持“两强标准”、加快超无畏舰建造并重新部署地中海舰队；德国国会内则围绕新一期海军法案争吵，陆上扩军与海上造舰的双重开支开始挤压帝国财政。',
    'geNavy', monthOnlyNote, { location: '柏林与伦敦' }),
]
