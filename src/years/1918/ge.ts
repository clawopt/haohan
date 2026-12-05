import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1918, 'germany')

export const geSources1918 = {
  geSpring: { name: '英文维基百科 · German spring offensive', url: 'https://en.wikipedia.org/wiki/German_spring_offensive' },
  geKiel: { name: '英文维基百科 · Kiel mutiny', url: 'https://en.wikipedia.org/wiki/Kiel_mutiny' },
  geNovember: { name: '英文维基百科 · German revolution of 1918–1919', url: 'https://en.wikipedia.org/wiki/German_revolution_of_1918%E2%80%931919' },
  geArmistice: { name: '英文维基百科 · Armistice of 11 November 1918', url: 'https://en.wikipedia.org/wiki/Armistice_of_11_November_1918' },
}

export const geEvents1918: HistoryEvent[] = [
  record('spring-offensive', 3, '战役', '鲁登道夫春季攻势豪赌失败', '东线腾出的兵力仍无法打赢两线接力。',
    '3月21日，[[hindenburg|兴登堡]]—鲁登道夫最高统帅部把东线兵力西调，在索姆河发动代号“米夏埃尔”的春季攻势，随后又在佛兰德斯、埃纳河连续出击，初期渗透战术奏效、前锋再抵马恩河。但德军伤亡逾百万、后备枯竭，协约国在[[foch|福煦]]统一指挥下稳住战线并以7月反攻扭转局面，攻势耗尽了德国最后的战略预备队，失败把陆军总参谋部逼向谋求停战的绝境。',
    'geSpring', secondaryNote, { day: 21, location: '法国西部战线', actors: ['hindenburg'] }),
  record('kiel-mutiny', 11, '社会', '基尔水兵起义点燃十一月革命', '拒绝送死的水兵把兵变变成全国革命。',
    '11月3日，基尔港水兵拒绝执行最高统帅部让公海舰队出海与英国决战的“死亡巡航”命令，起义水兵举着红旗上街、与工人联合成立工兵苏维埃，起义迅速沿港口和铁路向汉堡、不来梅、慕尼黑蔓延，各地德皇政权雪崩式瓦解。基尔兵变本是反战哗变，却成为德国十一月革命的导火索，迫使军方和文官政府同时失去对局势的控制。',
    'geKiel', secondaryNote, { day: 3, location: '基尔 · 北海港口' }),
  record('kaiser-abdication-republic', 11, '政治', '德皇退位，共和国宣告成立', '威廉二世流亡荷兰，第二帝国寿终正寝。',
    '11月9日，柏林工人总罢工和士兵起义已成燎原之势，首相马克斯亲王擅自宣布[[wilhelmii|威廉二世]]退位，社民党人谢德曼在国会窗口宣布成立“德意志共和国”，卡尔·李卜克内西则在另一处宣布“自由社会主义共和国”，两个宣言预示了魏玛初期的血腥对立。威廉二世次日流亡荷兰，霍亨索伦王朝与第二帝国终结，艾伯特领导的社民党临时政府接掌权力。',
    'geNovember', secondaryNote, { day: 9, location: '柏林', actors: ['wilhelmii'], featured: true }),
  record('compiegne-armistice', 11, '外交', '德国签署贡比涅停战协定', '军方把投降责任推给文官，“刀刺在背”神话由此而生。',
    '11月11日，以埃茨贝格尔为首的德国代表团在贡比涅森林福煦专列上签署停战协定，接受撤出全部占领区、交出大量火炮飞机和海军舰艇、释放战俘等苛刻条件，上午11时全线停火。鲁登道夫已在此前辞职，军方刻意让文官承担停战责任，为日后极右翼宣扬的“刀刺在背”谎言——即德军未败于战场、而是被国内政客“背后捅刀”——留下了政治毒种。',
    'geArmistice', secondaryNote, { day: 11, location: '贡比涅森林' }),
]
