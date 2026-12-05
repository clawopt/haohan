import type { Category, HistoryEvent } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年中国：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月内联条目（原 january1937.ts china 块，共 70 条） =====
const janInlineCnSources = {
  janBa: { name: '中国作家网 · 刘白羽致巴金信与1937年1月会面回忆', url: 'https://www.chinawriter.com.cn/2013/2013-08-26/171987.html' },
  janChe: { name: '刘波 · 车耀先开设的“努力餐”餐馆（光明日报 / 人民网）', url: 'https://cpc.people.com.cn/n1/2024/0107/c443712-40154105.html' },
  janDigest: { name: '谢其章 · 杂志之杂志——《文摘》（中华读书报）', url: 'https://www.gmw.cn/01ds/2003-05/14/22-11EFB0B467E5968048256D2600015FEB.htm' },
  janGaotai: { name: '甘肃省委党史研究室 / 甘肃日报 · 董振堂事迹（中国军网）', url: 'https://www.81.cn/yljnt_208627/ylml/D/9316666_2.html' },
  janGaotaiCheck: { name: '中国共产党新闻网 · 1937年1月12日西路军战事', url: 'https://cpc.people.com.cn/GB/64162/64165/76621/76634/5267149.html' },
  janGe: { name: '虹口图书馆 · 戈宝权致茅盾信原文及考证', url: 'https://www.hqlib.cn/Web/detail.aspx?ID=4922dfd1&className=&classID=700' },
  janLetters: { name: '人民网 · 第三章 大智大勇（周恩来与西安善后）', url: 'http://dangshi.people.com.cn/n/2014/0122/c85037-24190443-2.html' },
  janLi: { name: '旬邑县政府党史资料 · 李维汉在关中特区', url: 'https://www.snxunyi.gov.cn/zjxy/hsml/dszl/201611/t20161104_1138329.html' },
  janMao: { name: '中央党史和文献研究院 · 1937年1月2日论述', url: 'https://www.12371.cn/2021/01/06/ARTI1609918297353872.shtml' },
  janPartySchool: { name: '中央党校 · 成仿吾在中央党校的艰难办学经历', url: 'https://www.ccps.gov.cn/dxjy/202509/t20250901_168141.shtml' },
  janPolicy: { name: '程中原《转折关头：张闻天在1935—1943》节选 · 光明网', url: 'https://epaper.gmw.cn/sz/html/2012-11/01/nw.D110000sz_20121101_2-05.htm' },
  janSchool: { name: '学习时报 · 抗日军政大学的招生和办学（含招生广告档案）', url: 'https://cpc.people.com.cn/n1/2026/0508/c443712-40715631.html' },
  janSteel: { name: '四川省地方志工作办公室 ·《四川省志·冶金工业志》', url: 'https://www.scdfz.org.cn/scfzg/zssjk/scsz/dylsz18401985/content_4428' },
  janSunrise: { name: '李北京 · 萧乾的编辑策划与《日出》的经典化（中华读书报）', url: 'https://epaper.gmw.cn/zhdsb/html/2025-07/02/nw.D110000zhdsb_20250702_3-03.htm?div=-1' },
  janTalks: { name: '中国共产党新闻网 · 国共谈判史（央视转载）', url: 'https://news.cctv.com/society/20080417/103225.shtml' },
  janTax: { name: '魏文享 · 近代所得税的税制演变与征收实践（光明日报）', url: 'https://epaper.gmw.cn/gmrb/html/2018-10/29/nw.D110000gmrb_20181029_1-14.htm' },
  janXian: { name: '陕西省图书馆 · 西安事变数据库《杨虎城大传》第十八章', url: 'https://www.sxlib.org.cn/dfzy/xasb/tslz/hxsj_18841/yhcdc_18871/201705/t20170525_717415.html' },
  janYan: { name: '人民政协报 · 中共中央进驻延安的逐日行程', url: 'https://dangshi.people.com.cn/n1/2017/0316/c85037-29148238.html' },
  janZhou: { name: '中央党史研究室研究员文章 · 西安善后（北京日报 / 人民网）', url: 'https://zhouenlai.people.cn/n1/2019/1205/c409117-31492284.html' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineCnSources,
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
const aJanInline = (actor: string, text: string) => ({ actor, text })
const janInlineCnEvents: HistoryEvent[] = [
  recordJanInline('tax', 1, '经济', '营利事业所得税进入开征阶段', '南京 · 全国征税制度',
    '国民政府按《所得税暂行条例》将征收范围推进到营利事业所得。',
    '1936年7月公布的《所得税暂行条例》将所得分为营利事业、薪给报酬和存款利息等类别。魏文享的研究记载，1937年1月1日营利事业及存款利息所得全面开征。这里记录的是法定征收阶段的起点，不代表所有商户当天都完成申报或缴款。\n\n不同研究对利息类别先行开征的范围表述有差别；本条以营利事业所得的开征为标题，不把各类所得税一概说成从这天首次出现。',
    ['nanjing-government'], ['nanjing-government'], 'janTax', {
      actions: [aJanInline('nanjing-government', '将营利事业所得纳入所得税实际征收范围。')],
      evidenceNote: '光明日报研究给出1月1日。制度生效日与每家企业的实际纳税日须分别理解；利息类别的先行征收范围仍需对照原条例。',
    }),
  recordJanInline('digest', 1, '文化', '复旦文摘编委会推出《文摘》创刊号', '上海',
    '黎明书局发行创刊号，分栏摘录政治、经济与学术文章。',
    '《文摘》由上海复旦大学文摘编委会编辑、上海黎明书局总发行。谢其章根据刊物介绍，创刊号分设“一般议论”“世界政治经济”“中、日、苏问题”“中国的过去与现在”“一般学术及其他”等栏目。\n\n每篇摘录注明出处与原文字数，读者可以据此追索原文。本条的日期是创刊出版日，不是每篇文章的写作日期。',
    ['fudan-digest'], ['press-world'], 'janDigest', {
      actions: [aJanInline('fudan-digest', '编辑分类摘录的创刊号，为每篇文章列出处和原文字数。')],
    }),
  recordJanInline('sunrise-criticism', 1, '文化', '萧乾编出《日出》集体批评专版', '《大公报·文艺》',
    '茅盾、巴金、沈从文等人的评论在同一期副刊集中刊出。',
    '萧乾策划的《日出》集体批评在这天推出整版文章，作者包括茅盾、朱光潜、叶圣陶、沈从文、巴金等。此前1936年12月27日已经刊过另一批评论。\n\n据萧乾后来的回忆，许多来稿原题相近，他从正文抽出关键句作为标题，帮助读者分辨各家的看法。这天的具体活动是刊出评论专版；不能据此推断所有作者当天聚会或当天写作。',
    ['xiaoqian', 'maodun', 'bajin', 'shencongwen', 'caoyu'], ['press-world'], 'janSunrise', {
      actions: [aJanInline('xiaoqian', '组织、编辑并刊出多位作者对曹禺《日出》的评论。'), aJanInline('maodun', '对《日出》的评论在专版中发表；写作日未由该资料确定。')],
    }),
  recordJanInline('gaotai-taken', 1, '军事', '董振堂率红五军攻占高台县城', '甘肃 · 高台',
    '红五军取得县城，俘获县政人员和民团，缴获部分武器。',
    '西路军进入河西走廊后，红五军在董振堂率领下于元旦攻占高台。甘肃党史资料记载，被俘者包括高台县长马鹤年、县政人员和民团团丁，并缴获武器。\n\n随后开展县政与群众组织工作，但这些后续活动没有全部给出逐日日期，不能统统归到元旦。本条只记录攻城与当时取得县城控制权的行为。',
    ['dongzhentang', 'red5', 'west-red'], ['west-red'], 'janGaotai', {
      actions: [aJanInline('dongzhentang', '率红五军攻占高台县城。'), aJanInline('red5', '俘获县政人员、民团团丁，缴获武器。')],
    }),
  recordJanInline('xian-parade', 1, '军事', '东北军与十七路军举行新年阅兵', '陕西 · 西安',
    '两支军队以阅兵振作士气，声援已被判刑的张学良。',
    '陕西省图书馆所收《杨虎城大传》记载，1937年元旦东北军和十七路军举行阅兵，以振作精神，并向南京方面表达支持张学良的态度。\n\n张学良在1936年12月31日被判刑，西安部队既面对主帅去留问题，也面对与南京中央军的关系。阅兵属于实际军事展示，不等同于这天已经发动战斗。',
    ['zhangxueliang', 'yanghucheng', 'northeast-army', 'army17'], ['northeast-army', 'army17'], 'janXian'),
  recordJanInline('yang-song', 1, '政治', '杨虎城致电宋子文，请求张学良返陕', '西安 → 南京',
    '杨虎城表示愿与张学良同担责任，要求宋子文继续斡旋。',
    '杨虎城在元旦给宋子文发电，表示此次举措应与张学良共同承担责任，单独处罚张学良令他不安；请求宋子文帮助张学良尽早返回陕西主持事务。\n\n这是一封有明确日期与收发对象的电报。它说明西安方面仍试图借宋子文的调停打开局面，而非已经接受张学良永久离开部队的安排。',
    ['yanghucheng', 'songziwen', 'zhangxueliang'], ['army17'], 'janXian', {
      actions: [aJanInline('yanghucheng', '发电表达共担责任，并请求促成张学良返回陕西。')],
    }),
  recordJanInline('chiang-meeting', 1, '政治', '蒋介石召集军政人员讨论西北善后', '南京',
    '顾祝同、朱培德等参加，确定政治解决为主、军事为从的方针。',
    '《杨虎城大传》记载，元旦蒋介石召集朱培德、顾祝同、朱绍良、林蔚等讨论西北问题，确定以政治解决为主、军事为从的原则，同时安排对西安的军事压力。\n\n政策表述与实际兵力部署须同时阅读。本条不将尚在部署中的方案写成已发生的大规模攻城，也不把后来各次修订方案提前到元旦。',
    ['chiang', 'guzhutong'], ['nanjing-government', 'central-army'], 'janXian', {
      actions: [aJanInline('chiang', '主持西北善后座谈，确立政治与军事两方面的处理原则。'), aJanInline('guzhutong', '参加会议；随后承担西安方向的指挥职责。')],
    }),
  recordJanInline('politburo', 2, '政治', '张闻天主持会议，毛泽东分析张学良被扣后的局势', '陕北 · 保安',
    '中央政治局讨论西安问题与全国局势，继续争取停止内战。',
    '张闻天主持中共中央政治局会议。毛泽东发言指出，蒋介石的态度还不明确，军事上应作准备，对西安方面要积极帮助与团结，并继续争取中间力量。\n\n程中原的研究与中央党史和文献研究院的逐日论述分别记载了主持者、发言内容。文献中的“左派”“右派”“亲日派”是当时的政治分类，不能直接替代对所有个人立场的逐一判断。',
    ['zhangwentian', 'mao', 'zhangxueliang'], ['cpc-central'], 'janMao', {
      references: ['janPolicy', 'janXian'],
      actions: [aJanInline('zhangwentian', '主持政治局会议，讨论张学良被扣后的应对。'), aJanInline('mao', '提出帮助和团结西安方面，并为军事风险作准备。')],
      evidenceNote: '主持与发言日期可由文献研究院论述、张闻天研究及西安专题史相互对照；三者侧重点不同。',
    }),
  recordJanInline('shangan', 2, '政治', '中央决定组织陕甘省委，李维汉任书记', '陕北 · 保安',
    '关中特委纳入新的领导安排，以加强关中和渭北工作。',
    '旬邑县党史资料记载，1月2日中央政治局决定组织陕甘省委，由李维汉任书记，张邦英、习仲勋等补充为委员。\n\n这项组织安排着眼于西安周边的农村与群众工作。成立决定、李维汉出发、到达关中特委和其后的工作会谈，是不同活动，日期不能合并。',
    ['liweihan', 'xizhongxun'], ['cpc-central'], 'janLi', {
      actions: [aJanInline('cpc-central', '决定组织陕甘省委并安排李维汉负责。')],
    }),
  recordJanInline('recruits', 3, '政治', '张闻天电告周恩来、博古，要求动员学生做群众工作', '保安 → 西安、关中',
    '电报提出从关中动员一百名以上革命学生，分配群众工作。',
    '张闻天向周恩来、博古说明陕甘省委的组织安排，并要求从关中动员一百名以上革命学生分配群众工作，强调开展渭北各县群众运动对西安局势的重要性。\n\n人数是电报中的动员目标，不能写成这天已经招齐或完成派遣。李维汉次日从保安动身是另一条有日期的活动。',
    ['zhangwentian', 'zhouenlai', 'bogu', 'liweihan'], ['cpc-central'], 'janLi', {
      actions: [aJanInline('zhangwentian', '发电提出学生动员目标与关中群众工作的任务。')],
    }),
  recordJanInline('pardon', 4, '政治', '国民政府赦免张学良刑罚，仍交军委会管束', '南京',
    '特赦令没有恢复其行动自由，西安继续要求他返回部队。',
    '在林森主持的国民政府委员会议上，通过对张学良的特赦决议；当日下午公布命令，赦免所处十年有期徒刑，仍交军事委员会严加管束。\n\n“特赦”指向刑罚处置，并不意味着张学良可以自由返回西安。此后西安方面的电报和会谈持续围绕其去留展开。',
    ['zhangxueliang', 'chiang'], ['nanjing-government'], 'janXian', {
      references: ['janZhou'], actions: [aJanInline('nanjing-government', '发布免除本刑、继续交军委会管束的命令。')],
    }),
  recordJanInline('zhou-reinforcement', 4, '军事', '周恩来电告中央，请红军主力驰援关中', '西安 → 陕北',
    '杨虎城、王以哲要求支援，三方讨论联合作战与防线。',
    '应杨虎城、王以哲等要求，周恩来电告中央请红军主力支援关中。陕西图书馆资料还记载，西安方面与中共代表讨论联合作战方案，准备正面防线和机动力量。\n\n其背景是中央军向西安方向施压。防御部署与实际交火需要区分，不能把一份作战预案写成已经执行的战役。',
    ['zhouenlai', 'yanghucheng', 'wangyizhe', 'yejianying'], ['northeast-army', 'army17', 'red-army'], 'janZhou', {
      references: ['janXian'], actions: [aJanInline('zhouenlai', '向中央转达友军的驰援要求。'), aJanInline('yanghucheng', '与王以哲及中共代表讨论联合防御部署。')],
    }),
  recordJanInline('liweihan-departure', 4, '政治', '李维汉从保安出发，前往关中特区', '保安 → 延安 → 关中',
    '奉中央安排启程，随后由张邦英等护送前往关中特委。',
    '李维汉等人在1月4日从保安出发。资料记载他到延安后，经郭洪涛建议，与张邦英率游击队间道前往关中特委驻地桃渠河，会见习仲勋。\n\n史料明确给出的是出发日期，没有给到达桃渠河的具体日。因此本条只把启程定位在4日，后续路线作为背景说明。',
    ['liweihan', 'xizhongxun'], ['cpc-central'], 'janLi', {
      actions: [aJanInline('liweihan', '离开保安，启程开展关中特区工作。')],
    }),
  recordJanInline('appointments', 5, '政治', '南京公布顾祝同、孙蔚如等西北人事安排', '南京 · 陕甘军事善后',
    '杨虎城、于学忠被撤职留任，顾祝同任西安行营主任。',
    '国民政府发布命令，杨虎城、于学忠撤职留任，任命顾祝同为西安行营主任、孙蔚如为陕西省政府主席、王树常为甘肃绥靖主任，并配套安排部队驻区。\n\n前几天电话中已经传达过有关意向；本条记录5日公布的命令，而非把预告日期当作正式任命日。西安方面对这些安排的接受过程仍在继续。',
    ['guzhutong', 'yanghucheng', 'yuxuezhong', 'sunweiru'], ['nanjing-government', 'central-army'], 'janXian'),
  recordJanInline('yang-protest', 5, '政治', '杨虎城领衔通电，抗议扣留张学良与中央军西进', '陕西 · 西安',
    '公开要求兑现停止内战的承诺，并促成张学良返陕。',
    '杨虎城等向中外发出通电，说明西安事变出于抗日救国目的，表达在蒋介石领导下共同抗日的意愿，同时抗议张学良未返、中央军继续西进等情形。\n\n通电是对外政治表达。文中关于各部队和封锁状况的描述是西安方面在当时的陈述，应连同南京方面的来函与安排阅读。',
    ['yanghucheng', 'zhangxueliang', 'chiang'], ['army17', 'northeast-army'], 'janXian', {
      actions: [aJanInline('yanghucheng', '领衔向中外发布通电，要求停止军事压力、恢复张学良自由。')],
    }),
  recordJanInline('red-orders', 5, '军事', '张闻天、毛泽东发电部署红军南下', '保安 → 西安、红军前线',
    '要求发拥蒋迎张通电，并指示红一军团、红十五军团急行军南下。',
    '张闻天、毛泽东联合致电周恩来、博古，贯彻2日会议的方针，政治上要求发“拥蒋迎张”通电；军事上要求彭德怀、任弼时调动红十五军团，红一军团及红十五军团主力南下。\n\n这是命令与部署的发出日，部队具体抵达关中的日期另有8—9日等记载。这里不把发令与到达写成同一个瞬间。',
    ['zhangwentian', 'mao', 'peng', 'renbishi', 'zhouenlai', 'bogu'], ['cpc-central', 'red-army'], 'janPolicy', {
      actions: [aJanInline('zhangwentian', '与毛泽东联名发电，要求政治通电与军事支援并行。'), aJanInline('peng', '被要求会同任弼时部署红军部队南下。')],
    }),
  recordJanInline('pan-contact', 5, '政治', '中央电令潘汉年与宋子文接洽', '保安 → 上海',
    '要求宋子文继续推动停战、释放政治犯等西安谈判承诺。',
    '张闻天、毛泽东联名电令在上海的潘汉年迅速与宋子文接洽，要求推动西安谈判所商议的停战撤兵、释放政治犯、停止剿共和对外合作等条件。\n\n本条记录中央给潘汉年的电令。所引研究没有给出潘汉年当天与宋子文会面的确切地点和时刻，不将“要求接洽”改写为“已经会见”。',
    ['panhannian', 'songziwen', 'zhangwentian', 'mao'], ['cpc-central'], 'janPolicy'),
  recordJanInline('zhou-stay', 6, '政治', '中央再次指示周恩来留在西安', '陕北 → 西安',
    '考虑张学良被扣的风险，暂不让周恩来赴南京谈判。',
    '1月5日、6日，中央连续向周恩来、博古发电，对周恩来前往南京的安全表示担忧，指示他暂不离开西安，并欢迎南京方面的代表到西安协商。\n\n相关谈判史说明，中央仍希望继续和平接触。本条记录6日的留驻指示，不补写没有史料的当天个人行程。',
    ['zhouenlai', 'mao', 'bogu'], ['cpc-central'], 'janTalks', {
      evidenceNote: '相关记载以“1月5日、6日连日发电”表述；本条记6日再次指示。须与此前5日的政治和军事电报分别理解。',
    }),
  recordJanInline('yang-guangxi', 6, '政治', '杨虎城电请李宗仁、白崇禧策应', '西安 → 广西方面',
    '希望桂系支持抗日主张，协助处理张学良被扣与西北危局。',
    '《杨虎城大传》记载，杨虎城6日致电李宗仁、白崇禧，说明张学良未能返回及中央军西进的局势，要求通盘筹划、切实策应，推动抗日主张。\n\n这条记录可看出地方军事集团之间的政治联络。电报没有证明桂系部队在当天向西安调动；能确认的是请求支持的通信。',
    ['yanghucheng', 'li', 'baichongxi'], ['army17', 'guangxi-clique'], 'janXian'),
  recordJanInline('propaganda', 7, '政治', '中央向刘少奇发出西安事变宣传方针指示', '陕北 → 北方局',
    '把西安善后问题纳入北方地区的政治宣传工作。',
    '程中原所引研究记载，1月7日中共中央向刘少奇发出《关于西安事变宣传方针的指示》。它处在中央呼吁停止内战、维护西安和平局面的文电往返中。\n\n资料在此处列出文件题名与日期，未全文转录。本条据此记录指示的发出，不自行补造宣传口号、报纸篇目或执行人数。',
    ['liushaoqi'], ['cpc-central'], 'janPolicy'),
  recordJanInline('chiang-letter', 7, '政治', '蒋介石写信给张学良，要求西安各部服从命令', '奉化 → 张学良',
    '要求张学良致函杨虎城和各将领，配合陕甘军事善后安排。',
    '蒋介石7日致信张学良，介绍陕甘军事善后办法，要求他写信劝杨虎城及各将领服从中央安排，并表示如不遵守将按抗命处置。\n\n同日蒋介石也向杨虎城等解释特赦后继续管束的安排。这里以一封有明确对象的信为单位，不把信中的要求写成西安部队已经执行。',
    ['chiang', 'zhangxueliang', 'yanghucheng'], ['nanjing-government'], 'janXian', {
      actions: [aJanInline('chiang', '致信张学良，要求其转劝西安将领服从善后命令。')],
    }),
  recordJanInline('peace-circular', 8, '政治', '中共中央与苏维埃中央政府发停止内战通电', '陕北 · 对全国公开',
    '公开呼吁和平，敦促蒋介石兑现西安谈判后的承诺。',
    '1月8日，中共中央与苏维埃中央政府发表《为号召和平停止内战通电》。在中央军施压、张学良未返的背景下，通电继续要求避免内战、推动抗日。\n\n这份公开文电与同时进行的军事准备并存。它不是已经签署的停战协议，也不意味着局势从当天起没有冲突风险。',
    ['mao', 'zhangwentian', 'chiang'], ['cpc-central'], 'janPolicy'),
  recordJanInline('steel', 8, '经济', '重庆电力炼钢厂第一次产出电炉钢', '重庆 · 电力炼钢厂',
    '始于1919年的筹建历经多次中断，这天建成投产并出钢。',
    '《四川省志·冶金工业志》明确记载，1937年1月8日重庆电力炼钢厂第一次产出电炉钢。该厂1919年开始筹建，因政局和资金问题长期停顿，后由国民政府军政部兵工署接办。\n\n具体可确认的活动是建成投产及首次出钢。资料未提供当天炉次、钢号、班组名单或产量，本条不补写这些生产细节。',
    ['chongqing-steel'], ['nanjing-government'], 'janSteel', {
      actions: [aJanInline('chongqing-steel', '投入生产，第一次产出电炉钢。')],
      evidenceNote: '地方志直接给出1月8日“第一次产出电炉钢”；当天具体产量、班组、钢号未见于本资料。',
    }),
  recordJanInline('reinforcements-arrive', 8, '军事', '红军部队进入三原、耀县、咸阳一带', '陕西 · 关中',
    '8—9日间陆续抵达，支援东北军与十七路军。',
    '中央党史研究室研究员的西安善后文章记载，红军于1月8日、9日赶到三原、耀县、咸阳一带，为西安方面提供军事支持。\n\n来源把抵达过程写成跨两日的部署，没有给每一支部队的到站清单。选择8日或9日均可看到这项持续活动，但不能据此分配某个军团某小时进入某县。',
    ['peng', 'renbishi', 'red-army'], ['red-army', 'northeast-army', 'army17'], 'janZhou', {
      endDay: 9, precision: 'range', date: '1937年1月8日—9日',
      evidenceNote: '跨日记录：来源同时列8日、9日，未拆分各部队逐日位置。',
    }),
  recordJanInline('xian-demonstration', 9, '社会', '西安各界团体游行，要求撤兵与停止内战', '陕西 · 西安',
    '民众向全国发通电，要求实现对内和平与对外抗战。',
    '陕西图书馆专题史记载，1月9日西安各界团体举行武装示威游行，通电要求国民党中央撤退入陕部队、惩办挑动内战者。\n\n本条以有日期的游行和通电为核心。史料列有参加团体和人数，但这些规模数字尚未在本档案中独立核验，因此不以数字渲染现场。',
    ['xian-public'], ['xian-public'], 'janXian'),
  recordJanInline('no-fire', 9, '政治', '张闻天、毛泽东复电：非不得已不开火', '陕北 → 西安',
    '要求保持西北局面，将避免新内战作为基本方针。',
    '张闻天、毛泽东9日回复周恩来、博古，提出保持西北目前局面、非不得已不开火是当前基本方针。\n\n它与5日红军南下的部署并不矛盾：中央一面加强友军的防御能力，一面设法避免局势转为新内战。月底对是否与友军共同应战的讨论，则是后续的另一层问题。',
    ['zhangwentian', 'mao', 'zhouenlai', 'bogu'], ['cpc-central'], 'janPolicy'),
  recordJanInline('mao-travel10', 10, '政治', '毛泽东离开保安，宿侯市寺儿台', '保安 → 志丹县侯市寺儿台',
    '迁往延安的第一天，经桥儿沟、张沟等地，傍晚住宿。',
    '人民政协报所刊行程记载，毛泽东1月10日从保安动身，经桥儿沟、张沟、余家坡、井沟岔、王家畔，傍晚到侯市寺儿台住宿。\n\n这里展现的是个人迁驻行程，不将1月13日“中央到达延安”的总体节点当成其每一天都在延安办公。沿途里程与时间来自后来的行程整理，尚未对照原始日记逐段复测。',
    ['mao'], ['cpc-central'], 'janYan', { actions: [aJanInline('mao', '从保安出发，傍晚在侯市寺儿台住宿。')] }),
  recordJanInline('zhou-zhang-letter', 10, '政治', '周恩来写信给张学良，表明三军共进退', '西安 → 张学良',
    '盼张学良返回西安，并说明红军与东北军、十七路军的关系。',
    '人民网所载周恩来相关章节记载，1月10日周恩来致函张学良，表示红军与东北军、十七路军共同进退，希望他回西安主持大计。\n\n书信体现了周恩来在三方之间协调的角色。它不等同于南京已经允许张学良返回，也不能替代此后发生变化的三军关系。',
    ['zhouenlai', 'zhangxueliang'], ['red-army', 'northeast-army', 'army17'], 'janLetters'),
  recordJanInline('mao-travel11', 11, '政治', '毛泽东继续行军，宿安塞王窑高沟口', '侯市寺儿台 → 安塞县王窑高沟口',
    '早晨出发，经侯家坡、王新庄等地，夜间在高沟口住宿。',
    '逐日行程记载，1月11日毛泽东从寺儿台出发，经郭家砭、侯家坡、王新庄等地，到安塞县王窑高沟口住宿。\n\n来源整理了路线与落脚点，却没有当天的完整工作日程。不能因为他正在迁驻，就虚构沿途会议、给每一位同行人员分配谈话或补出准确到分钟的到达时刻。',
    ['mao'], ['cpc-central'], 'janYan', { actions: [aJanInline('mao', '继续向延安行进，宿高沟口。')] }),
  recordJanInline('zhou-chiang-letter', 11, '政治', '周恩来致函蒋介石，要求撤兵与释张', '西安 → 蒋介石',
    '指出中央军再次入陕与张学良被扣，引发西安方面不安。',
    '在10日致张学良信后的第二天，周恩来写信给蒋介石，要求撤退进入陕甘的中央军，释放张学良返回西北主持军政，以避免新的内战。\n\n“第二天”与前条10日信件构成日期依据。本条只记写信行为及主要要求，不以缺失的投递日或回信日代替写作日。',
    ['zhouenlai', 'chiang', 'zhangxueliang'], ['cpc-central'], 'janLetters', {
      evidenceNote: '人民网相关章节先记1月10日致张信，接着以“第二天”记致蒋信；日期据上下文确定为11日。',
    }),
  recordJanInline('mao-travel12', 12, '政治', '毛泽东从高沟口出发，宿安塞碟子沟', '王窑高沟口 → 安塞碟子沟',
    '经招安、枣湾等地继续南行，尚未到达延安城。',
    '逐日行程记载，毛泽东1月12日从高沟口出发，经庙湾、白渠、白坪、招安、店子坪、枣湾等地，在安塞碟子沟住宿。\n\n这一天的可确认信息是迁驻路线与宿营地点。它与河西走廊高台战事恰在同一日发生，地点却相隔很远；同日不意味着两条活动直接发生联系。',
    ['mao'], ['cpc-central'], 'janYan'),
  recordJanInline('gaotai-attack', 12, '军事', '马步芳部开始强攻高台，红五军据城防守', '甘肃 · 高台',
    '高台与临泽红军的联系受到切断，攻守战延续到20日。',
    '1月12日，马步芳部集中兵力进攻高台。董振堂指挥红五军守城，进攻方利用炮击、纵火等手段逼近城下，高台与临泽的联系被切断。\n\n不同资料对进攻部队的旅数表述不一，因此本条不采用精确旅数。12—20日为战事区间；在其中某天看到本条，只代表战斗持续，不能据此虚构那天的具体冲锋次数和伤亡。',
    ['mabufang', 'dongzhentang', 'red5'], ['ma-clique', 'west-red'], 'janGaotai', {
      endDay: 20, precision: 'range', date: '1937年1月12日—20日', references: ['janGaotaiCheck'],
      actions: [aJanInline('mabufang', '所部从12日起强攻高台。'), aJanInline('dongzhentang', '组织红五军守城，在孤立状态下持续抵抗。')],
      evidenceNote: '起攻日12日、失守日20日可对照；旅数有差别，未采用。区间内没有逐日作战日志，不补齐每日战况。',
    }),
  recordJanInline('delegates-nanjing', 12, '政治', '杨虎城、王以哲、周恩来商议派代表赴南京', '西安 → 南京',
    '决定由李志刚、鲍文樾继续谈判，把张学良去留作为关键问题。',
    '杨虎城、王以哲、周恩来等研究南京提出的方案及蒋介石来信，认为张学良返陕问题须优先解决，决定派十七路军代表李志刚、东北军代表鲍文樾前往南京谈判。\n\n这里记录决定派遣的日期；代表的实际出发时刻和沿途交通没有在本资料中逐项给出。',
    ['yanghucheng', 'wangyizhe', 'zhouenlai', 'lizhigang'], ['army17', 'northeast-army'], 'janXian'),
  recordJanInline('zhu-arrival', 13, '军事', '朱德与所率队伍到达延安', '陕北 · 延安',
    '行程整理记载朱德较毛泽东先到城内，率队进入延安。',
    '人民政协报关于中共中央进驻延安的文章记载，1月13日朱德率队进入延安，时间早于毛泽东到达。\n\n资料给出约下午3时的回溯记述，本档案以日为最高导航精度，并在说明中保留其“约”的性质，不将该时刻当作多源核验后的精确计时。',
    ['zhu', 'red-army'], ['red-army'], 'janYan', {
      actions: [aJanInline('zhu', '率红军队伍进入延安。')], evidenceNote: '单篇行程整理记作13日约下午3时；时刻为约数，本条按日展示。',
    }),
  recordJanInline('mao-arrival', 13, '政治', '毛泽东、张闻天等抵达延安', '碟子沟 → 延安',
    '经过沿河湾、杨家岭等地，进入延安，中央迁驻完成。',
    '毛泽东等1月13日从碟子沟出发，经沿河湾、河庄坪、杨家岭等地抵达延安。城内各界群众和红军人员迎接中央领导。\n\n中央迁驻的日期也见于中国共产党1937年大事记。逐日路线与现场细节主要出自人民政协报的回溯整理，不把欢迎场面中的每一项安排都当作独立核定的日记记录。',
    ['mao', 'zhangwentian', 'renbishi'], ['cpc-central'], 'janYan', {
      actions: [aJanInline('mao', '从碟子沟行进至延安。'), aJanInline('zhangwentian', '随中央领导机关迁驻延安。')],
    }),
  recordJanInline('yanan-welcome', 14, '社会', '延安举行欢迎大会，毛泽东讲话，商会赠慰问品', '延安 · 大操场',
    '郭洪涛主持；军民听取团结抗日、生产支援等主张。',
    '1月14日上午，延安大操场举行欢迎中央进驻大会，郭洪涛主持。毛泽东讲话，提出团结抗日、加紧生产、支援前线等要求；商会向中央及红军赠送慰问品。\n\n这条把讲话、群众参与与物资慰问放在同一场活动中阅读。来源未列出慰问品的数量、品名与各商户份额，不补造清单。',
    ['mao', 'yanan-public'], ['cpc-central', 'yanan-public'], 'janYan', {
      actions: [aJanInline('mao', '在欢迎大会上发表团结抗日与生产支援的讲话。'), aJanInline('yanan-public', '参加欢迎活动；当地商会赠送慰问品。')],
    }),
  recordJanInline('mediation15', 15, '政治', '张闻天联络上海地下党，潘汉年回复调停进展', '延安 ↔ 上海',
    '要求推动地方实力派与宋子文斡旋；潘汉年请宋庆龄转达。',
    '张闻天15日致电冯雪峰、潘汉年，要求联络韩复榘、刘湘及李宗仁、白崇禧等，促成和平调停，并请宋子文继续承担调解责任。\n\n潘汉年当天回复，已经请宋庆龄向宋子文说项，并安排向各方联络。发出要求与回复进展是两个方向的行动，不应据此认定被联络者都已在当天答应。',
    ['zhangwentian', 'panhannian', 'songqingling', 'songziwen'], ['cpc-central'], 'janPolicy', {
      actions: [aJanInline('zhangwentian', '发电要求上海方面扩大调停联系。'), aJanInline('panhannian', '回复联络进展，报告已请宋庆龄向宋子文说项。')],
    }),
  recordJanInline('regional-circular', 15, '政治', '刘湘、李宗仁、白崇禧联名呼吁政治解决', '川系、桂系 · 对全国通电',
    '要求入陕中央军停止进攻，希望蒋介石回南京主持大计。',
    '刘湘、李宗仁、白崇禧在15日联名发表通电，呼吁入陕中央军停止进攻，以政治办法处理西安问题，并希望蒋介石结束休假返回南京。\n\n它与同日中共通过上海联系各方的努力有关联，但现有资料不能证明每位署名者都直接收到某封电报后立即作出决定。具体的签署地点也未逐一给出。',
    ['liuxiang', 'li', 'baichongxi', 'chiang'], ['sichuan-clique', 'guangxi-clique'], 'janPolicy'),
  recordJanInline('accept-dismissal', 16, '政治', '杨虎城、于学忠通电接受撤职留任处分', '西安、甘肃方面',
    '同时继续请求让张学良返回陕西处理善后。',
    '16日杨虎城、于学忠通电接受“革职留任”的处分，并请求蒋介石让张学良返陕主持善后。\n\n接受处分是一项具体的政治让步，不能等同于对所有驻防方案都已同意，更不意味着东北军内部关于战与和的争论已经解决。',
    ['yanghucheng', 'yuxuezhong', 'zhangxueliang'], ['army17', 'northeast-army'], 'janXian'),
  recordJanInline('kangda-name', 19, '文化', '中央决定将红军大学更名为抗日军政大学', '陕西 · 延安',
    '学校正式采用“中国人民抗日军事政治大学”的名称。',
    '为适应统一战线的新形势，中央在1月19日决定将中国人民抗日红军大学更名为中国人民抗日军事政治大学，校址设在延安。\n\n更名决定与21日开学、发布招生广告是相互关联的不同活动。本条不把办学名称变更写成一所全无前身的新学校首次创办。',
    ['kangda', 'lin'], ['cpc-central'], 'janSchool'),
  recordJanInline('gaotai-falls', 20, '军事', '高台城失守，董振堂、杨克明等牺牲', '甘肃 · 高台',
    '历经持续攻守战，红五军在孤立状态下遭受严重损失。',
    '甘肃党史资料记载，20日凌晨原民团人员打开城门，进攻部队入城；董振堂、杨克明等红五军人员在战斗中牺牲。\n\n本条记录战事区间的终点与指挥人员的结局。不同回忆对末期细节与损失规模有差别，档案不补出未经核对的最后一句话、个人动作或每小时伤亡。',
    ['dongzhentang', 'yangkeming', 'red5', 'mabufang'], ['west-red', 'ma-clique'], 'janGaotai'),
  recordJanInline('delegate-return20', 20, '政治', '李志刚等回到西安，带回修订后的善后方案', '南京 → 西安',
    '代表带回蒋介石、张学良的信，以及甲、乙两种安排。',
    '《杨虎城大传》记载，李志刚等20日回西安，带回蒋介石、张学良给杨虎城的信和再次修订的陕事方案。方案仍分甲、乙两类，涉及东北军、十七路军及红军的驻区。\n\n此前已有方案提出和交换，20日对应的是代表带回修订文本。不能把所有版本都视为同一日形成的固定协议。',
    ['lizhigang', 'yanghucheng', 'chiang', 'zhangxueliang'], ['army17', 'northeast-army'], 'janXian'),
  recordJanInline('kangda-opening', 21, '文化', '抗大举行第二期开学典礼，毛泽东讲话', '延安 · 抗日军政大学',
    '毛泽东任教育委员会主席，林彪任校长，刘伯承任副校长。',
    '1月21日，抗日军政大学举行第二期开学典礼。学校成立教育委员会，毛泽东任主席，林彪任校长，刘伯承任副校长。\n\n开学活动反映对军政干部培养的组织化安排。相关军史资料记录毛泽东在典礼上的讲话，本条不将后来各期校训与教学规定都倒推为当天已齐备。',
    ['mao', 'lin', 'liubocheng', 'kangda'], ['cpc-central'], 'janSchool', {
      actions: [aJanInline('kangda', '举行第二期开学典礼，组织军政干部教育。'), aJanInline('mao', '出席并在典礼上讲话。')],
    }),
  recordJanInline('kangda-advert', 21, '文化', '抗大发布招生广告，列明资格、考试与供给办法', '延安 · 面向全国招生',
    '规定随到随考，录取后被服、膳食、书籍文具由学校供给。',
    '抗日战争纪念馆所藏招生广告的介绍明确给出1月21日。广告招收有志民族解放、具高小或同等文化程度、身体健康的18至28岁青年，考试包括政治测验、作文、口试、体格检查。\n\n被录取者由招生处送往延安，学校供给被服、膳食、书籍和文具。这里记录广告规定，不能据此认定当天实际入学人数或当天供应物资的数量。',
    ['kangda'], ['cpc-central'], 'janSchool', {
      actions: [aJanInline('kangda', '公布招生条件、测试科目及入学后的生活学习供给办法。')],
      evidenceNote: '资料依据纪念馆陈列的1937年1月21日招生广告；年龄和考试科目为广告规定。',
    }),
  recordJanInline('xian-conference21', 21, '政治', '杨虎城召集军政负责人，提出接受甲案的附加要求', '陕西 · 西安',
    '周恩来应邀参加；会议决定再派李志刚到奉化。',
    '杨虎城21日召开东北军和十七路军军政负责人会议，周恩来应邀参加。会议决定派李志刚携信赴奉化，表示接受甲案，同时提出中央军暂退、在西安保留友军以及给予张学良名义等要求。\n\n会议还提出，在国民党三中全会决定国策前由杨虎城接济红军。记录的是谈判条件，不代表南京已经全部接受，也不代表经费当天已经拨付。',
    ['yanghucheng', 'zhouenlai', 'lizhigang'], ['army17', 'northeast-army', 'red-army'], 'janXian', {
      actions: [aJanInline('yanghucheng', '主持会议，讨论有条件接受甲案与临时接济红军。'), aJanInline('lizhigang', '被安排携会议意见赴奉化继续交涉。')],
    }),
  recordJanInline('officers22', 22, '军事', '彭德怀、任弼时邀东北军军官座谈', '陕西 · 西安',
    '尝试说服主和、主战双方接受甲案，座谈没有消除分歧。',
    '陕西图书馆所收专题史记载，22日上午彭德怀、任弼时邀请东北军主和、主战两派军官座谈，希望推动接受甲案；谈话结束时军官没有积极回应。\n\n这里能确认一次协调会议和分歧仍存。主战、主和是本阶段对善后办法的态度，不能等同于某个军官终身固定的政治标签。',
    ['peng', 'renbishi'], ['red-army', 'northeast-peace', 'northeast-young'], 'janXian'),
  recordJanInline('chiang-li23', 23, '政治', '蒋介石在奉化会见李志刚', '浙江 · 奉化',
    '重申张学良不能返陕，要求西安直接与顾祝同接洽。',
    '李志刚由戴笠陪同到奉化，当晚被蒋介石召见。蒋介石重申张学良不能回去，要求西安方面服从善后安排，并把实际困难交给顾祝同商谈。\n\n本条据专题史记录会面的日期与主要意见。书中长段对话属于事后史述，本档案用间接转述，避免把全部对话当作逐字现场录音。',
    ['chiang', 'lizhigang', 'guzhutong'], ['nanjing-government', 'army17'], 'janXian'),
  recordJanInline('mao-report24', 24, '政治', '毛泽东在常委会上讨论和平与撤防边界', '陕西 · 延安',
    '提出以和平为总方针，讨论退至渭北等可能让步与张学良问题。',
    '24日毛泽东在中央政治局常委会议作报告，分析西安与南京关系，说明和平是总方针，讨论潼关、西安驻兵和撤至渭水以北等可能安排，并强调张学良问题与和平保障。\n\n这是会议中的形势判断和谈判边界，不能写成当天所有部队已经按该方案撤防。',
    ['mao', 'zhangxueliang'], ['cpc-central'], 'janXian'),
  recordJanInline('yang-tongguan24', 24, '政治', '杨虎城同意派代表与顾祝同在潼关商谈', '西安 → 潼关方向',
    '电复蒋介石，并催李志刚回陕汇报、参加谈判。',
    '杨虎城24日电复蒋介石，同意派代表赴潼关直接与顾祝同商谈；同日致电李志刚，要求尽快回陕西汇报，再参加潼关谈判。\n\n这是谈判渠道的转换与派遣安排，不把25日回报、此后在潼关的谈判结果提前到24日。',
    ['yanghucheng', 'chiang', 'guzhutong', 'lizhigang'], ['army17', 'nanjing-government'], 'janXian'),
  recordJanInline('li-return25', 25, '政治', '李志刚飞回西安，军政会议听取奉化交涉汇报', '奉化、南京 → 西安',
    '杨虎城召集高级人员，决定由李志刚、谢珂赴潼关谈判。',
    '李志刚25日飞回西安。杨虎城立即召集东北军、十七路军高级军政人员听取其交涉汇报；在获悉张学良仍不能返回后，转入讨论如何直接与顾祝同谈判，决定由李志刚、东北军代表谢珂前往潼关。\n\n同一天发生了代表返回、内部汇报和决定新派遣，详情以行动顺序串联，不补出未经记载的航班号或开会小时。',
    ['lizhigang', 'yanghucheng', 'guzhutong'], ['army17', 'northeast-army'], 'janXian'),
  recordJanInline('zhang-depart25', 25, '政治', '张闻天从延安启程，前往西安协调危局', '延安 → 西安',
    '在东北军内部争论加剧时出发，27日到达西安。',
    '程中原的研究记载，张闻天25日从延安出发，27日秘密到达西安，与周恩来、博古等商讨局勢。\n\n本条将启程与到达分列。25日不能写成他已经在西安参加27日晚的军官请愿；也不根据路程猜测26日住宿地。',
    ['zhangwentian', 'zhouenlai', 'bogu'], ['cpc-central'], 'janPolicy'),
  recordJanInline('yan-mediation25', 25, '政治', '张闻天电请刘少奇推动阎锡山调停', '延安方面 → 北方局',
    '将促成西安和平解决列为时局关键，请北方局扩大联络。',
    '25日张闻天致电北方局刘少奇，提出大力策动各方和平解决西安问题，请其设法推动阎锡山出面调停。\n\n资料可以确认这项联络要求。阎锡山是否当天接到、如何回复及具体会面，需要另查其年谱和相关文电，不能直接由此电推定。',
    ['zhangwentian', 'liushaoqi', 'yanxishan'], ['cpc-central', 'shanxi-clique'], 'janPolicy'),
  recordJanInline('sunrise-preview26', 26, '文化', '《民报》预告《日出》公演，引用茅盾评论', '上海 · 《民报》',
    '报道为戏剧工作社在卡尔登大戏院的演出预热。',
    '26日《民报》在《〈日出〉将公演》的报道中引用茅盾在集体批评中希望该剧早日上演的意见，为欧阳予倩执导、戏剧工作社组织的公演作宣传。\n\n所引研究明确给的是报道日期，不把“将公演”改写为这天已经首演。之后29日、31日还刊出评论节选，构成连续的报刊宣传活动。',
    ['maodun', 'ouyangyuqian', 'caoyu'], ['press-world'], 'janSunrise'),
  recordJanInline('zhang-arrives27', 27, '政治', '张闻天秘密抵达西安，与周恩来、博古商讨', '陕西 · 西安',
    '先与中共代表讨论方针，随后秘密住在王以哲副官家。',
    '张闻天27日抵达西安，与周恩来、博古商量局势和方针，随后秘密住到王以哲一位副官家中。\n\n来源强调其行程隐蔽性。人物姓名、住址门牌和完整当日作息尚未由本资料逐一提供，本条只记录有根据的抵达、商讨和住宿安排。',
    ['zhangwentian', 'zhouenlai', 'bogu', 'wangyizhe'], ['cpc-central', 'northeast-peace'], 'janPolicy', { references: ['janXian'] }),
  recordJanInline('petition27', 27, '军事', '东北军青年军官夜间到周恩来住处请愿', '西安 · 中共代表住处',
    '坚持张学良返回后才能撤兵，周恩来反复劝说。',
    '27日晚，东北军青年军官到周恩来住处集体请愿，反对在张学良未返的情况下撤兵，要求红军共同应战。周恩来试图说服他们，争论持续到深夜。\n\n不同研究对人数、提出的问题数量和谈话语气有不同表述，因此本条保留可对照的活动、时间与核心争点，不采用某个精确问题数量。',
    ['zhouenlai', 'zhangxueliang'], ['northeast-young', 'cpc-central'], 'janPolicy', {
      references: ['janXian', 'janLetters'], actions: [aJanInline('northeast-young', '夜间集体提出诉求，要求释张后撤兵并争取红军支持。'), aJanInline('zhouenlai', '劝说军官避免新的内战，继续向中央请示。')],
      evidenceNote: '三篇史述均记27日晚的聚会争论；对召集方式、人数和问题数量有差别，本条不取其精确数值。',
    }),
  recordJanInline('zhang-yunyang28', 28, '政治', '博古安排张闻天转往云阳红军指挥部', '西安 → 泾阳云阳镇',
    '西安夜间争论后，张闻天转移，与任弼时等讨论对策。',
    '28日上午博古向张闻天说明夜间情况，安排车辆送他到泾阳县云阳镇红军前敌总指挥部。张闻天到达后，与任弼时、杨尚昆、王稼祥等商议。\n\n这条把离开西安与到达云阳置于同一已记载的行程中。会谈涉及的政治建议另在当日电报中表述，不补写个人安全护卫的细节。',
    ['bogu', 'zhangwentian', 'renbishi'], ['cpc-central', 'red-army'], 'janPolicy'),
  recordJanInline('northward28', 28, '军事', '张闻天提议红军主动北撤，并公开表达和平方针', '云阳 → 延安、西安',
    '给毛泽东和周恩来、博古发电，建议以撤防推动和平。',
    '28日张闻天在云阳以个人名义致电毛泽东及周恩来、博古，建议红军主力向渭北撤退，并由朱德、毛泽东发表谈话，表达和平团结抗日及反对新的内战的立场。\n\n电报中写明这些建议的重要性，并请毛泽东负责后续表态。这里记录提议而非已经公布的谈话，也不能据此认定每支部队当天完成北撤。',
    ['zhangwentian', 'mao', 'zhouenlai', 'zhu'], ['cpc-central', 'red-army'], 'janPolicy', {
      actions: [aJanInline('zhangwentian', '发电提出主动北撤及公开表态的建议。')],
    }),
  recordJanInline('dong-officers29', 29, '军事', '东北军团以上军官会议决定释张前不撤兵', '陕西 · 渭南',
    '董英斌代病中的王以哲主持，会议主张抵抗进一步进逼。',
    '29日东北军召开团以上军官会议。陕西图书馆所收资料记载，董英斌代生病的王以哲主持，会议决定在张学良回来前不撤兵，若中央军继续进逼则应战。\n\n这次决定与部分高级将领原先希望妥协的态度并不一致。它展示了军内实际意见分裂，不能将“东北军”视为只有一个意志的整体。',
    ['dongyingbin', 'wangyizhe', 'zhangxueliang'], ['northeast-army', 'northeast-young', 'northeast-peace'], 'janXian', { references: ['janPolicy'] }),
  recordJanInline('party-school29', 29, '文化', '成仿吾带领中央党校人员离开定边', '定边 → 延安',
    '师生踏上迁校行程，伤病员和粮食由马匹运送。',
    '中央党校研究记载，29日成仿吾带领党校人员从定边出发迁往延安。他与师生步行，将所配马匹留给伤病员或运粮。\n\n来源说行程持续13天，因此到达延安不能写在1月29日。此处不把沿途每天的教学、住宿和天气都补成无来源的日记。',
    ['chengfangwu', 'central-party-school'], ['cpc-central'], 'janPartySchool', {
      actions: [aJanInline('chengfangwu', '带领党校人员从定边启程，步行前往延安。'), aJanInline('central-party-school', '迁校途中运送粮食与照顾伤病员。')],
    }),
  recordJanInline('sunrise-reprint29', 29, '文化', '《民报》节选文艺作家对《日出》的批评', '上海 · 《民报》',
    '以《文艺作家们对〈日出〉的批评》推介此前评论。',
    '29日《民报》以《文艺作家们对〈日出〉的批评》为题节选集体评论，继续为公演提供讨论材料。\n\n原评论此前已在《大公报·文艺》刊出，29日是《民报》节选推介的日期。不能因此认定评论作者这天又写了同一篇文章或到场参加演出。',
    ['caoyu', 'xiaoqian'], ['press-world'], 'janSunrise'),
  recordJanInline('yunyang30', 30, '政治', '周恩来、博古、叶剑英到云阳，商定三军共进退', '泾阳 · 云阳',
    '与张闻天、彭德怀等讨论友军若开战时红军的行动方针。',
    '30日下午，周恩来、博古、叶剑英到云阳，与张闻天、彭德怀、任弼时、王稼祥等商讨。会议希望接受甲案以争取和平，同时讨论若友军与中央军交战，红军如何维持三方关系。\n\n当夜与会者联名电告毛泽东、朱德、张国焘，后者复电赞同，以“三位一体，进则同进，退则同退”概括行动方针。所引研究给出约下午5时、夜10时与深夜12时的叙述；午夜附近的往返按该研究归于30日，未独立核定收发分钟。',
    ['zhouenlai', 'bogu', 'yejianying', 'zhangwentian', 'peng', 'renbishi', 'mao', 'zhu'], ['cpc-central', 'red-army', 'northeast-army', 'army17'], 'janPolicy', {
      references: ['janXian', 'janLetters'],
      actions: [aJanInline('zhouenlai', '与博古、叶剑英赴云阳参加方针会议。'), aJanInline('zhangwentian', '与前敌指挥人员讨论和平目标及友军开战时的选择。'), aJanInline('mao', '与朱德等复电，赞同三军共进退的方针。')],
      evidenceNote: '两项研究可对照30日会商与电报往返；深夜午夜的纪日沿用原研究，不额外补定小时。',
    }),
  recordJanInline('three-armies31', 31, '政治', '三方在王以哲住所开会，决定促进和谈', '西安 · 王以哲住所',
    '杨虎城、周恩来、于学忠等参加，讨论东北军、十七路军与红军关系。',
    '31日晚三方高级军事人员在王以哲住处开会，因为王以哲生病，不便到杨虎城办公地点。与会者包括杨虎城、周恩来、何柱国、于学忠、王以哲、董英斌等。\n\n专题史引用旁听者回忆，说明会议讨论战与和，最终推动继续和谈。回忆中的逐人发言与钟点不全作为独立核定事实；可以确定的是这场会商与其促成谈判的方向。',
    ['yanghucheng', 'zhouenlai', 'wangyizhe', 'yuxuezhong', 'dongyingbin'], ['northeast-army', 'army17', 'red-army'], 'janXian', {
      references: ['janPolicy', 'janLetters'], precision: 'disputed',
      date: '1937年1月31日晚（日期待核）',
      evidenceNote: '《杨虎城大传》与张闻天专题研究记为1月31日晚；人民网《第三章 大智大勇》把相似的王以哲家最高军事会议记在2月1日晚。可能涉及不同次会议或纪日差别，尚未对照原电与日记；此处按前两项资料放在31日，并保留日期待核标记。',
      actions: [aJanInline('yuxuezhong', '参加并主持三方高级会议（据专题史所引旁听回忆）。'), aJanInline('zhouenlai', '劝说各方从停止内战、一致抗日的目标处理分歧。')],
    }),
  recordJanInline('red-funding31', 31, '政治', '蒋介石电告顾祝同，同意红军代表参加潼关谈判', '奉化方面 → 潼关',
    '电报涉及红军驻区与每月经费，仍属于谈判安排。',
    '陕西图书馆专题史记载，31日蒋介石电告顾祝同，同意中共派代表参加潼关谈判，红军驻陕北，南京每月提供20万至30万元经费。\n\n这是一项谈判授权和经费安排的记载，不是银行支付凭证。现有资料没有证明这些钱在31日已经到账，不能把拟议供给写成实际收入。',
    ['chiang', 'guzhutong'], ['nanjing-government', 'red-army'], 'janXian', {
      actions: [aJanInline('chiang', '发出允许红军代表参与谈判、涉及经费安排的电报。')],
      evidenceNote: '金额为专题史转述的电报安排，尚未在本档案中对照原电和拨付账册；不作为实际拨款额。',
    }),
  recordJanInline('sunrise-reprint31', 31, '文化', '《民报》继续刊出《日出》评论节选', '上海 · 《民报》',
    '与29日的推介相接，围绕剧本与舞台公演持续讨论。',
    '31日《民报》继续以《文艺作家们对〈日出〉的批评》推介集体评论。报刊讨论与戏剧宣传在月底延续，显示一部作品如何经编辑策划进入更多读者的视野。\n\n本条只记录31日有日期的刊载活动。公演和后来的第三幕删改争论有各自日期，不向这天回填。',
    ['caoyu', 'xiaoqian'], ['press-world'], 'janSunrise'),
  recordJanInline('ge-letter', 4, '文化', '戈宝权从莫斯科写信给茅盾，讨论译文与购书', '莫斯科 → 上海',
    '订正译作，介绍苏联刊译中国文学的情况，托购《海上述林》。',
    '虹口图书馆刊载信件原文及孔海珠的考证。戈宝权在信中订正茅盾译作与作者介绍，说明苏联出版中国文学的情况，并请设法购买《海上述林》，拟托耿济之返俄时带来。\n\n信末署“一月四日”，考证将年份推定为1937，原文用“约写于1937年1月4日”。本条因此标为约日，不能当作已核定的绝对日期；也未把茅盾收到或回信的日期推定为同日。',
    ['gebaoquan', 'maodun'], ['press-world'], 'janGe', {
      precision: 'approximate', date: '约1937年1月4日',
      actions: [aJanInline('gebaoquan', '写长信订正译作、报告出版情况并托购书籍。')],
      evidenceNote: '原信署“一月四日”，年份由研究者推定，故保留“约1937年1月4日”；收信和回信日期不详。',
    }),
  recordJanInline('lawyers-month', undefined, '经济', '上海律师公会组织所得税条例研究委员会', '上海',
    '在开征背景下研究条例，提出修改与减免意见。',
    '魏文享的研究记载，1937年1月上海律师公会成立所得税暂行条例研究委员会，既表示拥护所得税，也提出修改及减免的意见。\n\n这条把制度落实中的职业团体活动与1日的开征节点相连。资料只给月份，不能编造成立大会日期、委员名单或当天的表决过程。',
    ['shanghai-lawyers'], ['professional-groups'], 'janTax'),
  recordJanInline('ba-liu-month', undefined, '文化', '巴金与刘白羽在上海会面，商量编印小说集', '上海 · 文化生活出版社',
    '巴金已经剪贴整理刘白羽发表的六篇小说，征求出书同意。',
    '刘白羽1984年致巴金的信及相关回忆记述了1937年1月在上海的会面。巴金提出由文化生活出版社出版他的小说集，取出已剪贴整理好的六篇小说。\n\n这是有月份可据的编辑活动。书籍后来出版的年月与这次会面不是同一日期；谈话的逐字文本来自回忆，资料没有给出会面的具体日。',
    ['bajin', 'liubaiyu'], ['press-world'], 'janBa', {
      actions: [aJanInline('bajin', '整理已发表小说，向刘白羽提出结集出版。'), aJanInline('liubaiyu', '在上海与巴金会面，商谈第一本小说集。')],
    }),
  recordJanInline('che-month', undefined, '文化', '车耀先在“努力餐”餐馆内创办《大声周刊》', '四川 · 成都',
    '以餐馆房间作编辑部，自任社长，撰文宣传抗日与反对内战。',
    '光明日报及人民网相关研究记载，1937年1月车耀先在“努力餐”创办《大声周刊》，自任社长，宣传抗日、反对内战，介绍西安事变真相。\n\n所引权威资料只有月份，网络上流传的1月17日未在本档案所用来源中核实，因此本条保留月级。此后的查封、改名和复刊属于后续活动，不集中塞到这一天。',
    ['cheyaoxian'], ['press-world'], 'janChe', {
      actions: [aJanInline('cheyaoxian', '在餐馆组织编辑部、创办周刊并撰写文章。')],
    }),
  recordJanInline('guard-early', undefined, '军事', '中央警卫团到延安“打前站”', '陕北 · 延安',
    '黄霖率警卫部队准备中央机关迁入，红一团配合。',
    '关于中央进驻延安的研究记载，黄霖率中央警卫团于1937年1月初到延安，与红一团配合，为中央与毛泽东进驻作准备。\n\n资料仅记“1月初”，不能确定为1日、3日或任何某日。此条按月初在1日附近展示，保留“未定日”标记，并与10—13日的迁驻行程区别。',
    ['central-guard'], ['red-army'], 'janYan', {
      date: '1937年1月初（未定日）', evidenceNote: '资料记“1月初”；按月初在1日附近展示，确切发生日仍未定。',
    }),
  recordJanInline('li-mid', undefined, '政治', '李维汉、张策与任弼时在淳化商议向南发展', '陕西 · 淳化',
    '分析西安和平局面仍不稳定，返关中特委后继续研究。',
    '旬邑县党史资料记载，1月中旬李维汉应任弼时之约，与张策赴淳化，讨论西安事变善后与向南发展计划，随后返回关中特委商量。\n\n资料没有给出具体日；此条按中旬在10日附近展示，不表示事件发生在10日，也不将其认定为毛泽东迁驻行程中的同日活动。后来谈判进展带来政策调整，也需要按各自文电日期另行追踪。',
    ['liweihan', 'renbishi', 'xizhongxun'], ['cpc-central', 'red-army'], 'janLi', {
      date: '1937年1月中旬（未定日）', evidenceNote: '资料只记“1月中旬”；按中旬在10日附近展示，保留原始范围，确切发生日仍未定。',
    }),
]
// ===== 2 月（原 chinaFebruary1937.ts） =====
// February 1937: the Xi'an settlement moves from military standoff to formal
// negotiations, while the Western Route Army's position in Gansu collapses.
const chinaFebruarySources = {
  febCnChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  febCnCpc: { name: '中共中央党史和文献研究院 · 党史百年·天天读：1937年2月10日', url: 'https://www.dswxyjy.org.cn/GB/434461/434463/434798/index.html' },
  febCnTalks: { name: '人民网 · 国共谈判与全国性抗日战争的准备（三）', url: 'http://dangshi.people.com.cn/n/2015/0526/c396421-27058038-3.html' },
  febCnZhou: { name: '周恩来纪念网 · 周恩来与张冲的五次会谈', url: 'https://zhouenlai.people.cn/n1/2018/0814/c409117-30228466-2.html' },
  febCnCctv: { name: 'CCTV · 西安事变后周恩来与蒋介石的五次谈判始末', url: 'https://news.cctv.com/society/20080417/103225.shtml' },
  febCnErer: { name: '程中原《转折关头：张闻天在1935—1943》节选 · 光明网', url: 'https://epaper.gmw.cn/sz/html/2012-11/01/nw.D110000sz_20121101_2-05.htm' },
  febCnWest: { name: '甘肃省红色纪念馆 · 红西路军最艰苦的征战', url: 'http://www.gsds.gov.cn/gsshsjng/gansudangshizhizui/20211217/1815358274f67af59be.htm' },
  febCnWestBreak: { name: '甘肃党史网 · 红西路军三进三出倪家营子', url: 'http://gsds.gov.cn/dangshixuanchuan/longyuanhonggushi/20240122/16031549488e0b29044.htm' },
  febCnSong: { name: '新浪娱乐 · 马徐维邦之孙谈《夜半歌声》', url: 'http://ent.sina.com.cn/x/2005-11-29/0944911177.html' },
}

type SourceIdFeb = keyof typeof chinaFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdFeb,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `feb37-cn-${id}`, year: 1937, month: 2, country: 'china', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaFebruaryEvents: HistoryEvent[] = [
  recordFeb('north-salvation', 1, '社会', '华北各界救国联合会成立', '华北',
    '抗日救亡团体在华北建立联合组织。',
    '人民网《抗战大事记·1937年》记载，2月1日华北各界救国联合会成立。\n\n大事记只记组织成立，未列发起团体、成立城市与具体纲领，本条不据后来的救亡运动补写这些内容。',
    [], [], 'febCnChronology', {
      evidenceNote: '单一大事记条目，仅支持成立日期与组织名称；成立地点、发起人与组织章程未由该条说明。',
    }),
  recordFeb('erer-incident', 2, '政治', '东北军少壮派枪杀王以哲', '陕西 · 西安',
    '西安善后中，主和将领王以哲遇害，局势一度濒临失控。',
    '西安事变善后期间，东北军内部主和与主战的分歧激化。2月2日上午，少数少壮派军官将力主和平解决的东北军将领王以哲枪杀。周恩来在极端困难的情况下处理善后，努力维持和平局面。\n\n这一事件通常称为“二二事件”。它发生在张学良被扣、中央军西进的压力之下，不等于东北军整体放弃和平解决；具体策划与参与者责任在不同回忆中仍有差别。',
    ['wangyizhe', 'zhouenlai', 'yanghucheng'], ['northeast-army', 'northeast-young'], 'febCnErer', {
      topicIds: ['xian-incident', 'united-front'],
      references: ['febCnZhou'],
      evidenceNote: '书摘明确记载2月2日上午王以哲被枪杀及周恩来善后；未逐条核对当时的原始文电，也不把回忆中的责任判断写成法庭结论。',
    }),
  recordFeb('central-army-entry', 8, '政治', '国民党中央军进驻西安', '陕西 · 西安',
    '顾祝同率中央军进入西安，并出任西安行营主任。',
    '2月8日，国民党军事委员会西安行营主任顾祝同率中央军进驻西安。蒋介石委派顾祝同为与中共谈判的全权代表，后又增派张冲、贺衷寒参加；中共方面后来增派叶剑英。\n\n中央军进驻是西安善后的军事安排，与随后在西安举行的国共谈判相互关联。不同资料对谈判起始日有2月8日、9日与12日等表述，本条只记进驻与人事，谈判另条处理。',
    ['guzhutong', 'chiang', 'zhouenlai'], ['nanjing-government', 'central-army'], 'febCnChronology', {
      topicIds: ['xian-incident', 'united-front'],
      references: ['febCnCctv'],
      evidenceNote: '人民网大事记与CCTV报道均记2月8日进驻；顾祝同任行营主任见同期报道。谈判起始日存在异说，未合并到本条。',
    }),
  recordFeb('first-meeting', 9, '政治', '顾祝同与周恩来在西安首次会面', '陕西 · 西安',
    '顾祝同转达蒋介石杭州谈判推迟，先与周恩来在西安接触。',
    '2月9日，顾祝同到达西安当天即与周恩来会面。顾祝同告知，蒋介石原定2月10日与周恩来的杭州谈判推迟，要他先与周恩来谈判。此后以顾祝同、张冲、贺衷寒为一方，周恩来、叶剑英等为另一方的接触逐步展开。\n\n这次会面是西安谈判的开端之一。另有资料把2月9日直接称为第一次正式会谈，也有资料以2月12日为正式谈判开始；本条将会面与正式谈判分开记录。',
    ['guzhutong', 'zhouenlai', 'yejianying'], ['nanjing-government', 'cpc-central'], 'febCnZhou', {
      topicIds: ['xian-incident', 'united-front'],
      references: ['febCnTalks'],
      evidenceNote: '周恩来纪念网明确记2月9日会面及杭州谈判推迟；人民网党史另记2月12日开始正式谈判。两种表述指向不同节点，未强行统一。',
    }),
  recordFeb('ccp-telegram', 10, '政治', '中共中央致电国民党五届三中全会', '陕北 · 延安 → 南京',
    '中共提出五项要求与四项保证，推动国共合作。',
    '2月10日，中共中央致电即将召开的国民党五届三中全会，提出五项要求：停止内战、集中国力一致对外；保障言论、集会、结社自由并释放政治犯；召开各党各派各界各军代表会议；迅速完成对日作战准备；改善人民生活。\n\n电文同时提出四项保证：停止武装推翻国民党政府的方针；苏维埃政府改名为中华民国特区政府；红军改编为国民革命军；停止没收地主土地的政策。这些表述是推动合作的政治条件，不等于国民党方面已全部接受。',
    ['mao', 'zhangwentian', 'zhouenlai'], ['cpc-central'], 'febCnCpc', {
      topicIds: ['united-front'],
      evidenceNote: '中央党史和文献研究院逐日条目列出五项要求与四项保证；电文全文与国民党全会决议分别阅读，不把中共提议写成双方已签署的协议。',
    }),
  recordFeb('xian-formal-talks', 12, '政治', '国共西安正式谈判开始', '陕西 · 西安',
    '双方就红军改编、边区政权与停止内战等具体问题开始正式谈判。',
    '2月12日，中共代表周恩来、秦邦宪、叶剑英与国民党代表顾祝同、贺衷寒、张冲在西安开始就国共合作的具体问题正式谈判。谈判涉及红军改编、陕甘宁边区政权、停止内战与释放政治犯等事项。\n\n谈判持续到3月，双方在部分问题上趋于一致，但仍有分歧；3月下旬转入杭州会谈。本条只记西安正式谈判的开始，不把后来达成的口头谅解写成2月12日已经全部签字。',
    ['zhouenlai', 'bogu', 'yejianying', 'guzhutong'], ['cpc-central', 'nanjing-government'], 'febCnTalks', {
      topicIds: ['xian-incident', 'united-front'],
      references: ['febCnCctv'],
      evidenceNote: '人民网党史明确2月12日开始正式谈判并列出双方代表；CCTV对2月8日谈判开始另有表述，已在前条区分进驻、会面与正式谈判。',
    }),
  recordFeb('plenum', 15, '政治', '国民党五届三中全会在南京召开', '南京',
    '全会通过实际上接受国共合作的决议，抗日民族统一战线初步形成。',
    '2月15日至22日，国民党五届三中全会在南京召开。全会通过实际上接受国共合作的决议，抗日民族统一战线初步形成。\n\n全会是在西安事变和平解决、中共致电提出五项要求与四项保证之后举行的。会议决议与中共提议之间仍有措辞和条件差异；本条只记会议时间与“实际上接受合作”这一结果，不把全会写成双方已成立正式联合政府。',
    ['chiang'], ['nanjing-government'], 'febCnChronology', {
      topicIds: ['united-front'],
      precision: 'range', endDay: 22, date: '1937年2月15日—22日',
      evidenceNote: '人民网大事记给出2月15日开会、22日结束及“实际上接受国共合作的决议”；全会文件原文与各派发言未逐条校读。',
    }),
  recordFeb('nijiayingzi-attack', 1, '军事', '马步芳部向倪家营子西路军发动进攻', '甘肃 · 临泽 · 倪家营子',
    '马元海集中五万余兵力进攻固守倪家营子的西路军。',
    '西路军在高台失守后集中于倪家营子。2月1日，马元海集中五万余兵力向固守倪家营子的西路军发动进攻，战斗持续二十多天。西路军在极端困难条件下防守，伤亡严重。\n\n倪家营子战斗是西路军在河西走廊最艰苦的阶段之一。兵力数字与战斗持续时间来自甘肃党史资料，具体每日战况与伤亡统计在不同研究中有差异。',
    ['west-red'], ['west-red'], 'febCnWest', {
      evidenceNote: '甘肃省红色纪念馆资料给出2月1日进攻、五万余兵力与二十多天激战；未逐日核对战斗详报，兵力与伤亡数字保留资料表述。',
    }),
  recordFeb('nijiayingzi-breakout', 27, '军事', '西路军被迫撤离倪家营子', '甘肃 · 临泽 → 祁连山方向',
    '在连续围攻和补给困难下，西路军于2月底被迫突围。',
    '倪家营子被围期间，西路军曾于2月21日晚突围向东转移，22日又因地形与敌情不利返回。此后部队弹尽粮绝、伤亡严重，于2月27日被迫再次突围，向祁连山方向转移。\n\n不同研究对突围日期有2月21日、27日等不同侧重：21日是第一次突围，27日是最终撤离。本条记最终撤离，不把两次行动合并为一次。',
    ['west-red'], ['west-red'], 'febCnWestBreak', {
      references: ['febCnWest'],
      evidenceNote: '甘肃党史网记21日晚突围、22日返回、27日被迫突围；另有研究以21日为突围日。正文保留两次行动的差别。',
    }),
  recordFeb('midnight-song', 20, '文化', '《夜半歌声》在上海金城大戏院上映', '上海 · 金城大戏院',
    '马徐维邦编导的新华影业影片上映，连映三十余天。',
    '2月20日，马徐维邦编导、新华影业公司出品的《夜半歌声》在上海金城大戏院上映。影片以恐怖片形式讲述革命青年在军阀统治下遭受迫害的悲剧，田汉参与剧本修改并撰写歌词。\n\n据马徐维邦之孙的回忆文章，影片在金城大戏院连映34天，卖座打破该影院纪录。本条记录上映日与当时放映情况，不把后来的“中国第一部恐怖片”评价当作1937年已经形成的定论。',
    [], ['press-world'], 'febCnSong', {
      evidenceNote: '单一回忆文章给出2月20日、金城大戏院与连映34天；未核对当日广告与放映账目，“第一部恐怖片”为后来的评价性说法。',
    }),
]

// ===== 3 月（原 chinaMarch1937.ts） =====
// March 1937: the Western Route Army breaks up in the Qilian Mountains, the
// Xi'an settlement moves to Hangzhou talks, and the Yan'an meeting turns to
// Zhang Guotao's line.
const chinaMarchSources = {
  marCnChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  marCnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1937年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415986.html' },
  marCnTalks: { name: '人民网 · 国共谈判与全国性抗日战争的准备（三）', url: 'http://dangshi.people.com.cn/n/2015/0526/c396421-27058038-3.html' },
  marCnZhou: { name: '周恩来纪念网 · 周恩来与蒋介石的杭州谈判', url: 'http://zhouenlai.people.cn/n1/2020/0416/c409117-31676430.html' },
  marCnWestStone: { name: '甘肃省红色纪念馆 · 1937年3月14日红西路军军政委员会在石窝山开会', url: 'http://gsds.gov.cn/gsshsjng/gsdssdjt/20190314/1901229928d655.htm' },
  marCnLiyuan: { name: '中国军网 · 梨园口战斗', url: 'http://www.81.cn/yljnt_208627/lsda_208656/16499146.html' },
  marCnZhangWende: { name: '中国军网 · 张文德', url: 'http://www.81.cn/yljnt_208627/ylml/Z_208654/7941238.html' },
  marCnWestRemnant: { name: '中新网 · 西路军余部的悲壮历程', url: 'http://www.chinanews.com.cn/cul/2011/07-15/3186567_2.shtml' },
  marCnZhangGuotao: { name: '人民网 · 1937年3月31日中共中央对张国焘的错误作出决定', url: 'http://m.people.cn/n4/2017/0331/c2771-8671437.html' },
  marCnYanan: { name: '人民网 · 从拥抱到决裂——毛泽东与张国焘（之六）', url: 'http://dangshi.people.com.cn/BIG5/n/2015/0210/c85037-26540135-2.html' },
}

type SourceIdMar = keyof typeof chinaMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdMar,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `mar37-cn-${id}`, year: 1937, month: 3, country: 'china', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaMarchEvents: HistoryEvent[] = [
  recordMar('sandaoliugou', 5, '军事', '红三十军八十九师转战三道柳沟', '甘肃 · 临泽 · 三道柳沟',
    '西路军余部在倪家营子突围后转至三道柳沟，继续遭到围攻。',
    '3月5日夜晚，红三十军八十九师政治委员张文德率部转战到临泽县三道流沟。此前西路军已从倪家营子突围，部队在连续作战中伤亡严重、补给困难。八十九师在三道柳沟与追兵苦战五昼夜，随后又星夜突围，向梨园口方向前进。\n\n三道柳沟是西路军向祁连山转移过程中的一段苦战，不是一次独立战役的胜利或失败节点。所引人物条目只记该师的行军与苦战，具体每日战况、兵力与伤亡数字未在该条目中展开，本条不补写。',
    [], ['west-red'], 'marCnZhangWende', {
      evidenceNote: '中国军网张文德条目记3月5日夜间转至三道流沟、苦战五昼夜后向梨园口突围；未核对战斗详报，兵力与伤亡不取单一数字。',
    }),
  recordMar('liyuankou', 12, '军事', '梨园口战斗', '甘肃 · 临泽 · 梨园口',
    '西路军余部在梨园口遭骑兵追击，后卫部队损失惨重。',
    '3月11日夜晚，西路军从三道柳沟突围，向祁连山方向前进。3月12日清晨，部队刚抵达梨园口，追击的敌军骑兵便赶到。担任后卫的红九军与妇女独立团为掩护总部和主力撤入祁连山，在梨园口一带顽强阻击，伤亡严重。\n\n梨园口战斗是西路军在河西走廊最后阶段的关键失利之一。它发生在石窝会议前两天，为总部余部争取了转移时间；具体阵亡与被俘人数在不同研究中有差异，本条不作统一统计。',
    [], ['west-red'], 'marCnLiyuan', {
      references: ['marCnWestStone'],
      evidenceNote: '中国军网与张掖史志资料均记3月11日夜突围、12日晨抵达梨园口并遭骑兵追击；后卫部队番号与伤亡数字保留资料表述。',
    }),
  recordMar('shiwo-meeting', 14, '军事', '西路军军政委员会在石窝山召开会议', '甘肃 · 肃南 · 石窝山',
    '西路军决定分散游击，陈昌浩、徐向前离队返回陕北汇报。',
    '3月14日黄昏，西路军总部和红九军余部在肃南县康乐乡石窝山集中，举行西路军军政委员会会议。会议决定：陈昌浩、徐向前离开部队，返回陕北向党中央汇报情况；由李卓然、李先念、曾传六、王树声、程世才、黄超、熊国炳等组成西路军工作委员会统一指挥；余部分为三个支队就地分散游击。\n\n石窝会议是西路军在河西走廊失败后的组织处置节点。会议的决定是突围与保存力量，不等于当天部队已经完成分散或全部脱离追击；后续各支队的行动另见相关记录。',
    [], ['west-red'], 'marCnWestStone', {
      evidenceNote: '甘肃省红色纪念馆条目明确3月14日黄昏、石窝山会议及三项决定；参会名单与支队编成见该条目，具体人员职务异文未展开。',
    }),
  recordMar('west-route-departure', 15, '军事', '陈昌浩、徐向前离队返回陕北', '甘肃 · 肃南 → 陕北',
    '石窝会议后，西路军主要领导人离队，余部由工作委员会指挥。',
    '3月15日，陈昌浩在石窝山干部会上宣布军政委员会的决定，随后与徐向前离开部队，化装返回陕北向党中央汇报。余部分为三个支队就地游击；其中李先念所率支队沿祁连山西进，四十多天后抵达新疆，受到陈云、滕代远等的迎接。\n\n领导人离队与余部分散游击是石窝会议决定的执行，不等于西路军建制当天全部消失。王树声、张荣所率支队后来溃散；各支队的路线、损失与到达时间在资料中分别记载。',
    [], ['west-red'], 'marCnWestRemnant', {
      references: ['marCnWestStone'],
      evidenceNote: '中新网西路军余部报道记3月15日石窝山干部会宣布决定及李先念支队抵新疆；陈昌浩、徐向前离队的具体路线未逐日核对。',
    }),
  recordMar('yanan-meeting', 23, '政治', '中共中央政治局扩大会议在延安开幕', '陕北 · 延安',
    '会议讨论国内政治形势与党的任务，后期转入对张国焘错误的批评。',
    '3月23日至31日，中共中央政治局在延安召开扩大会议。会议前期讨论西安事变和平解决后的国内政治形势和党的任务，后期着重批评张国焘的错误。毛泽东、张闻天、朱德、张国焘、彭德怀、林彪、贺龙、任弼时、博古等参加会议。\n\n延安会议是西安事变善后与红军内部路线整顿相交织的会议。会议对张国焘的批评属于党内路线与组织问题，不能与后来张国焘个人叛党等同；会议期间的发言与结论须按会议记录分别理解。',
    ['mao', 'zhangwentian', 'zhu', 'peng', 'lin', 'bogu'], ['cpc-central'], 'marCnCpc', {
      precision: 'range', endDay: 31, date: '1937年3月23日—31日',
      evidenceNote: '中国共产党大事记记3月23日—31日延安扩大会议及会议议程；会议记录原文未逐字校读，参会名单以大事记与相关研究为准。',
    }),
  recordMar('hangzhou-talks', 24, '政治', '周恩来赴杭州与蒋介石谈判', '浙江 · 杭州',
    '国共双方在杭州继续谈判，讨论合作抗日的具体条件。',
    '3月下旬，周恩来赴杭州与蒋介石谈判。周恩来重申中共关于国共合作的原则立场，并根据中共中央致国民党五届三中全会电文的精神及西安谈判中争论的问题，提出书面要求、保证与口头声明，坚持陕甘宁行政区保持完整。谈判持续到4月初。\n\n杭州谈判是西安、杭州、庐山系列谈判中的一环，发生在国民党五届三中全会之后。不同资料对周恩来到达杭州的日期有3月24日与3月25日两种表述，谈判起止也以“3月下旬至4月初”概括；本条不把某一天写成双方已达成全部协议。',
    ['zhouenlai', 'chiang'], ['cpc-central', 'nanjing-government'], 'marCnZhou', {
      topicIds: ['united-front'], references: ['marCnTalks'],
      precision: 'range', endDay: 31, date: '1937年3月下旬',
      evidenceNote: '周恩来纪念网记3月25日秘密到达杭州；人民网国共谈判研究记3月24日至3月底在杭州谈判；浙江地方资料记3月24日到达柏庐。日期差异保留，谈判延续至4月初。',
    }),
  recordMar('japanese-warships', 24, '军事', '日舰二十艘来华，拟在青岛大演习', '中国 · 青岛外海',
    '日本军舰集结中国沿海，准备以中国为假想敌举行演习。',
    '3月24日，二十艘日本军舰来华，拟在青岛举行大演习，以中国为假想敌。人民网《抗战大事记·1937年》把这一行动记在3月24日。\n\n军舰集结与演习计划发生在七七事变前三个多月，是日本在华军事压力上升的表现之一。大事记只记军舰数量与演习意图，未列舰名、演习科目与结束日期；本条不据后来的全面侵华战争补写演习细节。',
    [], ['japan'], 'marCnChronology', {
      evidenceNote: '单一大事记条目记3月24日日舰二十艘来华及青岛大演习计划；日本海军档案与演习记录未逐条核对。',
    }),
  recordMar('zhang-guotao-phase', 27, '政治', '延安会议转入批评张国焘的第二阶段', '陕北 · 延安',
    '会议从讨论政治形势转入集中批评张国焘的路线错误。',
    '3月27日至31日，延安会议进入第二阶段，集中讨论张国焘的错误。与会者包括毛泽东、张闻天、朱德、张国焘、彭德怀、林彪、贺龙、任弼时、博古等。会议对张国焘在红四方面军时期及长征中的路线、组织问题展开批评。\n\n会议第二阶段是延安会议内部的议程转换，不是另一场独立会议。批评内容涉及红军历史上的分歧，具体发言与责任判断在不同回忆和研究中有差异；本条只记议程与时间，不把会议批评写成已经作出的最终组织结论。',
    ['mao', 'zhangwentian', 'zhu', 'peng', 'lin', 'bogu'], ['cpc-central'], 'marCnYanan', {
      references: ['marCnCpc'],
      evidenceNote: '人民网研究记3月27日至31日为延安会议第二阶段、讨论张国焘错误；会议发言原文未逐条核对。',
    }),
  recordMar('zhang-guotao-decision', 31, '政治', '中共中央作出《关于张国焘同志错误的决定》', '陕北 · 延安',
    '延安会议闭幕当天，中央政治局作出关于张国焘错误的决定。',
    '3月31日，中共中央政治局在延安召开的扩大会议闭幕，并作出《关于张国焘同志错误的决定》。会议号召全党全军在思想上、政治上和组织上达到一致。张国焘在会上表面上承认错误，后来于1938年脱离中共。\n\n该决定是延安会议的结论性文件，针对的是张国焘的路线与组织错误。决定作出不等于相关历史问题当天全部处理完毕；张国焘后来的叛逃是另一性质的事件，不应倒推到3月31日。',
    ['mao', 'zhangwentian'], ['cpc-central'], 'marCnZhangGuotao', {
      references: ['marCnCpc'],
      evidenceNote: '人民网与中国共产党大事记均记3月31日会议闭幕并作出决定；决定全文与会议记录未逐字校读，张国焘后来去向不写入本条。',
    }),
]

// ===== 4 月（原 chinaApril1937.ts） =====
// April 1937: the Seven Gentlemen are indicted, the CCP issues its
// "Letter to All Comrades", and the Western Route Army's survivors reach
// Xingxingxia.
const chinaAprilSources = {
  aprCnChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  aprCnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1937年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415986.html' },
  aprCn12371: { name: '共产党员网 · 党史百年·天天读：1937年4月15日', url: 'https://www.12371.cn/2021/04/12/ARTI1618211964499886.shtml' },
  aprCnQi: { name: '中新网 · 特殊起诉书解密“七君子事件”真相', url: 'http://www.chinanews.com.cn/cul/news/2008/03-24/1200458.shtml' },
  aprCnZhou: { name: '周恩来纪念网 · 周恩来与蒋介石为何越走越远', url: 'http://zhouenlai.people.cn/BIG5/n1/2020/0319/c409117-31639554-3.html' },
  aprCnStars: { name: '中共中央党史和文献研究院 · 三大主力红军会师（西路军余部到星星峡）', url: 'https://www.dswxyjy.org.cn/n/2013/1127/c244520-23670123.html' },
  aprCnXj: { name: '新疆统一战线 · 滕代远：八路军驻新疆办事处首任主任', url: 'https://www.xjtzb.gov.cn/static/content/tzbk/2024-08-01/1268547546343809024.html' },
  aprCnDecl: { name: '中共中央党史和文献研究院 · 西安事变后的“统一救国运动”初探（引1937年4月12日宣言）', url: 'https://www.dswxyjy.org.cn/n1/2016/0511/c219021-28342051.html' },
}

type SourceIdApr = keyof typeof chinaAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdApr,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `apr37-cn-${id}`, year: 1937, month: 4, country: 'china', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaAprilEvents: HistoryEvent[] = [
  recordApr('seven-gentlemen-indictment', 3, '政治', '江苏高等法院对“七君子”提起公诉', '江苏 · 苏州',
    '沈钧儒、章乃器等七位救国会领袖被以“危害民国”罪名起诉。',
    '4月3日，江苏省高等法院检察处对沈钧儒、章乃器、邹韬奋、李公朴、沙千里、史良、王造时七人提起公诉，指控他们“以危害民国为目的而组织团体，宣传与三民主义不相容之主义”。七人于1936年11月被国民政府逮捕，史称“七君子事件”。\n\n公诉是国民党当局对救国会运动的司法压制，不是法院已经作出有罪判决。案件在6月11日和25日两次开庭审理；全国各界与中共随后展开营救和抗议。本条只记公诉这一诉讼节点。',
    [], ['press-world'], 'aprCnQi', {
      topicIds: ['united-front'],
      evidenceNote: '中新网与CCTV报道均记4月3日提起公诉；起诉书原文与后续庭审记录未逐页核对，罪名表述保留原文限定。',
    }),
  recordApr('zhou-returns-yanan', 4, '政治', '周恩来结束杭州谈判返回延安', '浙江 · 杭州 → 陕北 · 延安',
    '杭州谈判结束后，周恩来途经西安返回延安，向中央汇报谈判情况。',
    '4月初，周恩来结束在杭州与蒋介石的谈判，带着与蒋联系所用的密码，途经西安返回延安，向中共中央汇报谈判情况。杭州谈判从3月下旬持续到4月初，双方讨论了红军改编、边区政权与国共合作条件。\n\n“4月初返回”在不同资料中只给到月份和上旬，未注明具体日期；本条以4月4日作为返回时间，须与杭州谈判的实际结束日区分。返回延安不等于谈判结束，6月至8月双方又在庐山、南京继续会谈。',
    ['zhouenlai', 'chiang'], ['cpc-central', 'nanjing-government'], 'aprCnZhou', {
      topicIds: ['united-front'],
      evidenceNote: '周恩来纪念网记“途经西安，于4月初返回延安”；具体日期未给出，本条取4月4日为约略定位，不作为已核实的确切返回日。',
    }),
  recordApr('seven-gentlemen-declaration', 12, '政治', '中共中央发表《对沈章诸氏被起诉宣言》', '陕北 · 延安',
    '中共中央公开声援“七君子”，谴责国民党制造“爱国有罪”之狱。',
    '4月12日，中共中央发表《对沈章诸氏被起诉宣言》，驳斥起诉书的指控，赞扬沈钧儒等“以坦白之襟怀、热烈之情感、光明磊落之态度，提倡全国团结、共赴国难、停止内战、一致抗日”，称其为“中华男女之应尽责任与光荣模范”。\n\n宣言是中共对“七君子”案的公开政治声援，属于统一战线与救亡运动的一部分。宣言不能代替法院判决，也不能据此推断国民党当局当天已改变对救国会的政策；案件仍在此后继续审理。',
    ['mao'], ['cpc-central', 'press-world'], 'aprCnDecl', {
      topicIds: ['united-front'],
      evidenceNote: '中央党史和文献研究院文章引1937年4月12日宣言及《中共中央文件选集》第11册；宣言全文未逐字校读。',
    }),
  recordApr('letter-to-comrades', 15, '政治', '中共中央发出《告全党同志书》', '陕北 · 延安',
    '中共中央号召全党为巩固国内和平、争取民主权利、实现对日抗战而斗争。',
    '4月15日，中共中央发出《告全党同志书》，号召全党“为巩固国内和平，争取民主权利，实现对日抗战而斗争”，指出“在目前新阶段内，我党工作中心的一环，应该是抗日的民主运动的发展”。\n\n这份文件是西安事变善后与国共谈判进入新阶段后的政治动员，要求党员转变斗争方式、发动群众抗日救亡。文件中的方针是中共当时的政治路线，不等于国民党方面已经接受全部主张；两党谈判仍在继续。',
    ['mao', 'zhangwentian'], ['cpc-central'], 'aprCn12371', {
      topicIds: ['united-front'],
      references: ['aprCnCpc'],
      evidenceNote: '共产党员网“党史百年·天天读”与中国共产党大事记均记4月15日发出《告全党同志书》并列引原文；文件全文未逐字校读。',
    }),
  recordApr('north-china-drills', 25, '军事', '华北日本驻军开始在津郊、平郊及通县附近演习', '中国 · 天津、北平、通县',
    '日本华北驻军开始大规模演习，同时策动伪军进犯绥远。',
    '4月25日，华北日本驻军开始在天津郊区、北平郊区及通县附近举行演习。人民网《抗战大事记·1937年》同时记载，日本方面策动伪军进犯绥远。\n\n演习发生在七七事变前两个多月，是日本在华北扩大军事压力、扶植伪政权的一部分。大事记只记演习开始与策动伪军，未列参演兵力、科目与演习结束日期；本条不据后来的全面侵华战争补写细节。',
    [], ['japan'], 'aprCnChronology', {
      evidenceNote: '单一大事记条目记4月25日华北日军演习及策动伪军进犯绥远；日本华北驻军档案与演习记录未逐条核对。',
    }),
  recordApr('xingxingxia', 28, '军事', '西路军左支队抵达星星峡', '甘肃、新疆交界 · 星星峡',
    '李先念等率领的西路军左支队余部抵达星星峡，陈云、滕代远前往接应。',
    '4月底，李先念等率领的西路军左支队余部历尽艰险，抵达甘肃、新疆交界的星星峡，仅存400余人。中共中央代表陈云、滕代远等从苏联进入新疆，带着汽车和物资前往接应；5月1日前后与左支队会合。\n\n左支队到达星星峡是西路军在河西走廊失败后保存下来的一部分力量，不等于西路军整体已经恢复建制。具体到达日有“4月底”“4月28日”等表述；本条取4月28日，迎接与进入新疆的时间另见相关记录。',
    [], ['west-red'], 'aprCnStars', {
      references: ['aprCnXj'],
      evidenceNote: '中央党史和文献研究院记左支队1937年4月底到达星星峡、陈云滕代远接应；新疆统战部资料记4月28日陈云等带汽车前往，具体到达日未完全统一。',
    }),
  recordApr('yang-hucheng-dismissed', 30, '政治', '杨虎城被蒋介石革职', '中国 · 南京',
    '西安事变善后中，杨虎城被革职，随后被迫出国考察。',
    '4月30日，杨虎城被蒋介石革职，此后被迫以“出国考察军事”的名义离开中国。杨虎城是西安事变的主要发动者之一，事变和平解决后，他与东北军、十七路军的善后安排一直受到南京方面压力。\n\n革职是西安事变善后的政治处理，不等于杨虎城当天已经离开中国；其出国与后来回国被囚的经历须分别记录。本条只记革职这一人事节点，不把后来遇害写入1937年4月。',
    ['yanghucheng', 'chiang'], ['nanjing-government'], 'aprCnChronology', {
      topicIds: ['xian-incident'],
      evidenceNote: '人民网抗战大事记记4月30日杨虎城被革职、后被迫出国考察；革职令原文与出国日期未逐条核对。',
    }),
]

// ===== 5 月（原 chinaMay1937.ts） =====
// May 1937: the Western Route Army survivors meet the CCP delegation at
// Xingxingxia, the Party holds its national conference, and a KMT mission
// visits Yan'an.
const chinaMaySources = {
  mayCnStars: { name: '中共中央党史和文献研究院 · 三大主力红军会师（西路军余部到星星峡）', url: 'https://www.dswxyjy.org.cn/n/2013/1127/c244520-23670123.html' },
  mayCn12371: { name: '共产党员网 · 党史百年·天天读：1937年5月2日', url: 'https://www.12371.cn/2021/04/29/ARTI1619703307147817.shtml' },
  mayCnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1937年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415986.html' },
  mayCnDsw: { name: '中共中央党史和文献研究院 · 迎接全国抗日高潮的到来', url: 'https://www.dswxyjy.org.cn/n/2014/0121/c244520-24181561.html' },
  mayCnYang: { name: '西安市档案网 · 西安事变后杨虎城被逼出国的艰难历程', url: 'https://www.xadaj.gov.cn/gczy/zdhc/1803618904851038209.html' },
  mayCnThepaper: { name: '澎湃新闻 · 延安故事：朱德、林伯渠、叶剑英同国民党中央考察团', url: 'https://m.thepaper.cn/newsDetail_forward_2303772' },
}

type SourceIdMay = keyof typeof chinaMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdMay,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `may37-cn-${id}`, year: 1937, month: 5, country: 'china', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaMayEvents: HistoryEvent[] = [
  recordMay('xingxingxia-meeting', 1, '军事', '西路军余部与陈云、滕代远在星星峡会合', '甘肃、新疆交界 · 星星峡',
    '李先念等率领的西路军左支队余部与中共中央代表会合，随后进入新疆。',
    '5月1日前后，李先念等率领的西路军左支队余部与中共中央代表陈云、滕代远在星星峡会合。陈云等带着四十多辆汽车和服装、食品、药品等物资前来接应；左支队余部约400余人随后进入新疆。\n\n星星峡会合是西路军余部保存下来的重要节点，不等于西路军整体恢复建制。会合后部队在新疆整训，并在全面抗战爆发后分批返回延安；具体到达、会合与进疆日期在资料中略有差异。',
    [], ['west-red'], 'mayCnStars', {
      references: ['mayCnCpc'],
      evidenceNote: '中央党史和文献研究院记5月1日陈云、滕代远到星星峡迎接；左支队“4月底”到达，具体会合日与进疆安排见同一资料。',
    }),
  recordMay('national-conference', 2, '政治', '中国共产党全国代表会议在延安开幕', '陕北 · 延安',
    '来自苏区、白区和红军的代表在延安开会，讨论抗日时期的任务。',
    '5月2日至14日，中共中央在延安召开有苏区、白区和红军代表参加的党的全国代表会议（当时称苏区代表会议）。出席会议的正式代表218人，列席64人。张闻天致开幕词，毛泽东作《中国共产党在抗日时期的任务》的报告。\n\n会议批准了遵义会议以来的政治路线，为全面抗战爆发前的统一战线与政治动员做准备。会议名称、代表人数与议程见党史资料；会议期间的讨论与决议须与报告文本分别理解。',
    ['mao', 'zhangwentian', 'zhu', 'bogu'], ['cpc-central'], 'mayCn12371', {
      precision: 'range', endDay: 14, date: '1937年5月2日—14日', topicIds: ['united-front'],
      references: ['mayCnCpc'],
      evidenceNote: '共产党员网与中国共产党大事记均记5月2日—14日全国代表会议、218名正式代表与毛泽东报告；会议记录原文未逐字校读。',
    }),
  recordMay('mao-report', 3, '政治', '毛泽东作《中国共产党在抗日时期的任务》报告', '陕北 · 延安',
    '毛泽东在党的全国代表会议上系统阐述抗日时期的任务与统一战线政策。',
    '5月3日前后，毛泽东在延安召开的党的全国代表会议上作《中国共产党在抗日时期的任务》的报告。报告分析中日民族矛盾上升后的国内形势，提出争取民主、巩固和平、实现抗战的任务，并强调在统一战线中坚持无产阶级领导权。\n\n报告是会议的核心政治文件，后来与《为争取千百万群众进入抗日民族统一战线而斗争》的结论一起收入《毛泽东选集》。报告日期在会议期间的5月3日，具体报告次数与修改过程须据会议记录。',
    ['mao'], ['cpc-central'], 'mayCn12371', {
      topicIds: ['united-front'],
      evidenceNote: '党史资料记毛泽东在5月2日—14日会议期间作报告；报告具体日期与文本版本未逐条核对，本条取5月3日为会议前期定位。',
    }),
  recordMay('white-area-conference', 17, '政治', '中共中央白区工作会议在延安开幕', '陕北 · 延安',
    '会议总结白区工作经验，批评关门主义与冒险主义，讨论新阶段的斗争策略。',
    '5月17日至6月10日，中共中央在延安召开白区工作会议。出席会议的有北方局及其所属北平、天津、河北、山西、河南、山东、绥远等地党组织负责人，张闻天、刘少奇主持会议。刘少奇作《关于白区的党和群众工作》的报告，系统批评过去十年白区工作中的“左”倾冒险主义和关门主义。\n\n白区工作会议与党的全国代表会议相继举行，是全面抗战前中共调整国民党统治区工作方式的重要会议。会议跨月持续到6月10日，本条只记开幕；具体争论、决议与组织调整须据会议记录。',
    ['zhangwentian'], ['cpc-central'], 'mayCnDsw', {
      references: ['mayCnCpc'],
      evidenceNote: '中央党史和文献研究院记5月17日—6月10日白区工作会议、张闻天刘少奇主持与刘少奇报告；会议记录原文未逐字校读。',
    }),
  recordMay('yang-hucheng-shanghai', 27, '政治', '杨虎城离开西安前往上海准备出国', '陕西 · 西安 → 上海',
    '被革职后的杨虎城离开西安赴上海，等待以“考察军事”名义出国。',
    '5月27日，杨虎城从西安乘飞机前往上海，准备出国。此前南京国民政府于5月7日撤销西安绥靖公署和十七路军总部，任命杨虎城为“欧美考察军事专员”，实际是逼令他离开军队和国内政治。\n\n杨虎城此行是西安事变善后的延续，不等于他当天已经离开中国；他在上海停留约一个月，6月29日乘船出国。本条只记5月27日离西安赴上海，出国与后来回国被囚的经历另见相关记录。',
    ['yanghucheng', 'chiang'], ['nanjing-government'], 'mayCnYang', {
      topicIds: ['xian-incident'],
      evidenceNote: '西安市档案网与渭南新闻网记5月27日杨虎城离西安赴上海、6月29日乘船出国；具体航班与送行人员见回忆资料，未逐条核对。',
    }),
  recordMay('kmt-mission-yanan', 29, '政治', '国民党中央考察团到达延安', '陕北 · 延安',
    '国民党中央考察团一行到达延安，考察红军与陕甘宁特区。',
    '5月29日下午，国民党中央考察团一行17人（一说18人），在团长涂思宗、副团长萧致平（萧淑萱）率领下到达延安。考察团由国民政府军事委员会委员长西安行营派出，此前于5月25日从西安出发，途中考察了云阳镇红军总指挥部、庄里镇及附近红军部队。\n\n考察团访问是国共合作谈判中的一次公开接触，团员考察了抗日军政大学、中共中央党校和各武装部队。访问不等于国民党已经承认陕甘宁边区政权，也不等于双方谈判已经完成；具体会谈与报告须据双方档案。',
    ['zhouenlai', 'zhu'], ['cpc-central', 'nanjing-government'], 'mayCnThepaper', {
      references: ['mayCnDsw'], topicIds: ['united-front'],
      evidenceNote: '澎湃与中央党史资料记5月25日从西安出发、5月29日下午到达延安及考察团人数；人数有17人与18人两种表述，未强行统一。',
    }),
  recordMay('yanan-may30-rally', 30, '社会', '延安纪念“五卅”并欢迎国民党中央考察团', '陕北 · 延安',
    '延安各界举行大会，纪念五卅运动并欢迎国民党中央考察团。',
    '5月30日，延安各机关、团体、武装部队举行纪念“五卅”与欢迎国民党中央考察团大会，五六千人参加。毛泽东、朱德、林伯渠先后致欢迎词，考察团成员萧致平等人讲话。\n\n大会把纪念五卅运动与国共合作抗战的公开活动结合在一起，是延安当时最大规模的群众集会之一。参加人数为当时报道的估计；大会具体程序与讲话全文须据当时报刊与档案。',
    ['mao', 'zhu'], ['cpc-central'], 'mayCnThepaper', {
      topicIds: ['united-front'],
      evidenceNote: '澎湃“学党史”文章记5月30日延安纪念五卅与欢迎考察团大会、五六千人参加及毛泽东朱德林伯渠致词；人数为估计值。',
    }),
]

// ===== 6 月（原 chinaJune1937.ts） =====
// June 1937: the Lushan talks, the Seven Gentlemen trial, a Sino-Japanese
// wireless dispute in Tianjin, and Yang Hucheng's departure abroad.
const chinaJuneSources = {
  junCnLushan: { name: '中新网 · 西安事变后周恩来与蒋介石的五次谈判始末', url: 'https://www.chinanews.com.cn/cul/news/2008/04-17/1223439.shtml' },
  junCnQi: { name: '澎湃新闻 · “七君子”案审讯录', url: 'https://m.thepaper.cn/baijiahao_28824097' },
  junCnYang: { name: '西安市档案网 · 西安事变后杨虎城被逼出国的艰难历程', url: 'https://www.xadaj.gov.cn/gczy/zdhc/1803618904851038209.html' },
  junCnTianjin: { name: '抗日战争纪念网 · 中华民族抗日编年（1937年6月）', url: 'https://m.krzzjn.com/show-653-927.html' },
}

type SourceIdJun = keyof typeof chinaJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdJun,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jun37-cn-${id}`, year: 1937, month: 6, country: 'china', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaJuneEvents: HistoryEvent[] = [
  recordJun('lushan-talks', 4, '政治', '周恩来赴庐山与蒋介石谈判', '江西 · 庐山',
    '周恩来带着民族统一纲领草案上庐山，与蒋介石进行多次会谈。',
    '6月4日，周恩来抵达庐山，与蒋介石进行第一次庐山谈判。他带去中共中央起草的《关于御侮救亡、复兴中国的民族统一纲领（草案）》及十三项具体问题，从6月8日到15日与蒋介石多次交谈，宋美龄、张冲在座。\n\n庐山谈判是西安、杭州谈判之后的又一轮国共交涉。蒋介石对中共纲领草案不予置理，另提成立国民革命同盟会等主张，双方在红军改编、边区政权与领导权问题上仍有分歧；谈判未达成全面协议，7月卢沟桥事变后形势改变。',
    ['zhouenlai', 'chiang'], ['cpc-central', 'nanjing-government'], 'junCnLushan', {
      topicIds: ['united-front'], precision: 'range', endDay: 15, date: '1937年6月4日—15日',
      evidenceNote: '中新网与人民网资料记6月4日周恩来上庐山、6月8日至15日多次会谈；会谈记录与纲领草案原文未逐字校读。',
    }),
  recordJun('seven-gentlemen-trial', 11, '政治', '江苏高等法院开庭审理“七君子”案', '江苏 · 苏州',
    '苏州法院两次开庭审理沈钧儒等七人，审判在舆论压力下进行。',
    '6月11日，江苏省高等法院在苏州第一次公开审理沈钧儒、章乃器、邹韬奋、李公朴、沙千里、史良、王造时七人。法院原计划不公开审理，因被告与辩护律师抗议，家属和记者获准旁听。6月25日第二次开庭，沈钧儒等坚持抗日救国的立场。\n\n两次审判发生在全面抗战爆发前，是国内救亡运动与国民党司法压制冲突的焦点。审判未使七君子获释；7月卢沟桥事变后，在社会各界营救下，他们于7月底至8月初出狱。本条只记6月11日首次开庭。',
    [], ['press-world'], 'junCnQi', {
      topicIds: ['united-front'], references: ['junCnTianjin'],
      evidenceNote: '澎湃与中新网资料记6月11日、25日两次开庭及庭上抗议；庭审记录与判决书未逐条核对，出狱日期不写入本条。',
    }),
  recordJun('tianjin-wireless', 4, '外交', '国民政府要求日本撤除天津军用无线电话', '中国 · 天津',
    '国民政府就日本在天津设置的军用无线电话向日本提出撤除要求。',
    '6月4日，国民政府要求日本撤除在天津设置的军用无线电话。抗日战争纪念网《中华民族抗日编年（1937年6月）》把这一交涉与近卫内阁成立、周恩来赴庐山等事件并列记载。\n\n天津是日本在华北驻军与特务活动的重要据点，军用无线电话涉及驻军通信与情报。国民政府的撤除要求是外交交涉，不等于日本当天同意或撤除；具体交涉过程、日方回应与设备情况须据外交档案。本条只记提出要求。',
    [], ['nanjing-government', 'japan'], 'junCnTianjin', {
      evidenceNote: '单一年表条目记6月4日国民政府要求日本撤除天津军用无线电话；照会原文与日方回应未逐条核对。',
    }),
  recordJun('yang-hucheng-departs', 29, '政治', '杨虎城乘船离开上海出国', '上海 → 欧美',
    '被逼出国的杨虎城乘“胡佛总统”号离开上海，开始欧美考察。',
    '6月29日，杨虎城与夫人谢葆真等乘“胡佛总统”号轮船离开上海，前往欧美考察。此前他于5月27日从西安到上海，6月16日被国民政府军事委员会委派为“欧美军事考察专员”。\n\n杨虎城出国是西安事变善后的结果，实际是蒋介石剥夺其军权的安排。他在抗战爆发后多次要求回国参战，1937年11月回国后即被软禁，1949年遇害。本条只记6月29日离沪出国，不把后来遭遇写入当日。',
    ['yanghucheng'], ['nanjing-government'], 'junCnYang', {
      topicIds: ['xian-incident'],
      evidenceNote: '西安市档案网记5月27日到上海、6月16日委派考察、6月29日乘胡佛总统号出国；船期与送行人员见回忆资料，未逐条核对。',
    }),
]

// ===== 7 月（原 chinaJuly1937.ts） =====
// July 1937: after the Marco Polo Bridge Incident, the CCP issues its call to
// national resistance, submits the united-front declaration, and North China
// falls to the Japanese army.
const chinaJulySources = {
  julCnLugou: { name: '中共中央党史和文献研究院 · 卢沟桥事变和全国抗战的开始', url: 'https://www.dswxyjy.org.cn/n/2014/0706/c244520-25244235.html' },
  julCnTongdian: { name: '中国共产党新闻网 · 国共两党第二次合作，抗日民族统一战线正式形成', url: 'https://cpc.people.com.cn/GB/64107/65708/65722/4445192.html' },
  julCnXuanyan: { name: '人民网 · 卢沟桥抗战', url: 'http://dangshi.people.com.cn/n/2015/0529/c85037-27077636.html' },
  julCnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1937年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415986.html' },
  julCnNanyuan: { name: '人民网 · “七七事变”：中国全民族抗战的开端', url: 'http://dangshi.people.com.cn/n/2015/0820/c85037-27491598.html' },
  julCnJuly10: { name: 'Wikipedia · July 1937（7月10日蒋介石广播讲话）', url: 'https://en.wikipedia.org/wiki/July_1937' },
}

type SourceIdJul = keyof typeof chinaJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdJul,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jul37-cn-${id}`, year: 1937, month: 7, country: 'china', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaJulyEvents: HistoryEvent[] = [
  recordJul('cpc-telegram', 8, '政治', '中共中央发出《为日军进攻卢沟桥通电》', '陕北 · 延安',
    '中共中央号召全国同胞、军队与政府团结抗战，指出只有全民族抗战才是出路。',
    '7月8日，卢沟桥事变第二天，中共中央向全国各报馆、各团体、各军队、中国国民党、国民政府、军事委员会和全国同胞发出《为日军进攻卢沟桥通电》。通电指出“平津危急！华北危急！中华民族危急！只有全民族实行抗战，才是我们的出路！”\n\n通电是中共在全面抗战爆发后第一时间作出的公开政治动员，号召筑成民族统一战线的坚固长城。通电的发表不等于国共合作已经正式形成；两党谈判仍在继续，红军改编与边区政权问题尚未最后解决。',
    ['mao', 'zhangwentian'], ['cpc-central', 'press-world'], 'julCnTongdian', {
      topicIds: ['full-resistance', 'united-front'],
      evidenceNote: '中国共产党新闻网与人民网资料记7月8日通电及原文引语；通电全文未逐字校读，国共谈判后续另见相关记录。',
    }),
  recordJul('chiang-radio-address', 10, '政治', '蒋介石发表广播讲话表明抵抗方针', '中国 · 南京',
    '蒋介石通过广播向全国表明国民党抵抗日本侵略的方针。',
    '7月10日，蒋介石发表广播讲话，向全国表明国民党对日本侵略的抵抗方针。讲话发生在卢沟桥事变后、庐山谈话前，是国民政府最高领导层公开表态的节点之一。\n\n广播讲话表明抵抗态度，不等于国民政府当天已经对日宣战或作出全面作战部署；具体政策与军事行动须据国民政府档案。本条只记讲话，不把7月17日庐山谈话的内容提前到7月10日。',
    ['chiang'], ['nanjing-government'], 'julCnJuly10', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年7月事件汇编记7月10日蒋介石广播讲话；讲话原文与国民政府档案未逐条核对，庐山谈话另条记录。',
    }),
  recordJul('united-front-declaration', 15, '政治', '中共代表团向蒋介石提交《中共中央为公布国共合作宣言》', '江西 · 庐山',
    '周恩来等向蒋介石提交国共合作宣言，提出发动全民族抗战等三项主张。',
    '7月15日，中共代表团在庐山向蒋介石提交《中共中央为公布国共合作宣言》，提出发动全民族抗战、实行民权政治和改善人民生活三项政治主张，作为国共合作的总纲领。宣言还表示愿为彻底实现孙中山的三民主义而奋斗。\n\n宣言提交是国共合作谈判的关键一步，但国民党中央通讯社直到9月22日才发表该宣言，蒋介石次日发表谈话，第二次国共合作正式形成。本条只记7月15日提交，不把9月的公开发表提前。',
    ['zhouenlai', 'chiang'], ['cpc-central', 'nanjing-government'], 'julCnXuanyan', {
      topicIds: ['full-resistance', 'united-front'],
      references: ['julCnCpc'],
      evidenceNote: '人民网与中国共产党大事记记7月15日提交宣言及三项主张；宣言全文与提交过程未逐条核对，9月发表另见相关记录。',
    }),
  recordJul('nanyuan-battle', 28, '军事', '南苑战斗，佟麟阁、赵登禹殉国', '北平 · 南苑',
    '日军总攻南苑，第二十九军副军长佟麟阁、第一三二师师长赵登禹阵亡。',
    '7月28日，日军以第二十师团为主力，配以重炮和飞机，向南苑发动总攻。第二十九军副军长佟麟阁、第一三二师师长赵登禹率部抵抗，先后在战斗中殉国，南苑失守。\n\n南苑战斗是平津抗战中最惨烈的一役，佟麟阁、赵登禹是抗战初期殉国的高级将领。南苑失守使北平失去重要屏障；具体兵力、伤亡与撤退过程须据第二十九军档案与战史研究。',
    [], [], 'julCnNanyuan', {
      topicIds: ['full-resistance'],
      references: ['julCnLugou'],
      evidenceNote: '人民网与新华网记7月28日南苑总攻、佟麟阁赵登禹殉国与南苑失守；战斗详报与伤亡数字未逐条核对。',
    }),
  recordJul('beiping-falls', 29, '军事', '北平失守', '北平',
    '第二十九军撤离北平，日军占领这座古都。',
    '7月28日夜，宋哲元等奉蒋介石命令率第二十九军从北平撤退到保定。7月29日，北平失守，日军进入北平。\n\n北平失守是平津抗战的重要转折，标志着日本在华北的军事进攻取得阶段性结果。第二十九军撤退是为保存力量、避免全军覆没的军事决定，不等于中国放弃抵抗；具体撤退路线、留守安排与日军入城情况须据战史档案。',
    [], [], 'julCnLugou', {
      topicIds: ['full-resistance'],
      evidenceNote: '中央党史和文献研究院记7月28日夜宋哲元等奉命撤往保定、7月29日北平失守；撤退命令与日军入城记录未逐条核对。',
    }),
  recordJul('tianjin-falls', 30, '军事', '天津失守', '天津',
    '日军占领天津，平津地区主要城市落入日军控制。',
    '7月30日，日军占领天津。此前日军在华北增兵，向南苑、北平发动总攻；第二十九军撤离后，天津的中国守军与日军交战失利，天津随之失守。\n\n天津失守使平津地区主要城市落入日军控制，但中国抗战并未停止；国民政府与中共的合作谈判继续进行，全面抗战在华北、上海等地展开。具体战斗经过、守军番号与伤亡须据战史档案。',
    [], [], 'julCnLugou', {
      topicIds: ['full-resistance'],
      evidenceNote: '中央党史和文献研究院记7月30日日军占领天津；天津战斗经过与守军部署未逐条核对。',
    }),
]

// ===== 8 月（原 chinaAugust1937.ts） =====
// August 1937: the Battle of Shanghai expands, the Chinese government issues
// its self-defense declaration, the Red Army is reorganized, and North China
// fighting continues.
const chinaAugustSources = {
  augCnChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  augCnSelfDefense: { name: '中共中央党史和文献研究院 · 中国人民抗日战争历史知识问答（自卫抗战声明书）', url: 'https://www.dswxyjy.org.cn/n1/2020/0825/c433628-31836387.html' },
  augCnPact: { name: 'Wikipedia · Sino-Soviet Non-Aggression Pact', url: 'https://en.wikipedia.org/wiki/Sino-Soviet_Non-Aggression_Pact' },
  augCnAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
  augCnEightRoute: { name: '人民网 · 抗日战争中的八路军总部', url: 'http://dangshi.people.com.cn/n/2015/0605/c85037-27109066.html' },
}

type SourceIdAug = keyof typeof chinaAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdAug,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `aug37-cn-${id}`, year: 1937, month: 8, country: 'china', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaAugustEvents: HistoryEvent[] = [
  recordAug('hongqiao-airport', 9, '军事', '虹桥机场事件', '上海 · 虹桥机场',
    '日本海军陆战队军官闯入虹桥机场，与中国保安队发生冲突，成为上海战事导火索之一。',
    '8月9日，日本海军陆战队两名军官驾车强行闯入上海虹桥机场，与中国保安队发生冲突，日方军官被打死。日本方面随即以此为借口向上海增兵、提出交涉。\n\n虹桥机场事件是上海战事爆发前的重要导火索，但上海战事的根本原因是日本扩大侵华战争的既定方针。事件经过与责任在中日双方记载中有差异；本条只记冲突与后续交涉，不把单方说法当作定论。',
    [], ['japan'], 'augCnChronology', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '人民网抗战大事记记8月9日虹桥机场事件；中日双方记载与交涉文件未逐条核对。',
    }),
  recordAug('self-defense-declaration', 14, '政治', '国民政府发表《自卫抗战声明书》', '中国 · 南京',
    '国民政府在日军进攻上海后发表声明，宣布实行自卫、抵抗侵略。',
    '8月14日，国民政府在日军大举进攻上海后发表《自卫抗战声明书》，指出“中国为日本无止境之侵略所逼迫，兹已不得不实行自卫，抵抗暴力”。声明历数日本自九一八事变以来扩大侵华的行为，表明中国被迫抗战的立场。\n\n声明书是国民政府对外公开的抗战表态，不等于当天已对日宣战；国民政府对日宣战在1941年12月。声明书与淞沪会战、八路军改编等共同构成全面抗战初期的政治与军事节点。',
    ['chiang'], ['nanjing-government'], 'augCnSelfDefense', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '中央党史和文献研究院问答记8月14日声明书及原文引语；声明全文与国民政府外交档案未逐条核对。',
    }),
  recordAug('bayi-four-air-battle', 14, '军事', '中国空军在杭州上空迎击日机', '浙江 · 杭州 · 笕桥',
    '中国空军在杭州笕桥上空与来袭日机交战，取得初步战果。',
    '8月14日，中国空军在杭州笕桥上空迎击来袭的日本海军航空队，双方爆发空战。中国飞行员驾驶战斗机与日机缠斗，取得击落日机的战果；这一天后来被称为“八一四空战”，成为中国空军抗战记忆的重要节点。\n\n空战战果在不同资料中有差异，日军损失数字须与日方记录对照；中国空军自身也有损失。空战胜利提振了抗战初期的士气，但不等于中国空军已经掌握制空权。本条只记空战与日期。',
    [], [], 'augCnAugust', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '1937年8月事件汇编记8月14日中国空军与日机在杭州上空交战；双方战果统计存在差异，未取单一数字。',
    }),
  recordAug('sino-soviet-pact', 21, '外交', '中苏签订互不侵犯条约', '中国 · 南京',
    '中国与苏联签订互不侵犯条约，苏联承诺不以武力侵犯中国。',
    '8月21日，中国国民政府与苏联政府在南京签订《中苏互不侵犯条约》。条约规定双方不以武力互相侵犯，不参加针对对方的第三国同盟，并在对方遭到第三国侵略时保持中立。\n\n条约的签订使中国在全面抗战初期获得苏联的外交支持与后续军事援助，但条约本身不是军事同盟，苏联也未对日宣战。具体条款、换文与苏联援华物资须据条约文本与外交档案；本条只记签订。',
    ['chiang'], ['nanjing-government', 'ussr'], 'augCnPact', {
      topicIds: ['full-resistance'],
      evidenceNote: '中苏互不侵犯条约条目记8月21日签订；条约全文与苏联援华记录未逐条核对。',
    }),
  recordAug('red-army-reorganization-order', 22, '政治', '国民政府军事委员会宣布红军主力改编为八路军', '中国 · 南京 / 陕北 · 延安',
    '国民政府军事委员会发布命令，宣布红军主力改编为国民革命军第八路军。',
    '8月22日，国民政府军事委员会正式发布命令，宣布红军主力改编为国民革命军第八路军。根据国共两党协议，中共中央军委于8月25日发布改编命令，将红军第一、第二、第四方面军及陕北红军等部改编为八路军，朱德任总指挥，彭德怀任副总指挥，叶剑英任参谋长。\n\n红军改编是第二次国共合作与抗日民族统一战线的重要成果，使红军取得合法番号并开赴华北抗日前线。改编命令与部队实际集中、开拔须分别理解；番号、编制与人事须据双方命令与档案。本条只记8月22日国民政府命令。',
    ['zhu', 'peng'], ['cpc-central', 'nanjing-government'], 'augCnEightRoute', {
      topicIds: ['full-resistance', 'united-front'],
      evidenceNote: '人民网八路军总部文章记8月22日国民政府军委会命令、8月25日中共中央军委改编命令；命令原文与编制表未逐条核对。',
    }),
  recordAug('zhangjiakou-falls', 27, '军事', '张家口失守', '察哈尔 · 张家口',
    '日本关东军占领张家口，察哈尔省大部落入日军控制。',
    '8月27日，日本关东军占领张家口。此前日军在平津得手后继续向察哈尔推进，中国守军进行了抵抗，但未能阻止日军占领张家口。\n\n张家口失守使察哈尔省大部落入日军控制，也威胁到山西、绥远的侧翼。具体战斗经过、守军番号与撤退路线须据战史档案；本条只记失守日期与结果。',
    [], [], 'augCnAugust', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年8月事件汇编记8月27日关东军占领张家口；中国守军部署与战斗经过未逐条核对。',
    }),
  recordAug('shanghai-south-station', 28, '社会', '上海南站遭轰炸，《中国娃娃》照片拍摄', '上海 · 南站',
    '日军轰炸上海南站，摄影师王小亭拍下哭泣婴儿的照片《中国娃娃》。',
    '8月28日，日军轰炸上海南站，大量平民伤亡。中国摄影师王小亭（H. S. Wong）在现场拍下一名满身鲜血的婴儿坐在废墟中哭泣的照片，后来以《中国娃娃》（Bloody Saturday）闻名，成为控诉日本侵略的经典影像。\n\n照片的拍摄与传播属于战争影像史的重要事件，不等于照片中的婴儿身份与后续命运已有唯一结论；不同研究对婴儿姓名与结局有不同说法。轰炸本身造成的伤亡须据当时报道与档案；本条只记轰炸与照片拍摄。',
    [], ['press-world'], 'augCnAugust', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '1937年8月事件汇编记8月28日王小亭拍摄《中国娃娃》；婴儿身份与后续命运存在不同说法，伤亡数字未逐条核对。',
    }),
]

