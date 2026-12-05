import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1919, 'germany')

export const geSources1919 = {
  geSpartacus: { name: '英文维基百科 · Spartacist uprising', url: 'https://en.wikipedia.org/wiki/Spartacist_uprising' },
  geWeimar: { name: '英文维基百科 · Weimar National Assembly', url: 'https://en.wikipedia.org/wiki/Weimar_National_Assembly' },
  geBavaria: { name: '英文维基百科 · Bavarian Soviet Republic', url: 'https://en.wikipedia.org/wiki/Bavarian_Soviet_Republic' },
  geVersailles: { name: '英文维基百科 · Treaty of Versailles', url: 'https://en.wikipedia.org/wiki/Treaty_of_Versailles' },
}

export const geEvents1919: HistoryEvent[] = [
  record('spartacist-uprising', 1, '政治', '斯巴达克起义失败，李卜克内西、卢森堡遇害', '社民党政府借自由军团镇压左翼，仇恨贯穿魏玛始终。',
    '1月5日至12日，柏林工人在斯巴达克同盟和独立社会民主党号召下举行总罢工和武装起义，要求建立苏维埃式政权，社民党政府国防部长诺斯克下令由退伍军人组成的自由军团武力镇压，起义被血腥扑灭。15日，德共领袖卡尔·李卜克内西和罗莎·卢森堡被捕后遭私刑杀害、尸体投入运河。社民党与旧军队、自由军团的结盟虽然保住了议会共和国，却在德国工人运动中划下难以弥合的血沟，也让极右翼准军事力量获得合法滋生的空间。',
    'geSpartacus', secondaryNote, { day: 15, location: '柏林' }),
  record('weimar-assembly-ebert', 2, '政治', '魏玛国民议会召开，艾伯特当选总统', '避开动荡柏林，共和宪法在古典名城落地。',
    '2月11日，经普选产生的国民议会在相对平静的魏玛召开，选举社民党人艾伯特为联邦总统、谢德曼为总理，随后通过由法学家普罗伊斯主持起草的《魏玛宪法》，确立议会民主、比例代表制和广泛社会权利。选择魏玛既因柏林秩序未复，也借歌德、席勒的人文传统为新生共和国赋魅。但宪法第48条赋予总统紧急状态独裁权，加上比例代表制导致的政党碎片化，为十几年后合法终结民主留下制度缺口。',
    'geWeimar', secondaryNote, { day: 11, location: '魏玛' }),
  record('bavarian-soviet', 4, '社会', '巴伐利亚苏维埃共和国的短暂实验', '慕尼黑红色共和国在自由军团炮击中覆灭。',
    '4月6日，慕尼黑的革命工人和独立社会民主党人宣布成立巴伐利亚苏维埃共和国，实行银行国有化、工厂委员会和赤卫队武装，奥地利作家、共产党人也参与其中，成为德国南部苏维埃运动的顶峰。柏林社民党政府立即调自由军团和政府军围剿，5月初慕尼黑在巷战和炮击中被攻占，数百人被就地枪决。巴伐利亚的红色实验与镇压使该州成为保守派和纳粹运动的温床，希特勒的政治发迹正从战后的慕尼黑开始。',
    'geBavaria', secondaryNote, { day: 6, location: '慕尼黑' }),
  record('versailles-diktat', 6, '外交', '德国被迫签署凡尔赛和约', '“城下之盟”的屈辱成为共和国长期流血的伤口。',
    '6月28日，在协约国以恢复军事行动相威胁、封锁仍未解除的压力下，德国代表团在凡尔赛宫镜厅签署和约：丧失约13%的领土和全部海外殖民地，陆军限十万、不得拥有空军和潜艇，承担1320亿金马克战争赔款，并接受第231条“战争罪责条款”。德国各党派普遍斥之为“勒令签署的和约”，军方“刀刺在背”神话与民族复仇情绪合流，魏玛共和国从诞生之初就背上了战败与卖国的双重污名。',
    'geVersailles', secondaryNote, { day: 28, location: '凡尔赛宫', featured: true }),
]
