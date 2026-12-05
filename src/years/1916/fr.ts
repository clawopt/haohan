import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1916, 'france')

export const frSources1916 = {
  frVerdun: { name: '英文维基百科 · Battle of Verdun', url: 'https://en.wikipedia.org/wiki/Battle_of_Verdun' },
  frSomme: { name: '英文维基百科 · Battle of the Somme', url: 'https://en.wikipedia.org/wiki/Battle_of_the_Somme' },
  frCommand: { name: '英文维基百科 · Robert Nivelle', url: 'https://en.wikipedia.org/wiki/Robert_Nivelle' },
}

export const frEvents1916: HistoryEvent[] = [
  record('verdun-defense', 2, '战役', '贝当临危受命坚守凡尔登', '“圣道”轮转补给撑住被合围的要塞群。',
    '2月25日，即凡尔登开战第四天，[[petain|贝当]]临危受命出任第二集团军司令指挥防御，他整顿纵深防御、规定炮兵优先反制，并把巴勒迪克至凡尔登的唯一公路划为“圣道”，以卡车昼夜轮转输送兵员弹药。法军以轮换制度让各师轮流经受凡尔登熔炉、避免整支部队崩溃，“他们不会通过”成为全国动员口号，凡尔登最终没有陷落，贝当由此成为民族英雄。',
    'frVerdun', secondaryNote, { day: 25, location: '法国 · 凡尔登', actors: ['petain'] }),
  record('somme-french-flank', 7, '战役', '法军在索姆河南翼协同进攻', '福煦指挥的法军用重炮取得战术突破。',
    '7月1日索姆河攻势发起时，法军承担南翼进攻，因炮兵准备充分、步炮协同成熟，初期推进比英军顺利，一度逼近佩罗讷。但随着战役陷入绞肉、凡尔登方向又持续抽血，法军可投入兵力不断减少，战果同样被消耗战吞噬。索姆河与凡尔登两线同时承受的巨大伤亡，使法国兵员储备在1916年底趋于枯竭，为次年尼韦尔攻势后的大规模兵变埋下伏笔。',
    'frSomme', secondaryNote, { day: 1, location: '法国 · 索姆河南翼' }),
  record('nivelle-replaces-joffre', 12, '军事', '霞飞卸任，尼韦尔接任总司令', '马恩河老将退场，攻势崇拜换上新旗手。',
    '12月，[[joffre|霞飞]]因凡尔登与索姆河的惨重消耗失去政府信任，被晋升荣誉性元帅后解除总司令职务，曾在凡尔登以反攻崭露头角的尼韦尔接任法军总司令。尼韦尔鼓吹以“猛烈—暴力—迅速”的炮火弹幕一举突破德军防线，其乐观攻势计划得到白里安政府支持，却将在1917年春季演变成灾难性的尼韦尔攻势和全军性兵变。',
    'frCommand', monthOnlyNote, { location: '巴黎 · 法军总司令部', actors: ['joffre'] }),
]