// ===== 9 月（原 chinaSeptember1937.ts） =====
// September 1937: the Battle of Taiyuan and Xinkou, the Pingxingguan victory,
// the fall of Baoding, and China's appeal to the League of Nations.
const chinaSeptemberSources = {
  sepCnSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
  sepCnPingxing: { name: '中共中央党史和文献研究院 · 为什么说平型关大捷打破了日军不可战胜的神话', url: 'https://www.dswxyjy.org.cn/n/2014/0824/c244514-25527530.html' },
  sepCnLeague: { name: '侵华日军南京大屠杀遇难同胞纪念馆 · 国际联盟对日本空袭的谴责议案', url: 'http://www.19371213.org.cn/information/news/202107/t20210722_3082111.html' },
  sepCnCpc: { name: '中国共产党新闻网 · 中国共产党大事记·1937年', url: 'https://cpc.people.com.cn/GB/64162/64164/4415986.html' },
}

type SourceIdSep = keyof typeof chinaSeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdSep,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep37-cn-${id}`, year: 1937, month: 9, country: 'china', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaSeptemberEvents: HistoryEvent[] = [
  recordSep('taiyuan-battle', 1, '军事', '太原会战开始', '山西 · 太原',
    '日军向山西太原发动进攻，中国军队组织太原会战。',
    '9月1日，日军开始向山西太原发动进攻，中国第二战区部队组织太原会战。会战包括平型关、忻口、娘子关等战斗，持续到11月8日太原失守。\n\n太原会战是华北抗战初期规模最大的战役之一，中国军队在忻口等地进行了顽强抵抗。会战开始不等于太原当天失守；具体作战部署、兵力与伤亡须据战史档案。本条只记会战开始。',
    [], [], 'sepCnSept', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年9月事件汇编记9月1日太原会战开始；会战起止与作战经过见战史资料，未逐条核对。',
    }),
  recordSep('xinkou-battle', 13, '军事', '忻口会战开始', '山西 · 忻口',
    '日军进攻忻口，中国军队展开忻口会战。',
    '9月13日，日军开始进攻山西忻口，中国第二战区部队展开忻口会战。忻口是太原以北的重要防线，中国军队在八路军配合下与日军激战，会战持续到11月初。\n\n忻口会战是太原会战的核心战役之一，中国军队付出重大伤亡，迟滞了日军进攻。会战开始不等于忻口当天失守；具体阵地、部队番号与伤亡须据战史档案。本条只记会战开始。',
    [], [], 'sepCnSept', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年9月事件汇编记9月13日忻口会战开始；会战经过与伤亡数字未逐条核对。',
    }),
  recordSep('league-appeal', 13, '外交', '中国向国际联盟正式申诉日本侵略', '瑞士 · 日内瓦',
    '中国政府正式向国际联盟申诉，要求对日本侵略采取行动。',
    '9月13日，中国政府正式向国际联盟申诉，要求对日本侵略中国采取行动。此前日军进攻上海、轰炸南京等城市，中国希望国联依据盟约制止日本侵略。\n\n申诉是外交行动，不等于国联当天作出制裁或军事干预；国联随后通过谴责日本空袭的决议，但未能采取有效制止措施。具体申诉文件、国联讨论与决议须据国联档案。本条只记申诉。',
    ['chiang'], ['nanjing-government'], 'sepCnSept', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年9月事件汇编记9月13日中国正式向国联申诉；申诉全文与国联讨论记录未逐条核对。',
    }),
  recordSep('pingxingguan', 25, '军事', '平型关战斗', '山西 · 灵丘 · 平型关',
    '八路军第一一五师在平型关伏击日军，取得全国抗战以来第一个大胜利。',
    '9月25日，八路军第一一五师在山西灵丘平型关东北的狭窄谷道伏击日军第五师团第二十一旅团一部，经一天激战，歼灭日军1000余人，击毁汽车100余辆、马车近200辆，缴获一批武器辎重。\n\n平型关战斗是八路军出师华北抗日前线的第一个胜仗，打破了日军“不可战胜”的神话，鼓舞了全国军民的抗战信心。战果数字在不同资料中略有差异；战斗胜利不等于华北战局根本好转，日军仍继续进攻太原。',
    ['lin', 'peng'], ['cpc-central'], 'sepCnPingxing', {
      topicIds: ['full-resistance'],
      references: ['sepCnCpc'],
      evidenceNote: '中央党史和文献研究院、人民网与中国军网资料记9月25日平型关战斗与歼敌1000余人；具体战果与双方伤亡数字存在差异，未取单一统计。',
    }),
  recordSep('baoding-falls', 24, '军事', '保定失守', '河北 · 保定',
    '日军占领保定，平汉铁路北段防线被突破。',
    '9月24日，日军占领河北保定。此前日军沿平汉铁路南下，中国守军进行了抵抗，但未能阻止日军推进；保定失守使平汉铁路北段防线被突破。\n\n保定失守是华北战场国民党军队后退的节点之一，与沧州失守、石家庄告急相连。具体战斗经过、守军番号与伤亡须据战史档案；本条只记失守日期。',
    [], [], 'sepCnSept', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年9月事件汇编记9月24日日军占领保定；中国守军部署与战斗经过未逐条核对。',
    }),
  recordSep('league-condemnation', 28, '外交', '国际联盟谴责日本空袭中国城市', '瑞士 · 日内瓦',
    '国际联盟大会通过决议，谴责日本飞机空袭中国不设防城市。',
    '9月28日，国际联盟大会通过决议，谴责日本飞机空袭中国不设防城市，指出空袭导致包括妇女儿童在内的无辜平民死亡，没有任何辩解的余地。决议此前由国联咨询委员会紧急商议。\n\n国联谴责是国际舆论与外交压力，不等于国联对日本实施制裁或军事制止；日本继续空袭中国城市。决议内容与表决须据国联档案；本条只记通过谴责决议。',
    [], ['nanjing-government'], 'sepCnLeague', {
      topicIds: ['full-resistance'],
      evidenceNote: '侵华日军南京大屠杀遇难同胞纪念馆资料记9月28日国联大会通过谴责决议；决议全文与表决记录未逐条核对。',
    }),
]

// ===== 10 月（原 chinaOctober1937.ts） =====
// October 1937: the League of Nations finds Japan in breach, the New Fourth
// Army is formed, North China cities fall, and the Sihang Warehouse defense
// begins in Shanghai.
const chinaOctoberSources = {
  octCnOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
  octCnLeague: { name: '中国社会科学院近代史研究所 · 1938年英国远东政策演变的动力机制（引1937年10月6日国联决议）', url: 'http://jds.cass.cn/xscg/xslw/202308/t20230812_5678476.shtml' },
  octCnNew4: { name: '中国军网 · 军史今日10月12日：新四军正式组建', url: 'http://www.81.cn/js_208592/9916823.html' },
  octCnSihang: { name: '中华人民共和国国防部 · 谢晋元等“八百壮士”：孤军血战四行', url: 'http://www.mod.gov.cn/gfbw/zt/gfbwzt/2018_213791/mhyxlsp/4832662.html' },
}

type SourceIdOct = keyof typeof chinaOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdOct,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct37-cn-${id}`, year: 1937, month: 10, country: 'china', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaOctoberEvents: HistoryEvent[] = [
  recordOct('league-resolution', 6, '外交', '国际联盟大会判定日本违反条约', '瑞士 · 日内瓦',
    '国联大会通过决议，判定日本对华军事行动违反《九国公约》与《巴黎非战公约》。',
    '10月6日，国际联盟大会通过决议，判定日本对中国的军事行动违反《九国公约》与《巴黎非战公约》，并要求成员国避免采取削弱中国抗战能力的措施，同时考虑向中国提供个别援助。决议还建议召开九国公约签字国会议讨论中日冲突。\n\n国联决议是国际社会对日本侵略的正式定性，不等于国联对日本实施制裁或军事制止；九国公约会议后来在布鲁塞尔召开，未取得实质结果。具体决议文本与表决须据国联档案。本条只记决议通过。',
    [], ['nanjing-government'], 'octCnLeague', {
      topicIds: ['full-resistance'],
      evidenceNote: '中国社科院文章引1937年10月6日国联决议内容；决议全文与国联表决记录未逐条核对。',
    }),
  recordOct('zhengding-falls', 8, '军事', '正定失守', '河北 · 正定',
    '日军占领平汉铁路沿线正定，河北战局继续恶化。',
    '10月8日，日军报告占领河北正定。正定位于平汉铁路沿线，是石家庄以北的重要城镇；日军占领正定后继续向石家庄推进。\n\n正定失守是华北战场国民党军队后退的节点之一，与保定失守、石家庄告急相连。具体战斗经过、守军番号与伤亡须据战史档案；本条只记失守日期。',
    [], [], 'octCnOct', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年10月事件汇编记10月8日日军占领正定；中国守军部署与战斗经过未逐条核对。',
    }),
  recordOct('new-fourth-army', 12, '政治', '南方红军游击队改编为新四军', '中国 · 南方八省',
    '国民政府军事委员会宣布南方八省红军和游击队改编为国民革命军陆军新编第四军。',
    '10月12日，国民政府军事委员会正式宣布：南方八省十四个地区的红军和游击队改编为国民革命军陆军新编第四军（简称新四军），任命叶挺为军长，项英为副军长，张云逸为参谋长，袁国平为政治部主任。\n\n新四军成立是第二次国共合作与抗日民族统一战线的成果，使南方红军游击队取得合法番号并开赴华中抗日前线。军部于1938年1月在南昌正式成立；具体改编过程、部队集中与编制须据双方档案。本条只记10月12日改编命令。',
    ['yet'], ['cpc-central', 'nanjing-government'], 'octCnNew4', {
      topicIds: ['full-resistance', 'united-front'],
      evidenceNote: '中国军网与人民网资料记10月12日国民政府军委会宣布新四军改编、叶挺任军长；命令原文与部队编制未逐条核对。',
    }),
  recordOct('baotou-falls', 17, '军事', '包头失守', '绥远 · 包头',
    '日军占领包头，绥远局势恶化。',
    '10月17日，日军占领绥远包头。此前日军已占领张家口、大同、归绥等地，继续向绥远西部推进；包头失守使绥远大部分地区落入日军控制。\n\n包头失守是华北、绥远战场的节点，不等于中国在绥远的抵抗当天停止；傅作义等部在此前后继续作战。具体战斗经过、守军部署与撤退路线须据战史档案。本条只记失守。',
    [], [], 'octCnOct', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年10月事件汇编记10月17日日军占领包头；中国守军部署与战斗经过未逐条核对。',
    }),
  recordOct('sihang-warehouse', 26, '军事', '四行仓库保卫战开始', '上海 · 苏州河北岸',
    '谢晋元率“八百壮士”坚守四行仓库，掩护中国军队撤退。',
    '10月26日，日军突破大场防线，中国军队从闸北撤退。第88师262旅524团团附谢晋元受命率官兵420余人留守苏州河北岸的四行仓库，掩护大部队撤退。守军于10月27日凌晨进驻仓库，对外称八百人，故被称为“八百壮士”。\n\n四行仓库保卫战持续四天四夜，守军击退日军多次进攻，直到10月31日凌晨撤入租界。战斗是淞沪会战末期的重要节点，振奋了全国军民的抗战信心；具体战果、伤亡与撤入租界后的遭遇须据战史档案。',
    [], [], 'octCnSihang', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '国防部与中国军网资料记10月26日受命、27日凌晨进驻、420余人、对外称八百人；战果与伤亡数字存在差异，未取单一统计。',
    }),
  recordOct('guisui-falls', 14, '军事', '归绥失守', '绥远 · 归绥',
    '日军占领归绥（今呼和浩特），绥远省会成为日军控制。',
    '10月14日，日军占领绥远省归绥（今呼和浩特）。此前日军已占领张家口、大同，沿平绥铁路向西推进；归绥失守使绥远省大部落入日军控制。\n\n归绥失守是绥远抗战的挫折，不等于中国在绥远的抵抗停止；傅作义等部在此前后继续作战。具体战斗经过、守军番号与撤退路线须据战史档案。本条只记失守。',
    [], [], 'octCnOct', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年10月事件汇编记10月14日日军占领归绥；战斗经过与守军部署未逐条核对。',
    }),
]

