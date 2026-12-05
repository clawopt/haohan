import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'japan')

export const jpSources1919 = {
  jpShandong: { name: '日文维基百科 · 山東問題', url: 'https://ja.wikipedia.org/wiki/%E5%B1%B1%E6%9D%B1%E5%95%8F%E9%A1%8C' },
  jpSuffrage: { name: '日文维基百科 · 普通選挙運動', url: 'https://ja.wikipedia.org/wiki/%E6%99%AE%E9%80%9A%E9%81%B8%E6%8C%99' },
  jpBoom: { name: '日文维基百科 · 戦後恐慌', url: 'https://ja.wikipedia.org/wiki/%E6%88%A6%E5%BE%8C%E6%81%90%E6%85%8C' },
}

export const jpEvents1919: HistoryEvent[] = [
  record('shantung-mandate-paris', 4, '外交', '和会裁定日本继承德国山东权益', '以战时密约为据的外交胜利埋下中国五四怒火。',
    '4月30日，巴黎和会四强在日本援引1917年英、法、意战时密约和石井—兰辛换文的压力下，决定把德国在山东的租借地、铁路和一切特权转让给日本，仅由日本口头承诺日后归还主权。日本代表团据此取得外交大胜，但这一决定直接引爆中国五四运动、逼出中国拒签和约，也使日本在国际舆论中被贴上“帝国主义侵夺者”的标签，日美在华矛盾在华盛顿体系构建中进一步表面化。',
    'jpShandong', secondaryNote, { day: 30, location: '巴黎' }),
  record('universal-suffrage-movement', 3, '政治', '普选运动高涨，政党内阁谨慎应对', '米骚动后的民主要求与藩阀防线正面碰撞。',
    '米骚动和大战中壮大的工人、市民阶层推动下，1919年全国普选期成同盟等团体在东京、大阪反复组织集会请愿，要求取消纳税资格限制、实行男子普选，[[hara|原敬]]内阁虽以政党内阁自居，却慑于枢密院和山县有朋等元老压力，仅小幅降低选举纳税门槛、拒绝全面普选。普选诉求要到1925年《普通选举法》才实现，而同年配套的《治安维持法》也预示了民主扩张与治安压制的一体两面。',
    'jpSuffrage', monthOnlyNote, { location: '东京 · 大阪', actors: ['hara'] }),
  record('postwar-inflation-bubble', 8, '经济', '战后景气泡沫化，物价与地价狂飙', '欧洲复工前夜的虚假繁荣孕育1920年恐慌。',
    '1919年日本仍沉浸在大战景气的尾部：海运和出口订单尚未退潮，货币与信贷宽松推动股票、土地和商品价格全面上涨，蚕丝、棉纺和造船企业利润丰厚，新设公司激增。但随着欧洲工业逐步恢复、美国开始收紧货币，出口与运费的拐点正在逼近，过度投机和银行体系的脆弱性不断累积，次年3月的“战后恐慌”将以股价崩盘和银行挤兑戳破泡沫。',
    'jpBoom', monthOnlyNote, { location: '东京 · 大阪' }),
]
