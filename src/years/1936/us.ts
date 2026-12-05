import type { Category, HistoryEvent } from '../../data'

// 1936 年美国：9—12 月逐月国别记录，由原 src 平铺月度文件迁入并按国家合并；
// 各月 record 闭包与事件 id（sep36/oct36/nov36/dec36 前缀）逐字保留，不切换工厂规则。
// ===== 9 月（原 usaSeptember1936.ts） =====
// September 1936 in the United States: a drought fireside chat, the Yankees
// clinching the pennant, Fred Perry at Forest Hills, and a Cape Hatteras hurricane.
const usaSeptember1936Sources = {
  septUsDec: { name: 'Wikipedia · September 1936', url: 'https://en.wikipedia.org/wiki/September_1936' },
  septUsTennis: { name: 'Wikipedia · 1936 U.S. National Championships – Men\'s Singles', url: 'https://en.wikipedia.org/wiki/1936_U.S._National_Championships_%E2%80%93_Men%27s_Singles' },
  septUsHurricane: { name: 'Wikipedia · 1936 Atlantic hurricane season', url: 'https://en.wikipedia.org/wiki/1936_Atlantic_hurricane_season' },
}

type SourceIdSep = keyof typeof usaSeptember1936Sources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep36-us-${id}`, year: 1936, month: 9, country: 'usa', day,
    date: `1936年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaSeptember1936Events: HistoryEvent[] = [
  recordSep('fireside-chat-drought', 6, '政治', '罗斯福就干旱发表炉边谈话', '美国 · 华盛顿',
    '罗斯福通过炉边谈话说明联邦政府应对干旱的措施。',
    '9月6日，罗斯福总统就持续干旱发表炉边谈话，说明联邦政府在救济、农业与水利方面的应对措施。此前9月3日，罗斯福在艾奥瓦州得梅因与包括共和党候选人兰登在内的六位州长会面，讨论旱情。\n\n炉边谈话是罗斯福直接向公众沟通政策的重要方式，不等于旱情当天缓解；具体援助计划、受灾范围与各州执行须据联邦档案。本条只记谈话。',
    'septUsDec',
    '1936年9月事件汇编记9月3日罗斯福与六位州长讨论旱情、9月6日就干旱发表炉边谈话；谈话全文与援助细节未逐条核对。',
    ['septUsDec'], ['roosevelt']),
  recordSep('yankees-pennant', 9, '文化', '纽约洋基队夺得美联冠军', '美国 · 纽约',
    '洋基队横扫克利夫兰印第安人双赛，提前锁定美国联盟冠军。',
    '9月9日，纽约洋基队在双赛中分别以11比3、12比9击败克利夫兰印第安人，提前锁定1936年美国联盟冠军。洋基队随后在10月世界大赛中以4比2击败纽约巨人队夺冠。\n\n夺得美联冠军是1936年棒球赛季的重要节点，不等于世界大赛冠军当天确定；季后赛与系列赛在此后展开。具体战绩、球员数据与观众人数须据棒球档案。本条只记锁定美联冠军。',
    'septUsDec',
    '1936年9月事件汇编与1936年世界大赛资料记9月9日洋基队双赛横扫印第安人、锁定美联冠军；战绩与球员数据未逐条核对。',
    ['septUsDec'], []),
  recordSep('fred-perry', 12, '文化', '弗雷德·佩里赢得美国全国网球锦标赛', '美国 · 纽约 · 森林山',
    '英国选手弗雷德·佩里击败唐·巴奇，成为首位赢得该赛事男单冠军的外国选手。',
    '9月12日，英国选手弗雷德·佩里在美国全国网球锦标赛男单决赛中击败美国选手唐·巴奇，成为首位赢得该赛事男单冠军的外国选手。佩里在此前已多次获得温布尔登冠军。\n\n夺冠是1930年代网球史的重要节点，也反映美国赛事国际化程度的提高；具体比分、赛程与观众人数须据网球档案。本条只记夺冠。',
    'septUsTennis',
    '1936年美国全国网球锦标赛资料与9月事件汇编记9月12日佩里击败巴奇夺冠、为首位外国男单冠军；比分与赛程未逐条核对。',
    ['septUsDec'], []),
  recordSep('hatteras-hurricane', 18, '社会', '飓风袭击哈特拉斯角', '美国 · 北卡罗来纳 · 哈特拉斯角',
    '飓风袭击美国东海岸哈特拉斯角，造成重大破坏。',
    '9月18日，一场热带飓风袭击美国东海岸北卡罗来纳州的哈特拉斯角，造成重大破坏。飓风影响沿海航运、房屋与基础设施，是1936年大西洋飓风季的一次严重灾害。\n\n飓风是1936年美国东海岸的自然灾害节点，具体风速、伤亡与损失须据气象与地方档案。本条只记袭击与破坏。',
    'septUsHurricane',
    '1936年大西洋飓风季资料与9月事件汇编记9月18日飓风袭击哈特拉斯角、造成重大破坏；风速、伤亡与损失数字未逐条核对。',
    ['septUsDec'], []),
]

