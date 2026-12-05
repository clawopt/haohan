import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1912, 'britain')

export const ukSources1912 = {
  ukCoal: { name: '英文维基百科 · 1912 United Kingdom national coal strike', url: 'https://en.wikipedia.org/wiki/1912_United_Kingdom_national_coal_strike' },
  ukTitanic: { name: '英文维基百科 · Sinking of the Titanic', url: 'https://en.wikipedia.org/wiki/Sinking_of_the_Titanic' },
  ukHomeRule: { name: '英文维基百科 · Government of Ireland Act 1914', url: 'https://en.wikipedia.org/wiki/Government_of_Ireland_Act_1914' },
}

export const ukEvents1912: HistoryEvent[] = [
  record('home-rule-bill', 4, '政治', '第三次爱尔兰自治法案提交下院', '自治与联合派的对立走向内战边缘。',
    '4月11日，自由党政府向议会下院提交第三次爱尔兰自治法案，赋予爱尔兰有限的自治议会与行政权。阿斯奎斯内阁借1911年《议会法》削弱上院否决权推动立法，阿尔斯特的新教联合派激烈反对、组织武装志愿军，南北对立不断升级，自治问题在一战爆发前几度逼近内战。',
    'ukHomeRule', secondaryNote, { day: 11, location: '伦敦 · 威斯敏斯特', actors: ['asquith'] }),
  record('titanic-sinking', 4, '社会', '“泰坦尼克”号在北大西洋沉没', '巨轮首航失事，催生国际海事安全制度。',
    '4月15日凌晨，白星航运公司的超级邮轮“泰坦尼克”号在北大西洋撞上冰山后沉没，逾一千五百人遇难，仅约七百人获救。事故暴露救生艇不足、夜间冰情瞭望薄弱与无线电值守漏洞，英美随后召开国际会议，1914年通过《国际海上人命安全公约》（SOLAS），强制配备足够救生艇与二十四小时无线电值守。',
    'ukTitanic', secondaryNote, { day: 15, location: '北大西洋' }),
  record('coal-minimum-wage-act', 3, '经济', '全国煤矿罢工与最低工资法', '百万矿工停工，国家首次为行业设定最低工资。',
    '3月间百万煤矿工人为争取最低工资举行全国大罢工，煤炭供应与铁路运输濒临瘫痪。[[lloydgeorge|劳合·乔治]]主持的政府迅速妥协，议会3月29日通过《煤矿最低工资法》，首次由国家为特定行业依法设定最低工资标准，标志自由党福利与劳工立法再进一步，罢工随之结束。',
    'ukCoal', secondaryNote, { day: 29, location: '英国各煤田', actors: ['lloydgeorge'] }),
]
