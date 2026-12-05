import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1916, 'austriahungary')

export const ahSources1916 = {
  ahAsiago: { name: '英文维基百科 · Asiago offensive', url: 'https://en.wikipedia.org/wiki/Asiago_offensive' },
  ahBrusilov: { name: '英文维基百科 · Brusilov offensive', url: 'https://en.wikipedia.org/wiki/Brusilov_offensive' },
  ahCharles: { name: '英文维基百科 · Charles I of Austria', url: 'https://en.wikipedia.org/wiki/Charles_I_of_Austria' },
}

export const ahEvents1916: HistoryEvent[] = [
  record('asiago-offensive', 5, '战役', '特伦蒂诺攻势先胜后挫', '山地突袭未能压垮意大利，东线却告急。',
    '5月15日，奥匈总参谋部在南蒂罗尔特伦蒂诺方向集中重兵发动惩罚性攻势，企图从高原直下威尼托平原、切断意大利军队主力，初期突破意军防线、逼近阿夏戈高原城镇。但意军退守重组、俄国又应意大利请求提前发动布鲁西洛夫攻势，奥匈被迫抽兵东援，攻势半途而废，多民族军队在两线奔波中损耗更加严重。',
    'ahAsiago', secondaryNote, { day: 15, location: '南蒂罗尔 · 阿夏戈高原' }),
  record('brusilov-collapse', 6, '战役', '布鲁西洛夫攻势下奥军濒临崩溃', '东线四个集团军被撕裂，帝国军力依赖德国输血。',
    '6月起，俄军[[brusilov|布鲁西洛夫]]的多点突破打在奥匈防线上，加利西亚与沃伦的奥军部队整师整师被围歼，被俘人数超过四十万，东线一度退至喀尔巴阡山口。惨败暴露二元帝国多民族军队的忠诚与指挥问题，维也纳被迫把东线主导权交给德国最高统帅部，奥匈在同盟国体系中从伙伴降为附庸，战略自主名存实亡。',
    'ahBrusilov', secondaryNote, { day: 4, location: '加利西亚 · 布科维纳', actors: ['brusilov'] }),
  record('franz-joseph-death-charles', 11, '政治', '弗朗茨·约瑟夫去世，卡尔一世继位', '六十八年统治落幕，新君试图谋和已无力回天。',
    '11月21日，在位六十八年的老皇帝[[franzjoseph|弗朗茨·约瑟夫一世]]因肺炎去世，侄孙卡尔一世继位。年轻的卡尔意识到帝国已被战争拖到悬崖边，暗中通过妻兄波旁-帕尔马的西克斯图斯与协约国接触求和，但受制于德国军事控制和意大利的领土要价，秘密谈判屡屡失败，帝国的多民族离心倾向也已无法靠换君逆转。',
    'ahCharles', secondaryNote, { day: 21, location: '维也纳 · 美泉宫', actors: ['franzjoseph'] }),
]