// ===== 10 月（原 usaOctober1936.ts） =====
// October 1936 in the United States: the World Series, Boulder Dam power,
// Al Smith's defection, and Roosevelt's Madison Square Garden speech.
const usaOctober1936Sources = {
  oct36UsDec: { name: 'Wikipedia · October 1936', url: 'https://en.wikipedia.org/wiki/October_1936' },
  oct36UsSeries: { name: 'Wikipedia · 1936 World Series', url: 'https://en.wikipedia.org/wiki/1936_World_Series' },
  oct36UsDam: { name: 'Wikipedia · Hoover Dam', url: 'https://en.wikipedia.org/wiki/Hoover_Dam' },
  oct36UsElection: { name: 'Wikipedia · 1936 United States presidential election', url: 'https://en.wikipedia.org/wiki/1936_United_States_presidential_election' },
}

type SourceIdOct = keyof typeof usaOctober1936Sources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct36-us-${id}`, year: 1936, month: 10, country: 'usa', day,
    date: `1936年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaOctober1936Events: HistoryEvent[] = [
  recordOct('al-smith-endorsement', 1, '政治', '阿尔·史密斯公开支持兰登', '美国 · 纽约',
    '民主党前总统候选人阿尔·史密斯发表广播讲话，转而支持共和党候选人兰登。',
    '10月1日，1928年民主党总统候选人阿尔·史密斯发表全国广播讲话，宣布支持共和党候选人阿尔夫·兰登，与罗斯福决裂。史密斯是纽约州政治的重要人物，他的倒戈反映新政联盟内部的分歧。\n\n这次表态是1936年选战中的政治事件，不等于民主党基层大规模倒戈；具体演讲内容、支持者反应与各州选情须据选举档案。本条只记公开支持。',
    'oct36UsDec',
    '1936年10月事件汇编记10月1日阿尔·史密斯发表广播讲话支持兰登；演讲全文与选情数据未逐条核对。',
    ['oct36UsElection'], []),
  recordOct('world-series', 6, '文化', '纽约洋基队赢得1936年世界大赛', '美国 · 纽约',
    '纽约洋基队以4比2击败纽约巨人队，赢得1936年世界大赛冠军。',
    '10月6日，纽约洋基队在第六场以13比5击败纽约巨人队，以总比分4比2赢得1936年世界大赛冠军。系列赛中洋基队曾在第二场攻下18分，创下球队在世界大赛单场得分纪录。\n\n世界大赛是1936年美国职业体育与大众文化的重要事件，乔·迪马吉奥等球员在这一年受到关注。具体比赛数据、球员表现与观众人数须据棒球档案；本条只记夺冠。',
    'oct36UsSeries',
    '1936年世界大赛条目与10月事件汇编记10月6日洋基队第六场13比5获胜、总比分4比2夺冠；比赛数据与观众人数未逐条核对。',
    ['oct36UsDec'], []),
  recordOct('boulder-dam-power', 9, '经济', '胡佛水坝开始发电', '美国 · 内华达、亚利桑那交界',
    '博尔德水坝（胡佛水坝）开始发电，为美国西南部提供电力。',
    '10月9日，博尔德水坝（今胡佛水坝）开始发电。水坝位于科罗拉多河上，是1930年代美国大型公共工程与水利、电力建设的重要标志，为西南部城市与农业提供电力。\n\n开始发电是工程节点，不等于全部机组当天投入运行；后续机组、输电线路与工程完工在1930年代后期继续。具体首台机组、发电量与工程记录须据垦务局档案。本条只记开始发电。',
    'oct36UsDam',
    '胡佛水坝条目与1936年10月事件汇编记10月9日开始发电；首台机组、发电量与工程记录未逐条核对。',
    ['oct36UsDec'], []),
  recordOct('madison-square-garden-speech', 31, '政治', '罗斯福在麦迪逊广场花园发表竞选演说', '美国 · 纽约',
    '罗斯福在麦迪逊广场花园发表竞选演说，抨击“经济保皇派”。',
    '10月31日，罗斯福在纽约麦迪逊广场花园发表竞选演说，抨击反对新政的“经济保皇派”，表示“我欢迎他们的仇恨”。演说成为1936年选战中最具动员力的讲话之一，数日后罗斯福以压倒性优势连任。\n\n演说是竞选活动的高潮，不等于所有听众支持新政；具体演讲文本、现场规模与舆论反应须据竞选档案。本条只记演说。',
    'oct36UsElection',
    '1936年美国总统选举资料记10月31日罗斯福在麦迪逊广场花园发表竞选演说；演讲全文与现场记录未逐条核对。',
    ['oct36UsDec'], ['roosevelt']),
]

