import type { Entity, Milestone } from '../../data'

const m = (date: string, text: string): Milestone => ({ date, text })
const person = (
  id: string, name: string, lifespan: string, subtitle: string,
  description: string, milestones: Milestone[],
): Entity => ({ id, name, type: '人物', lifespan, subtitle, description, milestones })

// 1927 年新出场的重要人物；蒋介石、汪精卫、周恩来、叶挺、毛泽东、朱德、托洛茨基、斯大林、
// 白里安、墨索里尼、昭和天皇等均已在往年注册。
export const entities1927: Entity[] = [
  // ── 日本 · 田中义一 ──
  person('tanakagiichi', '田中义一', '1864.06.22—1929.09.29', '日本首相 · 政友会总裁 · 陆军长州阀巨头', '山口县萩市人，陆军士官学校与陆军大学出身，参加甲午战争与日俄战争，历任陆军省要职和原敬、高桥内阁陆军大臣，是长州阀陆军的核心人物。1925年退役后就任政友会总裁，1927年昭和金融恐慌中若槻内阁倒台，他受命组阁并自兼外相，任内召开东方会议、确立强硬对华政策纲领、两次出兵山东，关东军在其任内制造皇姑屯事件；事后因在天皇面前的追责答辩失态、党内离心，1929年内阁总辞，同年9月病逝。', [
    m('1864.06.22', '生于长州藩萩。'), m('1918年', '出任原敬内阁陆军大臣。'), m('1925年', '退役并就任政友会总裁。'), m('1927.04.20', '出任首相兼外相。'), m('1927.06', '召开东方会议，确立对华政策纲领。'), m('1929.09.29', '内阁总辞后不久病逝。'),
  ]),
]
