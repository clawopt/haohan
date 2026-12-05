import type { Category, HistoryEvent, CountryId } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年英国：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月（原 britainJanuary1937.ts） =====
// A dated announcement, document, debate or broadcast is a distinct act.
// Publication dates do not silently become accident, appointment or treaty dates.
const hansardJan = (day: number, slug: string, name: string) => ({
  name: `英国议会 Hansard · 1937年1月${day}日：${name}`,
  url: `https://api.parliament.uk/historic-hansard/commons/1937/jan/${day}/${slug}`,
})
const televisionJan = (day: number, name: string) => ({
  name: `约翰·怀弗电视史研究 · 1937年1月${day}日：${name}`,
  url: `https://www.illuminationsmedia.co.uk/otd-in-early-british-television-${day}-january-1937/`,
})
const newspaperJan = (issueDay: number, name: string) => ({
  name: `新加坡国家图书馆 ·《Pinang Gazette》1937年1月${issueDay}日目录与电讯摘录：${name}`,
  url: `https://eresources.nlb.gov.sg/newspapers/Digitised/Issue/pinangazette193701${String(issueDay).padStart(2, '0')}-1`,
})

const britainJanuarySources = {
  janBrKgv: { name: 'Geoffrey B. Mason · 皇家海军“乔治五世”号舰史', url: 'https://www.naval-history.net/xGM-Chrono-01BB-KGV.htm' },
  janBrPow: { name: 'Geoffrey B. Mason · 皇家海军“威尔士亲王”号舰史', url: 'https://www.naval-history.net/xGM-Chrono-01BB-Prince%20of%20Wales.htm' },
  janBrTribune: { name: 'Spartacus Educational ·《Tribune》会史与本·皮姆洛特《工党与左翼》节选', url: 'https://spartacus-educational.com/Jtribune.htm' },
  janBrMassObservation: { name: 'Jill Marsden、Rebecca Harris ·《大众观察、反文化与生活艺术》（2024）', url: 'https://doi.org/10.3390/h13060161' },
  janBrMassPaper: { name: '《大众观察、反文化与生活艺术》开放全文', url: 'https://pdfs.semanticscholar.org/60b0/e496923e032e6c97c794409a084f82de372b.pdf' },
  janBrDaySurveys: { name: '萨塞克斯大学 · 大众观察档案：1937—1938年逐日调查', url: 'https://www.sussex.ac.uk/library/special-collections/mass-obs-search/day-surveys' },
  janBrAdams: { name: 'Kate Murphy ·《女性与早期BBC电视服务，1932—1939》（2022），第240—241页', url: 'https://eprints.bournemouth.ac.uk/37420/3/17496020221103461.pdf' },
  janBrHamlet: { name: 'Review 31 · Terry Coleman《老维克》书评（奥利维尔1月5日首演）', url: 'http://review31.co.uk/article/view/316/a-local-theatre-for-local-people' },
  janBrHamletCheck: { name: 'Turner Classic Movies · 奥利维尔《哈姆雷特》的1937年舞台背景', url: 'https://www.tcm.com/articles/111398/hamlet-1948' },
  janBrEgyptRegister: { name: '联合国日内瓦档案 · 国联条约登记4031：英埃同盟条约，1937年1月6日登记', url: 'https://archives.ungeneva.org/no-4031-royaume-uni-de-grande-bretagne-et-dirlande-du-nord-et-egypte-traite-dalliance-avec-proces-verbal-signes-a-londres-le-26-aout-1936-et-notes-y-relatives-londres-le-26-aout-1936-et-ramleh-et-alexandrie-le-12-aout-1936-enregistres-' },
  janBrAshes: { name: 'ESPN / Cricinfo · 1937年1月1—7日墨尔本第三场灰烬杯记分表', url: 'http://en.espn.co.uk/db/STATS/BY_CALENDAR/1930S/1936/ARCHIVE_1936-37/ENG_IN_AUS/ENG_AUS_T3_01-07JAN1937.html' },
  janBrAshesNews: { name: '《The Daily News》1937年1月7日 · Australia Wins By 365', url: 'https://trove.nla.gov.au/newspaper/article/85026280' },
  janBrBlackCabaret: televisionJan(8, 'Burnt Sepia黑人演员专场'),
  janBrWomen: televisionJan(12, 'The World of Women首播'),
  janBrPiper: televisionJan(27, '约翰·派珀的1月13日与27日美术节目'),
  janBrDrama: televisionJan(19, 'The Underground Murder Mystery及“第一部电视剧”说法的纠正'),
  janBrBaird: televisionJan(30, '贝尔德240线系统最后一天播出'),
  janBrBritten: { name: '布里顿—皮尔斯基金会 / Boosey & Hawkes · 管弦乐作品指南：《音乐晚会》首播与音乐会首演', url: 'https://www.boosey.com/downloads/brittenorchestralworkscatalogue.pdf' },
  janBrBedouin: { name: 'Geoffrey B. Mason · 皇家海军“贝都因人”号舰史', url: 'https://www.naval-history.net/xGM-Chrono-10DD-34Tribal-Bedouin.htm' },
  janBrIrishTalks: { name: '爱尔兰外交文献集 · 杜兰蒂1月15日秘密报告：麦克唐纳与德·瓦莱拉14日会谈', url: 'https://difpdata.fs.ie/viewdoc.asp?DocID=2154' },
  janBrTrade17: { name: '美国国务院 FRUS · 1937年第二卷文件1：1月17日对英贸易备忘录', url: 'https://history.state.gov/historicaldocuments/frus1937v02/d1' },
  janBrTradeMeeting: { name: '美国国务院 FRUS · 第二卷文件2：赫尔1月18日追记17日晚与英国大使会谈', url: 'https://history.state.gov/historicaldocuments/frus1937v02/d2' },
  janBrTrade27: { name: '美国国务院 FRUS · 第二卷文件6：英国使馆1月27日答复', url: 'https://history.state.gov/historicaldocuments/frus1937v02/d6' },
  janBrUnity: { name: 'Vernon Bartlett历史资料 · 1937年1月17日特别会议、18日统一运动与27日工党决定', url: 'https://www.vernonbartlett.co.uk/between-the-wars/the-popular-front/' },
  janBrSocialistLeague: { name: 'Spartacus Educational · 社会主义同盟与反法西斯统一战线的历史', url: 'https://spartacus-educational.com/TUsocialistL.htm' },
  janBrNews16: newspaperJan(16, '英埃外交关系与巴勒斯坦皇家委员会'),
  janBrNews19: newspaperJan(19, '本土舰队出航、玛丽王后号延期与总督任命'),
  janBrCinema: hansardJan(20, 'cinema-films-inquiry', '电影审查咨询委员会的调整'),
  janBrEden: hansardJan(19, 'mr-edens-statement', '艾登解释11日公告与英意声明'),
  janBrGas: hansardJan(21, 'air-raid-precautions', '芥子气防护与急救站计划'),
  janBrBeef: hansardJan(21, 'beef-and-veal-customs-duties-bill', '牛肉与小牛肉关税法案二读'),
  janBrMarkham: { name: '德比郡Markham矿业纪念项目 · 1937年1月21日矿难', url: 'https://markhamstorymine.org/memorial/the-disasters/' },
  janBrMarkhamReport: hansardJan(22, 'colliery-accident-staveley', '政府报告前日下午Markham矿难'),
  janBrInheritance: hansardJan(22, 'inheritance-family-provision-bill', '继承与家庭供养法案二读'),
  janBrTrader: { name: '皇家全国救生艇协会 RNLI · Torbay站史：“English Trader”号1月23日搁浅与救援', url: 'https://rnli.org/find-my-nearest/lifeboat-stations/torbay-lifeboat-station/station-history-torbay' },
  janBrTraderCheck: { name: 'Torbay救生艇站 · English Trader救援会史', url: 'https://torbaylifeboat.co.uk/history/' },
  janBrAberdeen: { name: '皇家全国救生艇协会 RNLI · Aberdeen站史：迪河洪水与1月26日Fairy号救援', url: 'https://rnli.org/find-my-nearest/lifeboat-stations/aberdeen-lifeboat-station/station-history-aberdeen' },
  janBrFairyDifference: { name: 'Doric Columns地方回顾 · Fairy号1937年1月风暴经历（日期差异参照）', url: 'https://doriccolumns.wordpress.com/harbour-history/dock-gates/lifeboat-stations/lifeboatmen/' },
  janBrSettlement: hansardJan(25, 'empire-settlement-bill', '帝国移民安置法案二读'),
  janBrFactory: hansardJan(26, 'aircraft-factory-white-waltham', '放弃White Waltham影子工厂选址'),
  janBrKing: hansardJan(26, 'message-from-the-king', '国王要求永久摄政安排'),
  janBrFilmQuota: hansardJan(26, 'cinematograph-films-act-1927', '英国电影配额执行情况'),
  janBrRegency: hansardJan(27, 'regency-bill', '摄政法案提出'),
  janBrAirDefence: hansardJan(27, 'inadequacy-of-air-defences', '防空力量与军工生产辩论'),
  janBrSpainControl: { name: '美国国务院 FRUS · 第一卷文件138：1月29日电报追述28日非干预委员会', url: 'https://history.state.gov/historicaldocuments/frus1937v01/d138' },
  janBrMaternity: hansardJan(28, 'maternity-services-scotland-bill', '苏格兰产妇服务法案二读'),
  janBrFactories: hansardJan(29, 'factories-bill', '工厂法案提出'),
  janBrCook: { name: '吉尼斯世界纪录 · Cook’s Night Out，1937年1月21日首播', url: 'https://guinnessworldrecords.com/world-records/630545-first-tv-cookery-show' },
}

type SourceIdJan = keyof typeof britainJanuarySources
function recordJan(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJan, evidenceNote: string,
  references: SourceIdJan[] = [],
): HistoryEvent {
  return {
    id: `jan37-br-${id}`, year: 1937, month: 1, day, country: 'britain',
    date: day ? `1937年1月${day}日` : '1937年1月（未定日）',
    precision: day ? 'day' : 'month', archive: true,
    category, title, location, summary, detail, source, evidenceNote, references,
    entities: ['britain'], factions: [], topicIds: [],
  }
}
const parliamentEvidenceJan = '单一同期官方记录：已读Hansard本议题转录，日期指议会发言、表决或法案提出日；未校读原印本，不把草案、计划或政府解释视为当日已经全面实施。'
const televisionEvidenceJan = '单一专业电视史研究：已读约翰·怀弗依据节目播出记录与《广播时报》所作的考证；原节目单未独立校读，播出日与后来重演、电影重拍分别处理。'
const newspaperEvidenceJan = '同期报刊目录依据：已读新加坡国家图书馆所列电讯日期与内容摘录，原报版面和电讯全文未校读；只采用摘录直接支持的活动，不以报纸刊出日替代电讯所记日期。'