// ===== 11 月（原 usaNovember1936.ts） =====
// November 1936 in the United States: Roosevelt's landslide re-election, the
// Bay Bridge, the relaunch of Life, and a Rachmaninoff premiere.
const usaNovember1936Sources = {
  nov36UsDec: { name: 'Wikipedia · November 1936', url: 'https://en.wikipedia.org/wiki/November_1936' },
  nov36UsElection: { name: 'Wikipedia · 1936 United States presidential election', url: 'https://en.wikipedia.org/wiki/1936_United_States_presidential_election' },
  nov36UsBridge: { name: 'Wikipedia · San Francisco–Oakland Bay Bridge', url: 'https://en.wikipedia.org/wiki/San_Francisco%E2%80%93Oakland_Bay_Bridge' },
  nov36UsLife: { name: 'Wikipedia · Life (magazine)', url: 'https://en.wikipedia.org/wiki/Life_(magazine)' },
}

type SourceIdNov = keyof typeof usaNovember1936Sources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov36-us-${id}`, year: 1936, month: 11, country: 'usa', day,
    date: `1936年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaNovember1936Events: HistoryEvent[] = [
  recordNov('roosevelt-reelected', 3, '政治', '罗斯福以压倒性优势连任总统', '美国 · 全国',
    '罗斯福在1936年总统选举中赢得46个州，以压倒性优势连任。',
    '11月3日，美国举行总统选举。民主党候选人富兰克林·罗斯福击败共和党候选人阿尔夫·兰登，赢得46个州、523张选举人票，以压倒性优势连任。这次选举是美国历史上选举人票差距最大的选举之一。\n\n选举结果反映新政联盟在工人、城市选民与少数族裔中的支持，也为罗斯福第二任期的行政改革与外交政策提供政治基础。具体普选票数、各州结果与国会席位须据选举档案；本条只记选举结果。',
    'nov36UsElection',
    '1936年美国总统选举资料与11月事件汇编记11月3日罗斯福赢得46州、523张选举人票；普选票与各州细节未逐条核对。',
    ['nov36UsDec'], ['roosevelt']),
  recordNov('bay-bridge-opens', 12, '经济', '旧金山—奥克兰海湾大桥通车', '美国 · 旧金山',
    '连接旧金山与奥克兰的海湾大桥建成通车。',
    '11月12日，旧金山—奥克兰海湾大桥建成通车，连接旧金山半岛与东湾奥克兰。大桥是当时世界上最长的跨海大桥之一，显著改善了湾区交通与通勤，也成为1930年代美国公共工程的重要标志。\n\n大桥通车是区域交通与经济节点，不等于所有配套道路当天完成；具体造价、工期与技术细节须据交通档案。本条只记通车。',
    'nov36UsBridge',
    '海湾大桥条目与1936年11月事件汇编记11月12日通车；造价、工期与工程细节未逐条核对。',
    ['nov36UsDec'], []),
  recordNov('rachmaninoff-premiere', 6, '文化', '拉赫玛尼诺夫第三交响曲在费城首演', '美国 · 费城',
    '拉赫玛尼诺夫《第三交响曲》由费城交响乐团首演，斯托科夫斯基指挥。',
    '11月6日，拉赫玛尼诺夫《A小调第三交响曲》（作品44）在费城首演，由莱奥波德·斯托科夫斯基指挥费城交响乐团。作品是拉赫玛尼诺夫晚年重要交响创作，首演后评价不一，随后逐渐进入常演曲目。\n\n首演是美国音乐生活的重要节点，不等于作品当天获得一致好评；具体排练、评论与录音须据乐团档案。本条只记首演。',
    'nov36UsDec',
    '1936年11月事件汇编记11月6日拉赫玛尼诺夫第三交响曲由费城交响乐团首演、斯托科夫斯基指挥；评论与乐团档案未逐条核对。',
    [], []),
  recordNov('life-relaunch', 23, '文化', '《生活》杂志以图片周刊形式复刊', '美国 · 纽约',
    '亨利·卢斯创办的《生活》图片周刊首次出版。',
    '11月23日，亨利·卢斯旗下的《生活》（Life）以图片周刊形式在纽约复刊，首期以照片报道为核心，开创了美国大型图片新闻杂志的模式。杂志此后影响了20世纪新闻摄影与大众视觉文化。\n\n复刊是新闻与摄影文化节点，不等于图片周刊立即成为全国性媒体；首期印量、摄影师与后续发行须据出版档案。本条只记复刊。',
    'nov36UsLife',
    '《生活》杂志条目与1936年11月事件汇编记11月23日图片周刊首期出版；首期印量与发行数据未逐条核对。',
    ['nov36UsDec'], []),
]

