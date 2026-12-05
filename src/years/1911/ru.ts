import type { HistoryEvent } from '../../data'
import { createRecorder, julianNote, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1911, 'russia')

export const ruSources1911 = {
  ruStolypin: { name: '英文维基百科 · Pyotr Stolypin assassination', url: 'https://en.wikipedia.org/wiki/Pyotr_Stolypin' },
  ruKokovtsov: { name: '英文维基百科 · Vladimir Kokovtsov', url: 'https://en.wikipedia.org/wiki/Vladimir_Kokovtsov' },
  ruPotsdam: { name: '英文维基百科 · Potsdam Agreement (1911)', url: 'https://en.wikipedia.org/wiki/Baghdad_Railway' },
  ruMongolia: { name: '英文维基百科 · Mongolian Revolution of 1911', url: 'https://en.wikipedia.org/wiki/Mongolian_Revolution_of_1911' },
}

export const ruEvents1911: HistoryEvent[] = [
  record('stolypin-assassination', 9, '政治', '斯托雷平在基辅遇刺身亡', '改革派首相之死动摇帝制稳定支柱。',
    '9月14日（俄历9月1日），大臣会议主席[[stolypin|彼得·斯托雷平]]在基辅歌剧院观看演出时，被社会革命党人、秘密警察线人博格罗夫枪击，18日伤重不治。刺客身份兼具革命党与保安局背景，真相至今存疑。斯托雷平推行的土地改革与“先安定后改革”路线失去最强执行者，沙皇政权失去一位能在杜马与官僚间维持平衡的强人。',
    'ruStolypin', `遇刺与逝世日期统一采用格里历；${julianNote}`, { day: 14, location: '基辅', actors: ['stolypin'] }),
  record('kokovtsov-premier', 9, '政治', '科科夫佐夫接任大臣会议主席', '财政官僚延续紧缩与土改路线。',
    '斯托雷平遇刺后，曾任财政大臣的[[kokovtsov|科科夫佐夫]]9月受命接任大臣会议主席。他延续土地整理、农民银行贷款与财政平衡政策，但缺乏前任的政治魄力和沙皇的充分信任，在皇后宠臣拉斯普廷与保守贵族的夹击下，政府权威明显走弱。',
    'ruKokovtsov', secondaryNote, { location: '彼得堡', actors: ['kokovtsov'] }),
  record('potsdam-agreement', 8, '外交', '俄德波茨坦协定协调波斯与铁路', '德俄短暂缓和但未撼动协约框架。',
    '8月19日，俄德在波茨坦会谈后达成协定，俄国承认德国在巴格达铁路中的权益并允许其连接波斯境内线路，德国则承认俄国在波斯北部的势力范围。协定意在分化协约国，却因英国反对与俄国舆论疑虑而落实有限，圣彼得堡整体仍留在英法协约轨道内。',
    'ruPotsdam', secondaryNote, { day: 19, location: '德国 · 波茨坦' }),
  record('mongolia-policy', 12, '外交', '俄国支持外蒙古脱离清廷', '以调停之名扩大在蒙势力范围。',
    '趁中国辛亥革命内乱，俄国外交部12月向库伦王公提供军火与庇护，并就外蒙“自治”向北京政府施加外交压力，促成哲布尊丹巴政权宣告独立。俄方随后以1912年《俄蒙协约》取得通商、驻军与顾问特权，把外蒙实际纳入自己的缓冲带，引发中俄长期交涉。',
    'ruMongolia', monthOnlyNote, { location: '彼得堡与库伦' }),
]
