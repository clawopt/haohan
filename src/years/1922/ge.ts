import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1922, 'germany')

export const geSources1922 = {
  geRapallo: { name: '英文维基百科 · Treaty of Rapallo (1922)', url: 'https://en.wikipedia.org/wiki/Treaty_of_Rapallo_(1922)' },
  geRathenau: { name: '英文维基百科 · Assassination of Walther Rathenau', url: 'https://en.wikipedia.org/wiki/Assassination_of_Walther_Rathenau' },
  geHyperinflation: { name: '英文维基百科 · Hyperinflation in the Weimar Republic', url: 'https://en.wikipedia.org/wiki/Hyperinflation_in_the_Weimar_Republic' },
}

export const geEvents1922: HistoryEvent[] = [
  record('rapallo-treaty-soviet-breakthrough', 4, '外交', '《拉巴洛条约》实现德苏建交突围', '拉特瑙以东方外交打破战败国的孤立牢笼。',
    '4月16日，外长[[rathenau|拉特瑙]]在热那亚会议期间与苏俄签订《拉巴洛条约》，两国互相放弃赔款要求、立即建交并互给最惠国待遇，德国得以在凡尔赛体系之外打开外交空间，两军随后秘密开展坦克、航空领域的合作试验。条约是魏玛"履约外交"的最大成果，却被国内极右翼攻击为"犹太人与布尔什维克的阴谋"，拉特瑙本人因此成为恐怖组织的暗杀目标，德国的理性外交空间在内外夹击中不断收窄。',
    'geRapallo', secondaryNote, { day: 16, location: '拉巴洛', actors: ['rathenau'] }),
  record('rathenau-assassinated', 6, '政治', '拉特瑙遇刺，共和派再遭极右恐怖重创', '外交部长当街被机枪射杀，共和国的保卫法随之出台。',
    '6月24日，外长[[rathenau|拉特瑙]]乘车前往外交部途中，被极右组织"执政团"成员投掷手榴弹并以机枪扫射当场身亡，凶手随后在追捕中自杀或被捕。拉特瑙是德国最有威望的犹太裔政治家和工业家，遇刺引发全国数十万工人游行抗议，政府趁机通过《保卫共和国法》，严惩针对共和政体的阴谋活动。然而司法系统对右翼罪犯依旧量刑畸轻，民族主义媒体的反犹宣传也未被遏制，仇恨政治继续侵蚀魏玛民主的根基。',
    'geRathenau', secondaryNote, { day: 24, location: '柏林', actors: ['rathenau'] }),
  record('hyperinflation-accelerates', 7, '经济', '马克恶性通胀失控，货币体系濒临崩溃', '赔款、印钞与鲁尔危机预期把马克推入深渊。',
    '1922年下半年，德国未能及时交付木材等实物赔款，法国扬言占领鲁尔，外国资本撤离、国际收支恶化，帝国银行靠加速印钞填补财政窟窿，马克对美元汇率从年初约320比1暴跌到年底约7000比1，物价以周甚至以日翻倍，中产阶级的储蓄、债券和保险金被迅速掏空，实物交易和外币计价重新流行。恶性通胀虽在1923年鲁尔占领期间达到天文数字，但其失控的全部机制——赤字货币化、信用扩张和信任崩塌——在1922年已经成型。',
    'geHyperinflation', monthOnlyNote, { location: '柏林 · 德国全境' }),
]
