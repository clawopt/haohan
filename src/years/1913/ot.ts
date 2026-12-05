import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1913, 'ottoman')

export const otSources1913 = {
  otCoup: { name: '英文维基百科 · 1913 Ottoman coup d\'état', url: 'https://en.wikipedia.org/wiki/1913_Ottoman_coup_d%27%C3%A9tat' },
  otAdrianople: { name: '英文维基百科 · Second Balkan War', url: 'https://en.wikipedia.org/wiki/Second_Balkan_War' },
  otTreaty: { name: '英文维基百科 · Treaty of Constantinople (1913)', url: 'https://en.wikipedia.org/wiki/Treaty_of_Constantinople_(1913)' },
}

export const otEvents1913: HistoryEvent[] = [
  record('sublime-porte-coup', 1, '政治', '青年土耳其党发动高门政变', '恩维尔等“三雄”以刺杀夺权，建立军人独裁。',
    '1月23日，联合进步委员会的[[enverpasha|恩维尔]]等人率人突袭高门（政府所在地），当场枪杀陆军大臣纳齐姆帕夏、逼迫大维齐尔卡米勒辞职，建立起以恩维尔、塔拉特、杰马尔“三雄”为核心的青年土耳其党集权统治。政变终结了党内自由派的妥协路线，帝国转向强硬的民族主义与军事化改革，以挽救战败后岌岌可危的国家。',
    'otCoup', secondaryNote, { day: 23, location: '君士坦丁堡', actors: ['enverpasha'] }),
  record('recapture-adrianople', 7, '战役', '奥斯曼趁第二次巴尔干战争收复埃迪尔内', '利用保塞反目夺回故都，民族主义声望大振。',
    '第二次巴尔干战争中保加利亚与塞尔维亚、希腊反目，[[enverpasha|恩维尔]]率军7月22日进兵收复此前割让的埃迪尔内（阿德里安堡）。这是奥斯曼在连串惨败中难得的胜利，极大提振了青年土耳其党的民族主义声望，也巩固了恩维尔的军方强人地位，但帝国在欧洲的领土仍较战前大幅缩水。',
    'otAdrianople', secondaryNote, { day: 22, location: '埃迪尔内', actors: ['enverpasha'], featured: true }),
  record('constantinople-treaty', 9, '外交', '《君士坦丁堡条约》确认收复领土', '与保加利亚单独媾和，固化巴尔干新格局。',
    '9月29日，奥斯曼与保加利亚在君士坦丁堡签订条约，保加利亚正式承认埃迪尔内及色雷斯东部归还奥斯曼，双方划定新边界。条约使青年土耳其党政府得以把收复的领土合法化，并腾出手来推进国内集权改革；巴尔干战争至此基本落幕，奥斯曼失去马其顿大部，却保住了海峡与色雷斯桥头堡。',
    'otTreaty', secondaryNote, { day: 29, location: '君士坦丁堡' }),
]
