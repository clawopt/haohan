import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1915, 'japan')

export const jpSources1915 = {
  jp21: { name: '日文维基百科 · 対華21カ条要求', url: 'https://ja.wikipedia.org/wiki/%E5%AF%BE%E8%8F%AF21%E3%82%AB%E6%9D%A1%E8%A6%81%E6%B1%82' },
  jpElection: { name: '日文维基百科 · 第12回衆議院議員総選挙', url: 'https://ja.wikipedia.org/wiki/%E7%AC%AC12%E5%9B%9E%E8%A1%86%E8%AD%B0%E9%99%A2%E8%AD%B0%E5%93%A1%E7%B7%8F%E9%81%B8%E6%8C%99' },
  jpBoom: { name: '日文维基百科 · 大戦景気', url: 'https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%88%A6%E6%99%AF%E6%B0%97' },
}

export const jpEvents1915: HistoryEvent[] = [
  record('twenty-one-demands-issued', 1, '外交', '大隈内阁提出对华“二十一条”', '把战时外交优势转化为在华条约权益。',
    '1月，[[okuma|大隈重信]]内阁外相加藤高明利用欧洲列强无暇东顾、日本已占青岛的有利时机，向中国提出“二十一条”，试图以一次谈判固化并扩大日本在山东、南满、东蒙的权益，甚至借第五号控制中国的财政、军事与警察。强压外交虽在5月逼签民四条约，却激发中国全民反日情绪，也加深了英美对日本独霸中国的警惕。',
    'jp21', secondaryNote, { day: 18, location: '东京 · 北京', actors: ['okuma'] }),
  record('twelfth-general-election', 3, '政治', '第12届众议院选举，执政党获胜', '大隈派借“二十一条”外交声势扩大议席。',
    '3月举行第12届众议院议员选举，执政的立宪同志会（大隈、加藤系统）在政府有利的选举运作和对外强硬的舆论气氛中跃升为第一大党，政友会失去优势。选举结果使大隈内阁一度获得议会支撑，但政坛元老、政党与军部在对华政策和陆军增设师团问题上的矛盾并未消解。',
    'jpElection', secondaryNote, { day: 25, location: '日本' }),
  record('wartime-economic-boom', 7, '经济', '“大战景气”推动出口与海运扩张', '欧洲退出远东市场，日本工业乘势填补空白。',
    '第一次世界大战使欧洲列强的工业与航运转向军需、退出亚洲市场，日本1915年起迎来“大战景气”：海运运费暴涨，造船、纺织、化工与机械出口大幅扩张，贸易由入超转为出超，由债务国变为债权国。经济繁荣壮大了城市资产阶级与工人阶级，也埋下战后通胀与金融危机的隐患。',
    'jpBoom', monthOnlyNote, { location: '日本' }),
]
