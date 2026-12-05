import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'japan')

export const jpSources1917 = {
  jpLansing: { name: '日文维基百科 · 石井＝ランシング協定', url: 'https://ja.wikipedia.org/wiki/%E7%9F%B3%E4%BA%95%EF%BC%9D%E3%83%A9%E3%83%B3%E3%82%B7%E3%83%B3%E3%82%B0%E5%8D%94%E5%AE%9A' },
  jpNavy: { name: '日文维基百科 · 第二特務艦隊', url: 'https://ja.wikipedia.org/wiki/%E7%AC%AC%E4%BA%8C%E7%89%B9%E5%8B%99%E8%89%A6%E9%9A%8A' },
  jpGold: { name: '日文维基百科 · 金輸出の禁止', url: 'https://ja.wikipedia.org/wiki/%E9%87%91%E8%BC%B8%E5%87%BA%E3%81%AE%E7%A6%81%E6%AD%A2' },
}

export const jpEvents1917: HistoryEvent[] = [
  record('lansing-ishii-agreement', 11, '外交', '石井—兰辛协定确认在华特殊利益', '美国以模糊措辞妥协，日本获得外交背书。',
    '11月2日，日本特使石井菊次郎与美国国务卿兰辛在华盛顿换文，美国承认日本在中国有“领土邻近之特殊利益”，日本则口头尊重门户开放和中国领土完整。协定措辞含混，双方各取所需地解释：日本将其视为列强对其在华优势的默认，美国则坚持未承认特殊地位。换文暂时缓和了两国在华对立，却在巴黎和会前后成为山东争议的外交伏笔。',
    'jpLansing', secondaryNote, { day: 2, location: '华盛顿' }),
  record('mediterranean-squadron', 4, '军事', '第二特务舰队赴地中海护航', '日本海军首次大规模进入欧洲战场。',
    '应英国多次请求，日本4月编成以巡洋舰“明石”号和驱逐舰队为主的第二特务舰队，远航至马耳他基地承担地中海反潜护航和运兵船护卫任务，至战争结束共护航数百艘舰船、救助数千名遇难者。舰队行动是日本借英日同盟向欧洲投射海军力量的标志性事件，战后日本也以战时贡献为由在国联和太平洋岛屿分赃中争取更大发言权。',
    'jpNavy', monthOnlyNote, { location: '马耳他 · 地中海' }),
  record('gold-export-ban', 9, '经济', '黄金输出禁止与战时金融统制', '景气过热之下日本切断金本位自由兑换。',
    '9月12日，为防止大战景气中的黄金外流、稳定汇率并支撑战时军费，日本政府发布黄金输出（再输出）禁止令，事实上暂停了金本位下的自由兑换。禁令配合外汇与贸易管制把金融资源向军需和出口产业集中，使日本在战争末期维持了出超和财政扩张，但也累积了通货膨胀压力，为1918年米骚动和1920年战后恐慌埋下金融隐患。',
    'jpGold', secondaryNote, { day: 12, location: '东京 · 大阪' }),
]
