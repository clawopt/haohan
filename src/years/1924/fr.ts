import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1924, 'france')

export const frSources1924 = {
  frCartel: { name: '英文维基百科 · Cartel des Gauches', url: 'https://en.wikipedia.org/wiki/Cartel_des_Gauches' },
  frOlympics: { name: '英文维基百科 · 1924 Summer Olympics', url: 'https://en.wikipedia.org/wiki/1924_Summer_Olympics' },
  frHerriot: { name: '英文维基百科 · Édouard Herriot', url: 'https://en.wikipedia.org/wiki/%C3%89douard_Herriot' },
  frFranc: { name: '英文维基百科 · French Third Republic', url: 'https://en.wikipedia.org/wiki/French_Third_Republic' },
}

export const frEvents1924: HistoryEvent[] = [
  record('franc-inflation-and-capital-flight', 3, '经济', '法郎汇率持续承压，资本外逃侵蚀财政根基', '鲁尔军费和重建公债的账单，开始在外汇市场上集中到期。',
    '1924年春，法国财政的隐忧集中暴露：鲁尔占领军费远超从德国榨取的实物收益，战后重建依赖的短期国债陆续到期，而议会迟迟无法就增税达成一致，外国投资者和本国储蓄者纷纷把法郎兑换成英镑和黄金，资本外逃使法郎对美元和英镑持续走弱，物价输入性上涨。左翼阵营把危机归咎于“金钱之墙”（200家族）的蓄意破坏，右翼则攻击政府滥支福利。财政困局直接改变了政治日程：普恩加莱虽在鲁尔问题上维持强硬，却在选举中为经济焦虑买单，而法郎的脆弱性将在此后两年持续发酵，直到1926年普恩加莱复出组阁、以铁腕紧缩才暂时稳住货币。',
    'frFranc', monthOnlyNote, { location: '巴黎 · 法国外汇市场' }),
  record('cartel-des-gauches-election-win', 5, '政治', '左翼联盟赢得议会选举，赫里欧组阁', '米勒兰总统被迫辞职，激进社会党人第一次主导共和国政府。',
    '5月11日议会选举第二轮投票，由激进社会党和社会党（工人国际法国支部）组成的左翼联盟大胜，取得众议院约半数席位，[[poincare|普恩加莱]]的国民集团政府垮台。总统米勒兰试图留任并组织右翼内阁，却在左翼罢工和抗议压力下于6月被迫辞职，温和派政客杜梅格当选总统，激进社会党领袖爱德华·赫里欧6月15日出任总理。新政府推行世俗教育、大赦政治犯和对苏和解，但联盟内部激进党与社会党在预算和货币问题上分歧深刻，执政基础并不稳固。这次轮替是法兰西第三共和国左翼力量的第一次全面执政尝试，也把1905年世俗化原则重新推回国家议程。',
    'frCartel', secondaryNote, { day: 11, location: '巴黎 · 法国全境', actors: ['poincare'] }),
  record('paris-olympics-and-winter-games', 5, '文化', '巴黎奥运会举办，“更快、更高、更强”走向大众', '顾拜旦的故乡以现代盛会洗刷战火阴影，奥运村与仪式传统就此定型。',
    '5月4日至7月27日，第八届夏季奥林匹克运动会在巴黎举行，44个国家和地区的3000多名运动员参赛，这是巴黎继1900年后第二次举办奥运，也是一战重创后法国向世界展示恢复力的国家工程。本届赛事首次建成木制奥运村、首次在闭幕式上升起下届主办国旗帜，英国选手亚伯拉罕斯赢得100米金牌的故事后来被拍成电影《烈火战车》；同年1月法国夏蒙尼还举办了被追认的第一届冬季奥运会。顾拜旦倡导的奥林匹克仪式借此完成标准化，体育成为大众媒体时代的新型国际语言，法国的国际形象也在赛事组织中获得可观加分。',
    'frOlympics', secondaryNote, { day: 4, location: '巴黎 · 科龙布体育场' }),
  record('herriot-recognizes-soviet-union', 10, '外交', '法国正式承认苏联，对苏缓和补上关键一环', '赫里欧不顾右派抗议，把现实主义外交推进到莫斯科。',
    '10月28日，赫里欧政府正式给予苏联法律承认，成为继英国、意大利之后又一个与莫斯科建交的西方大国，两国随后互换大使并启动贸易谈判。赫里欧的逻辑与麦克唐纳相似：沙俄持有的法国巨额债权已无追回可能，承认现实政权反而能打开苏联市场、缓解法国的出口和就业压力，并避免德国在对苏合作中独占先机。右派和俄裔债权人集团激烈抗议，认为这是对储户的背叛，承认协定也未能解决旧债悬案。尽管如此，建交使拉巴洛以来的苏德协调之外出现了英法参与的对苏关系网络，欧洲的外交版图在1924年完成了一次不可逆转的重画。',
    'frHerriot', secondaryNote, { day: 28, location: '巴黎 · 莫斯科' }),
]
