import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1918, 'ottoman')

export const otSources1918 = {
  otMegiddo: { name: '英文维基百科 · Battle of Megiddo (1918)', url: 'https://en.wikipedia.org/wiki/Battle_of_Megiddo_(1918)' },
  otMudros: { name: '英文维基百科 · Armistice of Mudros', url: 'https://en.wikipedia.org/wiki/Armistice_of_Mudros' },
  otPashas: { name: '英文维基百科 · Three Pashas', url: 'https://en.wikipedia.org/wiki/Three_Pashas' },
}

export const otEvents1918: HistoryEvent[] = [
  record('megidto-damascus-collapse', 9, '战役', '美吉多战役与大马士革陷落', '艾伦比的骑兵合围摧毁奥斯曼在叙利亚的主力。',
    '9月19日，艾伦比指挥的埃及远征军在巴勒斯坦美吉多平原发动总攻，先以空袭瘫痪奥斯曼军通讯和后方，再以骑兵和阿拉伯起义武装快速穿插，一周内合围两个集团军、俘敌数万，10月1日费萨尔的阿拉伯部队与英军先后进入大马士革。奥斯曼在黎凡特的军事存在土崩瓦解，阿勒颇随即失守，青年土耳其党政府再也无力阻挡协约国向安纳托利亚腹地推进。',
    'otMegiddo', secondaryNote, { day: 19, location: '巴勒斯坦 · 美吉多 · 大马士革' }),
  record('mudros-armistice', 10, '外交', '《穆兹罗斯停战协定》签订', '海峡开放、军队解散，帝国退出大战。',
    '10月30日，奥斯曼代表团在爱琴海利姆诺斯岛穆兹罗斯港的英国战舰上签署停战协定，规定立即停火、开放达达尼尔和博斯普鲁斯海峡、解散大部分军队、铁路和电讯交协约国控制，并允许协约国在必要时占领战略要点。协定条款近乎无条件投降，使海峡和首都伊斯坦布尔面临占领，也为四年后《洛桑条约》之前的瓜分计划（《色佛尔条约》）打开了大门。',
    'otMudros', secondaryNote, { day: 30, location: '利姆诺斯岛 · 穆兹罗斯港' }),
  record('three-pashas-flee', 11, '政治', '青年土耳其党三巨头逃亡', '恩维尔、塔拉特和杰马尔弃国，同盟党内阁垮台。',
    '11月初，主导帝国战时政策的“三巨头”——内政部长塔拉特、战争部长[[enverpasha|恩维尔]]和海军部长杰马尔在停战前夕乘德国军舰逃离伊斯坦布尔，青年土耳其党（同盟进步委员会）政府随即垮台，新内阁向协约国乞和。三巨头的逃亡标志着1908年青年土耳其革命以来的统治集团终结，他们中的塔拉特、杰玛尔后来在海外被亚美尼亚复仇者刺杀，恩维尔则在中亚的巴斯马奇运动中毙命。',
    'otPashas', monthOnlyNote, { location: '伊斯坦布尔', actors: ['enverpasha'] }),
]
