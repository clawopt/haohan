import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'japan')

export const jpSources1914 = {
  jpSiemens: { name: '日文维基百科 · 西门子事件', url: 'https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%BC%E3%83%A1%E3%83%B3%E3%82%B9%E4%BA%8B%E4%BB%B6' },
  jpOkuma: { name: '日文维基百科 · 第二次大隈内阁', url: 'https://ja.wikipedia.org/wiki/%E5%A4%A7%E9%9A%87%E9%87%8D%E4%BF%A1' },
  jpWar: { name: '日文维基百科 · 日本の第一次世界大戦参戦', url: 'https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E3%81%AE%E7%AC%AC%E4%B8%80%E6%AC%A1%E4%B8%96%E7%95%8C%E5%A4%A7%E6%88%A6%E5%8F%82%E6%88%A6' },
  jpTsingtao: { name: '日文维基百科 · 青岛の戦い', url: 'https://ja.wikipedia.org/wiki/%E9%9D%92%E5%B3%B6%E3%81%AE%E6%88%A6%E3%81%84' },
}

export const jpEvents1914: HistoryEvent[] = [
  record('siemens-scandal', 3, '政治', '西门子贿赂事件推倒山本内阁', '海军采购丑闻引发护宪抗议与内阁总辞。',
    '德国西门子、英国维斯塔公司向日本海军高官行贿以获取订单的丑闻经报纸曝光，3月间东京、大阪爆发大规模民众倒阁运动，议会猛烈追责。[[yamamotogonnohyoe|山本权兵卫]]内阁因海军出身、责任难辞而于3月底总辞，事件显示大正护宪舆论对藩阀与军部的监督力量，也为元老重新上台铺路。',
    'jpSiemens', monthOnlyNote, { location: '东京', actors: ['yamamotogonnohyoe'] }),
  record('okuma-second-cabinet', 4, '政治', '大隈重信第二次组阁', '元老复出，对外扩张路线抬头。',
    '4月16日，立宪改进党元老[[okuma|大隈重信]]第二次受命组阁，外务由加藤高明主持。新内阁把欧洲列强深陷大战视为扩张“天佑”，迅速确定借英日同盟对德宣战、夺取德国在山东与太平洋属地的方针，大陆政策在战时获得新的推进窗口。',
    'jpOkuma', secondaryNote, { day: 16, location: '东京', actors: ['okuma'] }),
  record('declare-war-germany', 8, '外交', '日本对德宣战，加入协约国', '以英日同盟为名，伺机夺取德国在远东权益。',
    '8月15日日本向德国发出最后通牒，要求其舰队撤离远东并交出胶州湾租借地，遭拒后于8月23日正式对德宣战，随后又对奥匈宣战。日本参战的真实目标并非欧洲战局，而是趁德国无力东顾，夺取其在山东的租借地与太平洋上的德属岛屿，确立东亚霸权。',
    'jpWar', secondaryNote, { day: 23, location: '东京' }),
  record('siege-of-tsingtao', 11, '战役', '日军攻占青岛，接管德国山东权益', '无视中国中立，登陆龙口并合围胶州湾。',
    '9月日军主力在山东龙口登陆、穿越中国中立区西进，英军一部协同，10月底完成对青岛的合围，11月7日迫使德军投降。日本由此取代德国控制胶州湾与胶济铁路，并在占领区设立军事行政，山东问题成为中日外交的核心争端，直接导向次年的“二十一条”交涉。',
    'jpTsingtao', secondaryNote, { day: 7, location: '山东 · 青岛', featured: true }),
]