const britainJanuaryEvents: HistoryEvent[] = [
  recordJan('battleships-keels', 1, '军事', '“乔治五世”号与“威尔士亲王”号战列舰铺设龙骨', '英国 · 纽卡斯尔与伯肯黑德',
    '两艘乔治五世级战列舰分别在维克斯—阿姆斯特朗和卡梅尔·莱尔德船厂开工。',
    '1月1日，皇家海军“乔治五世”号与“威尔士亲王”号铺设龙骨，建造地点分别为纽卡斯尔与伯肯黑德。这是英国新一代主力舰建造中的实际节点。\n\n铺设龙骨与下水、完工、服役不同，两舰当日还不能执行作战任务。舰史中的后来战事不作为1937年1月活动收录。',
    'janBrKgv', '两舰的专业舰史均明确铺设龙骨为1 January 1937；两页由同一舰史团队编写，不算两个独立来源。原船厂建造日志未校读，本文不采用其中有误的乔治五世号完工年份。',
    ['janBrPow']),
  recordJan('tribune', 1, '政治', '英国左翼周报《Tribune》创刊', '英国 · 伦敦',
    '克里普斯与施特劳斯资助新周报，威廉·梅勒担任编辑，主张社会主义与反法西斯。',
    '1月1日，《Tribune》创刊。本·皮姆洛特《工党与左翼》的节选明确给出这个日期；新刊由克里普斯与施特劳斯等支持，面向比社会主义同盟内部刊物更广的读者。\n\n报纸与当月的左翼统一运动相联系，但其政治主张不等于工党已经接受联合路线。奥威尔担任文学编辑属于1943年，不提前到创刊时。',
    'janBrTribune', '定日来自单一学术著作的可读节选；同页正文只写到1月，采用节选明确的1日。创刊号原件未校读，首期销售量和未来编辑名单不作补写。'),
  recordJan('madge-letter', 2, '社会', '查尔斯·马奇公开招募日常生活观察者', '英国 · 伦敦 ·《新政治家与民族》',
    '马奇来信回应研究英国社会自身的倡议，为后来“大众观察”计划募集参与者。',
    '1月2日，《新政治家与民族》刊出马奇关于观察英国社会生活的来信。同页还刊登汤姆·哈里森的诗，两人的工作随后发生联系。\n\n这是计划形成前的公开倡议。三人联署的“大众观察”成立公告在30日刊出，而按每月12日撰写生活记录的调查从2月开始，不能把这些阶段合成2日已经完成的全国调查。',
    'janBrMassObservation', '学术论文全文明确较早来信刊于2 January，并区分30日公告和2月逐日调查。已读论文，1月2日原刊未校读。',
    ['janBrMassPaper', 'janBrDaySurveys']),
  recordJan('mary-adams', 4, '文化', 'BBC批准玛丽·亚当斯转往电视制作部门', '英国 · 伦敦 · BBC',
    '广播谈话节目助理转入刚成立的电视服务，成为早期电视制作中的重要女性。',
    '1月4日，BBC行政主管巴兹尔·尼科尔斯在有关玛丽·亚当斯的备忘录上批示，同意她转往电视部门。研究者引出原批语“Agreed that Mrs Adams should go to Television”。\n\n这条记录的是人事批准，不是当天首播某个节目。亚当斯此前已经从事广播教育与谈话节目；她在电视制作中的职责发展属于后续过程。',
    'janBrAdams', '单一同行评议研究直接引述BBC WAC L2/5/1档案及4日批示；已读论文第240—241页，原备忘录未校读。'),
  recordJan('olivier-hamlet', 5, '文化', '奥利维尔在老维克首次主演《哈姆雷特》', '英国 · 伦敦 · 老维克剧院',
    '泰隆·格思里执导的舞台演出，为奥利维尔后来反复塑造这一角色奠定基础。',
    '1月5日，劳伦斯·奥利维尔在老维克剧院主演《哈姆雷特》的演出开幕，导演为泰隆·格思里。剧院史书评明确记录首演日期，TCM资料也确认其首次舞台主演在1937年1—2月。\n\n本条为伦敦舞台首演。赴丹麦的演出及费雯·丽参加的版本是另一个阶段，1948年电影版更不能视为当天活动。',
    'janBrHamlet', '定日依赖Terry Coleman剧院史的单一书评；TCM交叉支持1—2月演期与导演，只支持到月。原演出节目单未校读。',
    ['janBrHamletCheck']),
  recordJan('egypt-treaty-registration', 6, '外交', '英埃同盟条约在国际联盟登记', '瑞士 · 日内瓦 · 国际联盟',
    '英国外交大臣请求登记1936年签署的英埃同盟条约及相关照会。',
    '国联条约登记4031的联合国档案目录记载：英埃同盟条约及相关文书于1月6日，应英国外交大臣请求完成登记。\n\n条约签署于1936年8月26日，相关文书还包括当年8月的照会。1月6日是国际登记日，不是重新签约或英国当天撤出埃及的日期。',
    'janBrEgyptRegister', '单一官方目录依据：可检索的联合国日内瓦档案标题明确“Registered 6 January 1937”。目录正文与条约扫描本未取得，采用标题直接支持的登记行为，不补写生效日。'),
  recordJan('ashes-third-test', 7, '文化', '英格兰队在墨尔本第三场灰烬杯测试赛告负', '澳大利亚 · 墨尔本板球场',
    '澳大利亚队以365分优势获胜，英格兰在系列赛中仍以2比1领先。',
    '1月7日，1日开始的第三场英澳板球测试赛结束，英格兰以365分差距告负。同期报纸7日报道比赛当天结束，Cricinfo记分表列出1、2、4、5、6、7日的比赛日。\n\n这里记录比赛结果产生的7日，不把全部赛程写成连续七天比赛，也不以月初比分推断最终系列赛冠军。',
    'janBrAshesNews', '同期报纸可检索摘录与专业记分表的日期、分差相合；原报版面及记分表全文未校读。采用明确结果，不补写逐球过程。',
    ['janBrAshes']),
  recordJan('burnt-sepia', 8, '文化', 'BBC播出黑人演员专场《Burnt Sepia》', '英国 · 伦敦 · 亚历山德拉宫',
    '达拉斯·鲍尔制作半小时歌舞节目，尤妮斯·威尔逊等非裔与加勒比表演者参加。',
    '1月8日下午，《Burnt Sepia》在BBC电视服务播出，阵容包括歌舞演员尤妮斯·威尔逊、钢琴家加兰·威尔逊和特立尼达小号手西里尔·布莱克等。\n\n电视史研究将它视为该电视服务首个全部由黑人演员组成的综艺专场。原宣传中的种族化措辞不沿用为人物评价，也不把节目出现解释为社会歧视已经消失。',
    'janBrBlackCabaret', televisionEvidenceJan),
  recordJan('enlistment-notice', 11, '外交', '英国政府公告《外国兵役法》适用于西班牙内战', '英国 · 伦敦',
    '政府提醒招募者及拟赴西班牙参战者相关法律限制，随后在议会解释公告理由。',
    '1月11日，英国政府发布公告，提醒1870年《外国兵役法》适用于西班牙内战。艾登19日的演说明确追述公告为11日发布，并说明政府收到关于招募、报酬诱引和未成年人的投诉。\n\n公告与对具体个人起诉不同。艾登特别区分招募代理活动与个人出于政治立场志愿参战，不能概括为英国当天已经逮捕所有赴西班牙志愿者。',
    'janBrEden', '日期直接来自Hansard 1月19日艾登演说第98栏“notice ... issued ... on the 11th January”；本条引用该演说为直接来源，公告原件未校读。'),
  recordJan('world-of-women', 12, '文化', 'BBC新栏目《妇女世界》首播', '英国 · 伦敦 · 亚历山德拉宫',
    '设计师莫莉·麦克阿瑟介绍舞台布景与服装，节目关注女性的社会和艺术工作。',
    '1月12日，《妇女世界》（The World of Women）首次播出。莫莉·麦克阿瑟介绍为老维克《爱的徒劳》制作的布景和服装，使用亚历山德拉宫B演播室的贝尔德系统。\n\n这是该系列的首期，早先电视服务已有面向女性的家政节目，不能写成英国第一档女性节目。后来玛丽·亚当斯接手栏目与其他嘉宾的演出分别处理。',
    'janBrWomen', televisionEvidenceJan),
  recordJan('lampson-credentials', 12, '外交', '兰普森以首任英国驻埃及大使身份递交国书', '埃及 · 开罗 · 阿卜丁宫',
    '原高级专员迈尔斯·兰普森以大使身份递交国书，体现英埃关系形式的变化。',
    '路透无线电开罗1月12日电记载，兰普森当日以首任英国驻埃及大使身份递交国书；此前他的身份是高级专员。\n\n这是一项明确的外交仪式和职衔转换记录。它不意味着英国在埃及的驻军与政治影响当天已经终止，也不把1936年的条约签署重新算作12日事件。',
    'janBrNews16', newspaperEvidenceJan),
  recordJan('peel-arab-case', 12, '政治', '巴勒斯坦皇家委员会听取阿拉伯方面的正式陈述', '英属巴勒斯坦 · 耶路撒冷',
    '耶路撒冷穆夫提向英国皇家调查委员会提出独立、停止移民与土地转让等要求。',
    '耶路撒冷1月12日电记载，[[aminhusseini|穆夫提]]向英国皇家委员会正式陈述阿拉伯方面立场，要求巴勒斯坦民族独立、停止犹太移民与土地转让等。\n\n本条记录英国托管制度下的听证及陈述，不表示委员会当天采纳这些要求。委员会最终报告及分治建议属于7月，不能提前收录。',
    'janBrNews16', '同期报刊目录摘录明确12日电讯及“opened the Arab case”；原听证记录与电讯全文未校读，陈述者的要求不作为政府决定。'),
  recordJan('bedouin-keel', 13, '军事', '部族级驱逐舰“贝都因人”号铺设龙骨', '英国 · 苏格兰 · 邓巴顿',
    '威廉·丹尼船厂开始建造该舰，舰艇仍处于建造阶段。',
    '1月13日，皇家海军部族级驱逐舰“贝都因人”号在邓巴顿铺设龙骨。专业舰史区分1936年订购、1937年1月开工、同年12月下水与1939年完工。\n\n本条只记造舰节点，不把后来纳尔维克战役、北极护航或其他战争行动提前到1937年。',
    'janBrBedouin', '单一专业舰史明确laid down on 13th January 1937；已读舰史正文，船厂原日志未校读。'),
  recordJan('piper-london-galleries', 13, '文化', '约翰·派珀在电视中介绍伦敦画廊作品', '英国 · 伦敦 · 亚历山德拉宫',
    '《伦敦画廊1》把毕沙罗、西斯莱等画家的作品带入电视演播室展示。',
    '1月13日，约翰·派珀播出《伦敦画廊1》，展示毕沙罗《水晶宫》、西斯莱的海岸画作等。怀弗的考证列出这一期的明确日期与部分作品。\n\n节目通过借来的实物画作进行评论。研究对其中克里斯托弗·伍德作品的辨认使用“可能”，本条不把该辨认写成确定事实。',
    'janBrPiper', '专业研究追述13日节目并给出作品清单；同篇27日节目是另一主题。原播出记录未独立校读，不把5月演示电影的保存片段冒充13日实况。'),
  recordJan('anglo-irish-talks', 14, '外交', '麦克唐纳与德·瓦莱拉在伦敦商谈宪法及英爱关系', '英国 · 伦敦 · 格罗夫纳饭店',
    '会谈涉及爱尔兰新宪法、英联邦身份、王室职能、港口与贸易问题。',
    '1月14日上午及晚间，英国自治领事务大臣马尔科姆·麦克唐纳与德·瓦莱拉会谈，讨论爱尔兰对外关系法、新宪法设想及英联邦关系。\n\n双方还谈到港口、国防、财务和贸易问题。杜兰蒂在15日秘密报告中详细记录14日会谈；部分宪法构想仅限个人交流，不是英国内阁已经批准的协议。',
    'janBrIrishTalks', '已读爱尔兰外交文献集所刊15日秘密报告全文，正文明确14日上午与同日晚间。采用会谈发生日，区分对内阁27日汇报的计划与实际结果；原件未校读。'),
  recordJan('britten-soirees', 16, '文化', '布里顿《音乐晚会》通过BBC广播首次演出', '英国 · BBC全国广播',
    '约瑟夫·刘易斯指挥BBC乐团演奏根据罗西尼主题写成的五乐章组曲。',
    '1月16日，布里顿《音乐晚会》（Soirées musicales，作品9）通过BBC全国广播首次演出，由约瑟夫·刘易斯指挥BBC乐团。\n\n基金会与出版商作品指南将广播首演与8月10日在女王音乐厅的音乐会首演分别列出。创作完成于1936年，不能把创作、广播和音乐厅首演合成同一天。',
    'janBrBritten', '已读布里顿—皮尔斯基金会与出版商作品指南：明确16 January 1937、BBC National、指挥和乐团。原节目单未校读。'),
  recordJan('hull-lindsay-trade', 17, '经济', '赫尔向英国大使表达对帝国贸易壁垒的担忧', '美国 · 华盛顿',
    '美国国务卿与英国大使林赛谈到英加贸易安排、帝国特惠和国际经济恢复。',
    '1月17日晚，赫尔邀请英国大使罗纳德·林赛会谈并交付备忘录，批评英加贸易政策可能阻碍削减国际贸易壁垒。\n\n赫尔18日的记录明确称会谈在“昨天晚上（星期日）”。英加新协定当时仍待签署，英国也尚未接受美方判断；不能写成17日英美已经达成贸易协定。',
    'janBrTradeMeeting', '已读FRUS文件1与2全文：文件1署17日，文件2署18日但明确追述17日晚。对帝国贸易的批评是赫尔立场，不视为双方共同结论。',
    ['janBrTrade17']),
  recordJan('socialist-league-conference', 17, '政治', '社会主义同盟特别会议讨论左翼统一行动', '英国 · 伦敦',
    '同盟考虑与共产党、独立工党共同开展反法西斯运动，面临工党组织纪律的压力。',
    '1月17日，社会主义同盟在伦敦举行有关统一战线运动的特别会议，讨论与共产党、独立工党合作。次日统一运动公开展开。\n\n工党领导层反对这一方向，同盟继续推进将危及其附属组织身份。本条记会议，不把不同组织写成当天已经合并，也不沿用来源对同盟成员政治派别的笼统归类。',
    'janBrUnity', '单一公共历史资料明确17日特别会议；Spartacus历史叙述交叉支持合作与纪律冲突背景，未独立支持会议日期。原会议记录未校读。',
    ['janBrSocialistLeague']),
  recordJan('unity-campaign', 18, '政治', '英国左翼“统一运动”公开展开', '英国 · 伦敦',
    '社会主义同盟、独立工党和共产党倡导工人运动联合，反对法西斯主义及战争。',
    '1月18日，前一天特别会议之后，左翼统一运动公开展开。它寻求工人运动各组织合作，并与《Tribune》的政治宣传相联系。\n\n这不是工党整体的正式政策转向；工党执行机构随后与社会主义同盟发生组织冲突。不同阶段的会议、运动启动与同盟被取消附属资格分别记录。',
    'janBrUnity', '启动日依赖单一公共历史资料18 January 1937，合作背景由另一个历史叙述支持；原启动通告及大会记录未校读。',
    ['janBrSocialistLeague']),
  recordJan('home-fleet-departure', 18, '军事', '英国本土舰队首批舰艇驶向直布罗陀', '英国 → 直布罗陀',
    '舰队为春季活动出航，电讯列出战列舰、航母、巡洋舰与驱逐舰组成。',
    '伦敦1月18日电记载，本土舰队首批舰艇当日从英国出航，前往直布罗陀参加春季演习准备。摘录列出六艘战列舰、一艘航母、三艘巡洋舰和十八艘驱逐舰。\n\n这里是出航日，后续舰艇加入及3月大规模演习尚未发生。不把和平时期编队航行写成西班牙内战中的参战行动。',
    'janBrNews19', newspaperEvidenceJan),
  recordJan('queen-mary-delay', 18, '经济', '流感影响检修，“玛丽王后”号复航延期', '英国 · 南安普敦',
    '工人患流感拖慢船舶大修，丘纳德—白星邮轮的复航安排受到影响。',
    '伦敦1月18日的英国无线电电讯报道，“玛丽王后”号在南安普敦的大修进度因部分工人患流感而放慢，因此推迟恢复航行。\n\n本条记录复航延期的消息，反映公共卫生对大型运输企业的实际影响。摘录没有提供新的确定开航日，不补写完整检修日程或全国流感死亡数。',
    'janBrNews19', newspaperEvidenceJan),
  recordJan('caldecott-appointment', 19, '政治', '英国宣布任命卡尔德科特为锡兰总督', '英国 · 伦敦 → 英属锡兰',
    '官方公布殖民地总督人事安排，安德鲁·卡尔德科特将接替即将退休的斯塔布斯。',
    '伦敦1月19日的英国无线电消息称，卡尔德科特获任锡兰总督兼总司令，接替计划退休的斯塔布斯。\n\n本条是任命公布，不是卡尔德科特当天已抵达锡兰或开始所有总督职务。官员此前任职地和之后交接日期不凭电讯目录补写。',
    'janBrNews19', newspaperEvidenceJan),
  recordJan('underground-drama', 19, '文化', 'BBC播出原创短剧《地下铁谋杀之谜》', '英国 · 伦敦 · 亚历山德拉宫',
    '乔伊斯·比塞尔·托马斯写作的短剧，由乔治·莫尔·奥费拉尔制作。',
    '1月19日下午，《地下铁谋杀之谜》播出，片长约八分钟，使用为电视写作的短剧剧本。怀弗的研究把它视为亚历山德拉宫高清电视服务的早期原创剧。\n\n它不是世界第一部为电视创作的剧作：1930年的低扫描线服务已经播出原创短剧。故事在演播室制作，不能写成在地下铁车站现场拍摄，也不能把后来演示电影当作当日留存影像。',
    'janBrDrama', '已读专业考证及其报刊线索更新；原剧本似未留存，1937年报纸预告还出现星期差异。采用播出记录所记19日，并保留“世界第一部”说法不成立的说明。'),
  recordJan('cinema-censorship', 20, '文化', '政府宣布调整电影审查咨询委员会', '英国 · 伦敦 · 下议院',
    '内政部拒绝全面电影调查，转而调整委员会组成和职责并加入苏格兰代表。',
    '1月20日，劳埃德在下院说明，内政部与苏格兰事务部门调查后，认为没有足够理由进行所建议的全面电影调查，但决定调整电影审查咨询委员会组成和职责。\n\n政府拟加入苏格兰代表，相关步骤仍在进行。议题涉及电影对儿童与青少年的影响，不等于当天颁布新的全国电影禁令。',
    'janBrCinema', parliamentEvidenceJan),
  recordJan('markham-explosion', 21, '社会', '德比郡Markham煤矿发生瓦斯爆炸', '英国 · 德比郡 · 斯塔夫利',
    '黑页岩煤层交班时发生爆炸，七人当场遇难，另有伤者后来死亡。',
    '1月21日下午，Markham煤矿黑页岩煤层发生爆炸，纪念项目记时间为14时45分，处于日班与下午班交接时段。七人当场死亡，另两名伤者后来在医院死亡。\n\n22日政府向议会报告时确认七人遇难，并称事故原因仍在调查。后来纪念资料关于设备火花和故障盖板的归因，不写成21日现场已经完成的调查结论。',
    'janBrMarkham', '矿业纪念项目与次日Hansard相互核对日期及当时七人死亡的数字；最终九人包括随后死亡者。采用回顾材料注明的事故时间，原调查报告未校读。',
    ['janBrMarkhamReport']),
  recordJan('gas-precautions', 21, '军事', '内政部向议会说明平民防毒与急救计划', '英国 · 伦敦 · 下议院',
    '政府说明防毒房间、战时急救站和地方防空人员防护服的安排。',
    '1月21日，劳埃德答复芥子气伤害防护问题，称将建议公众留在经过防毒处理的室内，并计划在战时城市设置急救站网络。\n\n他还说明政府正在向地方防空服务人员供应防护服。这是准备工作和议会说明，不是英国已经遭到毒气袭击，也不是防护服已经发给所有居民。',
    'janBrGas', parliamentEvidenceJan),
  recordJan('beef-tariff-bill', 21, '经济', '下院通过牛肉与小牛肉关税法案二读', '英国 · 伦敦 · 下议院',
    '法案为畜牧业援助筹措收入，政府解释与英阿贸易安排的联系。',
    '1月21日晚，下院审议牛肉与小牛肉关税法案，辩论后通过二读，交全院委员会继续审议。\n\n财政部代表明确说，法案拟把关税视为自1936年12月16日运作；它还与1936年12月签署的英阿贸易安排有关。因此1月21日是议会二读日，不能写成当日第一次征收所有相关关税。',
    'janBrBeef', '已读Hansard二读说明和结尾表决结果，条文追溯日期为1936年12月16日。原法案印本未校读，税率不概括成所有肉类的统一税率。'),
  recordJan('cooks-night-out', 21, '文化', '电视烹饪系列《厨师之夜》首播', '英国 · 伦敦 · BBC电视',
    '法国厨师马塞尔·布勒斯坦在直播中演示菜肴制作。',
    '1月21日21时25分，《厨师之夜》（Cook’s Night Out）开播。吉尼斯资料记它为五期、每期约十五分钟的烹饪系列，首期演示煎蛋卷。\n\n这是一档早期电视烹饪系列的首播，不等于此前BBC没有任何家政或烹饪演示。有关系列节目的纪录认定与所有零散演示的先后不能混为一谈。',
    'janBrCook', '已读吉尼斯条目全文，首播日及时间明确；原《广播时报》页面未校读。电视史另记更早的零散烹饪演示，因此不用“电视上第一次出现烹饪”作标题。',
    ['janBrWomen']),
  recordJan('family-inheritance', 22, '社会', '下院通过继承与家庭供养法案二读', '英国 · 伦敦 · 下议院',
    '法案尝试让缺乏生活来源的配偶与子女申请法院从遗产中给予供养。',
    '1月22日，下院讨论继承与家庭供养法案，争论遗嘱自由与家属生活保障之间的界限。二读获通过，法案交常设委员会。\n\n政府在辩论中表示现阶段不反对，但保留后续态度。这是法案审议进展，不是所有英国配偶、子女当天已经取得新的法定继承比例。',
    'janBrInheritance', '已读Hansard二读开场与结尾，结果为Bill read a Second time；原法案未校读，不把后来立法成果提前到这次二读。'),
  recordJan('english-trader', 23, '社会', '“English Trader”号在达特茅斯港口搁浅，救生艇待援', '英国 · 德文郡 · 达特茅斯港口',
    '轮船在Checkstone Ledge搁浅，Torbay救生艇在风暴中持续待援。',
    '1月23日，“English Trader”号在达特茅斯港入口的Checkstone Ledge搁浅。Torbay救生艇在恶劣天气中守候，风浪加剧后靠近轮船实施救援。\n\nRNLI站史记船上有52人，且救生艇曾通宵待援。23日明确指搁浅，不能据此说全部人员都在23日撤离；奖章授予与后来船舶脱浅也不列为当天活动。',
    'janBrTrader', '已读RNLI与Torbay站史，两者属同一机构传统的叙述，不算独立交叉核验。23日是明确搁浅日；未取得原救援日志，撤离完成的精确日期不另立条目。',
    ['janBrTraderCheck']),
  recordJan('empire-settlement', 25, '政治', '帝国移民安置法案通过下院二读', '英国 · 伦敦 · 下议院',
    '麦克唐纳解释移民扶助政策，议员讨论失业、自治领就业及安置的实际困难。',
    '1月25日，下院审议帝国移民安置法案。麦克唐纳指出移民并非把失业者简单送往海外，还涉及就业、生产与销路等问题。\n\n法案通过二读并交全院委员会。部长有关帝国发展的主张是政策立场，不表明当天已启动大规模人口迁移，也不忽略自治领接纳条件。',
    'janBrSettlement', '已读Hansard二读开场与最终表决结果；日期为审议日，原法案及逐项委员会修改未校读。'),
  recordJan('fairy-rescue', 26, '社会', '阿伯丁救生艇在风雪中救出“Fairy”号七名船员', '英国 · 苏格兰 · 贝尔赫尔维以南海域',
    '轮船向危险海浪区漂移，救生艇在强烈东南风、降雪与黑夜中接近救援。',
    'RNLI阿伯丁站史明确记救生艇1月26日出动，从“Fairy”号救出七名船员。约翰·马森抓住跌落在两船之间的一名船员，避免其被卷走。\n\n地方回顾的可检索摘录以23日风暴及次日到港开篇，与官方站史的救援出动日并不一致。本条采用官方站史26日，保留日期差异，不把奖章授予日与救援日混合。',
    'janBrAberdeen', '单一官方机构会史明确launched on 26 January 1937；地方回顾只核到可检索摘录，全文未取得。救援原日志未校读，26日仍可进一步用日志复核。',
    ['janBrFairyDifference']),
  recordJan('shadow-factory-change', 26, '军事', '鲍德温宣布放弃White Waltham影子工厂选址', '英国 · 伦敦 → 兰开夏郡',
    '政府为兼顾衰退地区就业，转而寻找兰开夏郡的飞机工厂地点。',
    '1月26日，鲍德温向下院说明，White Waltham虽有机场、铁路和用工优势，政府仍决定寻找兰开夏郡的新地点替代这一飞机影子工厂选址。\n\n负责管理的鲁茨企业同意配合寻找新址并尽量减少延误。它是撤回选址与重新选址的宣布，不能写成兰开夏工厂已经建成投产。',
    'janBrFactory', parliamentEvidenceJan),
  recordJan('royal-regency-message', 26, '政治', '乔治六世要求议会制定永久摄政安排', '英国 · 伦敦 · 下议院',
    '国王咨文提出为君主未成年、失能或离境时持续行使王权作法律准备。',
    '1月26日，鲍德温向下院提交乔治六世签署的咨文。国王以先王疾病期间曾需临时安排为例，建议对君主未成年、失能和离境制定永久规定。\n\n下院同意致谢并推进立法，鲍德温说明次日将提出法案。咨文并不表示乔治六世本人当时已失能，也不是当天已经开始摄政。',
    'janBrKing', parliamentEvidenceJan),
  recordJan('film-quota', 26, '文化', '贸易部向议会报告英国电影配额的执行情况', '英国 · 伦敦 · 下议院',
    '政府说明发行商与放映商未达配额时的豁免情况及尚未完成的年度审查。',
    '1月26日，伯金答复1927年电影法配额问题，报告不同阶段发行商与放映商的违例、豁免数字，并称截至1936年9月年度的放映商申报尚未审完。\n\n这些是政府当天披露的历史执行资料，不是1月26日新发生的全部违例，也不代表当天通过新的电影配额法。',
    'janBrFilmQuota', parliamentEvidenceJan),
  recordJan('regency-bill', 27, '政治', '鲍德温向下院提出摄政法案', '英国 · 伦敦 · 下议院',
    '第68号法案为君主未满十八岁、患病失能及其他情形下代行王权提出制度框架。',
    '1月27日，鲍德温提出摄政法案，得到内阁成员支持，法案安排印发并继续二读程序。\n\n提交说明写明君主即位时未满十八岁、因疾病失能以及其他需要代行王权的情形。本条是法案提出，不是法案当天获国王批准或实际启动摄政。',
    'janBrRegency', parliamentEvidenceJan),
  recordJan('air-defence-debate', 27, '军事', '下院辩论防空能力、飞机产能与地面防空', '英国 · 伦敦 · 下议院',
    '西蒙兹提出加强抵御空袭能力的动议，议员讨论装备生产、资金与地方防空组织。',
    '1月27日，西蒙兹提出动议，在支持政府防空计划的同时要求加快飞机和地面装备生产、加强民众保护。辩论涉及空军拨款、高性能飞机、防空部队与招募条件。\n\n晚间到规定时刻，辩论休会。不同议员关于军力不足的判断是辩论立场，不能把动议文字写成当日通过的新扩军法。',
    'janBrAirDefence', '已读Hansard开场动议及结尾：19时30分辩论休会，没有当日通过该动议的结论。军事评估与议会行动分开，原印本未校读。'),
  recordJan('piper-modern-home', 27, '文化', '派珀与切尔马耶夫在电视中讨论现代住宅中的艺术', '英国 · 伦敦 · 亚历山德拉宫',
    '《伦敦画廊：艺术与现代建筑》展示现代艺术，并讨论作品与居住空间的关系。',
    '1月27日，约翰·派珀与建筑师谢尔盖·切尔马耶夫共同讨论“现代住宅中的图画”，涉及加博、沃兹沃思、利西茨基等人的作品。\n\n这与13日介绍画廊绘画的节目内容不同。研究纠正了原播出记录中利西茨基姓名的拼写，也区分5月拍摄的演示影片与1月直播。',
    'janBrPiper', televisionEvidenceJan),
  recordJan('british-trade-reply', 27, '经济', '英国使馆答复美国对帝国特惠的批评', '美国 · 华盛顿 · 英国使馆',
    '英国强调愿意促进国际贸易，并认为待签英加协定没有增加固定特惠幅度。',
    '1月27日，英国使馆向美国国务院提交答复，回应赫尔17日的口头沟通。英方否认其贸易安排妨碍国际经济恢复，并表示可在自治领同意下研究个别调整。\n\n文件还提到与美国谈判可能需要加拿大配合。它是英方政策说明和谈判意向，不是英国当天取消帝国特惠或完成英美贸易协定。',
    'janBrTrade27', '已读FRUS文件6全文，署日27日。文件中的贸易政策效果和协定判断为英方立场；原使馆照会扫描未校读。'),
  recordJan('league-disaffiliation', 27, '政治', '工党执行机构取消社会主义同盟附属资格', '英国 · 伦敦',
    '同盟推动与共产党和独立工党合作后，与工党领导层的组织冲突升级。',
    '1月27日，工党执行机构取消社会主义同盟的附属组织资格。公共历史资料把这项决定与17日会议及18日统一运动联系起来。\n\n取消组织附属资格与逐一开除所有成员不同。工党对双重成员身份的进一步限制及同盟解散属于后续月份，不能提前到27日。',
    'janBrUnity', '单一公共历史资料明确27 January；其他历史叙述支持组织冲突背景。原工党执行会议记录未校读，不把组织层面的决定扩大为当日所有成员均被开除。',
    ['janBrSocialistLeague']),
  recordJan('nonintervention-plan', 28, '外交', '伦敦非干预委员会讨论西班牙志愿者禁令与监督方案', '英国 · 伦敦',
    '各国代表讨论港口检查、海岸巡逻与陆地边境监督，决定回国请示。',
    '1月28日，非干预委员会讨论各国禁止招募志愿者与检查赴西班牙船舶的方案，涉及中立检查港、海岸巡逻和陆地边界。\n\n美国驻英代办29日电报明确追述“昨天”的会议。葡萄牙边界、海军巡逻分配等仍有分歧，会议决定向各国政府请示，不能写成英国舰队当天已经全面执行监督。',
    'janBrSpainControl', '已读FRUS文件138全文：电报署29日，会议为28日。舰队部署是方案而非已执行战斗命令；文中关于各国志愿者的消息为外交部门转述。'),
  recordJan('maternity-services', 28, '社会', '苏格兰产妇服务法案通过下院二读', '英国 · 伦敦 · 下议院',
    '法案拟协调助产士、医生和专科服务，改善居家分娩的照护。',
    '1月28日，苏格兰事务大臣埃利奥特说明产妇死亡与照护问题，提出通过助产士、医生和必要的专科支持改善居家分娩服务。\n\n法案获二读并交常设委员会。部长也承认高地与岛屿地区的专科可及性困难，本条不把目标写成所有地区当天已经实现的服务。',
    'janBrMaternity', '已读Hansard法案说明与结尾，明确二读通过。死亡率数字属于部长引用的背景，未作为本月死亡人数；原法案印本未校读。'),
  recordJan('factories-bill', 29, '社会', '约翰·西蒙提出新的工厂法案', '英国 · 伦敦 · 下议院',
    '第70号法案拟整合并修订1901—1929年的工厂及作坊法律。',
    '1月29日，内政大臣约翰·西蒙向下院提出工厂法案，并由多位部长支持。提交说明将目标列为整合、修订既有工厂与作坊法律及相关规定。\n\n下院安排印发并进入后续审议。此时的法案提出不等于新的劳动保护条款已全面生效，具体工时不凭提交摘要补写。',
    'janBrFactories', parliamentEvidenceJan),
  recordJan('mass-observation', 30, '社会', '“大众观察”计划公开宣布成立', '英国 · 伦敦 ·《新政治家与民族》',
    '[[tomharrisson|哈里森]]、詹宁斯与马奇联署倡议，准备通过普通人的观察研究英国日常生活。',
    '1月30日，《新政治家与民族》刊出三人联署的《家乡的人类学》来信，公开提出“大众观察”计划。研究对象包括日常习惯、社会感受与不同阶层的生活。\n\n计划的逐日记录调查从2月开始；5月加冕日调查以及之后出版物都属于后续活动。这里记录成立公告，并不声称1月已经完成具有全国代表性的统计调查。',
    'janBrMassObservation', '已读2024年学术论文全文，明确30日联署公告；萨塞克斯档案说明交叉支持逐日调查从2月开始。原1月30日期刊版面未校读。',
    ['janBrMassPaper', 'janBrDaySurveys']),
  recordJan('baird-last-day', 30, '文化', 'BBC结束贝尔德240线系统的电视播出', '英国 · 伦敦 · 亚历山德拉宫B演播室',
    '两种电视系统轮换试验结束此阶段，节目服务随后依靠马可尼—EMI的405线系统。',
    '1月30日成为亚历山德拉宫使用贝尔德240线系统制作、播出的最后一天。该系统采用中间胶片流程，存在延时、音画同步和可靠性问题。\n\n当天节目记录仍注明多次技术困难。最后实际播出、取消合同及后续正式制度确认是不同节点，不把它们合成一个未经核实的行政日期。',
    'janBrBaird', '单一专业电视史已读全文，采用实际最后播出日30日；原技术报告与合同未校读。研究所引故障记录不等于所有节目都未能播出。'),
  recordJan('dee-flood-rescue', undefined, '社会', '迪河洪水围困农舍，阿伯丁救生艇实施内陆救援', '英国 · 苏格兰 · 阿伯丁附近迪河',
    '连续风雨导致河水泛滥，救生艇救出一名女性和两名男性。',
    'RNLI阿伯丁站史记1937年1月连续风暴使迪河泛滥、建筑被水围困。第二号救生艇前往一处农舍，救出一名女性与两名男性。\n\n站史只提供月份和“十二天风暴”的背景，没有给出这次救援的确切日期。它与同月海上“Fairy”号救援是两件不同活动，不从后者日期推算前者。',
    'janBrAberdeen', '单一官方机构会史只记January 1937，具体日期未详，按月级收录。十二天是风暴背景，起止日未载，不展开为每日事件。'),
]

