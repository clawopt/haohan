import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'austriahungary')

export const ahSources1914 = {
  ahJuly: { name: '英文维基百科 · July Crisis', url: 'https://en.wikipedia.org/wiki/July_Crisis' },
  ahSerbia: { name: '英文维基百科 · Serbian campaign (1914)', url: 'https://en.wikipedia.org/wiki/Serbian_campaign_(1914)' },
}

export const ahEvents1914: HistoryEvent[] = [
  record('july-ultimatum-war', 7, '外交', '七月最后通牒与对塞尔维亚宣战', '斐迪南遇刺后，奥匈把危机推向全面战争。',
    '6月28日皇储斐迪南在萨拉热窝被塞尔维亚民族主义者普林西普刺杀，[[berchtold|贝尔希托德]]外交大臣在德国“空白支票”支持下，于7月23日向塞尔维亚发出故意难以接受的最后通牒，25日塞方几乎全盘接受却仍被挑剔，28日奥匈正式宣战。俄国随即动员、德国卷入，一场局部危机经同盟体系连锁升级为第一次世界大战。',
    'ahJuly', secondaryNote, { day: 23, location: '维也纳 · 贝尔格莱德', actors: ['berchtold'], featured: true }),
  record('serbian-campaign-failure', 12, '战役', '奥匈军入侵塞尔维亚连遭挫败', '三度越境均被击退，贝尔格莱德得而复失。',
    '8月至12月，奥匈军三次渡过德里纳河进攻塞尔维亚，虽于12月初短暂占领贝尔格莱德，但在普特尼克元帅指挥的塞军反击与恶劣地形、流行病夹击下损失惨重，月底被迫弃城撤退。奥匈以优势兵力却打不过弱小的塞尔维亚，暴露其多民族军队的低效，迫使德国日后直接介入巴尔干战线。',
    'ahSerbia', monthOnlyNote, { location: '塞尔维亚 · 贝尔格莱德' }),
]
