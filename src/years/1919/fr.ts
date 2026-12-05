import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'france')

export const frSources1919 = {
  frConference: { name: '英文维基百科 · Paris Peace Conference (1919–1920)', url: 'https://en.wikipedia.org/wiki/Paris_Peace_Conference_(1919%E2%80%931920)' },
  frVersailles: { name: '英文维基百科 · Treaty of Versailles', url: 'https://en.wikipedia.org/wiki/Treaty_of_Versailles' },
  frStrikes: { name: '英文维基百科 · 1919 in France', url: 'https://en.wikipedia.org/wiki/1919_in_France' },
}

export const frEvents1919: HistoryEvent[] = [
  record('paris-conference-chair', 1, '外交', '巴黎和会开幕，克列孟梭任主席', '法国以主战场东道主身份主导战后秩序设计。',
    '1月18日，二十八国代表参加的巴黎和会在法国外交部开幕，[[clemenceau|克列孟梭]]当选会议主席，开幕日特意选在1871年德意志帝国在凡尔赛镜厅加冕的同一地点、同一大厅，象征法国的雪耻。和会实际由法国、英国、美国三巨头（意大利奥兰多边缘参与）把持，法国的核心诉求是收回阿尔萨斯—洛林、在莱茵河建立安全屏障、索取高额赔款并彻底削弱德国，会议组织和议程安排处处体现法国的安全焦虑。',
    'frConference', secondaryNote, { day: 18, location: '巴黎', actors: ['clemenceau'] }),
  record('versailles-signing', 6, '外交', '凡尔赛和约在镜厅签署', '阿尔萨斯—洛林回归，对德安全仍留遗憾。',
    '6月28日——萨拉热窝事件五周年纪念日，对德和约在凡尔赛宫镜厅签字：阿尔萨斯—洛林归还法国，萨尔煤矿由法国开采，莱茵河左岸非军事化并由协约国占领，德国承担战争罪责和巨额赔款。[[foch|福煦]]等军方人物批评条约未能把边界推到莱茵河、不足以保证法国安全，预言“这不是和平，是二十年的休战”；[[clemenceau|克列孟梭]]则在议会以约四分之三多数批准条约，强硬与妥协之间的张力贯穿法国整个20年代。',
    'frVersailles', secondaryNote, { day: 28, location: '凡尔赛宫镜厅', actors: ['clemenceau', 'foch'] }),
  record('postwar-strike-wave', 6, '社会', '八小时工作制诉求引爆全国工潮', '复员工人与工会把革命年代的动员能量带回国内。',
    '受俄国革命和战时工会壮大的影响，1919年春夏法国工人要求落实法律规定的八小时工作制、提高工资并承认工会权利，印刷、纺织、矿工、铁路和码头行业接连罢工，巴黎“五一”游行与警察发生冲突。政府以部分立法让步（八小时工作制法案4月通过）和分化策略平息风潮，罢工潮没有演变为革命，却使社会党与总工会的会员和影响力大增，为1920年社会党图尔代表大会分裂、共产党诞生准备了组织基础。',
    'frStrikes', monthOnlyNote, { location: '巴黎 · 里昂 · 法国工业城市' }),
]
