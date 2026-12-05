import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1920, 'japan')

export const jpSources1920 = {
  jpCrash: { name: '日文维基百科 · 戦後恐慌', url: 'https://ja.wikipedia.org/wiki/%E6%88%A6%E5%BE%8C%E6%81%90%E6%85%8C' },
  jpNikolaevsk: { name: '日文维基百科 · 尼港事件', url: 'https://ja.wikipedia.org/wiki/%E5%B0%BC%E6%B8%AF%E4%BA%8B%E4%BB%B6' },
  jpElection14: { name: '日文维基百科 · 第14回衆議院議員総選挙', url: 'https://ja.wikipedia.org/wiki/%E7%AC%AC14%E5%9B%9E%E8%A1%86%E8%AD%B0%E9%99%A2%E8%AD%B0%E5%93%A1%E7%B7%8F%E9%81%B8%E6%8C%99' },
}

export const jpEvents1920: HistoryEvent[] = [
  record('postwar-panic-crash', 3, '经济', '战后恐慌爆发，股市崩盘与银行挤兑齐至', '大战景气的泡沫在欧洲复工后集中破裂。',
    '3月15日东京股票交易所股价突然暴跌，缫丝、棉纺和造船股领跌，恐慌迅速蔓延至银行体系，地方银行接连发生挤兑、停业，全国数十家银行和数百家公司倒闭。导火索是欧洲工业复工导致日本出口订单和海运运费急冻，叠加1919年信贷过度膨胀、投机盛行；[[hara|原敬]]内阁以日本银行紧急融资和救济贷款稳住金融系统，但长期萧条取代了战时景气，企业兼并加速、劳资纠纷激增，日本经济进入“慢性萧条”的二十年代。',
    'jpCrash', secondaryNote, { day: 15, location: '东京 · 大阪' }),
  record('nikolaevsk-incident', 3, '外交', '尼港事件，日军借故扩大西伯利亚干涉', '侨民遇害成为军部拖延撤兵、强化北满存在的口实。',
    '3月，苏俄远东游击队围攻黑龙江口庙街（尼古拉耶夫斯克）的日军守备队和日本侨民，冲突中包括妇女儿童在内的数百名日本人在谈判破裂后被杀，是为尼港事件。日本政府借机向北满、库页岛北部增兵，宣布占领库页岛北部作为“保障”，把本应随捷克军团撤离而结束的西伯利亚干涉长期化。事件使日苏关系急剧恶化，也让军部擅自扩大出兵的行为再度脱离文官约束，直到1925年日苏建交日军才撤出北库页岛。',
    'jpNikolaevsk', monthOnlyNote, { location: '庙街（尼古拉耶夫斯克）· 库页岛北部' }),
  record('diet-dissolution-14th-election', 5, '政治', '第14次总选举，政友会胜选而普选再受挫', '原敬以解散议会化解普选压力，政党政治胜在保守。',
    '2月众议院审议在野党提出的男子普选案，[[hara|原敬]]内阁动员政友会多数予以否决，并于26日奏请天皇解散众议院；5月10日举行第14次总选举，政友会借助执政优势和地方组织拿下278席、取得绝对多数，宪政会与国民党等在野势力受挫。胜选巩固了日本首个真正政党内阁的地位，却也把普选议题再推后五年，大正民主的扩张始终被藩阀、枢密院与选举纳税门槛层层限制。',
    'jpElection14', secondaryNote, { day: 10, location: '日本全国', actors: ['hara'] }),
]