// ===== 1 月内联条目（原 january1937.ts britain 块，共 5 条） =====
const janInlineUkSources = {
  ...britainJanuarySources,
  janAngloItalian: { name: '《The Argus》1938年4月18日 · 英意协定重申1937年1月2日声明', url: 'https://trove.nla.gov.au/newspaper/article/194617158' },
  janEden: { name: '英国议会 Hansard · 1937年1月19日艾登声明', url: 'https://api.parliament.uk/historic-hansard/commons/1937/jan/19/mr-edens-statement' },
  janIndiaElection: { name: '印度选举委员会 ·《Leap of Faith》1937年省议会选举', url: 'https://www.eci.gov.in/EBooks/Leap-of-Faith/files/basic-html/page30.html' },
  janLeeds: { name: '英国科幻协会 · 会史：1937年利兹科幻大会', url: 'http://www.gostak.co.uk/bsfarchive/BSFA%20HANSEN%20HISTORY.htm' },
  janPublicOrder: { name: '英国立法数据库 · Public Order Act 1936', url: 'https://www.legislation.gov.uk/ukpga/Edw8and1Geo6/1/6/contents' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineUkSources,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jan37-${id}`, year: 1937, month: 1, country: 'china', day,
    date: day ? `1937年1月${day}日` : '1937年1月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: day ? '日期指本条所记活动的发生日；史料未提供的小时、对话和个人行程不作补写。' : '所引资料只记到月份，确切日期未定；展示时放在月中附近，不据此认定发生日。',
    ...extra,
  }
}
const overseasJanInline = (country: CountryId, item: HistoryEvent): HistoryEvent => ({
  ...item, country, entities: [...new Set([country, ...item.entities.filter(id => id !== 'china')])],
})
const janInlineUkEvents: HistoryEvent[] = [
  overseasJanInline('britain', recordJanInline('britain-public-order', 1, '政治', '英国《公共秩序法》生效，禁止政治制服并限制高风险游行', '英国 · 全国',
    '1936年《公共秩序法》在1937年元旦生效，主要针对法西斯黑衫队与政治冲突。',
    '《公共秩序法》1936年12月18日获国王批准，1937年1月1日正式生效。法律禁止在公共场所穿着与政治组织有关的制服，授权警察在存在骚乱风险时限制或禁止政治游行，并扩大了对煽动性言论的处罚。\n\n这部法律是在1936年10月卡布尔街冲突后通过的，主要针对奥斯瓦尔德·莫斯利的英国法西斯联盟黑衫队，但条文适用于所有政治组织。本条记录法律生效日，不把此前已发生的卡布尔街事件算作同一天。',
    [], [], 'janPublicOrder', {
      date: '1937年1月1日',
      evidenceNote: '英国立法数据库原始版本目录区分政治制服禁令与第3条游行秩序权力，不能概括为全面禁止政治游行。生效日为1937年1月1日；本轮只取得原始版本目录，单条法文未重新校读。',
    })),
  overseasJanInline('britain', recordJanInline('britain-italy', 2, '外交', '英意签署地中海“君子协定”', '意大利 · 罗马',
    '双方承诺尊重彼此在地中海的利益与西班牙的独立和领土完整。',
    '1937年1月2日，英国与意大利作出地中海声明，重申有关利益及西班牙领土完整。艾登19日在下院说明，声明旨在改善此前紧张关系，意方另在换文中保证西班牙领土保持完整。\n\n艾登明确说它不是条约或协定式同盟，并指出西班牙非干预涉及多国，不是仅靠英意双边声明就能解决的问题。声明不等于意大利已经撤军；1938年协定再次确认了1937年1月2日声明。',
    [], [], 'janAngloItalian', {
      date: '1937年1月2日',
      references: ['janBrEden'],
      evidenceNote: '2日来自1938年《The Argus》对声明的明确追述；本轮已读艾登19日演说第104—105栏，支持政治声明性质及西班牙领土完整换文。1937年声明原件未逐字核对，部长对效果的判断不作为已经实现的事实。',
    })),
  overseasJanInline('britain', recordJanInline('britain-sf-convention', 3, '文化', '英国首届科幻大会在利兹举行', '英国 · 利兹 · 神智学会大厅',
    '约20名科幻爱好者聚会，阿瑟·克拉克、沃尔特·吉林斯、爱德华·约翰·卡内尔等到场。',
    '1937年1月3日，利兹科幻联盟在利兹神智学会大厅组织了英国第一次科幻大会，约20名爱好者参加。到场者包括后来成名的阿瑟·C·克拉克、编辑沃尔特·吉林斯和爱德华·约翰·卡内尔。\n\n这次聚会以演讲、讨论和同好交流为主，规模远小于后来的科幻大会。它表明在战争阴影下，一种跨国的通俗文学生活仍在形成。本条记录会议日期与到场者，不把会上提出的所有构想都写成已经实现的计划。',
    [], [], 'janLeeds', {
      date: '1937年1月3日',
      evidenceNote: '英国科幻协会会史与《Ansible》均记1937年1月3日利兹神智学会大厅；到场约20人。',
    })),
  overseasJanInline('britain', recordJanInline('britain-eden', 19, '外交', '艾登在下院说明英国对西班牙志愿人员的法律立场', '英国 · 伦敦 · 下议院',
    '政府公布法律意见，警告英国公民参战可能触犯《外国兵役法》。',
    '1月19日，外交大臣艾登在下议院讨论国际局势与西班牙非干预政策，并解释政府1月11日发布的《外国兵役法》公告。他特别区分招募代理人的活动与个人出于政治立场志愿参战，说明收到报酬诱引及未成年人招募等投诉。\n\n政府仍在推动各国共同限制志愿者流动与制定监督方案。19日是议会说明，11日才是演说明确追述的公告日；不能把公告、议会辩论和具体起诉合成同一件当天已经完成的行动。',
    [], [], 'janEden', {
      date: '1937年1月19日',
      evidenceNote: '已读Hansard艾登演说转录，尤其第98—99栏对11日公告与招募、志愿行为的区分。原公告与具体案卷未校读，政府收到的投诉不等于已经司法证明的事实。',
    })),
  overseasJanInline('britain', recordJanInline('britain-india-elections', 18, '政治', '英属印度省议会选举开始投票', '英属印度 · 11个省',
    '根据1935年《印度政府法》，新省议会选举开始分批举行，选民资格仍有限制。',
    '新德里1月18日的路透电讯称，新省议会选举“今天开始”投票。19日《Pinang Gazette》刊载的目录摘录明确支持这个起始日，印度选举委员会资料则说明1937年选举的制度背景。\n\n各省投票与结果产生并非同一天。选举委员会资料记国民大会党在7月于多数省组阁；本条不再沿用未经核实的“2月20日所有结果统一公布”，也不把有限选民资格写成普选。',
    [], [], 'janIndiaElection', {
      date: '1937年1月18日',
      references: ['janBrNews19'],
      evidenceNote: '定日依据为新加坡国家图书馆《Pinang Gazette》19日目录所列新德里18日路透电讯，明确“begins today”；已读目录摘录，原报全文未校读。印度选举委员会第30页只支持年份、有限选民资格和7月组阁，不能独立证明18日或统一结果公布日。',
    })),
]
// ===== 2 月（原 britainFebruary1937.ts） =====
// February 1937 in Britain: the new reign settles in, the Royal Navy is drawn
// into Spanish waters, and broadcasting and the theatre produce new firsts.
const britainFebruarySources = {
  febBrHonours: { name: 'Wikipedia · February 1937（2月1日新年荣誉名单）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febBrRoyalOak: { name: 'Geoffrey B. Mason · 皇家海军“皇家橡树”号舰史', url: 'https://www.naval-history.net/xGM-Chrono-01BB-RoyalOak.htm' },
  febBrBoxing: { name: 'BBC Genome · 1937年2月4日拳击赛电视转播', url: 'https://genome.ch.bbc.co.uk/d85f09844df1400382c9924fc8783f05' },
  febBrGallacher: { name: '英国议会 Hansard · 1937年2月4日摄政法案辩论', url: 'https://api.parliament.uk/historic-hansard/commons/1937/feb/04/regency-bill' },
  febBrCavalcade: { name: 'Wikipedia · February 1937（《Cavalcade》被禁）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febBrLlandovery: { name: 'Wikipedia · February 1937（“兰多弗里城堡”号触雷）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febBrF6: { name: 'Wikipedia · February 1937（《F6的上升》首演）', url: 'https://en.wikipedia.org/wiki/February_1937' },
}

type SourceIdFeb = keyof typeof britainFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdFeb, evidenceNote: string,
  references: SourceIdFeb[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `feb37-br-${id}`, year: 1937, month: 2, country: 'britain', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainFebruaryEvents: HistoryEvent[] = [
  recordFeb('honours-list', 1, '政治', '乔治六世发布新年荣誉名单', '英国 · 伦敦',
    '因退位危机推迟一个月的新年荣誉名单公布。',
    '2月1日，英国国王乔治六世发布英帝国新年荣誉名单。名单因1936年爱德华八世退位危机推迟一个月公布，伊丽莎白王后被授予皇家维多利亚勋章大十字级。\n\n荣誉名单是王室与政府年度表彰的一部分，名单公布与授勋仪式、实际册封日期须分别理解。本条记录名单公布，不逐项列出全部受勋者。',
    'febBrHonours',
    '日期、推迟原因与王后受勋见1937年2月事件汇编及所引同期报纸；伦敦公报原期未逐页核对。',
    [], ['george']),
  recordFeb('royal-oak-attack', 2, '军事', '“皇家橡树”号在西班牙附近遭飞机投弹', '地中海 · 西班牙附近',
    '三架飞机向正在巡逻的英国战列舰投弹，未造成损伤。',
    '2月2日，英国皇家海军“皇家橡树”号战列舰在地中海执行保护直布罗陀航线的巡逻任务时，遭三架隶属西班牙共和国的飞机投弹。三枚炸弹中两枚在距舰约550米处爆炸，未造成舰体损伤。\n\n这是西班牙内战外溢到英国海军巡逻的风险事件。飞机隶属与投弹意图见英国海军资料，不能据此认定西班牙共和国政府已对英国宣战。',
    'febBrRoyalOak',
    '海军舰史与1937年2月事件汇编均记2月2日遭三架飞机投弹、炸弹未命中；原始海军报告未逐页核对。',
    [], []),
  recordFeb('tv-boxing', 4, '文化', 'BBC首次电视转播英国体育赛事', '英国 · 伦敦 · 亚历山德拉宫',
    'BBC电视播出英格兰对爱尔兰的国际拳击比赛。',
    '2月4日，英国广播公司在亚历山德拉宫首次电视转播英国体育赛事，内容为英格兰对爱尔兰国际拳击比赛的多个回合。\n\n这是早期电视从演播室节目扩展到大型体育现场的一步。转播试验的覆盖范围、观众数量与接收条件有限，不能按今天的“直播”规模理解。',
    'febBrBoxing',
    'BBC节目索引给出2月4日拳击赛转播记录；转播时长与摄像机数量未在节目索引中展开。',
    [], []),
  recordFeb('gallacher-regency', 4, '政治', '加拉赫在下院就摄政法案发言引发哗然', '英国 · 伦敦 · 下议院',
    '共产党议员加拉赫称摄政法案针对现任国王，议会一度喧哗。',
    '2月4日，英国下议院继续辩论摄政法案。唯一的共产党议员威利·加拉赫发言称，该法案“明显是针对目前在位的国王”，因为国王“受到怀疑”，引发现场哗然。\n\n加拉赫的发言涉及爱德华八世退位后新国王乔治六世的地位与王室继承安排。议会记录保存了发言与程序，但本条不把个别议员的激烈言辞写成议会整体立场。',
    'febBrGallacher',
    'Hansard 1937年2月4日摄政法案辩论记录支持日期、发言人与发言内容；现场反应与后续程序未逐条转录。',
    [], []),
  recordFeb('cavalcade-ban', 11, '社会', '《Cavalcade》因刊登国王健康传闻被禁', '英国 · 伦敦',
    '英国周刊登载有关国王癫痫传闻的文章，该期被禁止发行。',
    '2月11日，英国周报《Cavalcade》因刊登有关国王乔治六世癫痫传闻的文章被禁止发行。\n\n禁令发生在爱德华八世退位后不久，王室健康与继承问题极为敏感。所引资料只记禁令与传闻，不证明国王确实患有癫痫；本条不把传闻当作医学事实。',
    'febBrCavalcade',
    '日期与禁令见1937年2月事件汇编及所引同期报纸；禁令原文与发行数量未核对，健康传闻不作事实判断。',
    [], ['george']),
  recordFeb('royal-oak-hit', 23, '军事', '“皇家橡树”号被西班牙共和派防空炮弹误击', '地中海 · 瓦伦西亚附近',
    '英国战列舰在西班牙附近再次被炮弹击中，舰员受伤。',
    '2月23日，英国战列舰“皇家橡树”号在西班牙瓦伦西亚附近海域再次遭遇射击事件：一枚由西班牙共和国方面发射的防空炮弹在舰上爆炸，造成舰员受伤。\n\n这是本月初飞机投弹事件之后的又一起外溢事件。炮弹为防空射击误击，不能写成西班牙方面对英国军舰的有意攻击；具体伤亡与舰体损伤见海军舰史。',
    'febBrRoyalOak',
    '海军舰史记2月23日在瓦伦西亚附近被防空炮弹击中并造成伤亡；1937年2月事件汇编亦记同一事件，细节以舰史为准。',
    [], []),
  recordFeb('llandovery-castle', 25, '社会', '邮轮“兰多弗里城堡”号在西班牙附近触雷', '地中海 · 克雷乌斯角附近',
    '载有约百名乘客的英国邮轮触雷，舰体受损后驶抵法国港口。',
    '2月25日，英国邮轮“兰多弗里城堡”号从直布罗陀驶往马赛，载有约100名乘客，在西班牙克雷乌斯角附近触雷。船体被炸出大洞，但仍驶抵法国旺德尔港。\n\n水雷来源与布设方在资料中未明确，不能据此认定某一方蓄意袭击英国船只。本条记录触雷与受损，不补写伤亡与赔偿结果。',
    'febBrLlandovery',
    '日期、航线、乘客数与受损经过见1937年2月事件汇编；水雷来源与最终伤亡未由所引资料说明。',
    [], []),
  recordFeb('ascent-f6', 26, '文化', '《F6的上升》在伦敦水星剧院首演', '英国 · 伦敦 · 水星剧院',
    '奥登与伊舍伍德合作的两幕剧首演。',
    '2月26日，W. H. 奥登与克里斯托弗·伊舍伍德合作的两幕剧《F6的上升》在伦敦水星剧院首演。剧情围绕一座尚未被攀登的“F6”山峰展开，山峰位于英国殖民地与虚构国家交界处。\n\n剧作以登山探险映射帝国、英雄崇拜与政治宣传。本条记录首演，不把后来的文学评价当作1937年观众的普遍反应。',
    'febBrF6',
    '日期、剧院与剧作性质见1937年2月事件汇编；首演节目单与剧评未逐条核对。',
    [], []),
]

// ===== 3 月（原 britainMarch1937.ts） =====
// March 1937 in Britain: rearmament is endorsed, the new reign settles its
// financial and regency arrangements, and the Spanish patrol draws the navy in.
const britainMarchSources = {
  marBrMarch: { name: 'Wikipedia · March 1937', url: 'https://en.wikipedia.org/wiki/March_1937' },
  marBrWindsor: { name: 'Wikipedia · Edward VIII', url: 'https://en.wikipedia.org/wiki/Edward_VIII' },
  marBrAusten: { name: 'Wikipedia · Austen Chamberlain', url: 'https://en.wikipedia.org/wiki/Austen_Chamberlain' },
  marBrRegency: { name: '英国议会 Hansard · Regency Act 1937', url: 'https://api.parliament.uk/historic-hansard/acts/regency-act-1937' },
  marBrBoatRace: { name: 'Wikipedia · The Boat Race 1937', url: 'https://en.wikipedia.org/wiki/The_Boat_Race_1937' },
}

type SourceIdMar = keyof typeof britainMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMar, evidenceNote: string,
  references: SourceIdMar[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `mar37-br-${id}`, year: 1937, month: 3, country: 'britain', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainMarchEvents: HistoryEvent[] = [
  recordMar('rearmament-vote', 2, '政治', '英国议会通过政府重整军备计划', '英国 · 伦敦 · 下议院',
    '下议院以243票对134票支持重整军备计划。',
    '3月2日，英国下议院以243票对134票通过政府提出的重整军备计划。计划扩大陆海空军的装备与预算，背景是欧洲局势恶化、德国重新武装和西班牙内战的外溢风险。\n\n表决结果是议会支持扩军，不等于所有军备项目当天已获拨款或开始执行。具体预算分配、各军种规模与反对党的批评须据议会辩论与国防白皮书。',
    'marBrMarch',
    '1937年3月事件汇编记3月2日243比134的表决结果；议会辩论全文与国防预算文件未逐条核对。',
    [], []),
  recordMar('duke-of-windsor', 8, '政治', '爱德华八世被封为温莎公爵', '英国 · 伦敦',
    '退位后的爱德华八世获得“温莎公爵”封号。',
    '3月8日，英国国王乔治六世为退位的哥哥爱德华八世创建“温莎公爵”爵位。爱德华在1936年12月退位后，以温莎公爵的身份定居国外。\n\n封号是王室对退位危机的善后安排，解决的是爱德华的称号与身份，不涉及他是否获得政府年金。公爵的年金与王室财政另见3月16日的王室年费安排；本条只记封号创设。',
    'marBrWindsor',
    '1937年3月事件汇编记3月8日创建温莎公爵爵位；王室敕令原文与封号授予仪式未逐条核对。',
    ['marBrMarch'], ['george']),
  recordMar('spanish-patrol', 14, '军事', '英国海军参加四国巡逻西班牙海域', '西班牙周边海域',
    '英国与法、德、意海军开始分区巡逻，阻止武器和志愿者进入西班牙。',
    '3月14日零时起，英国、法国、德国和意大利的海军开始巡逻西班牙海域，执行“不干涉”安排。英国负责直布罗陀以西及部分北部海域，巡逻目的是阻止外国武器和志愿者进入西班牙内战。\n\n巡逻是英法主导的多边安排，但德国和意大利同时继续援助佛朗哥一方，苏联也向共和国提供援助，因此“不干涉”并未真正阻止外国介入。本条只记英国海军参加巡逻的开始。',
    'marBrMarch',
    '1937年3月事件汇编记3月14日四国海军巡逻开始；英国海军分区与舰船记录未逐项核对。',
    [], []),
  recordMar('civil-list', 16, '政治', '乔治六世王室年费提交下议院', '英国 · 伦敦 · 下议院',
    '王室年费名单提交下院，退位的爱德华未被列入。',
    '3月16日，乔治六世的王室年费（Civil List）提交下议院。退位的爱德华八世未被列入名单，结束了外界关于他是否获得政府年金的猜测；他此后的收入由王室家庭内部安排。\n\n王室年费是议会对君主履行公务所需费用的拨款安排，与温莎公爵的个人财产不同。名单提交不等于拨款当天完成，具体金额与表决程序须据议会文件。',
    'marBrMarch',
    '1937年3月事件汇编记3月16日王室年费提交下院、爱德华未列入；议会文件与王室账目未逐条核对。',
    ['marBrWindsor'], ['george']),
  recordMar('austen-chamberlain-death', 17, '政治', '奥斯汀·张伯伦去世', '英国 · 伦敦',
    '前外交大臣、诺贝尔和平奖得主奥斯汀·张伯伦去世。',
    '3月17日，英国政治家奥斯汀·张伯伦去世，享年73岁。他曾任财政大臣、外交大臣，因推动《洛迦诺公约》于1925年获诺贝尔和平奖，是内维尔·张伯伦的兄长。\n\n他的去世发生在欧洲外交格局紧张、英国重整军备的时期。本条只记人物去世与主要政治经历，不把洛迦诺体系的有效性写成当时仍然稳固；具体丧礼与议会悼词未展开。',
    'marBrAusten',
    '1937年3月事件汇编记3月17日奥斯汀·张伯伦去世；诺贝尔奖与任职经历见其人物条目，丧礼记录未核对。',
    ['marBrMarch'], []),
  recordMar('regency-act', 19, '政治', '《1937年摄政法》获御准', '英国 · 伦敦',
    '摄政法正式生效，规定君主未成年或丧失行为能力时的摄政安排。',
    '3月19日，《1937年摄政法》获得御准。该法规定在君主未成年、丧失行为能力或暂时无法履行职务时由谁摄政，并设立国务顾问制度，在君主短期缺席时代行部分职务。\n\n摄政法是在爱德华八世退位危机后对王室继承与君主缺位问题的制度修补。御准是法律生效节点，不等于当天已经任命摄政或国务顾问；具体适用情形须据法案条文。',
    'marBrRegency',
    'Hansard法案页记3月19日御准；法案条文与王室同意程序未逐条核对。',
    ['marBrMarch'], ['george']),
  recordMar('grand-national', 19, '文化', '“皇家邮件”赢得大国民赛马', '英国 · 利物浦 · 安特里',
    '“皇家邮件”赢得1937年大国民赛马。',
    '3月19日，“皇家邮件”（Royal Mail）赢得在利物浦安特里举行的1937年大国民赛马。大国民是英国最受关注的障碍赛马赛事之一，比赛结果在当天通过报纸与广播传播。\n\n赛马结果属于体育与文化记录，与同日摄政法获御准是两件独立事件。参赛马匹、骑师与比赛时间须据赛马会记录；本条不把赛马结果写成政治事件。',
    'marBrMarch',
    '1937年3月事件汇编记3月19日“皇家邮件”赢得大国民赛马；赛马会官方记录与当日报道未逐条核对。',
    [], []),
  recordMar('boat-race', 24, '文化', '牛津赢得第89届赛艇对抗赛', '英国 · 伦敦 · 泰晤士河',
    '牛津击败剑桥，终结剑桥的13连胜。',
    '3月24日，牛津大学在泰晤士河举行的第89届赛艇对抗赛中击败剑桥大学，终结了剑桥此前连续13年的胜利。比赛吸引大量观众沿河观看。\n\n赛艇对抗赛是英国大学体育的传统赛事，比赛结果与当年两校的赛艇阵容、训练条件相关。本条只记比赛结果与连胜终结，不把一场比赛写成两校体育实力的长期转折。',
    'marBrBoatRace',
    '1937年赛艇对抗赛条目记3月24日、牛津获胜与剑桥13连胜终结；比赛成绩与赛艇队员名单未逐项核对。',
    [], []),
]

// ===== 4 月（原 britainApril1937.ts） =====
// April 1937 in Britain: rearmament, the Spanish shipping crisis, the first
// jet engine test, and the end of the Baldwin era.
const britainAprilSources = {
  aprBrApril: { name: 'Wikipedia · April 1937', url: 'https://en.wikipedia.org/wiki/April_1937' },
  aprBrIndia: { name: 'Wikipedia · Government of India Act 1935', url: 'https://en.wikipedia.org/wiki/Government_of_India_Act_1935' },
  aprBrWhittle: { name: 'Wikipedia · Frank Whittle', url: 'https://en.wikipedia.org/wiki/Frank_Whittle' },
  aprBrArk: { name: 'Wikipedia · HMS Ark Royal (91)', url: 'https://en.wikipedia.org/wiki/HMS_Ark_Royal_(91)' },
  aprBrBudget: { name: 'Wikipedia · Budget of the United Kingdom', url: 'https://en.wikipedia.org/wiki/Budget_of_the_United_Kingdom' },
}

type SourceIdApr = keyof typeof britainAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdApr, evidenceNote: string,
  references: SourceIdApr[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `apr37-br-${id}`, year: 1937, month: 4, country: 'britain', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainAprilEvents: HistoryEvent[] = [
  recordApr('india-act', 1, '政治', '《1935年印度政府法》生效', '英属印度',
    '英国在印度推行省自治与新宪制安排，但未给予完全独立。',
    '4月1日，《1935年印度政府法》正式生效。该法在英属印度实行省自治，扩大印度人参与的立法机构，并计划建立全印联邦。\n\n法案是英国殖民宪制改革的一步，不等于印度已经获得独立；全印联邦部分因土邦与国大党的抵制未能按计划实施。具体选举、省内阁与联邦谈判须据印度宪政史。',
    'aprBrIndia',
    '印度政府法条目记4月1日生效与省自治安排；法案全文与印度各党反应未逐条核对。',
    ['aprBrApril'], []),
  recordApr('baldwin-retirement', 10, '政治', '鲍德温宣布即将退休', '英国 · 伦敦',
    '英国首相斯坦利·鲍德温宣布将很快退休，由张伯伦接任。',
    '4月10日，英国首相斯坦利·鲍德温宣布将很快退休。鲍德温在1935年大选后领导联合政府，处理了爱德华八世退位危机；他退休后由财政大臣内维尔·张伯伦接任首相，张伯伦于5月28日就职。\n\n宣布退休是政治交接的开始，不等于鲍德温当天已经卸任；具体辞职与继任日期须分别记录。本条只记宣布。',
    'aprBrApril',
    '1937年4月事件汇编引《芝加哥论坛报》4月11日报道，记鲍德温宣布退休；辞职与张伯伦就职日期见英国政治年表。',
    ['aprBrApril'], []),
  recordApr('spanish-shipping-order', 11, '军事', '英国内阁决定保护西班牙北部英国航运', '英国 · 伦敦',
    '内阁召开星期日会议，授权皇家海军对干扰英国商船的西班牙舰船开火。',
    '4月11日，英国内阁举行罕见的星期日会议，决定对西班牙北部三海里以外的英国航运提供“最充分的保护”。这一决定被理解为授权皇家海军对干扰英国货船的西班牙舰船开火。\n\n决定发生在西班牙内战外溢、英国商船屡遭袭击的背景下，是英国从“不干涉”向有限护航的调整。授权不等于当天已经发生交火；具体护航海域、舰船与交战规则须据海军部档案。',
    'aprBrApril',
    '1937年4月事件汇编引《芝加哥论坛报》4月12日报道，记4月11日内阁决定与开火授权；内阁会议记录与海军命令未逐条核对。',
    ['aprBrApril'], []),
  recordApr('whittle-jet-test', 12, '文化', '弗兰克·惠特尔团队成功测试喷气发动机', '英国 · 拉格比',
    '惠特尔团队测试喷气发动机原型，为英国喷气航空奠定基础。',
    '4月12日，英国工程师弗兰克·惠特尔及其团队成功测试了一台喷气发动机原型。惠特尔自1930年代起研究涡轮喷气推进，测试成功使英国成为最早开展喷气发动机实验的国家之一。\n\n地面测试成功是技术节点，不等于喷气飞机当天已经试飞或服役；后续的飞行测试、经费与机型发展须据航空史资料。本条只记测试成功。',
    'aprBrWhittle',
    '惠特尔条目与1937年4月事件汇编记4月12日测试成功；测试数据与发动机型号未逐条核对。',
    ['aprBrApril'], []),
  recordApr('ark-royal-launch', 13, '军事', '“皇家方舟”号航空母舰下水', '英国 · 伯肯黑德',
    '英国皇家海军“皇家方舟”号航空母舰下水，成为二战前英国海军的重要舰只。',
    '4月13日，英国皇家海军“皇家方舟”号航空母舰在伯肯黑德下水。该舰采用装甲飞行甲板与机库设计，后来在第二次世界大战中参加多次作战，1941年被鱼雷击沉。\n\n下水是舰体建造节点，不等于当天已经服役；舾装、海试与服役日期须分别记录。本条只记下水。',
    'aprBrArk',
    '“皇家方舟”号条目记4月13日下水与后来服役经历；建造合同与下水仪式记录未逐条核对。',
    ['aprBrApril'], []),
  recordApr('eden-poison-gas', 19, '外交', '艾登称将调查德国向西班牙运送毒气', '英国 · 伦敦 · 下议院',
    '外交大臣艾登在下院表示，政府将调查有关德国向西班牙运送毒气的报道。',
    '4月19日，英国外交大臣安东尼·艾登在下议院表示，政府将调查有关德国向西班牙运送毒气的报道。报道涉及西班牙内战中使用化学武器的指控，英国政府承诺核查相关情报。\n\n“将调查”是议会承诺，不等于报道已经被证实或英国当天已经采取制裁。调查结果、情报来源与后续外交行动须据英国外交部档案；本条只记议会表态。',
    'aprBrApril',
    '1937年4月事件汇编记4月19日艾登在下院的表态；议会辩论原文与外交部调查文件未逐条核对。',
    ['aprBrApril'], []),
  recordApr('budget-day', 20, '经济', '张伯伦提出1937年预算', '英国 · 伦敦 · 下议院',
    '财政大臣张伯伦提高所得税与营业税，预计实现小额盈余。',
    '4月20日，英国财政大臣内维尔·张伯伦在下议院提出1937年预算。他提高所得税与营业税，以支付重整军备与社会支出，并预计实现约28.2万英镑的小额盈余。\n\n预算案是财政政策节点，不等于税率当天已经生效或盈余已经实现；预算辩论、财政法案与年度执行结果须分别理解。具体税率与支出项目见预算文件。',
    'aprBrBudget',
    '1937年4月事件汇编记4月20日预算日、增税与约28.2万英镑预计盈余；预算全文与财政法案未逐条核对。',
    ['aprBrApril'], []),
  recordApr('belgium-locarno', 24, '外交', '英法允许比利时退出洛迦诺安全义务', '英国 · 伦敦 / 法国 · 巴黎',
    '英国与法国同意比利时解除《洛迦诺条约》中的相互安全义务。',
    '4月24日，英国与法国允许比利时退出《洛迦诺条约》所规定的安全义务。比利时此前寻求恢复中立地位，避免被卷入法德冲突；英法同意解除对比利时的军事义务，比利时则重申独立与中立。\n\n这一安排改变了1925年洛迦诺体系下的西欧安全结构，不等于比利时已经获得可靠的安全保障。具体换文、条约文本与后续影响须据外交档案；本条只记英法同意这一外交决定。',
    'aprBrApril',
    '1937年4月事件汇编记4月24日英法允许比利时退出洛迦诺安全义务；换文与条约文本未逐条核对。',
    ['aprBrApril'], []),
]

// ===== 5 月（原 britainMay1937.ts） =====
// May 1937 in Britain: the coronation of George VI, the end of the Baldwin
// era, the Spanish shipping crisis, and the Imperial Conference.
const britainMaySources = {
  mayBrMay: { name: 'Wikipedia · May 1937', url: 'https://en.wikipedia.org/wiki/May_1937' },
  mayBrCoronation: { name: 'Wikipedia · Coronation of George VI and Elizabeth', url: 'https://en.wikipedia.org/wiki/Coronation_of_George_VI_and_Elizabeth' },
  mayBrHunter: { name: 'Wikipedia · HMS Hunter (H35)', url: 'https://en.wikipedia.org/wiki/HMS_Hunter_(H35)' },
  mayBrChamberlain: { name: 'Wikipedia · Neville Chamberlain', url: 'https://en.wikipedia.org/wiki/Neville_Chamberlain' },
  mayBrImperial: { name: 'Wikipedia · 1937 Imperial Conference', url: 'https://en.wikipedia.org/wiki/1937_Imperial_Conference' },
}

type SourceIdMay = keyof typeof britainMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMay, evidenceNote: string,
  references: SourceIdMay[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `may37-br-${id}`, year: 1937, month: 5, country: 'britain', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainMayEvents: HistoryEvent[] = [
  recordMay('london-bus-strike', 1, '经济', '伦敦公共汽车司机开始罢工', '英国 · 伦敦',
    '约两万六千名伦敦公共汽车司机罢工，威胁加冕典礼前的城市交通。',
    '5月1日，约两万六千名伦敦公共汽车司机开始罢工，要求改善工资与工作条件。罢工发生在乔治六世加冕典礼前，可能影响伦敦交通与庆典安排。\n\n罢工是劳工与公共交通管理方的争议，不等于所有伦敦交通当天停运；地铁、电车与其他线路仍在运行。具体工会、诉求与结束日期须据当时报道与工会记录。',
    'mayBrMay',
    '1937年5月事件汇编记5月1日约2.6万名伦敦公共汽车司机罢工；工会名称、诉求与罢工结束日期未逐条核对。',
    ['mayBrMay'], []),
  recordMay('baldwin-labour-peace', 5, '政治', '鲍德温呼吁加冕前保持劳资和平', '英国 · 伦敦',
    '首相鲍德温呼吁罢工双方在加冕典礼前缓和冲突。',
    '5月5日，英国首相斯坦利·鲍德温呼吁劳资双方在乔治六世加冕典礼前保持和平，避免公共汽车罢工扩大。罢工已影响伦敦交通，政府担心庆典期间出现更大范围的停工。\n\n呼吁是政治调解，不等于罢工当天结束或政府已经介入仲裁。具体谈判、工会回应与罢工结束时间须据当时报道；本条只记首相表态。',
    'mayBrMay',
    '1937年5月事件汇编记5月5日鲍德温呼吁劳资和平；首相演说原文与工会回应未逐条核对。',
    ['mayBrMay'], []),
  recordMay('coronation', 12, '政治', '乔治六世与伊丽莎白王后加冕', '英国 · 伦敦 · 威斯敏斯特教堂',
    '乔治六世在威斯敏斯特教堂加冕，英国举行盛大典礼。',
    '5月12日，乔治六世与伊丽莎白王后在伦敦威斯敏斯特教堂加冕。加冕典礼在爱德华八世退位半年后举行，英国及自治领、殖民地代表出席，伦敦举行游行与庆祝活动。\n\n加冕是王位继承与政治仪式，不等于新国王的政策方向当天确定；乔治六世在二战期间的角色在此后展开。典礼细节、出席名单与花费须据王室与政府档案。',
    'mayBrCoronation',
    '加冕条目与1937年5月事件汇编记5月12日威斯敏斯特教堂加冕；典礼程序与出席名单未逐条核对。',
    ['mayBrMay'], ['george']),
  recordMay('bbc-outdoor-broadcast', 12, '文化', 'BBC首次进行户外电视转播', '英国 · 伦敦',
    'BBC电视首次在户外转播国王加冕游行。',
    '5月12日，英国广播公司（BBC）首次进行户外电视转播，报道乔治六世加冕游行。此前BBC电视主要在演播室制作节目；这次转播把摄像机架设到伦敦街头，向有限的电视观众呈现游行队伍。\n\n首次户外转播是电视技术史上的节点，不等于电视已经普及；当时英国电视观众数量有限，覆盖范围主要限于伦敦地区。转播时长、摄像机位置与观众数量须据BBC档案。',
    'mayBrMay',
    '1937年5月事件汇编记5月12日BBC首次户外电视转播加冕游行；BBC节目档案与转播技术记录未逐条核对。',
    ['mayBrCoronation'], []),
  recordMay('hms-hunter-mined', 13, '军事', '英国驱逐舰“猎手”号触雷', '西班牙 · 阿尔梅里亚附近海域',
    '英国驱逐舰“猎手”号在西班牙附近触雷，8人死亡、多人受伤。',
    '5月13日，英国皇家海军驱逐舰“猎手”号在西班牙阿尔梅里亚以南海域触雷，舰体严重受损，8名舰员死亡。当时英国军舰正在西班牙内战海域执行巡逻与护侨任务。\n\n水雷来源在资料中未完全明确；事件加剧了英国对西班牙内战外溢的担忧，也推动英国加强护航。具体雷区、责任与伤员数字须据海军调查；本条只记触雷与死亡人数。',
    'mayBrHunter',
    '“猎手”号条目与1937年5月事件汇编记5月13日触雷、8人死亡；水雷来源与海军调查报告未逐条核对。',
    ['mayBrMay'], []),
  recordMay('imperial-conference', 14, '外交', '第八次帝国会议在伦敦开幕', '英国 · 伦敦',
    '英国与自治领、印度代表举行帝国会议，讨论外交与防务协调。',
    '5月14日，第八次帝国会议在伦敦开幕。英国与加拿大、澳大利亚、新西兰、南非、爱尔兰自由邦、印度等自治领和殖民地代表讨论外交政策、防务协调与帝国关系。会议在乔治六世加冕后举行。\n\n帝国会议是英联邦内部协商机制，不是拥有强制力的超国家机构；会议决议对各自治领的约束力有限。具体议程、分歧与公报须据会议文件；本条只记开幕。',
    'mayBrImperial',
    '1937年帝国会议条目与5月事件汇编记5月14日开幕；会议议程与公报未逐条核对。',
    ['mayBrMay'], ['george']),
  recordMay('baldwin-last-speech', 18, '政治', '鲍德温发表任内最后一次重要演说', '英国 · 伦敦',
    '即将卸任的鲍德温警告法西斯与共产主义的威胁，并称国联的价值“可疑”。',
    '5月18日，即将卸任的英国首相斯坦利·鲍德温发表任内最后一次重要演说。他要求英国青年警惕法西斯主义与共产主义的威胁，并称国际联盟的价值“可疑”。\n\n演说反映鲍德温对1930年代国际秩序与意识形态冲突的看法，不等于英国政府当天改变外交政策。张伯伦继任后继续重整军备与对德绥靖，具体政策须据内阁与议会记录；本条只记演说。',
    'mayBrMay',
    '1937年5月事件汇编记5月18日鲍德温最后一次重要演说及国联“可疑”表述；演说原文未逐字校读。',
    ['mayBrMay'], []),
  recordMay('basque-children', 23, '社会', '三千余名西班牙儿童抵达南安普敦', '英国 · 南安普敦',
    '西班牙内战中的三千八百余名儿童抵达英国，接受临时安置。',
    '5月23日，三千八百四十名西班牙内战中的儿童抵达英国南安普敦，随后被安置到英国各地家庭与机构。这次撤离由英国援助组织与工会协调，主要来自巴斯克地区。\n\n儿童撤离是人道救援行动，不等于英国政府改变对西班牙内战的“不干涉”政策；安置期限、家庭条件与后续回国情况须据救援组织档案。本条只记抵达。',
    'mayBrMay',
    '1937年5月事件汇编记5月23日3840名西班牙儿童抵达南安普敦；安置组织与后续记录未逐条核对。',
    ['mayBrMay'], []),
  recordMay('chamberlain-pm', 28, '政治', '内维尔·张伯伦出任英国首相', '英国 · 伦敦',
    '鲍德温退休，张伯伦接任首相并组建新政府。',
    '5月28日，斯坦利·鲍德温退休，内维尔·张伯伦接任英国首相并组建新政府。张伯伦此前担任财政大臣，上任后继续重整军备，并逐步推行对德“绥靖”政策，1938年签署《慕尼黑协定》。\n\n张伯伦就任是英国政治交接节点，不等于其绥靖政策当天已经成形；具体内阁组成、政策演变与1939年对德宣战须分别记录。本条只记就任。',
    'mayBrChamberlain',
    '张伯伦条目与1937年5月事件汇编记5月28日就任首相；内阁名单与政策文件未逐条核对。',
    ['mayBrMay'], ['chamberlain']),
]

// ===== 6 月（原 britainJune1937.ts） =====
// June 1937 in Britain: the Windsor wedding, whaling diplomacy, television
// firsts, the Imperial Conference, and Chamberlain's foreign policy debut.
const britainJuneSources = {
  junBrJune: { name: 'Wikipedia · June 1937', url: 'https://en.wikipedia.org/wiki/June_1937' },
  junBrWindsor: { name: 'Wikipedia · Edward VIII', url: 'https://en.wikipedia.org/wiki/Edward_VIII' },
  junBrWhaling: { name: 'Wikipedia · Whaling', url: 'https://en.wikipedia.org/wiki/Whaling' },
  junBrSolomon: { name: 'Wikipedia · King Solomon’s Mines (1937 film)', url: 'https://en.wikipedia.org/wiki/King_Solomon%27s_Mines_(1937_film)' },
  junBrWimbledon: { name: 'Wikipedia · 1937 Wimbledon Championships', url: 'https://en.wikipedia.org/wiki/1937_Wimbledon_Championships' },
  junBrImperial: { name: 'Wikipedia · 1937 Imperial Conference', url: 'https://en.wikipedia.org/wiki/1937_Imperial_Conference' },
  junBrChamberlain: { name: 'Wikipedia · Neville Chamberlain', url: 'https://en.wikipedia.org/wiki/Neville_Chamberlain' },
}

type SourceIdJun = keyof typeof britainJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJun, evidenceNote: string,
  references: SourceIdJun[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jun37-br-${id}`, year: 1937, month: 6, country: 'britain', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainJuneEvents: HistoryEvent[] = [
  recordJun('windsor-wedding', 3, '社会', '温莎公爵与沃利斯在法国结婚', '法国 · 蒙斯 · 康代城堡',
    '退位后的爱德华八世与沃利斯·辛普森在法国举行婚礼。',
    '6月3日，退位后的英国前国王爱德华八世（温莎公爵）与沃利斯·辛普森在法国蒙斯的康代城堡举行婚礼。婚礼规模很小，英国王室成员未出席；爱德华的弟弟乔治六世授予他“温莎公爵”封号，但不承认沃利斯的王室身份。\n\n婚礼是1936年退位危机的最终社会结果，不等于英国王室与政府接纳这段婚姻。婚礼细节、宾客与婚后安排须据当时报道与王室档案；本条只记婚礼。',
    'junBrWindsor',
    '爱德华八世条目与1937年6月事件汇编记6月3日康代城堡婚礼；婚礼宾客与王室反应未逐条核对。',
    ['junBrJune'], ['george']),
  recordJun('whaling-agreement', 8, '外交', '八国在伦敦达成限制捕鲸协议', '英国 · 伦敦',
    '英国等八国同意限制捕鲸，以阻止世界鲸群数量急剧下降。',
    '6月8日，英国、阿根廷、澳大利亚、爱尔兰、挪威、南非、德国与美国代表在伦敦达成协议，同意限制捕鲸，阻止世界鲸群数量急剧下降。协议是战前国际自然保护与渔业外交的早期尝试。\n\n协议达成不等于捕鲸当天停止或各国立即执行；具体配额、生效条件与后续遵守情况须据国际捕鲸档案。本条只记协议达成。',
    'junBrWhaling',
    '1937年6月事件汇编记6月8日八国在伦敦达成限制捕鲸协议；协议文本与各国批准情况未逐条核对。',
    ['junBrJune'], []),
  recordJun('king-solomons-mines', 17, '文化', '《所罗门王的宝藏》在英国首映', '英国 · 伦敦',
    '改编自哈格德小说的冒险片《所罗门王的宝藏》在英国首映。',
    '6月17日，改编自亨利·赖德·哈格德小说的冒险片《所罗门王的宝藏》在英国首映。影片由罗伯特·史蒂文森执导，塞德里克·哈德威克、保罗·罗贝森等出演，讲述探险队寻找传说中宝藏的故事。\n\n影片首映是英国电影与帝国冒险题材的文化节点，不等于原著或影片的殖民想象当天已被普遍接受；影片制作、发行与评论须据电影档案。本条只记首映。',
    'junBrSolomon',
    '《所罗门王的宝藏》条目与1937年6月事件汇编记6月17日英国首映；影片原版与首映记录未逐条核对。',
    ['junBrJune'], []),
  recordJun('wimbledon-televised', 21, '文化', '温布尔登网球锦标赛首次电视转播', '英国 · 伦敦 · 温布尔登',
    'BBC电视首次转播温布尔登网球锦标赛。',
    '6月21日，BBC电视首次转播温布尔登网球锦标赛。这是继5月加冕游行户外转播之后，英国电视向大型体育赛事扩展的又一步；当时电视观众仍集中在伦敦及周边地区。\n\n首次转播是电视与体育传播史上的节点，不等于赛事已经全面电视化；转播场次、摄像机位置与观众数量须据BBC档案。本条只记首次转播。',
    'junBrWimbledon',
    '1937年温网条目与6月事件汇编记6月21日首次电视转播；BBC节目档案与转播技术记录未逐条核对。',
    ['junBrJune'], []),
  recordJun('imperial-conference-ends', 24, '外交', '第八次帝国会议闭幕', '英国 · 伦敦',
    '英国与自治领、印度代表的帝国会议结束，讨论外交与防务协调。',
    '6月24日，5月14日开幕的第八次帝国会议在伦敦闭幕。英国与加拿大、澳大利亚、新西兰、南非、爱尔兰自由邦、印度等代表就外交政策、防务协调与帝国关系进行协商。\n\n帝国会议是英联邦内部协商机制，不是拥有强制力的超国家机构；会议公报对各自治领的约束力有限。具体议程、分歧与公报须据会议文件；本条只记闭幕。',
    'junBrImperial',
    '1937年帝国会议条目与6月事件汇编记6月24日闭幕；会议公报与议程未逐条核对。',
    ['junBrJune'], ['george']),
  recordJun('chamberlain-foreign-policy', 25, '政治', '张伯伦发表首次重大外交政策演说', '英国 · 伦敦 · 下议院',
    '张伯伦在下院发表首次重大外交政策演说，呼吁对德国政策保持谨慎。',
    '6月25日，英国首相内维尔·张伯伦在下议院发表上任后首次重大外交政策演说。他呼吁英国社会有影响力的人士在谈论德国与西班牙政策时保持谨慎，避免引发更大的欧洲战争，并用“高山上的大声喊叫可能引发雪崩”作比喻。\n\n演说反映张伯伦对德绥靖与避免战争的思路，不等于英国当天已经确定具体对德政策；后续的慕尼黑协定与1939年对德宣战须分别记录。本条只记演说。',
    'junBrChamberlain',
    '张伯伦条目与1937年6月事件汇编记6月25日首次重大外交政策演说及“雪崩”比喻；演说原文未逐字校读。',
    ['junBrJune'], ['chamberlain']),
]

// ===== 7 月（原 britainJuly1937.ts） =====
// July 1937 in Britain: the Peel Commission recommends partition, Mosley's
// Blackshirts march, and Wimbledon and the Open produce new champions.
const britainJulySources = {
  julBrJuly: { name: 'Wikipedia · July 1937', url: 'https://en.wikipedia.org/wiki/July_1937' },
  julBrHolditch: { name: 'Wikipedia · Holditch Colliery disaster', url: 'https://en.wikipedia.org/wiki/Holditch_Colliery_disaster' },
  julBrWimbledon: { name: 'Wikipedia · 1937 Wimbledon Championships', url: 'https://en.wikipedia.org/wiki/1937_Wimbledon_Championships' },
  julBrMosley: { name: 'Wikipedia · Oswald Mosley', url: 'https://en.wikipedia.org/wiki/Oswald_Mosley' },
  julBrPeel: { name: 'Wikipedia · Peel Commission', url: 'https://en.wikipedia.org/wiki/Peel_Commission' },
  julBrOpen: { name: 'Wikipedia · 1937 Open Championship', url: 'https://en.wikipedia.org/wiki/1937_Open_Championship' },
}

type SourceIdJul = keyof typeof britainJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJul, evidenceNote: string,
  references: SourceIdJul[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jul37-br-${id}`, year: 1937, month: 7, country: 'britain', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainJulyEvents: HistoryEvent[] = [
  recordJul('holditch-colliery', 2, '社会', '霍尔德奇煤矿瓦斯爆炸', '英国 · 斯塔福德郡',
    '霍尔德奇煤矿发生爆炸，30名矿工死亡。',
    '7月2日，英国斯塔福德郡霍尔德奇煤矿发生瓦斯爆炸，30名矿工死亡。事故是英国1930年代严重的矿难之一，暴露出矿井安全与通风管理的问题。\n\n矿难是工业安全史的节点，不等于英国当天已经修改矿业安全法规；具体事故原因、调查结论与赔偿须据矿业监察档案。本条只记爆炸与死亡人数。',
    'julBrHolditch',
    'Holditch Colliery disaster条目与1937年7月事件汇编记7月2日与30人死亡；事故调查报告未逐条核对。',
    ['julBrJuly'], []),
  recordJul('wimbledon-budge', 2, '文化', '唐·巴奇赢得温网男单冠军', '英国 · 伦敦 · 温布尔登',
    '美国选手唐·巴奇击败德国选手冯·克拉姆，赢得温网男单冠军。',
    '7月2日，美国网球选手唐·巴奇在温布尔登男单决赛中击败德国选手戈特弗里德·冯·克拉姆，夺得冠军。比赛发生在1930年代网球黄金时期，巴奇后来成为首位完成年度全满贯的男选手。\n\n温网冠军是体育文化节点，不等于当时网球已经职业化；赛事纪录、观众人数与选手背景须据网球档案。本条只记比赛结果。',
    'julBrWimbledon',
    '1937年温网条目与7月事件汇编记7月2日巴奇击败冯·克拉姆；比赛记录与观众人数未逐条核对。',
    ['julBrJuly'], []),
  recordJul('mosley-march', 4, '政治', '莫斯利黑衫军游行与反法西斯冲突', '英国 · 伦敦',
    '奥斯瓦尔德·莫斯利的黑衫军游行与反法西斯群众发生冲突，27人被捕。',
    '7月4日，奥斯瓦尔德·莫斯利领导的英国法西斯联盟（黑衫军）约7000人从肯特镇游行至特拉法加广场，与试图阻拦的反法西斯群众发生冲突。警方部署2383人维持秩序，27人被捕。\n\n游行是1930年代英国法西斯运动与反法西斯对抗的公开事件，不等于英国社会已经法西斯化；具体冲突经过、伤亡与警方处置须据当时报道与档案。本条只记游行与被捕人数。',
    'julBrMosley',
    '莫斯利条目与1937年7月事件汇编记7月4日7000人游行、2383名警察与27人被捕；冲突细节未逐条核对。',
    ['julBrJuly'], []),
  recordJul('peel-commission', 7, '外交', '皮尔委员会报告建议巴勒斯坦分治', '英国 · 伦敦',
    '英国巴勒斯坦皇家委员会报告建议结束委任统治，将巴勒斯坦分为阿拉伯国家与犹太国家。',
    '7月7日，英国巴勒斯坦皇家委员会（皮尔委员会）公布报告，建议结束英国对巴勒斯坦的委任统治，把巴勒斯坦分为阿拉伯国家与犹太国家，并保留英国控制的圣地与走廊。英国政府当天表示同意报告结论，并准备寻求国际联盟授权实施分治。\n\n报告是英国对巴勒斯坦政策的重要转折，不等于分治方案当天已经实施；阿拉伯方面与犹太方面对报告反应不一，分治计划最终未能执行。具体边界、人口与各方反应须据委员会报告与外交档案。',
    'julBrPeel',
    '皮尔委员会条目与1937年7月事件汇编记7月7日报告公布与分治建议；报告全文与各方反应未逐条核对。',
    ['julBrJuly'], []),
  recordJul('open-championship', 9, '文化', '亨利·科顿赢得英国公开赛', '英国 · 绍斯波特 · 皇家伯克代尔',
    '英国高尔夫球手亨利·科顿赢得1937年英国公开赛。',
    '7月9日，英国高尔夫球手亨利·科顿在皇家伯克代尔球场赢得1937年英国公开赛。科顿是1930年代英国高尔夫的代表人物，此后又两次赢得公开赛。\n\n公开赛冠军是体育文化节点，不等于英国高尔夫整体水平已经领先；比赛成绩、观众与奖金须据高尔夫档案。本条只记夺冠。',
    'julBrOpen',
    '1937年英国公开赛条目与7月事件汇编记7月9日科顿夺冠；比赛记录与奖金未逐条核对。',
    ['julBrJuly'], []),
]

// ===== 8 月（原 britainAugust1937.ts） =====
// August 1937 in Britain: the ambassador in China is wounded, London protests
// to Japan, a German correspondent is expelled, and Wooderson sets a mile
// record.
const britainAugustSources = {
  augBrAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
}

type SourceIdAug = keyof typeof britainAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdAug, evidenceNote: string,
  references: SourceIdAug[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `aug37-br-${id}`, year: 1937, month: 8, country: 'britain', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainAugustEvents: HistoryEvent[] = [
  recordAug('ebbott-expelled', 9, '外交', '英国记者埃布特被德国驱逐', '德国 · 柏林',
    '英国《泰晤士报》记者埃布特被德国要求离境，英德新闻界冲突升级。',
    '8月9日，英国《泰晤士报》驻柏林记者诺曼·埃布特被德国要求离境。此前英国以间谍嫌疑驱逐三名德国记者，德国此举为报复，英德新闻界与外交关系趋于紧张。\n\n记者驱逐是外交与新闻自由事件，不等于两国关系全面破裂；具体驱逐程序与英国回应须据外交部档案。本条只记埃布特被驱逐。',
    'augBrAugust',
    '1937年8月事件汇编记8月9日埃布特被德国要求离境；英国外交部档案与驱逐令未逐条核对。',
    ['augBrAugust'], []),
  recordAug('ambassador-wounded', 26, '外交', '英国驻华大使遭日机扫射受伤', '中国 · 上海附近',
    '英国驻华大使克纳奇布尔-休格森的车队遭日机扫射，大使受伤。',
    '8月26日，英国驻华大使休格·克纳奇布尔-休格森在上海附近乘车时，遭日本飞机扫射，大使受伤。事件发生在淞沪会战期间，外国外交人员安全受到威胁。\n\n大使遇袭引发英国对日交涉，英国随后向日本提出正式抗议并要求道歉。事件是日本侵华战争外溢到第三国外交人员的典型案例；具体伤情、日方回应与赔偿须据英国外交部档案。本条只记遇袭。',
    'augBrAugust',
    '1937年8月事件汇编记8月26日英国驻华大使遭日机扫射受伤；英国外交部档案与日方回应未逐条核对。',
    ['augBrAugust'], []),
  recordAug('wooderson-mile', 28, '文化', '伍德森创造一英里跑世界纪录', '英国 · 伦敦 · 莫茨珀公园',
    '英国运动员悉尼·伍德森以4分6.4秒创造一英里跑世界纪录。',
    '8月28日，英国运动员悉尼·伍德森在伦敦莫茨珀公园以4分6.4秒创造一英里跑世界纪录。伍德森是1930年代英国中长跑的代表人物，这一纪录使他成为当时世界最快的英里跑者之一。\n\n纪录是体育史节点，不等于伍德森此后保持不败；纪录认证、比赛条件与后续成绩须据田径档案。本条只记纪录。',
    'augBrAugust',
    '1937年8月事件汇编记8月28日伍德森4分6.4秒一英里世界纪录；比赛记录与认证文件未逐条核对。',
    ['augBrAugust'], []),
  recordAug('protest-japan', 29, '外交', '英国就大使遇袭向日本提出抗议', '英国 · 伦敦 / 日本 · 东京',
    '英国向日本政府发出措辞强硬的抗议，要求正式道歉。',
    '8月29日，英国就驻华大使克纳奇布尔-休格森遭日机扫射受伤向日本政府发出措辞强硬的抗议，要求正式道歉。抗议发生在淞沪会战期间，英国要求日本约束军队、保护第三国外交人员。\n\n抗议是外交交涉，不等于日本当天正式道歉或赔偿；日方回应与后续处理须据两国外交档案。本条只记英国提出抗议。',
    'augBrAugust',
    '1937年8月事件汇编记8月29日英国向日本提出抗议、要求正式道歉；抗议照会与日方回应未逐条核对。',
    ['augBrAugust'], []),
]

// ===== 9 月（原 britainSeptember1937.ts） =====
// September 1937 in Britain: Mediterranean piracy, the Nyon Conference, Eden
// at the League, The Hobbit, and the murder of a district commissioner.
const britainSeptemberSources = {
  sepBrSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
}

type SourceIdSep = keyof typeof britainSeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep37-br-${id}`, year: 1937, month: 9, country: 'britain', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainSeptemberEvents: HistoryEvent[] = [
  recordSep('woodford-sunk', 1, '军事', '英国油轮“伍德福德”号被意大利潜艇击沉', '西班牙附近海域',
    '英国油轮“伍德福德”号在西班牙附近被意大利潜艇击沉。',
    '9月1日，英国油轮“伍德福德”号在西班牙附近海域被意大利潜艇“迪亚斯普罗”号击沉。事件是西班牙内战期间地中海航运遭袭的一部分，加剧了英国对“不明潜艇”袭击的担忧。\n\n袭击方为意大利潜艇，但具体命令与责任须据意大利海军档案；英国随后参与Nyon会议讨论反潜艇巡逻。本条只记击沉。',
    'sepBrSept',
    '1937年9月事件汇编记9月1日“伍德福德”号被意大利潜艇击沉；海军档案与事件调查未逐条核对。',
    ['sepBrSept'], []),
  recordSep('nyon-conference', 10, '外交', '尼尔荣会议讨论地中海海盗式袭击', '瑞士 · 尼尔荣',
    '英法等国在尼尔荣开会，讨论对地中海不明潜艇袭击商船的应对。',
    '9月10日至14日，英国、法国等国家在瑞士尼尔荣举行会议，讨论西班牙内战期间地中海“不明潜艇”袭击商船的问题。会议达成协议，建立巡逻区，授权巡逻舰艇对袭击商船的潜艇进行反击；英国与法国承担主要巡逻责任。\n\n尼尔荣会议是欧洲海军合作应对地中海危机的节点，不等于袭击当天停止或西班牙内战外溢结束。具体巡逻分区、舰艇与协议文本须据会议档案。本条只记会议。',
    'sepBrSept',
    '1937年9月事件汇编记9月10日尼尔荣会议开幕、9月14日达成巡逻协议；会议记录与协议文本未逐条核对。',
    ['sepBrSept'], ['chamberlain']),
  recordSep('eden-league-speech', 20, '外交', '艾登在国际联盟大会发表演说', '瑞士 · 日内瓦',
    '英国外交大臣艾登在国联大会批评意大利、日本的政策，并劝德国通过贸易获取原料。',
    '9月20日，英国外交大臣安东尼·艾登在国际联盟大会发表演说，告诉意大利和日本，其领土征服政策正在财政上损害自身；并告诉德国，获取原料的正确途径是购买而不是索取殖民地。\n\n演说反映英国对德意日扩张的批评与对国联的有限支持，不等于英国当天采取制裁或军事行动。具体演说原文与英国外交政策须据外交部档案。本条只记演说。',
    'sepBrSept',
    '1937年9月事件汇编记9月20日艾登国联演说；演说原文与外交部档案未逐字核对。',
    ['sepBrSept'], []),
  recordSep('hobbit-published', 21, '文化', '《霍比特人》在英国出版', '英国 · 伦敦',
    '托尔金儿童奇幻小说《霍比特人》在英国出版。',
    '9月21日，J. R. R. 托尔金的儿童奇幻小说《霍比特人》（The Hobbit）在英国出版。小说讲述比尔博·巴金斯与矮人、巫师甘道夫的冒险，后来成为《指环王》的前传。\n\n出版是英国奇幻文学与儿童文学的节点，不等于小说当天即成为畅销书；首印数量、评论与后续版本须据出版档案。本条只记出版。',
    'sepBrSept',
    '1937年9月事件汇编记9月21日《霍比特人》在英国出版；出版档案与首印记录未逐条核对。',
    ['sepBrSept'], []),
  recordSep('andrews-assassinated', 26, '政治', '英国加利利地区专员安德鲁斯遇刺', '巴勒斯坦 · 拿撒勒',
    '英国加利利地区专员刘易斯·安德鲁斯在拿撒勒被枪杀。',
    '9月26日，英国加利利地区专员刘易斯·耶兰·安德鲁斯在巴勒斯坦拿撒勒被枪杀，其保镖同时遇害。安德鲁斯负责执行英国委任统治下的地方行政，事件发生在阿拉伯起义与皮尔委员会分治建议后的紧张局势中。\n\n刺杀是巴勒斯坦殖民冲突的节点，不等于英国当天改变政策；英国随后逮捕120名嫌疑人，并继续镇压起义。具体凶手、组织与审判须据英国托管档案。本条只记刺杀。',
    'sepBrSept',
    '1937年9月事件汇编记9月26日安德鲁斯在拿撒勒遇刺、英国随后逮捕120人；托管档案与审判记录未逐条核对。',
    ['sepBrSept'], []),
]

// ===== 10 月（原 britainOctober1937.ts） =====
// October 1937 in Britain: fascist marches, a submarine attack on a destroyer,
// Rutherford's death, a record flight, and the new Parliament.
const britainOctoberSources = {
  octBrOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
}

type SourceIdOct = keyof typeof britainOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct37-br-${id}`, year: 1937, month: 10, country: 'britain', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainOctoberEvents: HistoryEvent[] = [
  recordOct('bermondsey-march', 3, '政治', '黑衫军伯蒙德赛游行引发冲突', '英国 · 伦敦 · 伯蒙德赛',
    '英国法西斯联盟在伯蒙德赛游行，反法西斯群众投掷杂物，百余人被捕。',
    '10月3日，英国法西斯联盟（黑衫军）数千人在伦敦伯蒙德赛游行，纪念组织成立五周年。反法西斯群众向游行队伍投掷鸡蛋、砖块等物，3000名警察维持秩序，100多人被捕。\n\n伯蒙德赛冲突是1930年代英国法西斯与反法西斯对抗的典型事件，不等于英国社会已经法西斯化；具体冲突经过、伤亡与警方处置须据当时报道与档案。本条只记游行与逮捕人数。',
    'octBrOct',
    '1937年10月事件汇编记10月3日伯蒙德赛游行、3000名警察与100多人被捕；冲突细节未逐条核对。',
    ['octBrOct'], []),
  recordOct('hms-basilisk', 4, '军事', '英国驱逐舰“巴西利斯克”号遭潜艇攻击', '地中海',
    '一艘不明国籍潜艇向英国驱逐舰“巴西利斯克”号发射鱼雷，未命中。',
    '10月4日，一艘不明国籍潜艇在地中海向英国驱逐舰“巴西利斯克”号发射鱼雷，未命中。这是尼尔荣协议生效后首次发生此类袭击；“巴西利斯克”号投掷深水炸弹反击，效果不明。\n\n袭击是西班牙内战期间地中海航运危机的一部分，不等于英国当天决定扩大军事行动；具体潜艇身份与调查须据海军档案。本条只记袭击。',
    'octBrOct',
    '1937年10月事件汇编记10月4日“巴西利斯克”号遭潜艇鱼雷攻击、未命中并投掷深水炸弹；海军档案未逐条核对。',
    ['octBrOct'], []),
  recordOct('mosley-liverpool', 10, '政治', '莫斯利在利物浦演讲时被石块击昏', '英国 · 利物浦',
    '莫斯利在利物浦法西斯集会上被石块击中头部，一度失去知觉。',
    '10月10日，奥斯瓦尔德·莫斯利在利物浦站在卡车上向法西斯集会发表演讲时，被一块石头击中头部，一度失去知觉。事件反映英国法西斯集会面临的激烈反对。\n\n袭击是政治暴力事件，不等于英国法西斯运动当天停止；莫斯利随后继续活动。具体袭击者、伤情与警方处理须据当时报道与档案。本条只记事件。',
    'octBrOct',
    '1937年10月事件汇编记10月10日莫斯利在利物浦被石块击昏；伤情与警方记录未逐条核对。',
    ['octBrOct'], []),
  recordOct('rutherford-death', 19, '文化', '物理学家卢瑟福去世', '英国 · 剑桥',
    '新西兰裔英国物理学家欧内斯特·卢瑟福去世，享年66岁。',
    '10月19日，新西兰裔英国物理学家欧内斯特·卢瑟福在剑桥去世，享年66岁。他通过金箔实验发现原子核，提出原子核模型，并培养了大批物理学家，被誉为“核物理之父”。\n\n卢瑟福的去世是科学史节点，不等于其研究当天停止；核物理在二战前后继续发展。具体病因、葬礼与学术评价须据传记与档案。本条只记去世。',
    'octBrOct',
    '卢瑟福条目与1937年10月事件汇编记10月19日去世、享年66岁；病史与葬礼记录未逐条核对。',
    ['octBrOct'], []),
  recordOct('jean-batten-record', 24, '文化', '吉恩·巴顿创澳大利亚至英国飞行纪录', '英国 · 克罗伊登',
    '新西兰飞行员吉恩·巴顿从澳大利亚飞抵英国，用时5天18小时15分。',
    '10月24日，新西兰飞行员吉恩·巴顿从澳大利亚达尔文起飞，抵达英国克罗伊登机场，用时5天18小时15分，创下澳大利亚至英国的单人飞行纪录。\n\n纪录是航空史节点，不等于女性飞行员当天获得平等机会；巴顿的飞行路线、机型与后续纪录须据航空档案。本条只记抵达与纪录。',
    'octBrOct',
    '1937年10月事件汇编记10月24日巴顿抵达克罗伊登、5天18小时15分；飞行记录与认证未逐条核对。',
    ['octBrOct'], []),
  recordOct('george-parliament', 26, '政治', '乔治六世主持首次议会开幕', '英国 · 伦敦 · 威斯敏斯特',
    '乔治六世主持即位后首次议会开幕，宣读政府施政纲领。',
    '10月26日，英国国王乔治六世主持即位后首次议会开幕，宣读政府施政纲领。此时内维尔·张伯伦已出任首相，英国面临欧洲局势紧张与重整军备的压力。\n\n议会开幕是宪政仪式，不等于政府政策当天确定；具体施政纲领与议会辩论须据Hansard记录。本条只记开幕。',
    'octBrOct',
    '1937年10月事件汇编记10月26日乔治六世主持首次议会开幕；施政纲领与议会记录未逐条核对。',
    ['octBrOct'], ['george', 'chamberlain']),
]

// ===== 11 月（原 britainNovember1937.ts） =====
// November 1937 in Britain: MacDonald's death, Palestine military courts,
// air-raid shelters, and an agent to Franco.
const britainNovemberSources = {
  novBrNov: { name: 'Wikipedia · November 1937', url: 'https://en.wikipedia.org/wiki/November_1937' },
}

type SourceIdNov = keyof typeof britainNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov37-br-${id}`, year: 1937, month: 11, country: 'britain', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainNovemberEvents: HistoryEvent[] = [
  recordNov('macdonald-death', 9, '政治', '拉姆齐·麦克唐纳去世', '英国 · 大西洋',
    '英国前首相拉姆齐·麦克唐纳去世，享年71岁。',
    '11月9日，英国前首相拉姆齐·麦克唐纳在前往南美的船上去世，享年71岁。他是英国工党创始人之一，曾于1924年和1929—1935年出任首相，后领导国民联合政府。\n\n麦克唐纳的去世是英国政治史节点，不等于其政治路线当天终结；葬礼与历史评价须据当时报道与传记。本条只记去世。',
    'novBrNov',
    '麦克唐纳条目与1937年11月事件汇编记11月9日去世、享年71岁；病史与葬礼记录未逐条核对。',
    ['novBrNov'], []),
  recordNov('palestine-courts', 11, '外交', '英国在巴勒斯坦设立特别军事法庭', '巴勒斯坦 · 耶路撒冷',
    '英国托管当局设立特别军事法庭，审判涉嫌携带武器的阿拉伯人。',
    '11月11日，英国驻巴勒斯坦专员设立特别军事法庭，审判涉嫌恐怖活动的嫌疑人；凡携带未经许可的枪支、炸弹或弹药者可能被判处死刑。此举是英国镇压1936—1939年阿拉伯起义的措施。\n\n军事法庭是殖民镇压政策的一部分，不等于起义当天停止；具体审判、处决与各方反应须据英国托管档案。本条只记设立。',
    'novBrNov',
    '1937年11月事件汇编记11月11日英国在巴勒斯坦设立特别军事法庭；托管档案与审判记录未逐条核对。',
    ['novBrNov'], []),
  recordNov('air-raid-shelters', 16, '政治', '英国议会投票建设防空洞', '英国 · 伦敦',
    '英国议员投票决定在大多数城镇建设防空洞，应对空袭威胁。',
    '11月16日，英国议会投票决定在大多数城镇建设防空洞。此前西班牙内战与日本空袭中国城市的画面加剧了英国对空袭的担忧，政府开始把民防纳入重整军备计划。\n\n投票是民防政策节点，不等于防空洞当天开工或覆盖全国；具体预算、选址与建设进度须据英国内政部档案。本条只记投票。',
    'novBrNov',
    '1937年11月事件汇编记11月16日英国议会投票建设防空洞；内政部档案与建设记录未逐条核对。',
    ['novBrNov'], ['chamberlain']),
  recordNov('hodgson-burgos', 16, '外交', '英国任命驻佛朗哥方面代表', '西班牙 · 布尔戈斯',
    '英国任命罗伯特·霍奇森为驻佛朗哥政权代表，属于事实上的承认。',
    '11月16日，英国政府宣布任命罗伯特·霍奇森为驻西班牙布尔戈斯佛朗哥政权的代表。这一任命未构成正式外交承认，但被视为对佛朗哥方面的事实承认，是佛朗哥政权的外交收获。\n\n任命是英国对西班牙内战“不干涉”政策的调整，不等于英国当天承认佛朗哥政府或停止与共和国方面接触；具体任命文件与后续政策须据英国外交部档案。本条只记任命。',
    'novBrNov',
    '1937年11月事件汇编记11月16日英国任命霍奇森为驻布尔戈斯代表；外交部档案与西班牙方面反应未逐条核对。',
    ['novBrNov'], ['chamberlain']),
]

// ===== 12 月（原 britainDecember1937.ts） =====
// December 1937 in Britain: a new Palestine High Commissioner, The Dandy, the
// Castlecary rail disaster, and the first Christmas message.
const britainDecemberSources = {
  decBrDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
}

type SourceIdDec = keyof typeof britainDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec37-br-${id}`, year: 1937, month: 12, country: 'britain', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['britain', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const britainDecemberEvents: HistoryEvent[] = [
  recordDec('macmichael-palestine', 3, '外交', '英国任命巴勒斯坦新任高级专员', '英国 · 伦敦',
    '张伯伦政府任命哈罗德·麦克迈克尔为巴勒斯坦高级专员。',
    '12月3日，英国首相张伯伦任命哈罗德·麦克迈克尔为下一任巴勒斯坦高级专员，接替因健康原因退休的阿瑟·格伦费尔·沃科普。此时巴勒斯坦阿拉伯起义仍在持续。\n\n任命是殖民人事节点，不等于英国巴勒斯坦政策当天改变；麦克迈克尔后来处理分治建议与1939年白皮书。具体任命文件与政策须据英国托管档案。本条只记任命。',
    'decBrDec',
    '1937年12月事件汇编记12月3日麦克迈克尔被任命为巴勒斯坦高级专员；托管档案与任命程序未逐条核对。',
    ['decBrDec'], ['chamberlain']),
  recordDec('dandy-published', 4, '文化', '《The Dandy》在英国创刊', '英国 · 邓迪',
    '英国儿童漫画杂志《The Dandy》首次出版，Desperate Dan 首次登场。',
    '12月4日，英国儿童漫画杂志《The Dandy》在邓迪首次出版，漫画角色“绝望的丹”（Desperate Dan）首次登场。杂志后来成为英国连载时间最长的儿童漫画之一。\n\n创刊是英国漫画与儿童文化节点，不等于杂志当天形成全国影响；首印数量、作者与后续发展须据出版档案。本条只记创刊。',
    'decBrDec',
    '《The Dandy》条目与1937年12月事件汇编记12月4日创刊；出版档案与首印记录未逐条核对。',
    ['decBrDec'], []),
  recordDec('castlecary-rail', 10, '社会', '卡斯尔卡里铁路事故', '英国 · 苏格兰 · 卡斯尔卡里',
    '卡斯尔卡里发生列车相撞事故，35人死亡。',
    '12月10日，苏格兰卡斯尔卡里发生列车相撞事故，35人死亡。事故发生在恶劣天气与信号条件不良的背景下，是英国1930年代严重的铁路事故之一。\n\n事故是铁路安全史节点，不等于英国当天修改铁路安全法规；具体原因、调查结论与后续措施须据铁路监察档案。本条只记事故与死亡人数。',
    'decBrDec',
    '卡斯尔卡里铁路事故条目与1937年12月事件汇编记12月10日、35人死亡；事故调查报告未逐条核对。',
    ['decBrDec'], []),
  recordDec('christmas-message', 25, '文化', '乔治六世发表首次圣诞广播', '英国 · 伦敦',
    '乔治六世发表即位后首次圣诞广播，时长四分钟。',
    '12月25日，英国国王乔治六世发表即位后首次圣诞广播，时长约四分钟，是当时最短的圣诞致辞。广播通过BBC向英国及自治领播出，成为王室战时沟通的传统起点。\n\n圣诞广播是王室与广播文化节点，不等于英国政治局势当天改变；广播内容、收听规模与后续传统须据BBC与王室档案。本条只记广播。',
    'decBrDec',
    '1937年12月事件汇编记12月25日乔治六世首次圣诞广播、约四分钟；广播录音与BBC档案未逐条核对。',
    ['decBrDec'], ['george']),
]

// ===== 全面抗战主线内联条目（原 legacy1937.ts，2 条） =====
const legacyUk1937: HistoryEvent[] = [
  legacyEvent(1937, 'britain', 5, '1937年5月12日', '乔治六世加冕', '伦敦举行新国王的加冕典礼。', '[[george|乔治六世]]与伊丽莎白王后在威斯敏斯特教堂加冕。典礼发生在爱德华八世退位后，欧洲政治形势正日益紧张。', '政治', ['george'], 'iwm'),
  legacyEvent(1937, 'britain', 5, '1937年5月28日', '张伯伦出任首相', '绥靖政策主导下的英国外交。', '[[chamberlain|内维尔·张伯伦]]接替鲍德温出任首相。其政府试图通过外交妥协避免欧洲战争，此后签署《慕尼黑协定》，但未能阻止[[germany|德国]]继续扩张。', '政治', ['chamberlain', 'germany'], 'iwm'),
]

export const ukSources1937: Record<string, { name: string; url: string }> = {
  ...britainJanuarySources,
  ...janInlineUkSources,
  ...britainFebruarySources,
  ...britainMarchSources,
  ...britainAprilSources,
  ...britainMaySources,
  ...britainJuneSources,
  ...britainJulySources,
  ...britainAugustSources,
  ...britainSeptemberSources,
  ...britainOctoberSources,
  ...britainNovemberSources,
  ...britainDecemberSources,
}

export const ukEvents1937: HistoryEvent[] = [
  ...britainJanuaryEvents,
  ...janInlineUkEvents,
  ...britainFebruaryEvents,
  ...britainMarchEvents,
  ...britainAprilEvents,
  ...britainMayEvents,
  ...britainJuneEvents,
  ...britainJulyEvents,
  ...britainAugustEvents,
  ...britainSeptemberEvents,
  ...britainOctoberEvents,
  ...britainNovemberEvents,
  ...britainDecemberEvents,
  ...legacyUk1937,
]
