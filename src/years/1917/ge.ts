import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1917, 'germany')

export const geSources1917 = {
  geUboat: { name: '英文维基百科 · U-boat campaign (World War I)', url: 'https://en.wikipedia.org/wiki/U-boat_campaign_(World_War_I)' },
  geReichstag: { name: '英文维基百科 · Reichstag Peace Resolution', url: 'https://en.wikipedia.org/wiki/Reichstag_Peace_Resolution' },
  geZimmermann: { name: '英文维基百科 · Zimmermann Telegram', url: 'https://en.wikipedia.org/wiki/Zimmermann_Telegram' },
}

export const geEvents1917: HistoryEvent[] = [
  record('resume-unrestricted-submarine', 2, '军事', '军方孤注一掷恢复无限制潜艇战', '最高统帅部赌六个月困死英国，却把美国拖入战争。',
    '2月1日，在[[hindenburg|兴登堡]]—鲁登道夫最高统帅部坚持下，德国宣布恢复全面无限制潜艇战，不加警告地攻击驶向英伦三岛和协约国海域的一切船只，包括中立国商船。军方判断英国将在六个月内因断粮求和，情愿冒美国参战的风险。潜艇最初确实把协约国商船损失推上高峰，但护航制随后扭转局面，美国则以此为直接理由之一对德宣战，战略豪赌最终满盘皆输。',
    'geUboat', secondaryNote, { day: 1, location: '柏林 · 大西洋', actors: ['hindenburg'] }),
  record('reichstag-peace-resolution', 7, '政治', '帝国议会和平决议与首相更迭', '议会多数谋求妥协和平，军方却继续掌控航向。',
    '7月13日[[bethmann|贝特曼—霍尔维格]]因与最高统帅部冲突被解职，19日中央党、社民党和进步党组成的议会联盟通过《和平决议》，主张“不割地、不赔款”的谅解和平。然而新首相米夏埃利斯只是军方傀儡，决议既无约束效力、也未改变军方主导，反而让最高统帅部决心强化国内控制，“城堡和平”的党派团结彻底瓦解，国内政治沿着军方独裁与民间反战的裂缝加速极化。',
    'geReichstag', secondaryNote, { day: 19, location: '柏林', actors: ['bethmann'] }),
  record('zimmermann-telegram', 3, '外交', '齐默尔曼电报曝光激怒美国', '诱墨攻美的秘密电文成为参战的关键推手。',
    '1月16日外交大臣齐默尔曼向驻墨西哥大使发出密电，许诺如果墨西哥对美结盟参战，德国将帮助其收复得克萨斯、新墨西哥和亚利桑那“失地”。电报被英国情报部门截获破译，3月1日转交美国并公开，舆论哗然，把德国描绘成在美洲后院制造战争的阴谋者。电报与无限制潜艇战叠加，彻底摧毁了美国国内的中立共识，为[[wilson|威尔逊]]4月请求国会宣战铺平了道路。',
    'geZimmermann', secondaryNote, { day: 1, location: '柏林 · 华盛顿' }),
]
