import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1918, 'france')

export const frSources1918 = {
  frFoch: { name: '英文维基百科 · Ferdinand Foch', url: 'https://en.wikipedia.org/wiki/Ferdinand_Foch' },
  frAisne: { name: '英文维基百科 · Third Battle of the Aisne', url: 'https://en.wikipedia.org/wiki/Third_Battle_of_the_Aisne' },
  frMarne: { name: '英文维基百科 · Second Battle of the Marne', url: 'https://en.wikipedia.org/wiki/Second_Battle_of_the_Marne' },
  frArmistice: { name: '英文维基百科 · Armistice of 11 November 1918', url: 'https://en.wikipedia.org/wiki/Armistice_of_11_November_1918' },
}

export const frEvents1918: HistoryEvent[] = [
  record('foch-supreme-commander', 3, '军事', '福煦出任协约国联军总司令', '危机催生大战中第一次真正的统一指挥。',
    '3月26日，德军春季攻势撕开英法结合部、盟军面临被分割的危险，协约国杜朗会议任命[[foch|福煦]]负责协调西线联军行动，4月正式授以联军总司令头衔，首次把法、英、美、比各军置于统一战略指挥之下。福煦以预备队机动和纵深弹性防御稳住危机，又在夏季组织协调反攻，统一指挥被证明是协约国摆脱各自为战、赢得战争的关键制度安排。',
    'frFoch', secondaryNote, { day: 26, location: '法国 · 杜朗', actors: ['foch'] }),
  record('third-aisne-crisis', 5, '战役', '第三次埃纳河战役德军再逼巴黎', '“巴黎大炮”轰击首都，法军且战且退。',
    '5月27日，德军在埃纳河方向发动代号“布吕歇尔”的攻势，趁法军预备队北调之机迅速突破贵妇小径一线，一周内推进至马恩河、距巴黎仅约90公里，超远程“巴黎大炮”隔城轰击造成市民恐慌。法军在[[petain|贝当]]调度下以纵深防御消耗敌军锋芒，美军第2、第3师首次大规模投入战斗并在蒂耶里堡顶住德军，攻势的顶点随即成为强弩之末。',
    'frAisne', secondaryNote, { day: 27, location: '法国 · 埃纳河 · 马恩河', actors: ['petain'] }),
  record('second-marne-counteroffensive', 7, '战役', '第二次马恩河反攻扭转战局', '福煦以坦克和预备队打出战争转折点。',
    '7月15日德军发动最后一次大规模进攻，18日[[foch|福煦]]投入大量雷诺FT坦克和法美预备队在马恩河突出部发起决定性反攻，德军被迫撤回埃纳河以北、损失逾十万兵力和大批装备。第二次马恩河战役使战略主动权彻底转入协约国之手，此后德军再未发动大规模进攻，福煦随即规划并发起了决定战争结局的百日攻势。',
    'frMarne', secondaryNote, { day: 18, location: '法国 · 马恩河', actors: ['foch'] }),
  record('clemenceau-armistice-politics', 11, '政治', '克列孟梭主导停战与对德复仇议程', '“老虎”把战争胜利转化为国内政治资本。',
    '11月停战前后，[[clemenceau|克列孟梭]]以铁腕维持战时团结直至最后一刻，并亲自参与贡比涅停战条件的制定，坚持德国必须撤出阿尔萨斯—洛林、交出军备。胜利使他的个人威望达到顶峰，议会以压倒性票数支持其出任巴黎和会法国首席代表，法国舆论普遍要求严厉削弱德国、索取战争赔款和安全保证，克列孟梭将带着这些诉求登上凡尔赛谈判桌。',
    'frArmistice', secondaryNote, { day: 11, location: '巴黎 · 贡比涅', actors: ['clemenceau'] }),
]
