import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1912, 'japan')

export const jpSources1912 = {
  jpMeiji: { name: '日文维基百科 · 明治天皇', url: 'https://ja.wikipedia.org/wiki/%E6%98%8E%E6%B2%BB%E5%A4%A9%E7%9A%87' },
  jpTaisho: { name: '日文维基百科 · 大正政变', url: 'https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%AD%A3%E6%94%BF%E5%8B%95' },
  jpKatsura: { name: '日文维基百科 · 第三次桂太郎内阁', url: 'https://ja.wikipedia.org/wiki/%E6%A1%82%E5%A4%AA%E9%83%8E' },
  jpLiterature: { name: '日文维基百科 · 石川啄木', url: 'https://ja.wikipedia.org/wiki/%E7%9F%B3%E5%B7%9D%E5%95%84%E6%9C%A8' },
}

export const jpEvents1912: HistoryEvent[] = [
  record('takuboku-death', 4, '文化', '歌人石川啄木病逝', '贫困中早逝的近代诗与短歌革新者。',
    '4月13日，歌人、诗人石川啄木因肺结核在东京贫病而死，年仅二十六岁。他以口语化的短歌和批判现实的评论闻名，身后出版的《悲伤的玩具》《一握砂》成为日本近代诗歌的经典，其早逝也折射出明治末年底层知识人的困苦。',
    'jpLiterature', secondaryNote, { day: 13, location: '东京' }),
  record('meiji-death', 7, '政治', '明治天皇去世，日本改元大正', '明治时代落幕，皇太子嘉仁即位。',
    '7月30日，明治天皇因尿毒症病逝，享年五十九岁，皇太子嘉仁即位，随即改元“大正”。明治四十四年间日本完成维新、立宪与对外扩张，跻身世界列强；天皇的去世被视为一个时代的终结，军部与政党、元老之间的权力结构在新朝开始重新组合。',
    'jpMeiji', secondaryNote, { day: 30, location: '东京' }),
  record('saionji-cabinet-fall', 12, '政治', '西园寺内阁因军部抗议倒台', '陆军大臣单独辞职，军部大臣武官制显示威力。',
    '12月，[[saionji|西园寺公望]]内阁因陆军大臣上原勇作单独辞职、军部拒绝推荐继任者而总辞。事件凸显“军部大臣现役武官制”允许陆军以不派大臣的方式迫使内阁垮台，政党政治受制于军部的制度弱点暴露，为随后的大正政变与护宪运动埋下导火索。',
    'jpTaisho', monthOnlyNote, { location: '东京', actors: ['saionji'] }),
  record('katsura-third-cabinet', 12, '政治', '第三次桂太郎内阁成立', '藩阀元老复出组阁，引发舆论强烈反弹。',
    '12月21日，元老[[katsura|桂太郎]]第三次受命组阁。他借新皇信任、绕开政党与西园寺系统重新上台，被舆论批评为藩阀干政、闭门政治。东京报纸与市民的反对声浪迅速高涨，直接引发次年打倒桂内阁的“大正政变”，桂园交替的旧平衡走向破裂。',
    'jpKatsura', secondaryNote, { day: 21, location: '东京', actors: ['katsura'] }),
]
