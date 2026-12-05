import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1924, 'japan')

export const jpSources1924 = {
  jpKiyoura: { name: '日文维基百科 · 清浦奎吾', url: 'https://ja.wikipedia.org/wiki/%E6%B8%85%E6%B5%A6%E5%9C%AD%E5%90%BE' },
  jpKato24: { name: '日文维基百科 · 加藤高明', url: 'https://ja.wikipedia.org/wiki/%E5%8A%A0%E8%97%A4%E9%AB%98%E6%98%8E' },
  jpUgaki: { name: '日文维基百科 · 宇垣軍縮', url: 'https://ja.wikipedia.org/wiki/%E5%AE%87%E5%9E%A3%E8%BB%8D%E7%B8%AE' },
}

export const jpEvents1924: HistoryEvent[] = [
  record('kiyoura-cabinet-second-protection-movement', 1, '政治', '清浦奎吾内阁上台，第二次护宪运动爆发', '贵族院元老组阁激怒政党，“打倒超然内阁”成为全民口号。',
    '1月7日，在虎门事件后山本权兵卫内阁总辞、政友会总裁高桥是清拒绝组阁的僵局下，枢密院顾问官、74岁的贵族院元老清浦奎吾受命组阁，内阁成员多由贵族院研究会出身者占据，众议院政党被完全排除。政友会、宪政会、革新俱乐部随即联合发起第二次护宪运动，提出“实现政党内阁、打倒特权政治”的口号，各地群众大会和新闻舆论同声响应，清浦内阁干脆解散众议院、把裁决权交给大选。这场运动是大正民主的最后一次高潮，也把政党组阁的“宪政之常道”从政治惯例推向全民共识。',
    'jpKiyoura', secondaryNote, { day: 7, location: '东京' }),
  record('kato-three-party-coalition-cabinet', 6, '政治', '护宪三派大选获胜，加藤高明联立内阁成立', '日本首次真正由众议院多数党组阁，政党内阁时代正式开启。',
    '5月10日第15届众议院大选，护宪三派（宪政会、政友会、革新俱乐部）合计赢得近六成议席，清浦奎吾内阁于6月7日总辞；11日宪政会总裁加藤高明组成三派联立内阁，这是日本历史上首次以众议院第一大党为核心、凭选举胜利而非元老斡旋上台的政党内阁。内阁随后推行陆军裁军、整顿行政和健全财政，并在1925年推动通过《普通选举法》和《治安维持法》这一方向相反的双生子。加藤高明本人虽仍带藩阀外交底色，但政党组阁的宪政惯例由此稳固，直到1932年五·一五事件被军部暴力打断。',
    'jpKato24', secondaryNote, { day: 11, location: '东京' }),
  record('ugaki-army-disarmament', 5, '军事', '宇垣裁军裁并四个师团，陆军以现代化换瘦身', '少了四万人马，却换来坦克、航空兵和学校配属军官的新战力。',
    '在华盛顿条约和财政紧缩压力下，陆军大臣宇垣一成主导1924至1925年度军备整理，解散四个师团、裁减官兵约10万人，同时把节约的经费投入武器现代化：增设坦克队、航空队和高射炮队，更新机枪火炮，并把大批军官配属到全国中学和大学担任军事教官。裁军表面上是文官财政对军部的胜利，实则陆军以数量换质量、完成向近代化合成军队的转型，而学校配属军官制度把军事训练渗透进国民教育，为1930年代的全民动员埋下组织网络。宇垣裁军与海军条约裁军共同构成大正日本“军备收缩、质量优先”的短暂窗口期。',
    'jpUgaki', monthOnlyNote, { location: '东京 · 日本陆军省' }),
]
