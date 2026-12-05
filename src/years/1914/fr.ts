import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1914, 'france')

export const frSources1914 = {
  frFrontier: { name: '英文维基百科 · Battle of the Frontiers', url: 'https://en.wikipedia.org/wiki/Battle_of_the_Frontiers' },
  frMarne: { name: '英文维基百科 · First Battle of the Marne', url: 'https://en.wikipedia.org/wiki/First_Battle_of_the_Marne' },
  frUnion: { name: '英文维基百科 · Union sacrée', url: 'https://en.wikipedia.org/wiki/Union_sacr%C3%A9e' },
}

export const frEvents1914: HistoryEvent[] = [
  record('union-sacree', 8, '政治', '法国形成“神圣联合”，政府暂迁波尔多', '各派搁置分歧，社会党入阁共赴国难。',
    '8月战争爆发后，法国各政党、工会与教会在总统普恩加莱号召下形成“神圣联合”，社会党首次加入政府、罢工停止，连多年对立的反教会派与天主教徒也以国防为重。9月德军逼近巴黎时，政府短暂南迁波尔多以维持作战指挥，举国团结支撑了战争头几个月的危局。',
    'frUnion', secondaryNote, { day: 26, location: '巴黎 · 波尔多', actors: ['poincare'] }),
  record('plan17-frontier-defeat', 8, '军事', '边境战役与第十七号计划失败', '盲目进攻在德军火力下伤亡惨重。',
    '8月，[[joffre|霞飞]]依据强调进攻的第十七号计划向阿尔萨斯—洛林与阿登方向大举反攻，法军在鲜艳军服与密集队形下遭到德军机枪、重炮的巨大杀伤，边境战役短短半个月损失逾三十万人，被迫全面后撤。进攻崇拜的破产迫使霞飞迅速调整部署、在撤退中重组兵力，为马恩河反攻保留了主力。',
    'frFrontier', secondaryNote, { day: 21, location: '阿登 · 洛林边境', actors: ['joffre'] }),
  record('marne-miracle', 9, '战役', '第一次马恩河会战挡住德军', '加利埃尼征调出租车运兵，巴黎转危为安。',
    '9月5日至12日，[[joffre|霞飞]]抓住德军右翼暴露的战机，命令英法联军在马恩河全线反攻；巴黎卫戍司令加利埃尼紧急征用约六百辆出租车把步兵送上前线，成为战争史上的著名一幕。德军被迫后撤，巴黎解围、施里芬计划破产，法国以马恩河的胜利守住了国家存亡的第一道防线。',
    'frMarne', secondaryNote, { day: 5, location: '法国 · 马恩河', actors: ['joffre'], featured: true }),
]
