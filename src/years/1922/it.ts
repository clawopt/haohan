import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1922, 'italy')

export const itSources1922 = {
  itStrike: { name: '英文维基百科 · 1922 Italian general strike', url: 'https://en.wikipedia.org/wiki/1922_Italian_general_strike' },
  itMarch: { name: '英文维基百科 · March on Rome', url: 'https://en.wikipedia.org/wiki/March_on_Rome' },
  itMussolini: { name: '英文维基百科 · Mussolini government', url: 'https://en.wikipedia.org/wiki/Benito_Mussolini' },
}

export const itEvents1922: HistoryEvent[] = [
  record('legalitarian-strike-crushed', 8, '社会', '"法律保障"总罢工被黑衫军粉碎', '工人阶级最后一次自卫性总动员以完败收场。',
    '8月1日，劳动联盟为反对黑衫队对工会和地方政府的持续袭击，宣布举行全国"法律保障"总罢工，但组织仓促、号召不一，许多城市响应寥寥。[[mussolini|墨索里尼]]向政府发出最后通牒、要求限期平息罢工，否则法西斯自行接管公共秩序，黑衫军随即在米兰、热那亚等地接管电车、邮政和市政服务、武力驱散罢工集会。罢工三天后瓦解，自由派政府的无能暴露无遗，法西斯在中产阶级和军队眼中成了唯一能"恢复秩序"的力量，通往罗马的道路实际上已经打开。',
    'itStrike', secondaryNote, { day: 1, location: '米兰 · 热那亚 · 罗马' }),
  record('march-on-rome', 10, '政治', '进军罗马，法西斯以准军事威胁夺取政权', '两万黑衫军兵临城下，国王拒绝戒严、授职墨索里尼。',
    '10月24日法西斯党在那不勒斯大会发出夺权信号，27日夜间约2.6万名黑衫队员分三路向罗马进军、沿途占领邮局、火车站和地方政府，自由派内阁请求国王维克托·伊曼纽尔三世签署戒严令，国王在军方暧昧态度下拒绝签字，29日转而电召[[mussolini|墨索里尼]]组阁，31日墨索里尼率黑衫军进入罗马、就任总理。进军罗马不是武装革命，而是以街头暴力为后盾、经国王合法任命的政权易手，欧洲第一个法西斯政权由此诞生。',
    'itMarch', secondaryNote, { day: 28, location: '那不勒斯 · 罗马', actors: ['mussolini'], featured: true }),
  record('mussolini-confidence-vote', 11, '政治', '墨索里尼获议会全权，混合政府转向独裁', '民主程序亲手为法西斯交出非常权力。',
    '11月，[[mussolini|墨索里尼]]组成由法西斯党、自由派、人民党和民族主义者参加的混合内阁，16日向议会发表施政演说，公然威胁议会"我本可以把这座灰色大厅变成我的黑衫军营地"，随即要求并获得为期一年的财政与行政全权投票。议会中的自由派元老幻想用内阁职位驯服法西斯，竟以306票对116票授权；同月法西斯民兵被正式编入国家武装序列。独裁的法律外壳在民主投票中一件件备齐，意大利议会民主的终结进入倒计时。',
    'itMussolini', monthOnlyNote, { location: '罗马 · 众议院' }),
]
