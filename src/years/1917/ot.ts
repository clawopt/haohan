import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'ottoman')

export const otSources1917 = {
  otBaghdad: { name: '英文维基百科 · Fall of Baghdad (1917)', url: 'https://en.wikipedia.org/wiki/Fall_of_Baghdad_(1917)' },
  otJerusalem: { name: '英文维基百科 · Battle of Jerusalem (1917)', url: 'https://en.wikipedia.org/wiki/Battle_of_Jerusalem_(1917)' },
  otFamine: { name: '英文维基百科 · Great Famine of Mount Lebanon', url: 'https://en.wikipedia.org/wiki/Great_Famine_of_Mount_Lebanon' },
}

export const otEvents1917: HistoryEvent[] = [
  record('baghdad-falls', 3, '战役', '巴格达被英军攻占', '库特之仇得报，美索不达米亚防线崩塌。',
    '3月11日，重组后的英印军队在莫德将军指挥下沿底格里斯河反攻，击败奥斯曼第六集团军后进入巴格达，俘虏数千人并缴获大量军需。巴格达失守不仅洗雪了前一年库特投降之耻，也使英国控制美索不达米亚平原核心、获得波斯湾到两河流域的战略纵深，奥斯曼在中东的统治开始全面松动，当地阿拉伯部族的离心倾向进一步增强。',
    'otBaghdad', secondaryNote, { day: 11, location: '美索不达米亚 · 巴格达' }),
  record('jerusalem-surrenders', 12, '战役', '耶路撒冷向英军投降', '艾伦比步行入城，四百年奥斯曼统治终结。',
    '12月9日，艾伦比指挥的埃及远征军在第三次加沙战役突破后攻入巴勒斯坦，奥斯曼守军弃城，耶路撒冷投降。11日艾伦比故意步行而非骑马入城，以示对圣城的尊重并与德皇当年骑马巡访形成对照。巴勒斯坦易手标志着奥斯曼对叙利亚—巴勒斯坦长达四百年的统治实际终结，也让《贝尔福宣言》的犹太人家园承诺开始落地，阿以矛盾的种子就此埋下。',
    'otJerusalem', secondaryNote, { day: 9, location: '巴勒斯坦 · 耶路撒冷' }),
  record('mount-lebanon-famine', 8, '社会', '黎巴嫩山大饥荒饿殍遍野', '封锁、蝗灾与征用叠加造成数十万人死亡。',
    '1917年前后，协约国海上封锁切断黎凡特沿海补给，奥斯曼军政当局的粮食征用、蝗虫灾害和贝鲁特—大马士革铁路优先军运相互叠加，黎巴嫩山地区爆发大饥荒，平民以草根、树皮果腹，疫病伴随营养不良蔓延，估计死亡人数达15万至20万、占当地人口可观比例。饥荒在阿拉伯基督徒与德鲁兹社群中留下深刻创伤，也强化了阿拉伯人对青年土耳其党政权的仇恨。',
    'otFamine', monthOnlyNote, { location: '黎巴嫩山 · 贝鲁特 · 叙利亚' }),
]
