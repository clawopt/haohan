import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'france')

export const frSources1912 = {
  frPoincare: { name: '英文维基百科 · Raymond Poincaré', url: 'https://en.wikipedia.org/wiki/Raymond_Poincar%C3%A9' },
  frFez: { name: '英文维基百科 · Treaty of Fes', url: 'https://en.wikipedia.org/wiki/Treaty_of_Fes' },
  frJoffre: { name: '英文维基百科 · Joseph Joffre', url: 'https://en.wikipedia.org/wiki/Joseph_Joffre' },
}

export const frEvents1912: HistoryEvent[] = [
  record('poincare-president', 1, '政治', '普恩加莱当选共和国总统', '对德强硬派入主爱丽舍宫。',
    '1月17日，总理兼外交部长[[poincare|雷蒙·普恩加莱]]在国民议会选举中当选共和国总统，2月就职。他主张强化法俄同盟、振兴民族主义并对德采取强硬立场，任内积极巩固协约体系、推动恢复三年兵役制，深刻影响了法国在一战前夕的外交与军事路线。',
    'frPoincare', secondaryNote, { day: 17, location: '巴黎 · 凡尔赛', actors: ['poincare'] }),
  record('fez-treaty', 3, '外交', '《非斯条约》确立摩洛哥保护国', '苏丹保留宗教地位，法国掌握实权。',
    '3月30日，摩洛哥苏丹穆莱·阿卜杜勒·哈菲德与法国在非斯签订《非斯条约》，接受法国对摩洛哥的保护权，法国总督掌控行政、军事、财政与外交，苏丹仅保留宗教领袖地位。条约把1911年德法妥协落地，摩洛哥正式沦为法国保护国，法国北非殖民帝国版图基本定型。',
    'frFez', secondaryNote, { day: 30, location: '摩洛哥 · 非斯' }),
  record('joffre-plan17', 12, '军事', '霞飞推进第十七号作战计划', '强调全线进攻的军事学说成型。',
    '1912年间，总参谋长[[joffre|霞飞]]主持修订法军动员与作战方案，逐步形成强调“进攻冲动”、计划战争伊始即向阿尔萨斯—洛林与阿登方向大举反攻的第十七号计划。该计划低估了德军火力与迂回兵力，其进攻崇拜在1914年边境战役中付出沉重代价，但当时被视为振奋民族意志的建军纲领。',
    'frJoffre', monthOnlyNote, { location: '巴黎 · 总参谋部', actors: ['joffre'] }),
]
