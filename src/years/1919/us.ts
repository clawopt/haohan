import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'usa')

export const usSources1919 = {
  usParis: { name: '英文维基百科 · Paris Peace Conference (1919–1920)', url: 'https://en.wikipedia.org/wiki/Paris_Peace_Conference_(1919%E2%80%931920)' },
  usLeague: { name: '英文维基百科 · Treaty of Versailles defeat in the United States Senate', url: 'https://en.wikipedia.org/wiki/Treaty_of_Versailles#Ratification' },
  usProhibition: { name: '英文维基百科 · Eighteenth Amendment to the United States Constitution', url: 'https://en.wikipedia.org/wiki/Eighteenth_Amendment_to_the_United_States_Constitution' },
}

export const usEvents1919: HistoryEvent[] = [
  record('wilson-paris-league', 1, '外交', '威尔逊亲赴巴黎推动国联盟约', '总统首次在任内长期出国，理想主义站上欧洲舞台。',
    '1月，[[wilson|威尔逊]]亲率代表团抵达巴黎和会，成为首位在任内长期滞留欧洲的美国总统，他把创建国际联盟列为十四点的核心和个人事业，主持国联盟约起草委员会，把集体安全、委任统治和民族自决写入盟约。为换取英法支持国联，威尔逊在山东问题、德国赔款和殖民地瓜分上多次妥协，削弱了十四点的道义成色；他带着盟约回国后，却将面对参议院孤立主义的强硬阻击。',
    'usParis', secondaryNote, { day: 18, location: '巴黎', actors: ['wilson'] }),
  record('league-treaty-senate-fight', 9, '政治', '国联条约之争与威尔逊中风倒下', '总统巡回演说失败，美国最终拒绝加入国联。',
    '9月，为争取民意支持凡尔赛和约与国联盟约，[[wilson|威尔逊]]横跨中西部巡回演说八千英里，25日因体力不支返回白宫，10月初严重中风、左侧半身不遂，此后由威尔逊夫人和幕僚代理部分政务。参议院外交委员会主席洛奇带领保留派要求修改盟约第10条的集体防务义务，总统拒绝妥协并呼吁民主党议员否决保留案，11月和约两度未获三分之二批准，美国最终游离于自己倡议建立的国联之外，孤立主义重新主导20年代外交。',
    'usLeague', monthOnlyNote, { location: '华盛顿 · 美国中西部', actors: ['wilson'] }),
  record('prohibition-amendment', 1, '社会', '宪法第十八修正案批准禁酒', '进步主义道德立法开启长达十四年的禁酒时代。',
    '1月16日，内布拉斯加成为第36个批准州，宪法第十八修正案达到四分之三州门槛而生效，禁止在合众国境内制造、销售和运输酒精饮料，10月国会又通过《沃尔斯特德法》细化执法。禁酒是福音派新教、妇女节制运动和进步主义反酒馆政治的胜利，却催生了大规模私酒酿造、黑帮走私和警察腐败，城市移民与乡村清教徒的文化冲突加剧，联邦权力对私人生活的干预也达到前所未有的程度，修正案最终在1933年被第二十一修正案废止。',
    'usProhibition', secondaryNote, { day: 16, location: '华盛顿 · 内布拉斯加' }),
]
