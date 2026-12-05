import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1913, 'italy')

export const itSources1913 = {
  itElection: { name: '英文维基百科 · 1913 Italian general election', url: 'https://en.wikipedia.org/wiki/1913_Italian_general_election' },
  itLibya: { name: '英文维基百科 · Italian colonization of Libya', url: 'https://en.wikipedia.org/wiki/Italian_colonization_of_Libya' },
}

export const itEvents1913: HistoryEvent[] = [
  record('first-mass-suffrage-election', 10, '政治', '扩大普选后的首次大选', '选民激增，自由派联盟维持优势但根基松动。',
    '10月26日起举行1912年普选改革后的首次大选，选民由约三百万扩至逾八百万人。[[giolitti|焦利蒂]]领导的自由派联盟借助与改良社会党、温和派的合作及地方庇护网络仍赢得多数，但天主教徒首次大规模参选、社会党席位上升，传统自由派的支配地位开始松动，议会政治走向更碎片化的大众动员时代。',
    'itElection', secondaryNote, { day: 26, location: '意大利', actors: ['giolitti'] }),
  record('libya-resistance', 12, '军事', '利比亚内陆抵抗持续，意军困守沿海', '名义兼并后殖民战争远未结束。',
    '1913年意大利虽在《乌契条约》后名义上取得利比亚，但奥斯曼军官与本地萨努西教团组织的抵抗在费赞、的黎波里塔尼亚内陆持续。意军据守沿海城市与据点，依靠封锁和扫荡维持控制，频繁遭遇伏击，速胜的预期落空，殖民占领陷入长期、高成本的绥靖战争。',
    'itLibya', monthOnlyNote, { location: '利比亚内陆' }),
]
