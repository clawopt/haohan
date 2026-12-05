import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1924, 'germany')

export const geSources1924 = {
  geHitlerTrial: { name: '英文维基百科 · Hitler trial', url: 'https://en.wikipedia.org/wiki/Hitler_trial' },
  geDawes: { name: '英文维基百科 · Dawes Plan', url: 'https://en.wikipedia.org/wiki/Dawes_Plan' },
  geElection24: { name: '英文维基百科 · December 1924 German federal election', url: 'https://en.wikipedia.org/wiki/December_1924_German_federal_election' },
}

export const geEvents1924: HistoryEvent[] = [
  record('hitler-trial-turns-propaganda', 2, '政治', '希特勒啤酒馆暴动案开审，法庭变演讲台', '法官给了被告每天数小时的发言时间，审判成了纳粹最好的广告。',
    '2月26日，啤酒馆暴动案在慕尼黑特别人民法庭开审，[[hitler|希特勒]]、鲁登道夫等10名被告被控叛国。巴伐利亚司法系统对民族主义被告异常宽容，允许希特勒在法庭上长时间陈词，他把审讯变成全国直播式的政治宣讲，宣称自己以拯救德国为天职、抨击柏林政府“十一月罪人”，报纸逐日报道使这个巴伐利亚边缘政客第一次成为全国家喻户晓的人物。4月1日希特勒被判五年监禁（实际在兰茨贝格城堡式监狱服刑约九个月、享受单间和访客优待），鲁登道夫则被无罪释放。法庭的轻纵向极右翼传递了清晰信号：在魏玛司法体系内，反共和的叛国行为成本极低，希特勒在狱中口授《我的奋斗》，出狱后即转向合法夺权路线。',
    'geHitlerTrial', secondaryNote, { day: 26, location: '慕尼黑', actors: ['hitler'] }),
  record('dawes-plan-unveiled', 4, '经济', '道威斯计划出台，赔款与美国资本循环启动', '以美国贷款喂德国、德国赔款养英法、英法再还战债的三角机器开始运转。',
    '4月9日，由美国银行家道威斯主持的赔款专家委员会发表报告，即道威斯计划：暂不规定德国赔款总额，第一年赔款10亿金马克并逐年递增，由法国、比利时撤出鲁尔作为前提，德国国家铁路和工业债券作为抵押，同时向德国提供8亿金马克国际贷款以稳定货币和财政。计划把赔款问题从政治对抗转为金融工程，美国资本由此大规模进入德国工业和市政领域，德国工业在1925至1928年迅速恢复并再度超过战前水平。但这套循环完全依赖美国短期资本的持续输入，一旦美国信贷收紧，整个魏玛繁荣将连锁崩塌，1929年大萧条后的崩盘已埋在这份方案的结构里。',
    'geDawes', secondaryNote, { day: 9, location: '伦敦 · 柏林' }),
  record('london-conference-ruhr-evacuation', 8, '外交', '伦敦会议签署道威斯协定，法国承诺撤出鲁尔', '普恩加莱的强制路线让位，协约国重新以协商方式处置德国。',
    '7月至8月，协约国与德国在伦敦召开会议落实道威斯计划，8月16日各方正式签署伦敦协定：德国接受道威斯计划的赔款安排和财政监督，法国、比利时承诺在一年内分批撤出鲁尔，法比军队随后开始撤离、1925年7月全部撤完。会议由英国新上台的工党政府积极斡旋，德国外长[[stresemann|施特雷泽曼]]以履约姿态换取占领结束和外交空间，法国则被迫承认鲁尔冒险的失败、从此放弃单边强制手段。协定是施特雷泽曼“履约修约”路线的第一个重大成果，凡尔赛体系从对抗阶段进入1925年洛迦诺公约的和解窗口期。',
    'geDawes', secondaryNote, { day: 16, location: '伦敦', actors: ['stresemann'] }),
  record('december-election-nazi-decline', 12, '政治', '12月大选纳粹议席腰斩，极端运动陷入低潮', '经济稳定期里街头鼓动失灵，希特勒的合法路线面临冷遇。',
    '12月7日德国举行年内第二次国会大选，结果反映出道威斯计划带来的稳定效应：主张共和的社会民主党、中央党和民主党保持阵地，民族社会主义自由运动（纳粹党当时的参选马甲）议席从5月大选的32席跌到14席、得票率减半，共产党席位也有所下降，右翼的德意志民族人民党却成为最大反对党。[[hitler|希特勒]]此时仍在服刑、纳粹党在多地被禁，党内外弥漫悲观情绪。这次选举证明在通胀终结、就业回升和外交缓和的环境里，极端动员难有市场；但共和国的根基并未夯实，选民对民主的冷漠、司法对右翼的纵容和街头暴力的存量仍在，一旦经济景气逆转，低潮中的纳粹随时可能卷土重来。',
    'geElection24', secondaryNote, { day: 7, location: '柏林 · 德国全境', actors: ['hitler'] }),
]