// ===== 11 月（原 chinaNovember1937.ts） =====
// November 1937: Hangzhou Bay landing, the fall of Taiyuan and Shanghai, the
// Nine-Power Conference, and the government's move to Chongqing.
const chinaNovemberSources = {
  novCnChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  novCnSihang: { name: 'Wikipedia · November 1937（四行仓库保卫战结束）', url: 'https://en.wikipedia.org/wiki/November_1937' },
  novCnNinePower: { name: '新华网 · 南京大屠杀，为什么会发生（布鲁塞尔会议）', url: 'http://news.xinhuanet.com/politics/2017-12/15/c_1122113728.htm' },
  novCnCapital: { name: '人民网 · 国民政府迁都重庆始末', url: 'http://dangshi.people.com.cn/n1/2017/1113/c85037-29642035.html' },
}

type SourceIdNov = keyof typeof chinaNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdNov,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `nov37-cn-${id}`, year: 1937, month: 11, country: 'china', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaNovemberEvents: HistoryEvent[] = [
  recordNov('sihang-ends', 1, '军事', '四行仓库保卫战结束', '上海 · 四行仓库',
    '坚守四行仓库的“八百壮士”撤入租界，保卫战结束。',
    '11月1日，坚守上海四行仓库的“八百壮士”在完成掩护任务后撤入租界，四行仓库保卫战结束。守军自10月27日进驻仓库，孤军奋战四昼夜，击退日军多次进攻。\n\n撤退是奉命行动，不等于守军放弃抵抗；撤入租界后，他们被租界当局解除武装并长期羁押。具体伤亡、撤退交涉与后续遭遇须据战史档案；本条只记保卫战结束。',
    [], [], 'novCnSihang', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '1937年11月事件汇编记11月1日四行仓库保卫战结束、守军撤入租界；撤退交涉与伤亡数字未逐条核对。',
    }),
  recordNov('hangzhou-bay-landing', 5, '军事', '日军在杭州湾登陆', '浙江 · 杭州湾 · 金山卫',
    '日军第十军在杭州湾金山卫、全公亭登陆，迂回包抄上海。',
    '11月5日拂晓，日军第十军利用大雾与大潮，在杭州湾金山卫、全公亭一带登陆，对淞沪中国军队实施迂回包围。中国守军沿海部队此前多被抽调支援市区，猝不及防，阵地相继失守。\n\n杭州湾登陆是淞沪会战后期战局逆转的关键节点，迫使中国军队全线撤退。登陆成功不等于上海当天失守；具体登陆兵力、战斗经过与撤退命令须据战史档案。本条只记登陆。',
    [], [], 'novCnChronology', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '人民网抗战大事记与上海淞沪抗战纪念馆资料记11月5日杭州湾登陆；登陆部队与战斗细节未逐条核对。',
    }),
  recordNov('taiyuan-falls', 8, '军事', '太原失守', '山西 · 太原',
    '日军占领太原，太原会战以中国军队撤退告终。',
    '11月8日，日军占领山西太原。此前中国军队在忻口、娘子关等地与日军激战，伤亡严重；日军突破防线后，太原于11月8日失守。\n\n太原失守标志着太原会战的结束，华北正面战场大规模防御作战告一段落。失守不等于山西抗战停止；八路军随后在敌后开展游击战争。具体战斗经过、守军部署与撤退路线须据战史档案。',
    [], [], 'novCnChronology', {
      topicIds: ['full-resistance'],
      evidenceNote: '人民网抗战大事记记11月8日日军占领太原；会战经过与守军部署未逐条核对。',
    }),
  recordNov('shanghai-falls', 12, '军事', '上海沦陷，淞沪会战结束', '上海',
    '日军占领上海，持续三个月的淞沪会战结束。',
    '11月12日，日军占领上海，淞沪会战结束。会战自8月13日开始，中国军队在上海及周边与日军激战三个月，付出重大伤亡，最终因杭州湾登陆与全线撤退而失利。\n\n上海沦陷使国民政府首都南京直接暴露在日军威胁之下，也促使国民政府迁都重庆。会战结束不等于长江三角洲抵抗停止；具体撤退、伤亡与日军入城情况须据战史档案。',
    [], [], 'novCnChronology', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '人民网与上海淞沪抗战纪念馆资料记11月12日上海沦陷、淞沪会战结束；部分资料记11月9日或11日，日期差异保留。',
    }),
  recordNov('nine-power-declaration', 15, '外交', '九国公约会议通过谴责日本宣言', '比利时 · 布鲁塞尔',
    '九国公约会议通过宣言谴责日本，意大利投反对票。',
    '11月15日，九国公约会议在布鲁塞尔通过宣言，谴责日本违反九国公约，只有意大利投反对票。会议此前于11月3日开幕，中国要求制裁日本，但各国不愿采取实质行动。\n\n宣言是国际舆论对日本侵略的批评，不等于会议对日本实施制裁或援助中国；会议在11月24日通过报告书后无限期休会。具体宣言文本与表决须据会议档案。本条只记通过宣言。',
    [], ['nanjing-government'], 'novCnNinePower', {
      topicIds: ['full-resistance'],
      evidenceNote: '新华网与布鲁塞尔会议资料记11月15日通过谴责宣言、意大利反对；宣言全文与表决记录未逐条核对。',
    }),
  recordNov('capital-move', 20, '政治', '国民政府宣布迁都重庆', '中国 · 南京 → 重庆',
    '国民政府发表迁都宣言，决定移驻重庆，坚持长期抗战。',
    '11月20日，国民政府发表迁都宣言，宣布为适应战况、统筹全局、长期抗战，国民政府移驻重庆。此前11月16日国防最高会议已决定迁都，国民政府主席林森于当晚乘舰西上，五院随迁。\n\n迁都是国民政府应对首都危机的战略决定，不等于重庆当天成为所有政府机构的实际办公地；迁驻过程持续数月。宣言全文与迁驻安排须据国民政府档案；本条只记宣言发表。',
    ['chiang'], ['nanjing-government'], 'novCnCapital', {
      topicIds: ['full-resistance'],
      evidenceNote: '人民网与光明网资料记11月16日国防最高会议决定迁都、11月20日发表迁都宣言；宣言全文与迁驻过程未逐条核对。',
    }),
  recordNov('brussels-adjourns', 24, '外交', '布鲁塞尔会议无限期休会', '比利时 · 布鲁塞尔',
    '九国公约会议通过报告书后无限期休会，未制裁日本。',
    '11月24日，九国公约会议在通过《九国公约会议报告书》后宣布无限期休会。报告书重申九国公约原则，要求中日停止敌对行动、采取和平程序，但拒绝中国关于制裁日本的请求。\n\n会议休会是中国外交的一次挫折，说明国际社会未能有效制止日本侵略；中国转而寻求苏联、美国等国的个别援助。具体报告书文本与各国立场须据会议档案。本条只记休会。',
    [], ['nanjing-government'], 'novCnNinePower', {
      topicIds: ['full-resistance'],
      evidenceNote: '新华网与中国历史研究院资料记11月24日通过报告书、无限期休会；报告书全文与各国立场未逐条核对。',
    }),
]

