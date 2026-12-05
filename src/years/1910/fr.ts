import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from './factory'

const record = createRecorder('france')

export const frSources1910 = {
  frFlood: { name: '法国国家图书馆 · 1910年巴黎洪水图片与文献', url: 'https://www.bnf.fr/fr' },
  frFloodGov: { name: '巴黎市政府 · 1910年塞纳河洪水专题', url: 'https://www.paris.fr/' },
  frPension: { name: '法国政府官方法律数据库 · 1910年退休法', url: 'https://www.legifrance.gouv.fr/' },
  frBriand: { name: '英文维基百科 · Aristide Briand', url: 'https://en.wikipedia.org/wiki/Aristide_Briand' },
  frFirebird: { name: '巴黎国家歌剧院 · 《火鸟》首演档案', url: 'https://www.operadeparis.fr/' },
  frStrike: { name: '法国国家档案馆 · 1910年铁路工人罢工', url: 'https://www.archives-nationales.culture.gouv.fr/' },
  frMorocco: { name: '英文维基百科 · French conquest of Morocco', url: 'https://en.wikipedia.org/wiki/French_conquest_of_Morocco' },
}

export const frEvents1910: HistoryEvent[] = [
  record('seine-flood-begins', 1, '社会', '塞纳河暴涨，巴黎大洪水开始', '冬季暴雨叠加融雪，河水倒灌城区。',
    '1910年1月上旬法国中部连降暴雨，塞纳河水位在巴黎段持续抬升。1月21日河水漫堤，奥赛火车站、下水道与地下设施首先受淹，低洼街区交通与供电中断。洪水没有造成巴黎城内大规模直接死亡，但数万居民撤离，地下管线与仓储损失严重。',
    'frFlood', secondaryNote, { day: 21, location: '巴黎' }),
  record('seine-flood-peak', 1, '社会', '塞纳河水位达到峰值', '8.62米水位写下二十世纪最高纪录。',
    '1月28日塞纳河巴黎段水位达到约8.62米，为19世纪以来最高。卢浮宫地下库房、荣军院与众多工厂被淹，街道靠木筏与临时浮桥通行。[[briand|白里安]]政府宣布紧急状态并组织全国赈济，英军与欧洲多国王室致电慰问，巴黎市民的自救照片成为早期新闻摄影的经典题材。',
    'frFloodGov', '水位峰值各测站数字略有差异，采用奥斯特利茨桥常用口径8.62米；灾情统计未并列。', {
      day: 28, location: '巴黎', actors: ['briand'],
    }),
  record('flood-recovery', 2, '社会', '洪水退去后的防疫与重建', '保险理赔与城市排水改造提上日程。',
    '2月上旬河水缓慢归槽，巴黎市政当局组织清淤、消毒与临时住房安置，保险公司理赔积压引发纠纷。这场洪水直接推动此后塞纳河警戒水位制度、地下管网改造与1924年上游水库规划，城市规划开始把百年一遇洪水纳入基础设施标准。',
    'frFloodGov', monthOnlyNote, { location: '巴黎' }),
  record('pension-law', 4, '经济', '工农养老金法通过', '法国第一部面向工人农民的全国性养老保险法。',
    '经过数年辩论，议会4月5日通过工人与农民养老保险法，建立雇主、雇员与国家三方缴费的老年年金制度，年满65岁可领取低额养老金。法案覆盖范围有限、待遇微薄，且农民参保自愿，但它标志法国社会保障从互助会模式迈向国家立法。',
    'frPension', secondaryNote, { day: 5, location: '巴黎 · 波旁宫' }),
  record('firebird-premiere', 6, '文化', '芭蕾舞剧《火鸟》在巴黎首演', '28岁的斯特拉文斯基一夜成名。',
    '佳吉列夫的俄罗斯芭蕾舞团6月25日在巴黎歌剧院首演《火鸟》，由[[stravinsky|斯特拉文斯基]]作曲、福金编舞、卡尔萨文娜主演。取材于俄罗斯民间传说的音乐以大胆配器和节奏震惊巴黎听众，演出结束后斯特拉文斯基多次谢幕，俄罗斯艺术与法国先锋趣味的结合进入高峰。',
    'frFirebird', secondaryNote, { day: 25, location: '巴黎歌剧院', actors: ['stravinsky'] }),
  record('railway-strike', 10, '社会', '铁路工人总罢工爆发', '北方铁路工人带头，全国路网瘫痪。',
    '北方铁路公司工人10月10日率先罢工，要求提高工资、承认工会，罢工迅速蔓延到其他路网，全国铁路运输几近瘫痪。工人总联合会（CGT）把罢工作为反对军事化劳资关系的政治行动，政府则援引1849年关于公共服务的法令准备反制。',
    'frStrike', secondaryNote, { day: 10, location: '法国北部与巴黎' }),
  record('strike-suppressed', 10, '政治', '白里安以征兵令压制铁路罢工', '总理把罢工工人作为预备役军人召回。',
    '[[briand|白里安]]内阁10月中旬下令把罢工的预备役工人征召入伍，以军人身份强制复工，拒绝者按逃兵论处，同时逮捕工会骨干。罢工在军警压力下于10月下旬瓦解，工人几乎一无所获。白里安的“社会派总理”形象在左翼中破产，工人总联合会与激进党关系明显恶化。',
    'frStrike', monthOnlyNote, { location: '巴黎', actors: ['briand'] }),
  record('briand-cabinet-fall', 11, '政治', '白里安内阁总辞后受命重组', '罢工危机引发政府更迭。',
    '铁路罢工的政治后果在议会发酵，[[briand|白里安]]11月2日提出政府总辞，总统法利埃随即再次授权他组阁。第二届白里安政府调整部分部长人选但延续原有路线，社会党拒绝入阁，激进党内部分歧公开，第三共和国“中间派轮换”的脆弱性再次暴露。',
    'frBriand', secondaryNote, { day: 2, location: '巴黎', actors: ['briand'] }),
  record('morocco-tension', 12, '外交', '摩洛哥危机酝酿，法德博弈持续', '法军在非斯周边扩大军事存在。',
    '围绕摩洛哥苏丹国的控制权，法国以保护侨民与平定叛乱为名向非斯方向增派部队，德国则坚持“门户开放”并要求补偿。1910年底双方谈判陷入拉锯，局势在1911年演化为阿加迪尔危机（第二次摩洛哥危机）。法国舆论同时出现扩张殖民与警惕对德战争的两种声音。',
    'frMorocco', monthOnlyNote, { location: '摩洛哥与巴黎' }),
]
