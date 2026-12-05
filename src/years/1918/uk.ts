import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1918, 'britain')

export const ukSources1918 = {
  ukSuffrage: { name: '英文维基百科 · Representation of the People Act 1918', url: 'https://en.wikipedia.org/wiki/Representation_of_the_People_Act_1918' },
  ukSpring: { name: '英文维基百科 · German spring offensive', url: 'https://en.wikipedia.org/wiki/German_spring_offensive' },
  ukHundred: { name: '英文维基百科 · Hundred Days Offensive', url: 'https://en.wikipedia.org/wiki/Hundred_Days_Offensive' },
  ukArmistice: { name: '英文维基百科 · Armistice of 11 November 1918', url: 'https://en.wikipedia.org/wiki/Armistice_of_11_November_1918' },
}

export const ukEvents1918: HistoryEvent[] = [
  record('representation-of-people-act', 2, '政治', '人民代表法赋予部分妇女选举权', '战时女性贡献换来英国选举制度的历史性突破。',
    '2月6日，《人民代表法》经国王签署生效，取消选民财产资格限制、把选举权扩大到21岁以上全体男性，并首次赋予30岁以上、拥有财产或与有产者结婚的女性选举权，选民总数从约770万增至2100万。法案是对妇女战时劳动和参政运动的正式回应，女性政治权利的法律闸门就此打开（同龄女性平等选举权要到1928年实现），英国民主基础在战争末期显著扩大。',
    'ukSuffrage', secondaryNote, { day: 6, location: '伦敦' }),
  record('spring-offensive-crisis', 3, '战役', '德军春季攻势把英军逼到海峡边缘', '鲁登道夫孤注一掷，亚眠门户一度洞开。',
    '3月21日，德军从东线抽调兵力后在索姆河方向发动“米夏埃尔”行动，以暴风突击队渗透和弹幕徐进突破英军防线，三周内推进六十多公里、逼近亚眠和海峡港口，英军单日被俘数以万计，遭遇开战以来最严重危机。4月黑格发布“背靠高墙”训令死守，福煦统一协调法英预备队填补缺口，德军攻势最终因补给线拉长、伤亡过百万而衰竭，胜利的天平彻底转向协约国。',
    'ukSpring', secondaryNote, { day: 21, location: '法国 · 索姆河' }),
  record('hundred-days-amiens', 8, '战役', '亚眠战役开启百日反攻', '8月8日被鲁登道夫称为“德军黑暗之日”。',
    '8月8日，英法澳加联军在亚眠方向以数百辆坦克为先导发动突然进攻，一天内突进十余公里、俘获德军数万，鲁登道夫后来称之为“德军黑暗之日”。以此为起点，协约国在福煦统一指挥下发起持续到11月的百日攻势，兴登堡防线被逐段突破，德军士气与后勤同步崩溃，保加利亚、奥斯曼和奥匈相继投降，德国本土的军事失败已成定局。',
    'ukHundred', secondaryNote, { day: 8, location: '法国 · 亚眠' }),
  record('armistice-day', 11, '外交', '贡比涅停战，第一次世界大战结束', '四年零三个月的厮杀在第十一小时停火。',
    '11月11日清晨5时，德国代表团在法国贡比涅森林福煦的列车车厢里签署停战协定，上午11时全线停火，第一次世界大战正式结束。英国举国鸣钟庆祝，却也笼罩在近百万阵亡者的哀痛中。停战要求德军撤出占领区、交出大量武器和舰队，实质上是无条件投降的预演；[[lloydgeorge|劳合·乔治]]政府随即以“绞死德皇”和战后重建为口号投入12月“优惠券选举”，和会博弈即将开场。',
    'ukArmistice', secondaryNote, { day: 11, location: '贡比涅森林 · 伦敦', actors: ['lloydgeorge'], featured: true }),
]
