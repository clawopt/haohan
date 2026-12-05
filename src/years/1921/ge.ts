import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1921, 'germany')

export const geSources1921 = {
  geSilesia: { name: '英文维基百科 · Upper Silesia plebiscite', url: 'https://en.wikipedia.org/wiki/Upper_Silesia_plebiscite' },
  geReparations: { name: '英文维基百科 · World War I reparations', url: 'https://en.wikipedia.org/wiki/World_War_I_reparations' },
  geErzberger: { name: '英文维基百科 · Matthias Erzberger', url: 'https://en.wikipedia.org/wiki/Matthias_Erzberger' },
  geSA: { name: '英文维基百科 · Sturmabteilung', url: 'https://en.wikipedia.org/wiki/Sturmabteilung' },
}

export const geEvents1921: HistoryEvent[] = [
  record('upper-silesia-plebiscite-uprising', 3, '政治', '上西里西亚公投与波兰裔起义，领土再遭切割', '凡尔赛自决条款在工业边区演变为民族流血冲突。',
    '3月20日，上西里西亚按凡尔赛和约举行归属公投，约60%选民选择留德，但波兰裔矿工和农民认为投票受到德方压力，5月发动第三次武装起义，控制东部工业区并与德国自卫武装激战。国联最终裁决把上西里西亚约三分之一领土、含大部分煤矿和钢铁厂划归波兰，德国虽保住西部城市和多数人口，却丧失关键工业资源。公投和裁决在德国舆论中被视为又一次“凡尔赛耻辱”，极端民族主义借此大肆攻击共和国“无力护边”。',
    'geSilesia', secondaryNote, { day: 20, location: '上西里西亚' }),
  record('london-ultimatum-reparation-bill', 5, '经济', '伦敦最后通牒确定1320亿金马克赔款', '赔款总额落锤，财政紧缩与恶性通胀的引信被点燃。',
    '5月5日，协约国向德国发出伦敦最后通牒，把战争赔款总额确定为1320亿金马克、分42年偿付，并以占领鲁尔相威胁；维尔特政府被迫接受，8月支付首期赔款后财政压力骤增，帝国银行靠印钞弥补赤字，马克开始加速贬值。赔款问题从此成为魏玛财政的死结：履约派被右翼骂作“投降政客”，抵制派则招来法国的军事威胁，恶性通胀的引信在通牒接受时已被点燃。',
    'geReparations', secondaryNote, { day: 5, location: '伦敦 · 柏林' }),
  record('hitler-party-chairman-sa', 7, '政治', '希特勒出任纳粹党元首，冲锋队成型', '慕尼黑极右小党完成领袖独裁化和准军事化改造。',
    '7月29日，[[hitler|希特勒]]以退党相威胁，迫使纳粹党全国委员会确认其为拥有最后决定权的党首（Führer），确立领袖原则；8月把原本负责会场护卫的“秩序部门”改组为冲锋队（SA），吸收自由军团残部和退伍兵，公开以褐衫制服、棍棒和街头斗殴扩张势力。纳粹党从此由俱乐部式小团体变为纪律化的运动型政党，其触角开始从慕尼黑啤酒屋伸向巴伐利亚军政系统，两年后的啤酒馆暴动已在组织上具备雏形。',
    'geSA', secondaryNote, { day: 29, location: '慕尼黑', actors: ['hitler'] }),
  record('erzberger-assassinated', 8, '社会', '共和派领袖埃尔茨贝格尔遇刺身亡', '“执政团”的政治谋杀使共和国陷入恐怖氛围。',
    '8月26日，签署停战协定、推动财政改革的前财政部长、中央党领袖埃尔茨贝格尔在黑森林散步时，被极右恐怖组织“执政团”成员枪杀。他因主张履行和约、改革帝国财政而长期遭受右翼媒体“叛国者”污名化攻击，凶手却在同伙帮助下逃往匈牙利、多年未受惩处。这是魏玛初期一系列针对共和派政治谋杀的高潮之一，与1922年拉特瑙遇刺遥相呼应，暴露司法系统对极右暴力的系统性纵容。',
    'geErzberger', secondaryNote, { day: 26, location: '黑森林 · 巴特格里斯巴赫' }),
]