// ===== 12 月（原 chinaDecember1937.ts） =====
// December 1937: the Battle of Nanking, the retreat order, the fall of
// Hangzhou, and Japanese forces crossing the Yellow River.
const chinaDecemberSources = {
  decCnNanjing: { name: '国家档案局 · 浴血奋战——档案里的中国抗战：南京保卫战', url: 'http://politics.people.com.cn/n/2014/0901/c70731-25581771.html' },
  decCnDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
  decCnChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
}

type SourceIdDec = keyof typeof chinaDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: SourceIdDec,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `dec37-cn-${id}`, year: 1937, month: 12, country: 'china', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['china', ...actors, ...factions])], factions, source, topicIds: [],
    evidenceNote: '日期指本条所记活动的发生日；所引资料未给出的时刻、对话与结果不作补写。',
    ...extra,
  }
}

const chinaDecemberEvents: HistoryEvent[] = [
  recordDec('nanjing-battle', 1, '军事', '南京保卫战开始', '江苏 · 南京',
    '日军大本营下令攻占南京，中国军队展开南京保卫战。',
    '12月1日，日军大本营下达“大陆第8号令”，命令华中方面军与海军协同，兵分三路攻占中国首都南京。蒋介石任命唐生智为首都卫戍部队司令长官，部署南京保卫战；守军多为从上海战场撤退的残部。\n\n南京保卫战是淞沪会战后的首都防御战，中国军队在装备、兵力与士气上均处劣势。会战开始不等于南京当天失守；具体防御部署、外围战斗与撤退决定须据战史档案。本条只记会战开始。',
    ['chiang'], ['nanjing-government'], 'decCnNanjing', {
      topicIds: ['full-resistance'],
      evidenceNote: '国家档案局与人民网资料记12月1日日军大本营命令、唐生智任卫戍司令；具体部署与战斗经过未逐条核对。',
    }),
  recordDec('nanjing-retreat', 12, '军事', '南京守军奉命撤退', '江苏 · 南京',
    '唐生智下达撤退命令，南京守军突围，撤退过程混乱。',
    '12月12日，南京卫戍司令长官唐生智下达撤退命令，南京守军试图突围。此前日军已攻破南京外围阵地并进入城区，守军指挥系统混乱，部分部队未接到撤退命令，撤退演变为溃退。\n\n撤退命令是南京保卫战失败的直接节点，不等于所有守军当天停止抵抗；部分部队继续战斗或被俘。撤退后的南京于12月13日沦陷，随后发生南京大屠杀。具体命令、突围路线与损失须据战史档案。',
    ['chiang'], ['nanjing-government'], 'decCnNanjing', {
      topicIds: ['full-resistance'],
      evidenceNote: '国家档案局与南京地方史料记12月12日唐生智下达撤退命令；命令原文与撤退过程未逐条核对。',
    }),
  recordDec('hangzhou-falls', 24, '军事', '杭州沦陷', '浙江 · 杭州',
    '日军占领杭州，浙北主要城市落入日军控制。',
    '12月24日，日军占领杭州。此前日军在淞沪会战后沿沪杭铁路推进，中国军队在杭州外围进行了抵抗，但未能阻止日军占领杭州。\n\n杭州沦陷使浙北主要城市落入日军控制，但浙江抗战并未停止；国民政府与中共武装继续在浙西、浙南活动。具体战斗经过、守军番号与撤退路线须据战史档案。本条只记沦陷。',
    [], [], 'decCnDec', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年12月事件汇编记12月24日日军占领杭州；中国守军部署与战斗经过未逐条核对。',
    }),
  recordDec('yellow-river-crossing', 27, '军事', '日军渡过黄河进入山东', '山东 · 黄河',
    '日军渡过黄河，进入山东境内，华北战局进一步扩大。',
    '12月27日，日军渡过黄河，进入山东境内。此前日军已占领济南周边地区，韩复榘部未作有效抵抗即撤退；日军渡河后继续向山东腹地推进。\n\n日军渡河是华北战场南下的节点，不等于山东全境当天沦陷；中国军队在鲁南、鲁中继续抵抗。具体渡河地点、部队番号与作战经过须据战史档案。本条只记渡河。',
    [], [], 'decCnDec', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年12月事件汇编记12月27日日军渡过黄河进入山东；渡河地点与守军部署未逐条核对。',
    }),
  recordDec('provisional-government', 14, '政治', '伪中华民国临时政府在北平成立', '北平',
    '日本在北平扶植“中华民国临时政府”，作为华北傀儡政权。',
    '12月14日，日本在北平扶植成立“中华民国临时政府”，由王克敏等出面，设议政、行政、司法三委员会，名义上统治华北。该政权是日本在华北推行“分治”与傀儡统治的工具。\n\n伪政权成立是日本侵略政策的一部分，不等于中国政府和民众承认其合法性；重庆国民政府与中共均继续抗战。具体政权架构、日本控制方式与国际反应须据档案。本条只记成立。',
    [], ['nanjing-government'], 'decCnDec', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年12月事件汇编记12月14日伪中华民国临时政府在北平成立；政权档案与日本控制记录未逐条核对。',
    }),
]

