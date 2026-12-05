import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote, monthOnlyNote } from '../factory'

const record = createRecorder(1911, 'japan')

export const jpSources1911 = {
  jpTaigyaku: { name: '日文维基百科 · 幸德事件（大逆事件）', url: 'https://ja.wikipedia.org/wiki/%E5%B9%B8%E5%BE%B7%E4%BA%8B%E4%BB%B6' },
  jpTariff: { name: '日文维基百科 · 日英通商航海条约改订与关税自主权', url: 'https://ja.wikipedia.org/wiki/%E9%96%A2%E7%A8%8E%E8%87%AA%E4%B8%BB%E6%A8%A9' },
  jpSaionji: { name: '日文维基百科 · 第二次西园寺内阁', url: 'https://ja.wikipedia.org/wiki/%E8%A5%BF%E5%9C%92%E5%AF%BA%E5%85%AC%E6%9C%9B' },
  jpSeito: { name: '日文维基百科 · 青鞜社', url: 'https://ja.wikipedia.org/wiki/%E9%9D%92%E9%9E%9C' },
  jp105: { name: '日文维基百科 · 105人事件', url: 'https://ja.wikipedia.org/wiki/105%E4%BA%BA%E4%BA%8B%E4%BB%B6' },
}

export const jpEvents1911: HistoryEvent[] = [
  record('taigyaku-execution', 1, '社会', '幸德秋水等十二人被处绞刑', '大逆事件以大规模处决落幕。',
    '1月24日至25日，大审院对“大逆事件”被告执行死刑，[[kotoku|幸德秋水]]、管野须贺等十二人被处绞刑，其余十二人减为无期徒刑。审判程序仓促、株连甚广，明治政府借此压制社会主义与无政府主义运动，日本工人运动由此转入长期低潮，知识界对司法独立的怀疑长期发酵。',
    'jpTaigyaku', secondaryNote, { day: 24, location: '东京', actors: ['kotoku'] }),
  record('tariff-autonomy-treaty', 2, '外交', '日英通商航海条约改订签字', '日本基本恢复关税自主权。',
    '2月21日日本与英国在伦敦签署改订后的通商航海条约，废除不平等条约中的协定关税与片面最惠国条款，英国承认日本自主关税率。随后其他列强陆续跟进换约，标志幕末以来不平等条约体系在外交层面基本清算完成，日本以对等列强身份进入帝国主义竞争。',
    'jpTariff', secondaryNote, { day: 21, location: '英国 · 伦敦' }),
  record('seito-founded', 9, '文化', '《青鞜》创刊，女性解放运动起步', '平冢雷鸟等创办日本第一份女性文学杂志。',
    '9月，平冢雷鸟、保持研子等知识女性创办《青鞜》杂志，发刊词以“元始女性是太阳”相号召，倡导女性自我觉醒、文学表达与社会权利。杂志成为日本近代女性主义（“新女性”）的核心阵地，与白桦派的人道主义思潮相互呼应。',
    'jpSeito', monthOnlyNote, { location: '东京' }),
  record('saionji-cabinet', 8, '政治', '第二次西园寺内阁成立', '桂太郎辞相，政友会重新执政。',
    '在财政整顿与陆军增设师团的争执中，[[katsura|桂太郎]]8月辞职，[[saionji|西园寺公望]]以政友会总裁身份第二次组阁。新内阁延续紧缩财政、延缓扩军的路线，与陆军及山县系元老的矛盾加深，“桂园时代”藩阀与政党交替的平衡开始松动。',
    'jpSaionji', secondaryNote, { location: '东京', actors: ['saionji', 'katsura'] }),
  record('korea-105-incident', 12, '社会', '朝鲜“105人事件”大规模检举', '总督府借暗杀疑案镇压民族与宗教人士。',
    '12月起，[[terauchi|寺内正毅]]总督府以“图谋暗杀朝鲜总督”为名，在朝鲜各地及中国东北逮捕基督教人士、新民会成员与学校教师，先后传讯上千人、起诉一百零五人。案件刑讯逼供、证据薄弱，是武断政治下压制民族教育与教会网络的代表性冤狱，被告多在1912年被判重刑后陆续减罪。',
    'jp105', monthOnlyNote, { location: '朝鲜平壤、汉城等地', actors: ['terauchi'] }),
]
