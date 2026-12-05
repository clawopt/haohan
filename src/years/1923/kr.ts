import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1923, 'korea')

export const krSources1923 = {
  krMassacre: { name: '日文维基百科 · 関東大震災', url: 'https://ja.wikipedia.org/wiki/%E9%96%A2%E6%9D%B1%E5%A4%A7%E9%9C%87%E7%81%BD' },
  krProvisional4: { name: '韩国学中央研究院 · 大韩民国临时政府', url: 'https://www.aks.ac.kr/' },
  krRiceExport: { name: '韩国国家记录院 · 日据殖民经济与产米政策', url: 'https://www.archives.go.kr/' },
}

export const krEvents1923: HistoryEvent[] = [
  record('kanto-korean-massacre', 9, '社会', '关东大地震中朝鲜人遭集体虐杀', '流言驱动的私刑与军警默许，暴露殖民歧视的残酷底色。',
    '9月关东大地震后，日本政府和媒体散布“朝鲜人趁乱放火、投毒、暴动”的流言，军警向民间发放武器、组织自警团，在东京、横滨及周边县市设置路障盘查，以日语发音甄别朝鲜人并施以棍棒、刺刀和集体处决，事后官方承认的朝鲜人死者逾6000人，独立运动人士和中国劳工也遭牵连。屠杀被政府长期掩盖、淡化，成为朝鲜民族记忆中与三一运动并列的创伤，也使在日朝鲜人问题和殖民统治的暴力本质被永久记录在案。',
    'krMassacre', secondaryNote, { day: 1, location: '日本关东地区' }),
  record('provisional-govt-factional-realignment', 6, '政治', '上海临时政府路线分化，各派重新整合', '武装斗争、外交独立与苏俄路线的分歧公开化。',
    '1923年，上海大韩民国临时政府在经费枯竭和日本外交施压下艰难维持，议政院内外交独立派、武装斗争派与倾向苏俄的激进派分歧公开，李承晚长期滞留美国、领导权威下降，金九等实务派开始承担总务和警务工作。与此同时，满洲的独立军残部在苏俄、中朝边境重新编组，义烈团继续在京城和东京实施暗杀行动，独立运动从统一法统的幻象转向多中心、多路线并存的格局，为1920年代后期民族唯一党运动和左翼武装的兴起埋下伏笔。',
    'krProvisional4', monthOnlyNote, { location: '上海 · 中国东北 · 苏俄远东' }),
  record('rice-export-and-earthquake-demand', 10, '经济', '震灾需求拉动朝鲜米输出，饥饿输出加剧', '日本本土粮食缺口由殖民地填补，朝鲜农户反受米价上涨之苦。',
    '关东大地震使日本本土关东产粮区和仓储系统严重受损，政府紧急扩大从朝鲜和台湾的稻米征购，朝鲜对日米输出在1923年下半年大幅增加，总督府借势加速产米增殖计划的水利和土地工程。出口激增推高朝鲜本地米价，普通民众被迫更多依赖杂粮和进口廉价米充饥，佃农地租负担不降反升；殖民地经济作为宗主国危机缓冲器的功能再次得到验证，朝鲜农村的赤贫化与日本本土的复兴形成刺眼对照。',
    'krRiceExport', monthOnlyNote, { location: '朝鲜 · 日本关东' }),
]