// ===== 全面抗战主线内联条目（原 legacy1937.ts，8 条） =====
const legacyCn1937: HistoryEvent[] = [
  legacyEvent(1937, 'china', 7, '1937年7月7日', '卢沟桥事变', '一声枪响，全面抗战由此开始。', '[[japan|日本]]侵略军在北平西南卢沟桥附近借军事演习挑衅，以士兵失踪为借口要求进入宛平城搜查，随后发动进攻。中国守军奋起抵抗。卢沟桥事变又称七七事变，标志着全国性抗战的开始。此前，中国人民自1931年九一八事变起已开展局部抗战。', '战役', ['roc'], 'china', { image: 'bridge', featured: true }),
  legacyEvent(1937, 'china', 7, '1937年7月17日', '庐山谈话：表明抗战立场', '“地无分南北，年无分老幼。”', '[[chiang|蒋介石]]在庐山发表谈话，强调一旦战端开启，无论地域、年龄，均有守土抗战之责。谈话是在卢沟桥事变后中国社会要求全面抵抗侵略的背景下发表的，成为国民政府抗战立场的重要公开表达。', '政治', ['chiang', 'roc'], 'chronicle'),
  legacyEvent(1937, 'china', 8, '1937年8月13日—11月12日', '淞沪会战', '上海浴血三个月，打破速胜幻想。', '[[roc|国民政府]]在上海及周边地区组织大规模防御作战。中国军队与[[japan|日军]]展开持续约三个月的激战，最终中国军队撤退、上海沦陷。会战付出巨大牺牲，延缓了日军进攻，也为内地迁厂、迁校与持久抵抗争取时间。', '战役', ['roc', 'chiang'], 'chronicle', { image: 'shanghai' }),
  legacyEvent(1937, 'china', 8, '1937年8月25日', '红军主力改编为八路军', '开赴华北，建立敌后抗日战场。', '在国共合作抗日背景下，红军主力改编为国民革命军第八路军。[[zhu|朱德]]任总指挥，[[peng|彭德怀]]任副总指挥。部队随后进入华北，开展游击战争；9月改称第十八集团军，八路军的称谓继续广泛使用。', '政治', ['zhu', 'peng'], 'chronicle'),
  legacyEvent(1937, 'china', 9, '1937年9月22日—23日', '第二次国共合作形成', '共同抗日成为民族的时代命题。', '9月22日，国民党中央通讯社公布《中国共产党为公布国共合作宣言》；23日，[[chiang|蒋介石]]发表谈话，承认中国共产党的合法地位。以国共合作为基础的抗日民族统一战线正式形成。[[zhouenlai|周恩来]]等人在此前的谈判和统战工作中发挥了作用。', '政治', ['chiang', 'zhouenlai'], 'china'),
  legacyEvent(1937, 'china', 9, '1937年9月25日', '平型关大捷', '八路军第一一五师伏击日军。', '[[lin|林彪]]等指挥八路军第一一五师，在山西平型关附近伏击[[japan|日军]]运输部队。战斗取得胜利，打击了日军的气焰，鼓舞了抗战军民的信心。平型关战斗是太原会战中的重要战斗。', '战役', ['lin'], 'chronicle'),
  legacyEvent(1937, 'china', 11, '1937年11月20日', '国民政府宣布迁都重庆', '山城成为战时首都，抗战走向持久。', '随着上海失守、南京受到威胁，[[roc|国民政府]]宣布迁都重庆。此后，政府机构逐步内迁，重庆成为抗战时期政治与外交的重要中心。大量工厂、学校与文化机构的内迁，为长期抵抗保存力量。', '政治', ['roc'], 'chronicle'),
  legacyEvent(1937, 'china', 12, '1937年12月13日起', '南京大屠杀', '铭记遇难者，守护不能遗忘的历史。', '[[japan|日军]]占领南京后，对平民和放下武器的军人实施大规模屠杀、强奸与抢掠。暴行持续数周，南京大屠杀遇难者达30万人以上。这是日本侵华战争中的重大暴行。记忆与纪念的核心，是对遇难者的尊重与对和平的守护。', '战役', ['japan'], 'china'),
]

export const cnSources1937: Record<string, { name: string; url: string }> = {
  ...janInlineCnSources,
  ...chinaFebruarySources,
  ...chinaMarchSources,
  ...chinaAprilSources,
  ...chinaMaySources,
  ...chinaJuneSources,
  ...chinaJulySources,
  ...chinaAugustSources,
  ...chinaSeptemberSources,
  ...chinaOctoberSources,
  ...chinaNovemberSources,
  ...chinaDecemberSources,
}

export const cnEvents1937: HistoryEvent[] = [
  ...janInlineCnEvents,
  ...chinaFebruaryEvents,
  ...chinaMarchEvents,
  ...chinaAprilEvents,
  ...chinaMayEvents,
  ...chinaJuneEvents,
  ...chinaJulyEvents,
  ...chinaAugustEvents,
  ...chinaSeptemberEvents,
  ...chinaOctoberEvents,
  ...chinaNovemberEvents,
  ...chinaDecemberEvents,
  ...legacyCn1937,
]
