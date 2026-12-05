import type { Entity, Milestone } from '../../data'

const m = (date: string, text: string): Milestone => ({ date, text })
const person = (
  id: string, name: string, lifespan: string, subtitle: string,
  description: string, milestones: Milestone[],
): Entity => ({ id, name, type: '人物', lifespan, subtitle, description, milestones })

// 1915 年新出场的重要人物；大隈重信、袁世凯、孙中山、白里安、霞飞、恩维尔、威尔逊、
// 焦利蒂、墨索里尼等已在前序年份注册，直接复用。
export const entities1915: Entity[] = [
  // ── 中国 · 护国战争 ──
  person('caie', '蔡锷', '1882.12.18—1916.11.08', '云南护国军第一军总司令 · 护国战争领袖', '原名艮寅，字松坡，湖南邵阳人，日本陆军士官学校毕业，民初任云南都督。1915年潜回云南，反对袁世凯称帝，12月25日与唐继尧等宣布云南独立、发动护国战争，率护国军在川南以弱抗强，迫使袁世凯取消帝制。1916年因喉结核赴日就医，病逝于福冈。', [
    m('1882.12.18', '生于湖南邵阳。'), m('1911年', '云南起义后任云南都督。'), m('1915.12.25', '宣布云南独立，发动护国战争。'), m('1916.03', '护国军在川南屡败北洋军，迫袁取消帝制。'), m('1916.11.08', '在日本福冈病逝。'),
  ]),
]