// ===== 12 月（原 usaDecember1936.ts） =====
// December 1936 in the United States: the Buenos Aires peace conference, the
// Nobel Prize for O'Neill, the NFL championship, and the Heisman Trophy.
const usaDecember1936Sources = {
  dec36UsDec: { name: 'Wikipedia · December 1936', url: 'https://en.wikipedia.org/wiki/December_1936' },
}

type SourceIdDec = keyof typeof usaDecember1936Sources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec36-us-${id}`, year: 1936, month: 12, country: 'usa', day,
    date: `1936年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['usa', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const usaDecember1936Events: HistoryEvent[] = [
  recordDec('buenos-aires-conference', 1, '外交', '罗斯福在布宜诺斯艾利斯和平会议发表演说', '阿根廷 · 布宜诺斯艾利斯',
    '罗斯福在美洲国家维持和平会议上发表演说，提出“更丰富的生活”。',
    '12月1日，罗斯福总统在阿根廷布宜诺斯艾利斯举行的美洲国家维持和平会议上发表演说，提出“更丰富的生活”（The More Abundant Life）理念，强调西半球合作与和平解决争端。\n\n演说是罗斯福“睦邻政策”的一部分，不等于美国当天承担新的军事义务；会议成果与后续条约须据美国国务院档案。本条只记演说与会议开幕。',
    'dec36UsDec',
    '1936年12月事件汇编记12月1日布宜诺斯艾利斯会议开幕、罗斯福演说；演说原文与会议记录未逐条核对。',
    ['dec36UsDec'], ['roosevelt']),
  recordDec('oneill-nobel', 10, '文化', '尤金·奥尼尔获诺贝尔文学奖', '瑞典 · 斯德哥尔摩',
    '美国剧作家尤金·奥尼尔获得1936年诺贝尔文学奖。',
    '12月10日，美国剧作家尤金·奥尼尔获得1936年诺贝尔文学奖。他是美国现代戏剧的代表人物，作品包括《天边外》《毛猿》《长夜漫漫路迢迢》等，以实验性的舞台手法与深刻的心理描写著称。\n\n获奖是美国文学与国际声誉的节点，不等于作品当天被所有观众接受；颁奖词、剧作评价与后续影响须据诺贝尔档案。本条只记获奖。',
    'dec36UsDec',
    '1936年诺贝尔奖资料与12月事件汇编记12月10日奥尼尔获文学奖；颁奖词与剧作评价未逐条核对。',
    ['dec36UsDec'], []),
  recordDec('nfl-championship', 13, '文化', '绿湾包装工赢得NFL冠军', '美国 · 纽约 · 马球 grounds',
    '绿湾包装工以21比6击败波士顿红皮，赢得1936年NFL冠军。',
    '12月13日，绿湾包装工在纽约马球场地以21比6击败波士顿红皮，赢得1936年NFL冠军。包装工是NFL早期强队，这场比赛是职业橄榄球冠军赛发展的重要节点。\n\n冠军赛结果是体育文化节点，不等于NFL当天成为美国最受欢迎的体育联盟；具体比赛记录、球员与观众人数须据NFL档案。本条只记夺冠。',
    'dec36UsDec',
    '1936年NFL冠军赛条目与12月事件汇编记12月13日包装工21比6获胜；比赛记录与观众人数未逐条核对。',
    ['dec36UsDec'], []),
  recordDec('heisman-kelley', 16, '文化', '拉里·凯利获海斯曼奖', '美国 · 纽约',
    '耶鲁大学球员拉里·凯利获得1936年海斯曼奖。',
    '12月16日，耶鲁大学的拉里·凯利获得1936年海斯曼奖，成为该奖得主。凯利是耶鲁的端锋与后卫，以接球与防守能力闻名。\n\n获奖是美国大学橄榄球文化节点，不等于凯利职业生涯当天确定；评选记录、球员数据与后续经历须据海斯曼档案。本条只记得奖。',
    'dec36UsDec',
    '1936年海斯曼奖资料与12月事件汇编记12月16日凯利获奖；评选记录与球员数据未逐条核对。',
    ['dec36UsDec'], []),
]

export const usSources1936: Record<string, { name: string; url: string }> = {
  ...usaSeptember1936Sources,
  ...usaOctober1936Sources,
  ...usaNovember1936Sources,
  ...usaDecember1936Sources,
}

export const usEvents1936: HistoryEvent[] = [
  ...usaSeptember1936Events,
  ...usaOctober1936Events,
  ...usaNovember1936Events,
  ...usaDecember1936Events,
]
