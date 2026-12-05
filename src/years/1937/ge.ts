import type { Category, HistoryEvent, CountryId } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年德国：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月（原 germanyJanuary1937.ts） =====
// Record the dated act in each source. Drafts, approvals, publication and
// commencement are distinct; propaganda and intelligence are not proven facts.
const archiveJan = (number: number, name: string) => ({
  name: `德国联邦档案馆 ·《帝国总理府档案》1937年文件${number}：${name}`,
  url: `https://aktenreichskanzlei.bundesarchiv.de/dokument/arh04d${String(number).padStart(3, '0')}`,
})

const germanyJanuarySources = {
  janGeTax: archiveJan(1, '兵役替代税方案'),
  janGeSchool: archiveJan(2, '1月7—15日学校法草案与会议'),
  janGePalestine: archiveJan(3, '外交部关于犹太人迁往巴勒斯坦的意见'),
  janGeCivilDraft: archiveJan(4, '公务员法草案意见'),
  janGeCitizen: archiveJan(5, '帝国公民证书草案'),
  janGeLabour: archiveJan(6, '全国辅助劳动服务与农业用工'),
  janGeYouthWork: archiveJan(7, '青少年劳动保护法草案'),
  janGeSharesDraft: archiveJan(8, '股份公司法草案说明'),
  janGeEnablingDraft: archiveJan(9, '授权法延长的准备'),
  janGeWarEconomy: archiveJan(10, '战争经济机构权限争议'),
  janGeHamburgDraft: archiveJan(11, '大汉堡与地区调整草案'),
  janGeJewishTax: archiveJan(12, '针对犹太人的歧视性税收方案'),
  janGeBerlinDraft: archiveJan(13, '柏林改建专员机构设置'),
  janGeLegislationMeeting: archiveJan(14, '帝国立法程序会议'),
  janGeSchoolObjection: archiveJan(15, '交通部长反对学校法草案'),
  janGeInsurance: archiveJan(16, '社会保险制度讨论'),
  janGeAhsLetters: archiveJan(17, '希特勒学校的教育权限争执'),
  janGeLegislationDraft: archiveJan(18, '帝国立法法草案'),
  janGeWater: archiveJan(19, '水利与土地协会法草案说明'),
  janGeSchoolConference: archiveJan(20, '司法部学校法协调会议'),
  janGeCabinet26: archiveJan(21, '1月26日内阁会议记录'),
  janGeJustice: archiveJan(22, '司法部长记党内刑法审议权限'),
  janGeCabinet30: archiveJan(23, '1月30日17时内阁纪念会议'),
  janGeRefusal: archiveJan(24, '埃尔茨-吕本纳赫1月30日拒绝入党与请求辞职'),
  janGeChronology: { name: 'Was war wann · 1937年1月逐日年表（辅助日期与差异参照）', url: 'https://www.was-war-wann.de/1900/1930/januar-1937.html' },
  janGeCivilGazette: { name: '德国数字图书馆 / 埃森市档案馆 · 1937年1月27日《帝国法律公报》第9号目录', url: 'https://www.deutsche-digitale-bibliothek.de/item/7XVEPQLA6XR5R26R7K73Q7IQ3CIH7TUZ' },
  janGeEnablingLaw: { name: 'documentArchiv ·《授权法延长法》1937年1月30日（公报I，第105页）', url: 'https://www.documentarchiv.de/ns/1937/ermaechtigungsgesetz-verl_ges.html' },
  janGeSpeech: { name: '卡尔文大学德国宣传档案 · 希特勒1937年1月30日国会演说英文转录', url: 'https://research.calvin.edu/german-propaganda-archive/hitler1.htm' },
  janGeCup: { name: '沙尔克04官方比赛档案 · 1936年德国杯决赛：1937年1月3日', url: 'https://schalke04.de/verein/tradition/alle-spiele-alle-tore/dfb-pokal/deutscher-pokal-1936/' },
  janGeTrade4: { name: '美国国务院 FRUS · 1937年1月4日对德贸易指示（第二卷文件247）', url: 'https://history.state.gov/historicaldocuments/frus1937v02/d247' },
  janGeTrade25: { name: '美国国务院 FRUS · 汉斯·路德与赫尔贸易会谈（第二卷文件248）', url: 'https://history.state.gov/historicaldocuments/frus1937v02/d248' },
  janGeMorocco: { name: '美国国务院 FRUS · 1937年1月12日摩洛哥危机电报（第一卷文件127）', url: 'https://history.state.gov/historicaldocuments/frus1937v01/d127' },
  janGeMoroccoCheck: { name: '美国国务院 FRUS · 1937年1月11日法国总统谈摩洛哥（第一卷文件122）', url: 'https://history.state.gov/historicaldocuments/frus1937v01/d122' },
  janGeGoering: { name: '美国国务院 FRUS · 戈林访意与西班牙问题（第一卷文件129）', url: 'https://history.state.gov/historicaldocuments/frus1937v01/d129' },
  janGeSpainControl: { name: '美国国务院 FRUS · 1月28日非干预委员会会议的次日电报（第一卷文件138）', url: 'https://history.state.gov/historicaldocuments/frus1937v01/d138' },
  janGeRadio: { name: '安德烈·舍尔 ·《德国自由广播29.8》广播史研究（1991）', url: 'https://www.andre-scheer.de/die-stimme-der-freiheit-in-deutscher-nacht-der-deutsche-freiheitssender-298/' },
  janGeRadioArchive: { name: '柏林艺术科学院 · 约翰·哈特菲尔德档案：德国自由广播29.8', url: 'https://heartfield.adk.de/en/node/5323' },
  janGeWhiteSlaves: { name: 'CineGraph Babelsberg / Filmblatt ·《白色奴隶》史料放映说明（2007）', url: 'https://www.filmblatt.de/2007/06/01/weisse-sklaven-d-1936/' },
  janGeKreuder: { name: '彼得·克罗伊德作品目录 ·《白色奴隶》1937年1月5日首映', url: 'https://peter-kreuder.de/wvz/gesamtwerk/filmographie/werkdetails/data/weisse-sklaven.html' },
  janGeBallet: { name: 'Moviepilot电影资料 ·《芭蕾女孩》1937年1月12日上映', url: 'https://www.moviepilot.de/movies/ein-madel-vom-ballett' },
  janGeAhs: { name: '哈佛纽伦堡审判文献 · PS-2653：1月15日命名令与17日希特勒学校声明', url: 'https://nuremberg.law.harvard.edu/documents/1165-announcement-on-the-adolf?mode=text' },
  janGeRembrandt: { name: '巴登—符腾堡州档案馆 / Europeana ·《伦勃朗》1937年1月23日演出档案', url: 'https://www.europeana.eu/en/item/542/item_7GTHP7HSWMXS4OWQR3Y3MHNAX6SXBIRV' },
  janGeOpera: { name: 'Operone歌剧资料库 · 克勒瑙《伦勃朗》双城首演', url: 'https://operone.de/opern/rembrandt-van-rijn-von-klenau/' },
  janGeGleisdreieck: { name: '柏林电影目录 ·《轨道三角地》首映日期与作品资料', url: 'https://www.berlinfilmkatalog.de/Raritaet-des-Monats/August-2024/' },
  janGeGreenWeek: { name: '联邦档案馆提供的照片说明（Wikimedia馆藏副本）· Bild 183-C01410，1937年1月29日', url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-C01410,_Berlin,_G%C3%B6ring_auf_der_%22Gr%C3%BCnen_Woche%22.jpg' },
  janGeBerlinOffice: { name: '德国联邦档案馆开放目录 · R 4606：柏林建筑总监机构沿革', url: 'https://open-data.bundesarchiv.de/ddb-bestand/DE-1958_R_4606.xml' },
  janGeNobelStudy: { name: '伊丽莎白·克劳福德 ·《德国科学家与希特勒对诺贝尔奖的报复》（2000）', url: 'https://doi.org/10.2307/27757845' },
  janGeNobel: { name: '诺贝尔奖官方资料 · 奥西茨基获奖与纳粹禁止德国人领奖', url: 'https://www.nobelprize.org/prizes/peace/1935/ossietzky/facts/' },
  janGeButenandt: { name: '马克斯·普朗克学会 · 布特南特与1937年诺贝尔奖禁令', url: 'https://www.mpg.de/8241429/adolf-butenand' },
  janGeFootball31: { name: '德国足协官方比赛档案 · 1937年1月31日德国2比2荷兰', url: 'https://datencenter.dfb.de/datencenter/laenderspiel/1936-1937/saison/2137036' },
}

type SourceIdJan = keyof typeof germanyJanuarySources
function recordJan(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJan, evidenceNote: string,
  references: SourceIdJan[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jan37-ge-${id}`, year: 1937, month: 1, day, country: 'germany',
    date: `1937年1月${day}日`, precision: 'day', archive: true,
    category, title, location, summary, detail, source, evidenceNote, references,
    entities: [...new Set(['germany', ...actors])], factions: [], topicIds: [],
  }
}

const archiveEvidenceJan = '单一官方档案文献集：已读联邦档案馆与巴伐利亚科学院历史委员会刊出的文书转录及编者注，未校读原件扫描。日期指文书署日或记录明确指向的会议日；草案内容、部门意见和正式施行分别处理。'

const germanyJanuaryEvents: HistoryEvent[] = [
  recordJan('trade-guidance', 4, '经济', '美方就德国进口商品的补贴与易货规则发出贸易指示', '美国 · 华盛顿 → 德国 · 柏林',
    '国务院向驻德大使说明补偿关税、受管制马克与易货交易问题，要求通知柏林总领事馆。',
    '1月4日，美国国务院向驻德大使多德发出第724号指示，转送德方答复和美国财政部的公开说明，解释德国商品进口所涉及的补贴、受管制马克和直接易货问题。\n\n文书特别指出，财政部公开说明省略了此前对德照会的部分条款，国务院并不知悉省略原因。它还提到恢复易货贸易的传闻，因此不能把这份指示写成美德当日达成新贸易协定。',
    'janGeTrade4', '单一同期官方文书：已读FRUS第二卷文件247全文。1月4日是指示形成日；文中12月的德方答复与财政部公告仍属于1936年。'),
  recordJan('white-slaves', 5, '文化', '反共产主义宣传片《白色奴隶》在柏林首映', '德国 · 柏林',
    '卡尔·安东执导的电影借俄国革命题材服务纳粹宣传，配乐由克罗伊德与施罗德创作。',
    '1月5日，《白色奴隶》（Weiße Sklaven，又称《塞瓦斯托波尔号装甲巡洋舰》）在柏林首映。电影以1917年塞瓦斯托波尔为背景，描绘海军与革命冲突。\n\nFilmblatt的史料放映说明将其定位为反共产主义的国家委托宣传片，并指出它试图回应《战舰波将金号》。电影情节是宣传性创作，不能作为1917年俄国事件的真实记录。',
    'janGeWhiteSlaves', '电影史放映说明与作曲家作品目录交叉核对：均明确首映为5.1.1937，制作年份1936与首映年份1937分开；原始首映广告未校读。',
    ['janGeKreuder']),
  recordJan('berlin-office-meeting', 6, '政治', '内政部讨论柏林改建专员的机构设置', '德国 · 柏林 · 帝国内政部',
    '部门协调会议研究为首都改建设置专员及其权限，随后形成不同组织方案。',
    '联邦档案馆所刊1月18日梅迪库斯致基利的函件，明确以1月6日部门协调会议的结果为讨论基础。议题是柏林建筑改造专员的设置，以及该专员是否同时领导一个帝国最高机关。\n\n当时仍在推敲组织与权限安排。最终“建筑总监”的名称及施佩尔任命属于1月30日，不能提前写成6日已经设立和就职。',
    'janGeBerlinDraft', '同期函件追述会议：已读文件13正文，其开头明确记“6. Januar”的协调会议。原会议记录未单独刊出；仅取函件直接支持的议题与日期。'),
  recordJan('military-tax-proposal', 7, '经济', '财政部长要求重新审查兵役替代税方案', '德国 · 柏林 · 财政部 → 帝国总理府',
    '施韦林·冯·克罗西克指出预期收入有限，征收成本与对不适服役者的负担值得重新考虑。',
    '1月7日，财政部长向总理府主任拉默斯提交秘密急件，讨论向未服现役的适龄男性征收“兵役税”的方案。报告认为初期收入很小，工资代扣与识别纳税人将增加行政负担。\n\n报告还讨论不适服役者在求职中已受不利待遇的社会问题，要求再次向希特勒汇报。这是重新评估税制的呈文，不是当日开始征税。',
    'janGeTax', archiveEvidenceJan),
  recordJan('school-law-draft', 7, '政治', '教会事务部提出以纳粹意识形态统摄学校的法案', '德国 · 柏林 · 教会事务部与教育部',
    '凯尔与鲁斯特讨论帝国学校法，拟把纳粹教育原则扩展到各类学校、学段与课程。',
    '1月7日，教会事务部长凯尔向教育部长鲁斯特提出新的帝国学校法草案，鲁斯特当日表示同意。草案试图用纳粹意识形态统摄学校教学，并限制私立学校的地位。\n\n9日教育部又形成修改稿，13日举行部门协调会议。不同版本对“信仰学校”的措辞有分歧；草案拟写的4月1日施行日期不等于该法最终生效。',
    'janGeSchool', '官方文献集文件2a及编者注2：已读7日草案与9日修改稿，采用草案提出日，不把其拟定生效条款视为实施证据。'),
  recordJan('palestine-memo', 9, '外交', '外交部德国事务处提出限制犹太人迁往巴勒斯坦的意见', '德国 · 柏林 · 外交部',
    '备忘录从反犹立场质疑哈阿瓦拉安排，并建议重新评估与德国出口利益相连的移民政策。',
    '1月9日，外交部德国事务处形成备忘录，讨论犹太人迁往巴勒斯坦及哈阿瓦拉财产转移安排。文件以反犹观念为依据，提出是否继续通过出口联系促进移民、是否向英国表明立场等问题。\n\n这份意见是纳粹官僚反犹政策讨论的证据，文中的所谓世界性犹太阴谋不是事实。22日的部门回复与6月的后续指令分别形成，本条不把它们合成9日的正式禁令。',
    'janGePalestine', '官方文献集文件3a：已读1月9日署名备忘录。文件另含1月22日及6月材料，按各自日期处理；不采纳文书中的反犹阴谋论。'),
  recordJan('civil-service-objections', 10, '政治', '总理府官员对公务员法的越级报告条款提出异议', '德国 · 柏林 · 帝国总理府',
    '基利讨论党务报告与行政纪律的冲突，认为草案尚未具备提交内阁的条件。',
    '1月10日，基利向拉默斯提出公务员法草案意见，重点批评越过行政层级向纳粹党报告的安排，并讨论退休公务员兼有劳动收入时的扣减条款。\n\n他建议在主要争议解决前，不把草案提交1月26日内阁会议。意见维护的是纳粹体制内部的行政权限与纪律，不是恢复民主公务员制度的主张。',
    'janGeCivilDraft', archiveEvidenceJan),
  recordJan('freedom-radio', 10, '政治', '德国共产党在西班牙开播面向德国的反纳粹短波广播', '西班牙 · 马德里附近 · 波苏埃洛-德尔雷伊',
    '后来称为“德国自由广播29.8”的电台开始播音，为德国境内反纳粹听众提供消息。',
    '广播史研究将1月10日记为德国共产党在西班牙开始反纳粹短波播音的日期。西班牙共和国政府提供马德里附近的发射条件，节目编辑工作在瓦伦西亚等地进行。\n\n柏林艺术科学院馆藏说明确认1937年1月开始这类播音，但只给到月份，并把“德国自由广播29.8”的名称与4月后的人民阵线组织关系联系起来。本条用后来通行名称辨识电台，不把更晚的组织变化提前到首播日。',
    'janGeRadio', '定日依据为单一广播史研究；艺术科学院馆藏说明交叉支持1月开播及发射、编辑地点，只支持到月。首播录音与原节目单未核，首播日仍待原始广播档案复核。',
    ['janGeRadioArchive']),
  recordJan('citizenship-certificate', 11, '政治', '内政部要求修改帝国公民证书草案', '德国 · 柏林 · 帝国内政部',
    '普丰特纳记录对年龄、选举资格和海外德国人条件的调整要求。',
    '1月11日，普丰特纳向内政部宪法与立法部门发出记录，转述希特勒对帝国公民证书草案的意见：应保留既有选举年龄，并重新考虑海外德国人取得证书的条件。\n\n该项目置于纳粹种族化公民制度之中。编者注说明草案后来被搁置，不能据此认定德国当天实施了新的全国公民证书制度。',
    'janGeCitizen', archiveEvidenceJan),
  recordJan('national-labour-service', 11, '经济', '部长会议讨论农业辅助劳动与军队征召的冲突', '德国 · 柏林 · 帝国内政部',
    '全国辅助劳动服务方案遭遇财政成本、农业季节性用工和军事人力需求方面的反对。',
    '1月11日，内政部举行部门负责人会议，讨论另设“全国辅助劳动服务”的方案。军方反对把可能接受军事训练的人力交给新组织，财政部长也质疑常设干部体系的成本。\n\n与会者讨论以季节性收获援助、现有劳动服务和较灵活组织替代庞大新机构。这是劳动力配置和财政问题的讨论，不能写成当天已经全面征集新劳工。',
    'janGeLabour', archiveEvidenceJan),
  recordJan('morocco-assurance', 11, '外交', '希特勒向法国大使作出不侵犯西属摩洛哥的保证', '德国 · 柏林',
    '在德国部队登陆的传闻引起危机后，希特勒向弗朗索瓦-蓬塞作出声明。',
    '德国年表将1月11日记为希特勒在外交使团新年接待时向法国大使弗朗索瓦-蓬塞作出保证的日期。次日美国大使布利特的电报记录，法国国务部长肖当欢迎希特勒的声明，并认为危机可以结束。\n\n1月11日另一份电报还记载，法国总统勒布伦承认法方没有德国军事单位登陆的确实消息。因此本条记录外交声明，不把此前媒体报道的登陆传闻写成已证实军事行动。',
    'janGeMorocco', '同期FRUS文件127支持声明已作出，文件122支持法方对登陆消息的质疑；具体11日会面日期来自德国逐日年表，德法原始会谈记录未核。声明不等于永久履行承诺。',
    ['janGeMoroccoCheck', 'janGeChronology']),
  recordJan('youth-employment', 12, '社会', '劳动部召开青少年劳动保护法草案协调会议', '德国 · 柏林 · 帝国劳动部',
    '会议讨论童工、休息时间、学徒及节假日劳动等规则，多项问题仍有分歧。',
    '1月12日10时，劳动部就青少年劳动保护法草案召集部门会议。参与者讨论童工禁止原则、家庭劳动例外、连续休息时间、餐饮和面包行业学徒的劳动条件。\n\n会议记录保留了不同部门的修订要求与保留意见。保护性条款与纳粹劳工组织背景并存，本条不把审议中的草案当作当天已经生效的劳动法。',
    'janGeYouthWork', archiveEvidenceJan),
  recordJan('ballet-film', 12, '文化', '喜剧电影《芭蕾女孩》在德国上映', '德国 · 电影院',
    '卡雷尔·拉马奇执导，安妮·翁德拉和维克托·施塔尔出演，以柏林剧场生活为题材。',
    '电影资料将《芭蕾女孩》（Ein Mädel vom Ballett）的德国上映日记为1月12日。拉马奇执导，翁德拉与施塔尔出演，剧情围绕一位渴望登台的年轻女子与剧场情感纠葛展开。\n\n故事背景是约1900年的柏林，不是1937年当日的真实剧场事件。本条记录影片上映，制作年份、故事年代与放映日期分开。',
    'janGeBallet', '单一电影资料库：已读Moviepilot条目，明确Kinostart 12.01.1937；未见原始放映广告，首映影院及场次不补写。'),
  recordJan('school-law-conference', 13, '政治', '教育部协调学校法与宗教课程条款', '德国 · 柏林 · 帝国教育部',
    '部门代表会议就学校法及实施条例形成暂定文本，部分代表保留本部门最终意见。',
    '1月13日中午，教育部举行学校法草案协调会议。会议逐条讨论学校性质与宗教课程安排，对是否保留“德国人民的宗教与道德感受”一句产生争议。\n\n参会者对修改稿给出附保留意见的同意，并约定提出异议的期限。此后党务机构继续反对相关宗教措辞，不能把会议中的暂定一致写成全部部门最终接受。',
    'janGeSchool', '官方文献集文件2c：已读会议记录，明确13日12时开会、14时15分结束；记录中的“保留异议”与正式批准分开。'),
  recordJan('goering-arrives-rome', 13, '外交', '戈林抵达罗马，展开与意大利领导人的接触', '意大利 · 罗马',
    '访问名义上非正式，西班牙内战与德意合作成为随后会谈的重要议题。',
    'FRUS对1月16日电报的编者注明确记载，戈林于1月13日抵达罗马。电报随后报道他与墨索里尼进行了长时间谈话，主要涉及西班牙局势，结果还需向柏林通报。\n\n本条日期只落在抵达与访问开始，不把16日电报所回顾的全部会谈固定为13日，也不把外交接触写成已经签署援助协议。',
    'janGeGoering', '官方外交文献集：抵达日来自文件129编者注3，会谈背景来自电报全文；准确会谈日、协议文本未提供，未补写。'),
  recordJan('hamburg-ministers', 14, '政治', '部长协调会议把领土调整缩减为大汉堡方案', '德国 · 柏林 · 帝国内政部',
    '会议放弃更广泛的地区重组方案，集中讨论汉堡、吕贝克、奥伊廷等相连地区。',
    '联邦档案文献集对1月14日部门负责人会议的记载表明，与会者决定放弃较大和较小的全面地区重组方案，转而只提交大汉堡及直接相关地区调整。\n\n会议把方案与动员和四年计划的需求相联系，并讨论吕贝克、奥伊廷划入石勒苏益格-荷尔斯泰因。此时仍是立法准备，地区归属不会因这场会议立刻改变。',
    'janGeHamburgDraft', '文件11编者注转录教会事务部所记14日会议内容；已读该引文，原完整会议记录未校。采用会议日，26日批准与4月实施另行区分。'),
  recordJan('adolf-hitler-schools-decree', 15, '政治', '希特勒允许拟建的纳粹选拔学校使用其名字', '德国 · 柏林',
    '莱伊与席拉赫的学校方案获得命名许可，学校控制权随后引发教育部门争执。',
    '1月15日，希特勒签署命名声明，允许拟建、作为纳粹党政治干部训练预备学校的学校使用“阿道夫·希特勒学校”之名。\n\nPS-2653文献保存了这项声明及17日莱伊、席拉赫提出的原则。命名许可不等于学校当天已经开学；该文献另记首批班级在4月开放，不能把4月活动移入1月。',
    'janGeAhs', '已读纽伦堡文献PS-2653转录及总理府文件17相关注释，两者相互核对。哈佛目录提示文本副本不完整；只采用当前转录明确支持的1月内容。',
    ['janGeAhsLetters'], ['hitler']),
  recordJan('stock-law-explanation', 15, '经济', '司法部长提交股份公司法草案的原则说明', '德国 · 柏林 · 帝国司法部',
    '说明提出保留股份公司形式，同时把适用重点放在较大企业并强化企业领导责任。',
    '1月15日，司法部长就股份公司法内阁草案提交说明，主张继续保留股份公司这种筹集资本的形式，但将其主要限定于大企业，并调整公司机关之间的权限。\n\n文本讨论最低资本、董事会与监事会、利润分配等规则。26日内阁通过草案，法律随后署日为1月30日；本条仅记15日说明形成，不把它写成当日生效。',
    'janGeSharesDraft', archiveEvidenceJan, ['janGeCabinet26']),
  recordJan('enabling-law-preparation', 16, '政治', '内政部准备由国会延长政府立法授权', '德国 · 柏林 · 帝国内政部',
    '普丰特纳报告希特勒希望在1月30日国会会议解决授权法到期后的立法程序。',
    '1月16日，普丰特纳向内政部长弗里克报告与拉默斯的联系：希特勒认为有必要澄清授权法期限结束后的立法依据，并考虑由1月30日国会会议作出决定。\n\n报告反映的是内部准备与宪法形式问题。23日还有一份全面立法程序草案，26日内阁最终选择先延长既有授权；不能把16日意见写成国会已表决。',
    'janGeEnablingDraft', archiveEvidenceJan, ['janGeLegislationDraft', 'janGeCabinet26']),
  recordJan('war-economy-dispute', 16, '军事', '战争经济参谋机构要求解决动员准备的权限冲突', '德国 · 柏林 · 帝国战争部',
    '秘密备忘录批评军事与经济机构的分歧，主张军事需求在战争经济中居于优先地位。',
    '1月16日，战争经济参谋机构形成秘密备忘录，指出战争经济条例的制定受到战争部与战争经济全权机构之间的权限争议阻碍。\n\n文件讨论军备企业的界定、原料配置、工业组织与战争准备，并要求加快解决问题。这证明战争经济准备及内部冲突存在，不能据此认定德国当天发动了战役或完成了全部动员。',
    'janGeWarEconomy', archiveEvidenceJan),
  recordJan('jewish-tax-scheme', 17, '经济', '财政部讨论对犹太人加征歧视性税负的方案', '德国 · 柏林 · 财政部 → 内政部',
    '赫丁致施图卡特的秘密信讨论取消税收优惠、提高负担及可能实施日期。',
    '1月17日，财政部官员赫丁向内政部施图卡特发送秘密信，研究对犹太人实施特殊税收负担的可能方式，包括取消部分所得税优惠等方案。\n\n信件同时讨论行政准备及外国报复措施的可能性。这是纳粹反犹经济迫害的政策筹划，并非当天已有一项全国新税全面征收；也不能与1938年11月的犹太人财产罚款混同。',
    'janGeJewishTax', archiveEvidenceJan),
  recordJan('ahs-principles', 17, '政治', '莱伊与席拉赫公布希特勒学校的六项原则', '德国 · 慕尼黑',
    '声明把学校列为希特勒青年团单位，并将监督权交给纳粹党大区领导人。',
    '1月17日，莱伊与席拉赫联合署名提出希特勒学校的六项原则，规定学校属于希特勒青年团、通常招收12岁且经青年组织推荐的男孩，教学训练不收费。\n\n声明把课程、教师与监督权置于党和青年组织体系中。其声称机会平等的措辞属于纳粹宣传，学校以政治筛选与体制内干部培养为目标；实际开课属于后来的活动。',
    'janGeAhs', 'PS-2653转录与总理府文件17编者注交叉核对，署日为慕尼黑17.1.1937。签署声明日、报纸刊出日及开学日分开。',
    ['janGeAhsLetters']),
  recordJan('berlin-office-options', 18, '政治', '内政部就柏林改建机关提出两种组织文本', '德国 · 柏林 · 帝国内政部 → 帝国总理府',
    '梅迪库斯致基利的函件比较单设专员与设置帝国最高机关两种方案。',
    '1月18日署日的梅迪库斯函件，讨论柏林建筑改造专员如何设置及其与市政府的权限关系，提出两种措辞版本，并质疑改建权过度分散或重叠。\n\n编者注提醒，函件预印件已在更早日期流转，因此18日是文书正式署日，不能断言讨论或起草全都始于当天。施佩尔1月30日任命是后续正式行为。',
    'janGeBerlinDraft', '官方文献集文件13：正文、署日与编者注互相对读。预印件流转早于正式署日，采用18日文书而不另造起草时刻。'),
  recordJan('legislation-procedure-meeting', 19, '政治', '部门代表讨论由希特勒主导帝国立法的程序', '德国 · 柏林 · 帝国内政部',
    '会议比较国会、政府和个人立法的不同文本，并讨论向各部长授予立法权的风险。',
    '1月19日，内政部与总理府、司法部等部门代表讨论未来帝国立法程序。方案考虑希特勒、政府、国会之间的形式关系，以及能否向单个部长转授立法权限。\n\n会议记录本身承认权力下放可能造成立法分裂。它是独裁体制内对法律形式的讨论，不是通过了一部新的国家宪法。',
    'janGeLegislationMeeting', archiveEvidenceJan),
  recordJan('school-concordat-objection', 20, '政治', '交通部长以违背政教协定为由反对学校法草案', '德国 · 柏林 · 交通部 → 帝国总理府',
    '埃尔茨-吕本纳赫认为草案对宗派学校与教会私校的处理触及1933年政教协定。',
    '1月20日，交通部长埃尔茨-吕本纳赫向总理府正式提出异议，认为帝国学校法草案没有妥善处理政教协定保障的宗派学校及宗教团体私校权利。\n\n他指出，不能仅以部长有权许可例外来消除法律冲突。异议反映政权内部及政教关系的争议，不表示纳粹政府当日放弃学校控制政策。',
    'janGeSchoolObjection', archiveEvidenceJan),
  recordJan('social-insurance', 21, '社会', '劳动部与德国劳工阵线讨论社会保险重组', '德国 · 柏林 · 罗伯特·莱伊处',
    '会议对给付条件、缴费关联与事故保险形成部分共识，统一机构与新增税负仍未解决。',
    '1月21日，劳动部代表与德国劳工阵线领导人莱伊讨论社会保险重组。会议同意给付应与工作期间的工资和缴费年限相联系，并保留由雇主缴费的事故保险。\n\n把所有保险合并为单一组织、扩大覆盖面及是否设置特别社会税等问题仍悬而未决。本条记录政策协调，不把会谈写成一项已经普遍适用的新保险制度。',
    'janGeInsurance', archiveEvidenceJan),
  recordJan('rust-protests-ahs', 21, '政治', '教育部长要求撤回党组织单方面公布的学校原则', '德国 · 柏林 · 教育部 → 纳粹党组织领导机构',
    '鲁斯特致莱伊的信主张学校管理权属于教育部，要求先确认部门权限。',
    '1月21日，鲁斯特向莱伊发出秘密急件，指责未经教育部同意在报纸公布希特勒学校原则，要求撤回声明并确认教育部长对学校组织、领导与监督的权限。\n\n莱伊22日答复、鲁斯特25日再函，争执后来提交希特勒。三份信件各有日期，不能由此补写每天都有一次正式会议。',
    'janGeAhsLetters', '官方文献集文件17a：已读21日信件及后续往返材料。仅把21日抗议信作为本条定日活动，后续日期在正文交代。'),
  recordJan('palestine-reply', 22, '外交', '外交部政治司主张在内部限制对巴勒斯坦移民的支持', '德国 · 柏林 · 外交部',
    '政治司回应9日意见，建议内部措施而非公开外交行动，并要求听取贸易部门意见。',
    '1月22日，外交部政治司就9日德国事务处备忘录作出回复，从反犹立场主张限制促进犹太人迁往巴勒斯坦的安排，但反对公开宣传或外交行动，倾向内部处理。\n\n回复建议另询贸易部门；6月才有更后续的外交指令。本条是不同部门的政策意见，不把它写成22日哈阿瓦拉机制已全部终止，也不采纳其反犹论断。',
    'janGePalestine', '官方文献集文件3b：已读22日署名回复；不同部门意见与随后指令区分，原件扫描未校。'),
  recordJan('legislation-draft', 23, '政治', '新的帝国立法程序草案提交内阁准备审议', '德国 · 柏林',
    '草案试图规定法律由希特勒在政府讨论后颁布，国会是否参与由其决定。',
    '1月23日，一份“帝国立法法”草案形成内阁提交文本，拟把立法权集中于希特勒，并规定部长提案、法律签署公布和条约处理程序。\n\n草案写有拟定1月30日施行条款，但26日内阁会议没有采纳这条路线，而选择延长原授权法。草案中的日期不能被当作正式生效的证据。',
    'janGeLegislationDraft', archiveEvidenceJan, ['janGeCabinet26']),
  recordJan('water-associations', 23, '经济', '水利与土地协会法草案以四年计划需求提出说明', '德国 · 柏林',
    '草案理由把水土改良、农业增产和工业污水处理放入同一制度安排。',
    '1月23日，水利与土地协会法内阁草案的理由说明提出，以统一组织规则支持排水、土地改良、防洪和工业污水处理，并将这些工作与四年计划的粮食及工业生产目标相联系。\n\n说明是制度设计的依据，不表示所有工程已经开工或产量已增加。后续法律进程属于后来的日期，不移入本条。',
    'janGeWater', archiveEvidenceJan),
  recordJan('rembrandt-opera', 23, '文化', '克勒瑙歌剧《伦勃朗》在柏林与斯图加特首演', '德国 · 柏林与斯图加特',
    '丹麦作曲家保罗·冯·克勒瑙的歌剧以荷兰画家伦勃朗的生活为题材。',
    '1月23日，《伦勃朗》（Rembrandt van Rijn）在柏林国家歌剧院与斯图加特举行双城首演。作品由保罗·冯·克勒瑙创作，以17世纪荷兰画家的生活为题材。\n\n巴登—符腾堡州档案馆保存斯图加特演出相关的6张底片和1张照片，目录给出同一日期。双城首演地点来自歌剧资料库，原演出节目与报纸评论尚未逐一校读。',
    'janGeRembrandt', '官方演出照片目录与Operone相互核对：档案E 18 III Bü 334支持斯图加特及23日，双城首演由歌剧资料库补充；未把作品剧情当作1937年事件。',
    ['janGeOpera']),
  recordJan('school-justice-conference', 25, '政治', '司法部再次协调学校法与政教协定的争议', '德国 · 柏林 · 帝国司法部',
    '会议继续讨论宗教课程、宗派学校及草案与协定的相容性。',
    '1月25日9时30分，司法部召开学校法草案协调会议。教育部和教会事务部代表解释草案与政教协定的关系，并讨论宗教课程参与、退出及监护人的决定权。\n\n会议仍存在尚未澄清的问题，不能把部门的相容性论证当作教廷已认可，更不能把协调会当作学校法已经颁布。',
    'janGeSchoolConference', archiveEvidenceJan),
  recordJan('luther-hull-trade', 25, '经济', '德国大使汉斯·路德向赫尔要求重启贸易协定讨论', '美国 · 华盛顿',
    '路德主张重新考虑德国此前的贸易提案，赫尔强调最惠国与平等待遇原则。',
    '1月25日，德国驻美大使汉斯·路德会见国务卿赫尔，介绍德国经济状况并要求恢复此前的贸易协定讨论。赫尔表示双边协定须与平等待遇和最惠国原则相结合。\n\n赫尔只承诺重新查看案卷，评估可能的下一步。会见记录不能证明美德当天已经恢复正式谈判或签署协定；大使对经济好转的评价属于其立场。',
    'janGeTrade25', '单一同期会谈备忘录：已读FRUS第二卷文件248全文，署1月25日；德方经济评价、美方答复与实际协议分别表述。'),
  recordJan('civil-service-law', 26, '政治', '内阁通过统一公务员法，强化对希特勒的效忠', '德国 · 柏林 · 帝国总理府',
    '公务员法统一各地规则，在纳粹体制中重申效忠与报告义务；公报于次日刊出。',
    '1月26日16时15分开始的内阁会议通过德国公务员法草案，讨论并修改了公务员报告涉及纳粹党事务的程序。会议说明把对希特勒的忠诚放在制度中心。\n\n法律署日为26日，27日《帝国法律公报》第9号刊出，施行属于随后阶段。不能把它简化成“26日起犹太人在所有私人办公室一律不得工作”：公务员制度与全部私人就业并不是同一范围。',
    'janGeCabinet26', '已读内阁文件21第1项，数字图书馆的埃森市档案馆公报目录交叉支持26日法律、27日刊出。原公报全32页未逐页校读，不扩写无法直接核验的全部条款。',
    ['janGeCivilGazette']),
  recordJan('greater-hamburg-approval', 26, '政治', '内阁通过大汉堡与地区调整法案', '德国 · 柏林；涉及汉堡、吕贝克等地',
    '法案安排扩大汉堡地区及相关行政调整，批准与地区正式移交分属不同日期。',
    '1月26日内阁会议通过“大汉堡与其他地区调整”法案，涉及汉堡扩展，以及吕贝克、奥伊廷、威廉港与吕斯特林根等地的行政关系。\n\n本条记录内阁批准，相关地区正式调整在4月实施。不能把讨论、批准和接管写成同一天，也不能说吕贝克在1月26日已经完成行政移交。',
    'janGeCabinet26', '官方文献集文件21第3项与文件11及其注释交叉核对。采用26日批准；具体生效和移交属于4月，未在1月新增事件。',
    ['janGeHamburgDraft']),
  recordJan('stock-law-approval', 26, '经济', '内阁通过新的股份公司法草案', '德国 · 柏林 · 帝国总理府',
    '会议批准资本门槛与公司机关规则，法律随后署日为1月30日。',
    '1月26日，内阁审议并通过股份公司法草案，明确支持面向较大资本公司的政策方向，并讨论管理层报酬与企业社会支出之间的关系、监事会人数等规定。\n\n这是26日草案批准；正式法律署1月30日，实际施行又在后。不能把提交说明、内阁通过、法律公布与企业立即转换为新制度混成一次活动。',
    'janGeCabinet26', '官方文献集文件21第5项与文件8交叉核对，正文直接支持26日批准。有关资本数字属于草案规则，不作为当天所有公司实有资本的统计。',
    ['janGeSharesDraft']),
  recordJan('enabling-extension-choice', 26, '政治', '内阁放弃全面立法程序法，选择延长授权法', '德国 · 柏林 · 帝国总理府',
    '希特勒认为暂时彻底排除国会在政治上不宜，内阁改采延长1933年授权的路线。',
    '1月26日，希特勒在内阁审议新立法程序法时表示，考虑对外影响，当前更适合延长既有授权法，待以后制定新的国家基本法时再处理全面立法程序。\n\n内阁接受这一意见。这是保持独裁权力同时保留国会法律形式的策略选择；国会正式延长授权仍发生在30日，不提前记为26日。',
    'janGeCabinet26', '官方文献集文件21第4项及弗里克所记希特勒发言。会议转录中有“1934年3月”误写，按1933年授权法原件及30日延长法核对，不沿用误年。',
    ['janGeEnablingLaw']),
  recordJan('justice-frank-meeting', 27, '政治', '司法部长与汉斯·弗兰克讨论党在刑法改革中的权限', '德国 · 柏林 · 拉默斯住所',
    '居特纳记录弗兰克提出党内刑法主导权及参与公证员任命的要求。',
    '居特纳1月28日备忘录明确追述，27日16时他在拉默斯住所与汉斯·弗兰克会谈。弗兰克提出自己获党内刑法审议主导权的说法，并要求法律工作者组织参与公证员任命。\n\n居特纳次日向赫斯核实，对方否认把党的代表权限交给弗兰克。可核实的是这次争执与会谈，不能把弗兰克的说法写成已经生效的权限移交。',
    'janGeJustice', '单一当事官员备忘录：文件22署28日，但正文明确会谈为27日16时。采用追述的会谈日，声明内容与随后否认分别处理。'),
  recordJan('gleisdreieck', 27, '文化', '柏林地铁题材电影《轨道三角地》首映', '德国 · 柏林 · 动物园乌法宫',
    '罗伯特·A·施特姆勒执导的影片以地铁调度员、家庭关系和犯罪故事为中心。',
    '1月27日，《轨道三角地》（Gleisdreieck）在柏林动物园乌法宫首映。影片围绕地铁调度员与一位年轻女子的关系、家人反对及犯罪情节展开，并在柏林地铁线路与车站取景。\n\n电影制作跨1936—1937年。它提供当时城市交通与大众文化的影像材料，剧情人物的经历不能视为当天真实社会案件。',
    'janGeGleisdreieck', '单一专业电影史放映说明：已读柏林电影目录，明确Uraufführung 27. Januar 1937。其片目注明转引filmportal，后者当前未成功访问；原始首映广告未核。'),
  recordJan('hess-justice-call', 28, '政治', '赫斯向司法部长澄清党对刑法草案的代表权限', '德国 · 柏林 · 电话会谈',
    '赫斯否认把唯一代表权交给弗兰克，确认仍由自己代表党处理刑法草案。',
    '1月28日中午，居特纳与赫斯通话，核实前一天弗兰克对党内权限的说法。赫斯表示弗兰克只是收集来自党内的建议并向他报告，并非取代他成为政府草案的党方代表。\n\n居特纳当日形成书面记录。该材料反映纳粹党和国家司法机构之间的权限争执，不是已经通过新刑法，也不据此断言弗兰克所有职务发生改变。',
    'janGeJustice', '文件22第II部分：已读28日电话会谈记录。27日会见与28日澄清是两个明确活动，未将同一通话重复计数。'),
  recordJan('spain-nonintervention', 28, '外交', '德国代表参与西班牙海陆监督方案的非干预讨论', '英国 · 伦敦 · 非干预委员会',
    '方案拟检查赴西班牙船只并由各国海军分区巡逻，尚需各国政府进一步指示。',
    '1月28日，伦敦非干预委员会讨论限制赴西班牙志愿人员、海运检查和沿岸巡逻方案。美国代办次日电报记载，德国与意大利海军拟在地中海区域参与监督。\n\n委员会决定把问题交回各国政府取得指示，葡萄牙边界监督、法国巡逻对象和苏联海军参与仍有分歧。拟定的德国巡逻分区不能写成28日已经开始执行。',
    'janGeSpainControl', '单一同期外交电报：已读FRUS第一卷文件138全文，电报署29日、明确报告“昨天”的会议，采用会议日28日。外国外交官对德方态度的评价不作为履约证据。'),
  recordJan('green-week', 29, '经济', '戈林出席柏林绿色周农业展览开幕', '德国 · 柏林 · 绿色周展览',
    '农业与家政展示被纳粹政权纳入自给政策宣传，戈林与达雷参观“节约的主妇”展区。',
    '联邦档案馆提供的照片及说明记载，1月29日戈林为柏林绿色周揭幕，并与农业领导人达雷参观德国妇女组织的“节约的主妇”展区，试尝生食材料制作的涂抹食品。\n\n展览体现农业、家庭消费与政权自给宣传之间的联系。馆藏旧说明含后来的政治评价，本条只采用其明确的日期、人物和参观活动，不把图片说明当作展览全部政策效果的证明。',
    'janGeGreenWeek', '官方馆藏照片副本与随附说明：已读Bild 183-C01410的原说明、拍摄日期和馆藏出处。通过联邦档案馆向Wikimedia提供的副本核验，档案馆现站未成功打开；说明本身可能有偏见。'),
  recordJan('speer-appointed', 30, '政治', '施佩尔被任命为柏林建筑总监', '德国 · 柏林',
    '新机构直接隶属希特勒，取得首都大规模建筑改造的规划主导权。',
    '1月30日，希特勒签署设置柏林建筑总监的命令，并任命阿尔伯特·施佩尔担任该职。联邦档案馆R 4606机构沿革说明，新机关直接隶属希特勒，改变首都建设规划的原有权限配置。\n\n这是机构建立和任命行为，不能把后来形成的全部“日耳曼尼亚”规划及拆迁结果都提前到任命当天。',
    'janGeBerlinOffice', '官方机构沿革与总理府文件13编者注相互核对：后者明确27日准备完成、30日签署任命，公报I第103页；原任命令扫描未逐字校读。',
    ['janGeBerlinDraft'], ['hitler']),
  recordJan('nobel-prohibition', 30, '文化', '希特勒禁止德国人接受诺贝尔奖，并设立替代奖项', '德国 · 柏林',
    '禁令是对奥西茨基获和平奖的报复，德国国家艺术与科学奖被用作替代。',
    '科学史研究把禁止德国国民接受诺贝尔奖的命令记为1月30日，并介绍以德国国家艺术与科学奖替代国际奖项的安排。诺贝尔奖官方资料与马克斯·普朗克学会均确认1937年禁令及其与奥西茨基获奖的关联。\n\n奥西茨基获的是1935年度和平奖，授奖宣布与典礼在1936年；不能写成1937年获奖。替代奖项的首批颁授发生在后来，本条不把首批得奖者名单变成当天已领奖。',
    'janGeNobelStudy', '日期依赖克劳福德研究的可检索正文节选；全文和1937年原令未校。诺贝尔官方及马克斯·普朗克学会支持禁令年份与缘由，不单独支持30日；保留原令待核说明。',
    ['janGeNobel', 'janGeButenandt'], ['hitler']),
  recordJan('germany-netherlands-football', 31, '文化', '德国国家足球队在杜塞尔多夫与荷兰2比2战平', '德国 · 杜塞尔多夫 · 莱茵体育场',
    '莱纳和范斯潘东克各入两球，荷兰队在比赛末段扳平。',
    '1月31日，德国与荷兰在杜塞尔多夫莱茵体育场进行国际友谊赛，最终2比2。德国足协官方记录列出莱纳为德国队两次进球、范斯潘东克为荷兰队两次进球。\n\n官方数据库给出7万观众，部分通行年表记6.2万，观众人数存在差别，因此正文不取唯一精确人数。数据库显示的00:00是占位时间，不认定比赛在午夜开球。',
    'janGeFootball31', '德国足协官方赛事数据库支持31日、地点与2比2比分；观众数与其他年表不一致，已保留分歧。00:00不作为历史开球时刻。',
    ['janGeChronology']),
]

// ===== 1 月内联条目（原 january1937.ts germany 块，共 4 条） =====
const janInlineGeSources = {
  ...germanyJanuarySources,
  janCabinet1937: { name: '哈佛法学院 · 纽伦堡审判文献：1937年1月帝国内阁会议', url: 'https://nuremberg.law.harvard.edu/documents/1361-article-on-a-meeting?mode=text' },
  janGermanyCup: { name: '沙尔克04 · 俱乐部荣誉（1936年德国杯决赛）', url: 'https://schalke04.de/en/club/portrait-history/honours/' },
  janGermanyNavy: { name: '《The Argus》1937年1月5日 · 德国军舰扣押西班牙商船', url: 'https://trove.nla.gov.au/newspaper/article/55578003' },
  janGermanyNavy2: { name: '《The Argus》1937年1月5日 · 西班牙战争可能扩大', url: 'https://trove.nla.gov.au/newspaper/article/170260717' },
  janHitler1937: { name: '联邦档案馆 ·《帝国总理府档案》导言（1937年1月30日国会演说）', url: 'https://aktenreichskanzlei.bundesarchiv.de/band/arh04/einleitung' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineGeSources,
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
const overseasJanInline = (country: CountryId, item: HistoryEvent): HistoryEvent => ({
  ...item, country, entities: [...new Set([country, ...item.entities.filter(id => id !== 'china')])],
})
const janInlineGeEvents: HistoryEvent[] = [
  overseasJanInline('germany', recordJanInline('germany-navy', 1, '军事', '德国军舰在西班牙北岸拦截共和国商船', '西班牙 · 坎塔布连海岸',
    '“柯尼斯堡”号迫使“索通”号搁浅，“施佩伯爵”号扣押“阿拉贡”号；西班牙政府称之为侵略行为。',
    '为报复德国商船“帕洛斯”号此前在毕尔巴鄂被扣，德国海军在1937年1月1日加强了对西班牙共和国航运的压力。“柯尼斯堡”号在桑坦德附近迫使西班牙商船“索通”号搁浅，“施佩伯爵”号（Admiral Graf Spee）则拦截了运送食品的“阿拉贡”号，并将其押往国民军控制的港口。\n\n西班牙共和国政府称这些行动是“侵略和战争行为”。德国方面表示，只要“帕洛斯”号的货物得到赔偿，就可以释放“阿拉贡”号；西班牙拒绝。此后德国军舰又扣押了“马塔·洪克拉”号。本条记录的是海军报复行动，不等于德国对西班牙宣战。',
    [], [], 'janGermanyNavy', {
      date: '1937年1月1日',
      references: ['janGermanyNavy2'],
      evidenceNote: '1937年1月5日澳大利亚报纸报道“索通”号搁浅、“阿拉贡”号被扣押及“马塔·洪克拉”号被扣；舰名与地点以同期报道为准，具体时刻未见。',
    })),
  overseasJanInline('germany', recordJanInline('germany-cup', 3, '文化', '德国足球杯决赛在柏林举行，莱比锡2比1击败沙尔克', '德国 · 柏林 · 奥林匹克体育场',
    '约7万名观众到场，VfB莱比锡夺得1936年德国杯。',
    '1937年1月3日，1936年德国足球杯（Tschammerpokal）决赛在柏林奥林匹克体育场举行，VfB莱比锡以2比1击败沙尔克04，约7万名观众到场。沙尔克04的俱乐部荣誉表把这场决赛记为1936年德国杯亚军。\n\n这项赛事由纳粹体育机构以“Tschammer”命名，体育比赛处在纳粹统治的社会环境中；本条只记录比赛结果与日期，不把体育组织等同于普通民间协会。',
    [], [], 'janGermanyCup', {
      date: '1937年1月3日',
      references: ['janGeCup'],
      evidenceNote: '沙尔克04官方比赛档案明确记“Finale, 03.01.1937, Berlin”、莱比锡2比1沙尔克及70,000名观众；赛事年度1936与实际决赛日期1937年1月3日分开。',
    })),
  overseasJanInline('germany', recordJanInline('germany-hitler-speech', 30, '政治', '希特勒在国会发表四周年的演说，国会延长授权法', '德国 · 柏林 · 克罗尔歌剧院',
    '希特勒否认凡尔赛条约战争责任条款的约束，国会把《授权法》延长至1941年4月1日。',
    '1937年1月30日，希特勒在柏林克罗尔歌剧院向国会发表纪念“夺取政权”四周年的演说。他声称撤回德国对《凡尔赛条约》战争责任条款的承认，并宣布取消帝国银行与铁路仍受的国际约束。同日，国会把1933年《授权法》延长至1941年4月1日，使政府得以继续不经国会制定法律。\n\n条约宣示不等于国际上自动承认其全部法律效果；银行与铁路的具体法律调整属于2月10日。演说中的“和平”及“没有流血”的说法属于纳粹宣传，与扩军、政治镇压和干涉西班牙的实践分开。',
    ['hitler'], ['german-reichstag'], 'janHitler1937', {
      date: '1937年1月30日',
      actions: [aJanInline('hitler', '发表演说，宣布不再受凡尔赛条约相关条款约束。'), aJanInline('german-reichstag', '通过延长《授权法》四年的决定。')],
      references: ['janGeEnablingLaw', 'janGeSpeech'],
      evidenceNote: '联邦档案馆导言、大学保存的同期演说英文转录及延长法转录相互核对；法律明确期限为1941年4月1日。未逐字校读演说德文原刊，宣传断言不作为事实。',
    })),
  overseasJanInline('germany', recordJanInline('germany-cabinet', 30, '政治', '希特勒在帝国内阁会上向非党员部长授予金质党徽', '德国 · 柏林 · 帝国总理府',
    '17时举行的内阁纪念会议在国会演说之后，希特勒向阁员和高级官员授予纳粹党金质党徽。',
    '1月30日17时，希特勒召开帝国内阁纪念会议，向此前不是党员的阁员及若干高级军政人员授予金质党徽。《人民观察家报》的报道把这与部分阁员入党相联系。\n\n编者注说明，部分受奖者将它理解为勋章授予，党方却视为正式入党并要求缴纳党费，不能仅凭党徽推断各人的既往党籍。交通部长埃尔茨-吕本纳赫拒绝接受，并在当天致希特勒的信中以教会受到攻击为由请求辞职；辞职获准属于2月2日，不作为1月事件另计。会议时间按官方文献集所记17时，位于国会演说之后。',
    ['hitler'], [], 'janCabinet1937', {
      date: '1937年1月30日',
      actions: [aJanInline('hitler', '在内阁会议上向非党员部长授予金质党徽。')],
      references: ['janGeCabinet30', 'janGeRefusal'],
      evidenceNote: '联邦档案馆文件23明确“30. Januar 1937, 17 Uhr”，转录31日《人民观察家报》并说明勋章与入党的不同理解；文件24刊30日埃尔茨拒绝入党和请求辞职的信。已读转录，原报及纽伦堡证词原页未校读。',
    })),
]
// ===== 2 月（原 germanyFebruary1937.ts） =====
// February 1937 in Nazi Germany: the Four Year Plan reaches into agriculture,
// prisons and party-state administration, while rearmament and propaganda
// shape economic and cultural policy.
const archiveFeb = (number: number, name: string) => ({
  name: `德国联邦档案馆 ·《帝国总理府档案》1937年文件${number}：${name}`,
  url: `https://aktenreichskanzlei.bundesarchiv.de/dokument/arh04d${String(number).padStart(3, '0')}`,
})
const germanyFebruarySources = {
  febGeTourism: archiveFeb(26, '官方促进旅游业'),
  febGeFarm: archiveFeb(27, '四年计划小内阁会议：农业增产'),
  febGePrisoners: archiveFeb(34, '司法代表与希姆莱谈囚犯劳动'),
  febGePartyState: archiveFeb(35, '四年计划中国家与党的任务分工'),
  febGeSchool: archiveFeb(43, '帝国学校法草案'),
  febGeSalute: { name: 'Wikipedia · February 1937（里宾特洛甫向乔治六世行礼事件）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febGeAutoShow: { name: 'Wikipedia · February 1937（希特勒为柏林汽车展揭幕）', url: 'https://en.wikipedia.org/wiki/February_1937' },
}

type SourceIdFeb = keyof typeof germanyFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdFeb, evidenceNote: string,
  references: SourceIdFeb[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `feb37-ge-${id}`, year: 1937, month: 2, country: 'germany', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyFebruaryEvents: HistoryEvent[] = [
  recordFeb('ribbentrop-salute', 4, '外交', '里宾特洛甫在伦敦向乔治六世行纳粹礼', '英国 · 伦敦',
    '德国驻英大使以纳粹举手礼迎接英国国王，场面一度尴尬。',
    '2月4日，德国驻英国大使约阿希姆·冯·里宾特洛甫在伦敦向英国国王乔治六世行纳粹举手礼。据当时报道，国王正伸手准备握手，险些被对方的动作碰到。\n\n这一失仪举动发生在英德关系敏感、德国要求归还殖民地的背景下，成为外交礼仪与纳粹政治姿态的公开插曲。具体细节来自事件汇编与同期报纸，不能据此推断英国政府的正式反应。',
    'febGeSalute',
    '事件日期与经过见1937年2月事件汇编及所引同期报纸；德国外交部档案与英国宫廷记录未逐条核对。',
    [], []),
  recordFeb('tourism-promotion', 7, '经济', '旅游事务官员致函宣传部谈官方旅游促进', '德国 · 柏林',
    '帝国旅游委员会副主席向宣传部说明官方促进旅游业的安排。',
    '2月7日，帝国旅游委员会副主席致函帝国国民教育与宣传部部长，说明官方促进德国旅游业的事务。信中称希特勒在此前几天曾与他详细交谈，讨论旅游宣传与设施建设。\n\n这封信反映纳粹政权把旅游、交通与对外形象纳入国家宣传和经济安排。信件的具体建议与最终执行情况未在正文展开，不能把一次汇报写成政策已经落地。',
    'febGeTourism',
    '联邦档案馆《帝国总理府档案》第26号文件，已读信件正文与编者标注；旅游促进的预算、线路与实施结果未逐项核对。',
    [], []),
  recordFeb('farm-council', 11, '经济', '四年计划小内阁讨论农业增产', '德国 · 柏林',
    '戈林主持四年计划小内阁会议，讨论农业生产的增长与调控。',
    '2月11日，四年计划小内阁在柏林开会，戈林主持，财政部长施韦林·冯·克罗西克、国务秘书克尔纳等参加。会议记录以“农业生产的增长与调控”为题，讨论在四年计划下提高农产品产量与调配农业资源。\n\n会议体现纳粹政权把农业、自给与扩军准备联系起来的治理方式。记录中的目标与部门分歧，不等于各项措施当天已经实施。',
    'febGeFarm',
    '联邦档案馆《帝国总理府档案》第27号文件，为会议记录转写；已读与会者与议题，未逐条核对会议附件与执行文件。',
    [], []),
  recordFeb('prisoner-labor', 13, '政治', '司法代表与希姆莱讨论囚犯劳动用于四年计划', '德国 · 柏林',
    '司法部代表与党卫队全国领袖商谈把刑事囚犯投入四年计划劳动。',
    '2月13日，司法部代表与党卫队全国领袖希姆莱会谈，讨论把刑事囚犯的劳动用于四年计划。司法部方面由E. Schmidt与高级检察官Nörr记录，文件标题为“刑事囚犯为四年计划目的的劳动投入”。\n\n会议把监狱劳动力纳入纳粹经济动员，反映司法系统与党卫队在国家项目中的协作。具体劳动项目、人数与条件未在记录中展开，不能据此写成大规模囚犯营已经当天建立。',
    'febGePrisoners',
    '联邦档案馆《帝国总理府档案》第34号文件，已读会谈记录与档案号R 22/1437；未核对党卫队与司法部的后续执行文件。',
    [], ['hitler']),
  recordFeb('party-state-tasks', 15, '政治', '四年计划中国家与党的任务分工', '德国 · 柏林',
    '四年计划全权代表通函各邦，规定国家与纳粹党在计划中的任务分工。',
    '2月15日，四年计划全权代表发出通函，规定国家机构与纳粹党在四年计划中的任务分工。通函发给各大区领袖、帝国总督、各邦政府及有关部门，要求党与国家机关在计划实施中明确职责。\n\n这份通函显示四年计划不仅是经济机构，也把纳粹党的组织网络纳入国家任务。通函的具体条款与地方执行差异未在正文展开。',
    'febGePartyState',
    '联邦档案馆《帝国总理府档案》第35号文件，已读通函正文与发文范围；原件为油印转写，未核对地方执行报告。',
    [], ['hitler']),
  recordFeb('auto-show', 20, '经济', '希特勒为柏林汽车展揭幕，大众样车展出', '德国 · 柏林',
    '希特勒主持柏林汽车展，展出三辆“大众”样车。',
    '2月20日，希特勒为柏林汽车展揭幕，展会上展出三辆“大众”（Volkswagen）样车。\n\n大众汽车计划与纳粹政权的“国民汽车”宣传、道路建设和工业动员相联系。车展是宣传与工业展示活动，样车展出不等于量产或面向公众销售已经开始；大众汽车的大规模生产在随后几年才逐步推进。',
    'febGeAutoShow',
    '日期与三辆样车见1937年2月事件汇编；大众汽车官方企业史与车展图录未逐条核对，量产时间不写入本条。',
    [], ['hitler']),
  recordFeb('school-law', 22, '文化', '帝国教育部协调帝国学校法草案', '德国 · 柏林',
    '教育部就帝国学校法草案与宣传部、总理府协调，草案拟统一学校教育原则。',
    '2月22日，帝国科学与教育部长致函总理府国务秘书，回应宣传部2月20日对帝国学校法草案的意见。草案试图统一各类学校的教育原则，并把纳粹意识形态进一步纳入学校管理。\n\n教育部与宣传部在草案权限、宗教课程和学校管理上仍有分歧。本条记录部门协调，不把草案写成当天已经通过或生效的法律。',
    'febGeSchool',
    '联邦档案馆《帝国总理府档案》第43号文件，已读教育部致总理府函；学校法草案全文与后续内阁审议未逐条核对。',
    [], []),
]

// ===== 3 月（原 germanyMarch1937.ts） =====
// March 1937 in Nazi Germany: church-state conflict over the papal encyclical,
// police roundups, and the diplomatic fallout from rearmament and the Spanish
// patrol scheme.
const germanyMarchSources = {
  marGeMarch: { name: 'Wikipedia · March 1937', url: 'https://en.wikipedia.org/wiki/March_1937' },
  marGeEncyclical: { name: 'Wikipedia · Mit brennender Sorge', url: 'https://en.wikipedia.org/wiki/Mit_brennender_Sorge' },
  marGeDodd: { name: 'Wikipedia · William Dodd (ambassador)', url: 'https://en.wikipedia.org/wiki/William_Dodd_(ambassador)' },
  marGeHimmler: { name: 'Wikipedia · Heinrich Himmler', url: 'https://en.wikipedia.org/wiki/Heinrich_Himmler' },
}

type SourceIdMar = keyof typeof germanyMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMar, evidenceNote: string,
  references: SourceIdMar[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `mar37-ge-${id}`, year: 1937, month: 3, country: 'germany', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyMarchEvents: HistoryEvent[] = [
  recordMar('us-apology', 5, '外交', '美国国务院就拉瓜迪亚言论向德国道歉', '德国 · 柏林 / 美国 · 华盛顿',
    '纽约市长拉瓜迪亚批评希特勒后，美国国务院向德国政府致歉。',
    '3月5日，美国国务院就纽约市长菲奥雷洛·拉瓜迪亚此前对希特勒的言论向德国政府正式道歉。拉瓜迪亚在3月3日对犹太妇女团体的演讲中，把希特勒称为“威胁世界和平的褐衫狂人”，并提议在1939年纽约世界博览会设置“恐怖馆”展示其形象。\n\n国务院的道歉是外交程序，不代表拉瓜迪亚收回言论，也不代表美国社会对纳粹政权态度一致。美国当时仍保持中立政策，德国方面对美方舆论的抗议另见多德大使的记录。',
    'marGeMarch',
    '1937年3月事件汇编记3月5日美国国务院道歉；拉瓜迪亚演讲内容见3月3日条目，德国外交部照会原文未核对。',
    ['marGeDodd'], []),
  recordMar('himmler-arrests', 9, '政治', '希姆莱下令逮捕“职业罪犯”', '德国 · 柏林',
    '希姆莱下令逮捕刑满后仍被视为“职业罪犯”的人，约两千人未经指控被送入集中营。',
    '3月9日，党卫队全国领袖希姆莱下令逮捕所谓“职业罪犯”：凡有两次以上犯罪记录、刑满后仍处于自由状态者，均被列入抓捕范围。随后几天，约两千人未经正式指控被逮捕并送入集中营。\n\n这次行动是纳粹政权以“预防性拘押”名义扩大警察权力的组成部分，与同年夏季针对所谓“反社会分子”的大规模抓捕相连。被捕者并非都经法院重新审判；具体人数与集中营分配见党卫队与警方档案。',
    'marGeHimmler',
    '1937年3月事件汇编记3月9日希姆莱下令、随后数日约两千人被捕并送入集中营；命令原文与集中营登记未逐页核对。',
    ['marGeMarch'], []),
  recordMar('encyclical-published', 10, '社会', '教皇通谕《Mit brennender Sorge》发表', '梵蒂冈 / 德国',
    '教皇庇护十一世发表通谕，谴责纳粹政权违反《帝国政教协定》。',
    '3月10日，教皇庇护十一世发表通谕《Mit brennender Sorge》（“怀着深切忧虑”），谴责纳粹德国违反1933年《帝国政教协定》，批评把种族、国家与领袖置于信仰之上的意识形态。通谕以德文写成，避免在德国翻译时被曲解。\n\n通谕是梵蒂冈对纳粹宗教政策的公开批评，不等于教会与纳粹政权全面决裂，也不代表德国天主教徒的一致反应。通谕的起草、秘密运入德国与在教堂宣读的过程须分别理解。',
    'marGeEncyclical',
    '通谕条目记3月10日发表、德文写作与内容要点；通谕原文与梵蒂冈档案未逐字校读，3月21日宣读另条记录。',
    ['marGeMarch'], []),
  recordMar('dodd-protest', 12, '外交', '美国大使多德就德国报刊攻击美国提出抗议', '德国 · 柏林',
    '多德向德国外长牛赖特抗议德国报刊对美国的攻击。',
    '3月12日，美国驻德国大使威廉·多德向德国外交部长康斯坦丁·冯·牛赖特提出抗议，反对德国报刊近期对美国的攻击。牛赖特表示遗憾，但没有给出正式答复。\n\n这次交涉发生在拉瓜迪亚言论与美方道歉之后，反映纳粹宣传机器与美德外交之间的紧张。抗议是外交沟通，不等于德国政府已改变报刊宣传方针；具体文章与宣传指令须据德国外交部档案。',
    'marGeDodd',
    '多德条目记3月12日抗议与牛赖特的回应；德国外交部档案与涉事报刊原文未逐条核对。',
    ['marGeMarch'], []),
  recordMar('spanish-patrol', 14, '军事', '四国海军开始巡逻西班牙海域', '西班牙周边海域',
    '英、法、德、意四国海军开始巡逻，阻止武器和志愿者进入西班牙。',
    '3月14日零时起，英国、法国、德国和意大利的海军开始巡逻西班牙海域，目的是执行“不干涉”安排、阻止外国武器和志愿者进入西班牙内战。巡逻海域按国别分区，德国与意大利的参与使这一机制同时带有承认其海军存在的意味。\n\n巡逻并未真正阻断对西班牙的军事援助，德国和意大利继续支持佛朗哥一方，苏联则援助共和国。本条只记巡逻开始这一多边安排，不把“不干涉”写成各国实际中立。',
    'marGeMarch',
    '1937年3月事件汇编记3月14日零时起四国海军巡逻西班牙海域；巡逻分区、舰船与执行效果未逐项核对。',
    [], []),
  recordMar('encyclical-read', 21, '社会', '通谕在德国天主教堂宣读', '德国 · 各地天主教堂',
    '《Mit brennender Sorge》在德国天主教堂讲道中宣读，副本此前秘密运入。',
    '3月21日，教皇通谕《Mit brennender Sorge》在德国各地天主教堂的讲道中宣读。由于纳粹当局可能查禁，通谕副本此前被秘密运入德国，并在3月21日同时分发到各堂区。\n\n宣读使通谕内容直接进入德国天主教徒的公共空间，也引发纳粹政权的报复与限制。宣读范围、被捕神职人员与后续措施在不同教区资料中有差异；本条只记宣读这一天的行动。',
    'marGeMarch',
    '1937年3月事件汇编记3月21日通谕在德国教堂宣读、副本秘密运入；各教区宣读记录与当局反应未逐条核对。',
    ['marGeEncyclical'], []),
  recordMar('voelkischer-response', 22, '政治', '《人民观察家报》回应教皇通谕', '德国 · 柏林',
    '纳粹党机关报发表社论，称与教廷的协定也不具有不可动摇的永恒价值。',
    '3月22日，纳粹党机关报《人民观察家报》就教皇通谕发表社论。社论称“即使与教廷的协定也不具有神圣、不可触动和永恒的价值”，把教廷的批评说成对德国国家利益的干涉。\n\n这是纳粹政权对通谕的公开宣传回应，不是德国政府的正式外交照会。社论反映了政权把政教协定视为可随时重新解释的政治工具；具体宣传指令与后续政教冲突须另据档案。',
    'marGeMarch',
    '1937年3月事件汇编记3月22日《人民观察家报》社论及引文；报纸原版与宣传部指令未逐条核对。',
    ['marGeEncyclical'], []),
]

// ===== 4 月（原 germanyApril1937.ts） =====
// April 1937 in Nazi Germany: the Condor Legion's air war in Spain, Hitler's
// birthday displays, rearmament prototypes, and the ban on B'nai B'rith.
const germanyAprilSources = {
  aprGeApril: { name: 'Wikipedia · April 1937', url: 'https://en.wikipedia.org/wiki/April_1937' },
  aprGeJaen: { name: 'Wikipedia · Bombing of Jaén', url: 'https://en.wikipedia.org/wiki/Bombing_of_Ja%C3%A9n' },
  aprGeGuernica: { name: 'Wikipedia · Bombing of Guernica', url: 'https://en.wikipedia.org/wiki/Bombing_of_Guernica' },
  aprGeStamps: { name: 'Stamp Collecting World · 第三帝国1937年纪念邮票', url: 'https://www.stamp-collecting-world.com/thirdreich_1937.html' },
  aprGeJu89: { name: 'Wikipedia · Junkers Ju 89', url: 'https://en.wikipedia.org/wiki/Junkers_Ju_89' },
  aprGeVolkshalle: { name: 'Wikipedia · Volkshalle', url: 'https://en.wikipedia.org/wiki/Volkshalle' },
  aprGeBnai: { name: 'Wikipedia · B’nai B’rith', url: 'https://en.wikipedia.org/wiki/B%27nai_B%27rith' },
}

type SourceIdApr = keyof typeof germanyAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdApr, evidenceNote: string,
  references: SourceIdApr[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `apr37-ge-${id}`, year: 1937, month: 4, country: 'germany', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyAprilEvents: HistoryEvent[] = [
  recordApr('jaen-bombing', 1, '军事', '秃鹰军团轰炸哈恩', '西班牙 · 哈恩',
    '德国秃鹰军团轰炸西班牙哈恩，造成大量平民死亡。',
    '4月1日，德国“秃鹰军团”对西班牙哈恩实施轰炸，造成159人死亡。哈恩当时位于共和国控制区，轰炸是德国对佛朗哥一方军事支持的一部分，也是西班牙内战中外空军介入的早期案例。\n\n轰炸的具体目标、投弹数量与军事理由须据德国空军与西班牙档案；本条只记日期、执行方与死亡人数。平民伤亡数字在不同资料中可能有差异。',
    'aprGeJaen',
    '哈恩轰炸条目记4月1日、秃鹰军团与159人死亡；德军作战记录与西班牙地方档案未逐条核对。',
    ['aprGeApril'], []),
  recordApr('hitler-stamps', 5, '文化', '首批希特勒头像邮票在德国发行', '德国',
    '德国发行首批印有希特勒头像的邮票，纪念其48岁生日。',
    '4月5日，德国发行首批印有希特勒头像的邮票，纪念希特勒4月20日的48岁生日。邮票把国家元首形象纳入日常邮政用品，是纳粹个人崇拜与宣传体系的一部分。\n\n邮票发行是宣传与文化节点，不等同于政治制度的改变；发行量、面值与设计者须据邮政档案。本条只记发行日期与纪念对象。',
    'aprGeStamps',
    '1937年4月事件汇编与第三帝国邮票目录记4月5日首批希特勒头像邮票发行；邮票目录与发行量未逐项核对。',
    ['aprGeApril'], ['hitler']),
  recordApr('ju89-first-flight', 11, '军事', '容克 Ju 89 原型机首飞', '德国 · 德绍',
    '容克 Ju 89 重型轰炸机原型机完成首飞，但未进入量产。',
    '4月11日，容克 Ju 89 重型轰炸机原型机完成首次飞行。该机是德国空军远程重型轰炸机探索项目的一部分，最终没有进入批量生产。\n\n首飞是航空技术节点，不等于德国空军当天已经装备重型轰炸机；原型机性能、项目取消原因与后续机型须据航空史资料。本条只记首飞。',
    'aprGeJu89',
    'Ju 89条目记4月11日首飞与未量产；试飞数据与项目档案未逐条核对。',
    ['aprGeApril'], []),
  recordApr('hitler-birthday-parade', 20, '政治', '希特勒48岁生日阅兵', '德国 · 柏林',
    '希特勒检阅一万四千名军队，施佩尔展示“人民大厅”模型。',
    '4月20日，希特勒在柏林检阅一万四千名军队，庆祝48岁生日。建筑师阿尔伯特·施佩尔同时向希特勒展示“人民大厅”（Volkshalle）的渲染图与首个模型，该建筑计划属于柏林“世界之都日耳曼尼亚”的改造方案。\n\n阅兵与建筑模型是纳粹政权展示权力与规划未来的宣传节点，不等于“人民大厅”已经开工或建成。阅兵规模、参加部队与建筑方案的后续变化须据档案。',
    'aprGeApril',
    '1937年4月事件汇编记4月20日一万四千人阅兵与施佩尔展示Volkshalle模型；阅兵记录与建筑档案未逐条核对。',
    ['aprGeVolkshalle'], ['hitler']),
  recordApr('bnai-brith-ban', 20, '政治', '纳粹德国禁止 B’nai B’rith', '德国 · 柏林',
    '纳粹当局以“传播共产主义宣传”为由禁止犹太组织 B’nai B’rith。',
    '4月20日，纳粹德国以个别成员“传播共产主义宣传”为由，禁止犹太组织 B’nai B’rith 在德国活动。该组织此前已在纳粹统治下受到限制，禁令使其公开活动被迫停止。\n\n禁令是纳粹对犹太社团组织化生活的打压，属于1930年代反犹政策的一部分。具体查禁程序、财产处置与成员命运须据档案；本条只记禁令与官方理由，不把指控当作事实。',
    'aprGeBnai',
    'B’nai B’rith条目与1937年4月事件汇编记4月20日禁令及官方理由；查禁文件与财产处置未逐条核对。',
    ['aprGeApril'], []),
  recordApr('guernica-bombing', 26, '军事', '秃鹰军团轰炸格尔尼卡', '西班牙 · 格尔尼卡',
    '德国秃鹰军团与意大利空军轰炸格尔尼卡，城镇被毁，大量平民死亡。',
    '4月26日，德国“秃鹰军团”与意大利空军对西班牙巴斯克城镇格尔尼卡实施大规模轰炸，城镇大部分被毁，大量平民死亡。轰炸发生在佛朗哥军队进攻巴斯克地区期间，目标包括桥梁、道路与城镇中心。\n\n格尔尼卡轰炸是西班牙内战中最著名的平民灾难之一，毕加索后来以此为题材创作壁画。死亡人数在资料中有不同统计；佛朗哥方面曾否认责任，把破坏归咎于共和派，本条不采用这一宣传说法。',
    'aprGeGuernica',
    '格尔尼卡轰炸条目记4月26日、秃鹰军团与意大利空军参与；死亡人数存在不同统计，具体架次与目标未逐条核对。',
    ['aprGeApril'], []),
]

// ===== 5 月（原 germanyMay1937.ts） =====
// May 1937 in Nazi Germany: the Hindenburg disaster, the order to rush the
// LZ 130, a new order for foreign diplomats, and a press campaign against
// Cardinal Mundelein.
const germanyMaySources = {
  mayGeMay: { name: 'Wikipedia · May 1937', url: 'https://en.wikipedia.org/wiki/May_1937' },
  mayGeHindenburg: { name: 'Wikipedia · Hindenburg disaster', url: 'https://en.wikipedia.org/wiki/Hindenburg_disaster' },
  mayGeLZ130: { name: 'Wikipedia · LZ 130 Graf Zeppelin II', url: 'https://en.wikipedia.org/wiki/LZ_130_Graf_Zeppelin_II' },
  mayGeEagle: { name: 'Wikipedia · Order of the German Eagle', url: 'https://en.wikipedia.org/wiki/Order_of_the_German_Eagle' },
  mayGeMundelein: { name: 'Wikipedia · Paper hanger (Mundelein’s speech)', url: 'https://en.wikipedia.org/wiki/Paper_hanger_(Mundelein%27s_speech)' },
}

type SourceIdMay = keyof typeof germanyMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMay, evidenceNote: string,
  references: SourceIdMay[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `may37-ge-${id}`, year: 1937, month: 5, country: 'germany', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyMayEvents: HistoryEvent[] = [
  recordMay('german-eagle-order', 1, '外交', '纳粹德国设立“德国鹰勋章”', '德国 · 柏林',
    '纳粹政权设立德国鹰勋章，授予外国外交官与友好人士。',
    '5月1日，纳粹德国设立“德国鹰勋章”（Order of the German Eagle），授予外国外交官、国家元首与对德友好人士。勋章分为若干等级，是纳粹政权用于外交笼络与宣传的工具。\n\n设立勋章是外交礼仪与政治符号，不等于受勋者支持纳粹意识形态；具体受勋名单与授予标准须据德国外交部档案。本条只记设立。',
    'mayGeEagle',
    '德国鹰勋章条目与1937年5月事件汇编记5月1日设立；受勋名单与授予记录未逐条核对。',
    ['mayGeMay'], ['hitler']),
  recordMay('hindenburg-disaster', 6, '社会', '“兴登堡”号飞艇在美国起火坠毁', '美国 · 新泽西州莱克赫斯特',
    '德国“兴登堡”号飞艇在着陆时起火，36人死亡，飞艇时代受到重创。',
    '5月6日，德国“兴登堡”号飞艇在美国新泽西州莱克赫斯特海军航空站着陆时起火坠毁，造成36人死亡。事故被新闻纪录片与广播现场报道，播音员赫伯特·莫里森的“Oh, the humanity!”成为著名广播片段。\n\n事故原因有静电、氢气泄漏与纵火等多种说法，调查结论存在争议。飞艇坠毁使公众对商业飞艇运输的信心急剧下降，但德国继续建造LZ 130；本条只记事故与伤亡。',
    'mayGeHindenburg',
    '兴登堡事故条目记5月6日、36人死亡与现场报道；事故原因与调查结论存在不同说法，未采用单一结论。',
    ['mayGeMay'], []),
  recordMay('lz130-rushed', 7, '经济', '戈林下令加紧建造LZ 130飞艇', '德国 · 腓特烈港',
    '兴登堡号事故后，德国航空部长戈林仍下令加紧完成LZ 130飞艇。',
    '5月7日，德国航空部长赫尔曼·戈林下令加紧建造LZ 130“齐柏林伯爵二世”号飞艇。LZ 130是“兴登堡”号的姊妹舰，原本计划使用氦气，但美国拒绝供应，最终改用氢气。\n\n命令反映纳粹政权在事故后仍试图维持飞艇运输与宣传项目，不等于LZ 130当天建成或投入商业运营。该飞艇于1938年首飞，二战爆发后未进入商业客运；具体建造进度须据企业档案。',
    'mayGeLZ130',
    'LZ 130条目与1937年5月事件汇编记5月7日戈林下令加紧建造；氦气供应与后续建造时间见同一资料，未逐条核对。',
    ['mayGeMay'], ['hitler']),
  recordMay('mundelein-press-campaign', 19, '外交', '德国报刊要求梵蒂冈谴责芝加哥大主教', '德国 · 柏林',
    '德国报刊攻击芝加哥大主教蒙德莱因的反纳粹言论，要求梵蒂冈公开谴责。',
    '5月19日，德国报刊要求梵蒂冈公开谴责芝加哥大主教乔治·蒙德莱因。蒙德莱因此前在演讲中批评纳粹宣传，把希特勒称为“奥地利裱糊匠”，并讽刺戈培尔。纳粹党机关报《攻击报》称蒙德莱因侮辱了德国元首与德国人民，要求教廷表态。\n\n这是纳粹政权利用报刊对外国教会人士施压的宣传行动，不等于梵蒂冈当天作出回应。具体社论、外交交涉与教廷立场须据德国宣传部与梵蒂冈档案；本条只记报刊攻势。',
    'mayGeMundelein',
    '1937年5月事件汇编引《芝加哥论坛报》5月20日报道，记5月19日德国报刊要求梵蒂冈谴责蒙德莱因；报纸原版与外交档案未逐条核对。',
    ['mayGeMay'], []),
]

// ===== 6 月（原 germanyJune1937.ts） =====
// June 1937 in Nazi Germany: rearmament diplomacy, racial exclusion in the
// postal service, a Hamburg rebuilding plan, and the church conflict.
const germanyJuneSources = {
  junGeJune: { name: 'Wikipedia · June 1937', url: 'https://en.wikipedia.org/wiki/June_1937' },
}

type SourceIdJun = keyof typeof germanyJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJun, evidenceNote: string,
  references: SourceIdJun[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jun37-ge-${id}`, year: 1937, month: 6, country: 'germany', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyJuneEvents: HistoryEvent[] = [
  recordJun('blomberg-italy', 2, '外交', '德国战争部长布隆伯格访问意大利', '意大利 · 罗马',
    '德国战争部长布隆伯格开始对意大利的三天访问，讨论两国军事关系。',
    '6月2日，德国战争部长维尔纳·冯·布隆伯格开始对意大利进行三天访问，讨论德意军事合作与欧洲局势。访问发生在德意轴心形成后、西班牙内战持续的背景下。\n\n访问是两国军事协调的节点，不等于当天签署正式同盟条约；具体会谈内容、军事协议与后续行动须据德国国防军与意大利档案。本条只记访问开始。',
    'junGeJune',
    '1937年6月事件汇编记6月2日布隆伯格开始三天访意；会谈记录与协议文本未逐条核对。',
    ['junGeJune'], ['hitler']),
  recordJun('kriegsmarine-maneuvers', 4, '军事', '德国海军在黑尔戈兰岛举行演习', '德国 · 黑尔戈兰岛',
    '德国海军在重新设防的黑尔戈兰岛附近举行首次演习。',
    '6月4日，德国海军在重新设防的黑尔戈兰岛附近举行演习。这是德国公开违反《凡尔赛条约》重新武装该岛后的首次海军演习；由于大量舰艇部署在西班牙，参演舰队规模有限。\n\n演习是德国重整军备与对外示威的节点，不等于德国海军当天已经具备与英国抗衡的实力。参演舰艇、演习科目与英方反应须据海军档案；本条只记演习。',
    'junGeJune',
    '1937年6月事件汇编记6月4日德国海军在黑尔戈兰岛演习、参演舰队规模有限；海军档案与演习记录未逐条核对。',
    ['junGeJune'], ['hitler']),
  recordJun('postal-non-aryans', 8, '政治', '德国邮政部令非雅利安人退休', '德国 · 柏林',
    '德国邮政部下令所有非雅利安人退休，进一步排除犹太人。',
    '6月8日，德国邮政部颁布命令，要求所有非雅利安人退休。这一措施是纳粹政权把犹太人及其他“非雅利安人”逐出公共部门与专业领域的组成部分，与1933年《公务员法》以来的排斥政策相连。\n\n命令是行政性歧视措施，不等于所有非雅利安雇员当天离开岗位；具体执行、豁免与影响须据邮政部档案。本条只记命令与范围。',
    'junGeJune',
    '1937年6月事件汇编记6月8日德国邮政部令非雅利安人退休；命令原文与执行名单未逐条核对。',
    ['junGeJune'], []),
  recordJun('hamburg-plan', 10, '经济', '纳粹德国公布汉堡十五年建设计划', '德国 · 汉堡',
    '德国公布汉堡十五年发展计划，包括摩天大楼与易北河悬索桥。',
    '6月10日，纳粹德国公布汉堡十五年建设计划，内容包括一座六十层摩天大楼和跨越易北河的悬索桥。计划属于纳粹政权对大城市进行纪念性改造与交通建设的一部分。\n\n公布计划不等于工程当天开工或完成；具体设计、预算与战时实施情况须据汉堡市政档案。本条只记计划公布。',
    'junGeJune',
    '1937年6月事件汇编记6月10日汉堡十五年计划、六十层大楼与易北河悬索桥；设计图与预算未逐条核对。',
    ['junGeJune'], ['hitler']),
  recordJun('spanish-patrols-rejoin', 16, '外交', '德国与意大利重新加入西班牙海域巡逻', '西班牙周边海域',
    '德国与意大利在退出后重新加入对西班牙海域的中立巡逻。',
    '6月16日，德国与意大利重新加入对西班牙海域的中立巡逻。此前两国因西班牙共和国攻击德国巡洋舰“莱比锡”号等问题退出巡逻；重新加入是在英法协调下进行的。\n\n重新加入巡逻不等于德意停止援助佛朗哥；两国仍在军事上支持国民党一方。巡逻机制的实际效果有限，具体分工与舰船须据海军档案。本条只记重新加入。',
    'junGeJune',
    '1937年6月事件汇编记6月16日德意重新加入西班牙巡逻；巡逻分工与退出原因见同一资料，未逐条核对。',
    ['junGeJune'], ['hitler']),
  recordJun('bavaria-catholic-schools', 20, '社会', '巴伐利亚关闭所有天主教学校', '德国 · 巴伐利亚',
    '纳粹当局关闭巴伐利亚所有天主教学校，扩大对教会的控制。',
    '6月20日，纳粹当局关闭巴伐利亚所有天主教学校。此举发生在教皇通谕《Mit brennender Sorge》发表后、纳粹政权与天主教会冲突加剧的背景下，是政权削弱教会教育影响的措施。\n\n关闭学校是教育与宗教政策节点，不等于所有教会活动当天停止；具体学校名单、学生去向与教会抗议须据巴伐利亚档案。本条只记关闭。',
    'junGeJune',
    '1937年6月事件汇编记6月20日巴伐利亚关闭所有天主教学校；学校名单与教会抗议记录未逐条核对。',
    ['junGeJune'], ['hitler']),
]

// ===== 7 月（原 germanyJuly1937.ts） =====
// July 1937 in Nazi Germany: Buchenwald opens, Niemöller is arrested, and the
// regime stages its campaign against "degenerate art" in Munich.
const germanyJulySources = {
  julGeJuly: { name: 'Wikipedia · July 1937', url: 'https://en.wikipedia.org/wiki/July_1937' },
  julGeBuchenwald: { name: '布痕瓦尔德纪念馆 · 集中营建立', url: 'https://www.buchenwald.de/en/geschichte/chronologie/konzentrationslager/lagergruendung' },
  julGeNiemoller: { name: 'Wikipedia · Martin Niemöller', url: 'https://en.wikipedia.org/wiki/Martin_Niem%C3%B6ller' },
  julGeDegenerate: { name: 'Wikipedia · Degenerate Art Exhibition', url: 'https://en.wikipedia.org/wiki/Degenerate_Art_Exhibition' },
  julGeHaus: { name: 'Wikipedia · Haus der Kunst', url: 'https://en.wikipedia.org/wiki/Haus_der_Kunst' },
}

type SourceIdJul = keyof typeof germanyJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJul, evidenceNote: string,
  references: SourceIdJul[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jul37-ge-${id}`, year: 1937, month: 7, country: 'germany', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyJulyEvents: HistoryEvent[] = [
  recordJul('niemoller-arrest', 1, '政治', '马丁·尼默勒被捕', '德国 · 柏林',
    '德国牧师马丁·尼默勒被纳粹当局逮捕，随后被送入集中营。',
    '7月1日，德国新教牧师马丁·尼默勒被纳粹当局逮捕。尼默勒是“认信教会”的代表人物，公开批评纳粹政权对教会的控制与国家崇拜，此前已多次被审讯与限制。\n\n尼默勒被捕是纳粹政权压制教会反对派的标志性事件，不等于所有教会抵抗当天停止。他先被关押在萨克森豪森，后转到达豪，直到1945年才获释；具体逮捕令与审判记录须据档案。本条只记逮捕。',
    'julGeNiemoller',
    '尼默勒条目与1937年7月事件汇编记7月1日逮捕；逮捕令与集中营记录未逐条核对，后续关押不写入当日。',
    ['julGeJuly'], []),
  recordJul('buchenwald-opened', 15, '政治', '布痕瓦尔德集中营建立', '德国 · 魏玛 · 埃特斯山',
    '党卫队在魏玛附近的埃特斯山建立布痕瓦尔德集中营。',
    '7月15日，党卫队在魏玛附近的埃特斯山开始建立布痕瓦尔德集中营，用以取代利希滕堡、萨克森堡和巴德苏尔察等较小的集中营。首批囚犯在此后被送入营地参与建设。\n\n布痕瓦尔德是纳粹德国最大的集中营之一，战争期间关押了来自30个国家的约23.9万人，约4.3万人死亡。建立集中营是纳粹迫害体系扩张的节点，不等于所有设施当天完工；具体人数、囚犯类别与死亡统计须据纪念馆档案。',
    'julGeBuchenwald',
    '布痕瓦尔德纪念馆记7月15日建立与取代小型集中营；囚犯人数与死亡统计见纪念馆资料，未逐条核对。',
    ['julGeJuly'], ['hitler']),
  recordJul('degenerate-art-preview', 16, '文化', '希特勒参观“堕落艺术展”', '德国 · 慕尼黑',
    '希特勒为慕尼黑艺术节揭幕，并参观“堕落艺术展”预展。',
    '7月16日，希特勒在慕尼黑为“德国艺术之家”艺术节揭幕，并参观“堕落艺术展”（Entartete Kunst）预展。展览把现代主义、抽象与犹太艺术家作品标为“堕落”，与官方推崇的“德意志艺术”形成对照。\n\n“堕落艺术展”是纳粹文化政策的宣传工具，不等于所有被展作品当天已被销毁；许多作品后来被出售或毁坏。具体展品、观众人数与文化清洗措施须据展览档案；本条只记预展参观。',
    'julGeDegenerate',
    '堕落艺术展条目与1937年7月事件汇编记7月16日希特勒参观预展；展品清单与观众记录未逐条核对。',
    ['julGeJuly'], ['hitler']),
  recordJul('haus-der-kunst', 18, '文化', '慕尼黑“德国艺术之家”开幕', '德国 · 慕尼黑',
    '纳粹政权在慕尼黑开放“德国艺术之家”，展示官方认可的艺术。',
    '7月18日，慕尼黑“德国艺术之家”（Haus der Kunst）开幕。这座建筑用于展示纳粹政权认可的“德意志艺术”，与同期的“堕落艺术展”形成官方文化政策的两面。\n\n“德国艺术之家”开幕是纳粹文化宣传的节点，不等于所有德国艺术家都接受官方标准；具体展览、建筑师与战后用途须据艺术史资料。本条只记开幕。',
    'julGeHaus',
    'Haus der Kunst条目与1937年7月事件汇编记7月18日开幕；建筑与展览档案未逐条核对。',
    ['julGeJuly'], ['hitler']),
]

// ===== 8 月（原 germanyAugust1937.ts） =====
// August 1937 in Nazi Germany: a press war with Britain and tighter
// restrictions on Jewish booksellers.
const germanyAugustSources = {
  augGeAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
}

type SourceIdAug = keyof typeof germanyAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdAug, evidenceNote: string,
  references: SourceIdAug[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `aug37-ge-${id}`, year: 1937, month: 8, country: 'germany', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyAugustEvents: HistoryEvent[] = [
  recordAug('ebbott-expelled', 9, '外交', '德国要求英国《泰晤士报》记者离境', '德国 · 柏林',
    '德国要求英国《泰晤士报》驻柏林记者埃布特离境，作为对英国驱逐德国记者的报复。',
    '8月9日，柏林宣布英国《泰晤士报》驻德记者诺曼·埃布特被要求离开德国。此举是对英国以间谍嫌疑驱逐三名德国记者的报复，反映纳粹政权与英国新闻界的紧张关系。\n\n记者驱逐是外交与新闻自由事件，不等于两国断交或战争临近；具体驱逐令、记者名单与后续交涉须据德国外交部与英国档案。本条只记宣布。',
    'augGeAugust',
    '1937年8月事件汇编记8月9日埃布特被要求离德、作为对英国驱逐德国记者的报复；外交档案未逐条核对。',
    ['augGeAugust'], ['hitler']),
  recordAug('jewish-booksellers', 19, '政治', '纳粹德国限制犹太书商售书', '德国 · 柏林',
    '纳粹当局规定犹太书商只能向犹太顾客出售犹太作者的书籍。',
    '8月19日，纳粹德国限制犹太书商，规定他们只能向犹太顾客出售犹太作者的书籍。这是纳粹政权把犹太人逐出公共文化生活、限制其经济活动的又一步。\n\n限制书商是反犹政策的一部分，不等于所有犹太书店当天关闭；具体执行、罚则与书商命运须据德国经济部与宣传部档案。本条只记限制措施。',
    'augGeAugust',
    '1937年8月事件汇编记8月19日限制犹太书商售书；命令原文与执行记录未逐条核对。',
    ['augGeAugust'], []),
]

// ===== 9 月（原 germanySeptember1937.ts） =====
// September 1937 in Nazi Germany: the Nuremberg Rally, the Deutsches Stadion
// cornerstone, Göring's antisemitic warning, and Mussolini's state visit.
const germanySeptemberSources = {
  sepGeSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
}

type SourceIdSep = keyof typeof germanySeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep37-ge-${id}`, year: 1937, month: 9, country: 'germany', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanySeptemberEvents: HistoryEvent[] = [
  recordSep('goering-stuttgart-speech', 2, '政治', '戈林在斯图加特发表反犹讲话', '德国 · 斯图加特',
    '戈林警告称，如果再次抵制纳粹德国，造成的损失将由德国犹太人承担。',
    '9月2日，纳粹德国航空部长赫尔曼·戈林在斯图加特发表讲话，警告如果再次发生抵制纳粹德国的行动，“造成的任何损失都将由德国犹太人承担”。\n\n讲话是纳粹政权把反犹迫害与国家报复相联系的公开威胁，不等于当天已经实施新的掠夺措施。具体讲话原文与后续反犹政策须据德国档案；本条只记讲话。',
    'sepGeSept',
    '1937年9月事件汇编记9月2日戈林斯图加特讲话与“损失由德国犹太人承担”表述；讲话原文未逐字校读。',
    ['sepGeSept'], ['hitler']),
  recordSep('nuremberg-manifesto', 7, '外交', '希特勒在纽伦堡集会上发表宣言', '德国 · 纽伦堡',
    '希特勒的宣言在纽伦堡集会上宣读，表示愿与意大利、日本共同对抗共产主义。',
    '9月7日，希特勒的宣言在纽伦堡集会上由阿道夫·瓦格纳宣读，表示愿与意大利和日本站在一起，进行反对共产主义的“防御斗争”。宣言把德意日三国在反共名义下联系起来。\n\n宣言是纳粹外交与宣传的节点，不等于三国当天签订正式军事同盟；德意日轴心与反共产国际协定在此前已经形成。具体宣言文本与三国交涉须据德国外交部档案。本条只记宣读。',
    'sepGeSept',
    '1937年9月事件汇编记9月7日希特勒宣言在纽伦堡集会宣读；宣言原文与三国交涉未逐条核对。',
    ['sepGeSept'], ['hitler']),
  recordSep('deutsches-stadion', 9, '文化', '希特勒为“德意志体育场”奠基', '德国 · 纽伦堡',
    '希特勒在纽伦堡为计划中的“德意志体育场”奠基，该工程最终未完成。',
    '9月9日，希特勒在纽伦堡为“德意志体育场”（Deutsches Stadion）奠基。该体育场由阿尔伯特·施佩尔设计，计划容纳40万人，是纳粹纪念性建筑规划的一部分；工程最终未完成。\n\n奠基是纳粹建筑与宣传的节点，不等于体育场当天开工或建成；具体设计、预算与停工原因须据档案。本条只记奠基。',
    'sepGeSept',
    '1937年9月事件汇编记9月9日希特勒为德意志体育场奠基、工程未完成；设计档案与施工记录未逐条核对。',
    ['sepGeSept'], ['hitler']),
  recordSep('mussolini-visit', 25, '外交', '墨索里尼访问德国', '德国 · 慕尼黑',
    '意大利总理墨索里尼抵达慕尼黑，开始对德国为期五天的正式访问。',
    '9月25日，意大利总理贝尼托·墨索里尼抵达慕尼黑，开始对德国为期五天的正式访问。访问包括阅兵、集会与德意首脑会谈，展示两国轴心关系。\n\n访问是德意外交与宣传的节点，不等于两国当天签署新的军事同盟；具体会谈内容与后续协议须据两国外交档案。本条只记访问开始。',
    'sepGeSept',
    '1937年9月事件汇编记9月25日墨索里尼抵达慕尼黑、开始五天访问；会谈记录与协议未逐条核对。',
    ['sepGeSept'], ['hitler']),
]

// ===== 10 月（原 germanyOctober1937.ts） =====
// October 1937 in Nazi Germany: a neutrality guarantee to Belgium, the
// Nazification of Danzig, and the Duke of Windsor's visit to Hitler.
const germanyOctoberSources = {
  octGeOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
}

type SourceIdOct = keyof typeof germanyOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct37-ge-${id}`, year: 1937, month: 10, country: 'germany', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyOctoberEvents: HistoryEvent[] = [
  recordOct('belgium-guarantee', 13, '外交', '德国向比利时保证中立', '德国 · 柏林',
    '德国向比利时发出照会，保证只要比利时不对德采取军事行动，德国将尊重其中立。',
    '10月13日，德国向比利时发出照会，保证只要比利时不对德国采取军事行动，德国将尊重比利时中立。此前比利时已退出洛迦诺安全义务，寻求中立地位。\n\n保证是德国对比利时的外交承诺，不等于纳粹德国真的放弃西线侵略计划；1940年德国仍入侵比利时。具体照会文本与后续政策须据德国外交部档案。本条只记保证。',
    'octGeOct',
    '1937年10月事件汇编记10月13日德国向比利时保证中立；照会原文与后续政策未逐条核对。',
    ['octGeOct'], ['hitler']),
  recordOct('danzig-centre-party', 21, '政治', '但泽天主教中央党被勒令解散', '但泽自由市',
    '纳粹当局勒令但泽天主教中央党解散，纳粹党成为当地唯一合法政党。',
    '10月21日，但泽自由市的天主教中央党被勒令解散，纳粹党成为当地唯一允许存在的政党。但泽当时处于国际联盟托管下，但纳粹党已逐步控制当地议会与行政。\n\n解散政党是但泽纳粹化的重要节点，不等于但泽当天并入德国；1939年德国才正式吞并但泽。具体法令、政党反应与国际联盟态度须据但泽档案。本条只记解散。',
    'octGeOct',
    '1937年10月事件汇编记10月21日但泽天主教中央党被勒令解散、纳粹党成为唯一政党；法令与国际联盟档案未逐条核对。',
    ['octGeOct'], ['hitler']),
  recordOct('windsor-hitler', 22, '外交', '温莎公爵在贝格霍夫会见希特勒', '德国 · 贝希特斯加登',
    '温莎公爵与夫人在贝格霍夫会见希特勒，希特勒以纳粹礼相送。',
    '10月22日，温莎公爵爱德华与夫人沃利斯在德国贝希特斯加登的贝格霍夫会见希特勒。会面结束时，希特勒行纳粹礼，爱德华回礼。\n\n会面发生在爱德华退位后、英德关系紧张之际，成为温莎公爵与纳粹关系争议的焦点。会面本身是外交礼仪活动，不等于爱德华代表英国政府作出承诺；具体会谈内容与英国政府反应须据档案。本条只记会面。',
    'octGeOct',
    '1937年10月事件汇编记10月22日温莎公爵在贝格霍夫会见希特勒、双方行礼；会谈记录与英国政府档案未逐条核对。',
    ['octGeOct'], ['hitler']),
]

// ===== 11 月（原 germanyNovember1937.ts） =====
// November 1937 in Nazi Germany: the Hossbach Memorandum, the Poland minorities
// declaration, the Eternal Jew exhibition, and a new conscription call-up.
const germanyNovemberSources = {
  novGeNov: { name: 'Wikipedia · November 1937', url: 'https://en.wikipedia.org/wiki/November_1937' },
}

type SourceIdNov = keyof typeof germanyNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov37-ge-${id}`, year: 1937, month: 11, country: 'germany', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyNovemberEvents: HistoryEvent[] = [
  recordNov('hossbach', 5, '军事', '希特勒在秘密会议上阐述扩张计划', '德国 · 柏林',
    '希特勒在总理府秘密会议上说明以武力获取“生存空间”的计划，即《霍斯巴赫备忘录》。',
    '11月5日，希特勒在柏林总理府召开秘密会议，向军方与外交高层说明以武力获取“生存空间”的计划，包括吞并奥地利、捷克斯洛伐克等内容。会议记录由副官霍斯巴赫整理，史称《霍斯巴赫备忘录》。\n\n备忘录是纳粹德国扩张政策的重要证据，不等于当天已经作出具体军事命令；会议内容与记录真实性在史学界有讨论，但被广泛视为侵略计划的关键文件。具体文本与参会者须据档案。本条只记会议。',
    'novGeNov',
    '1937年11月事件汇编记11月5日霍斯巴赫会议；备忘录原文与史学讨论未逐条核对。',
    ['novGeNov'], ['hitler']),
  recordNov('poland-minorities', 5, '外交', '德国与波兰签署少数民族联合声明', '德国 · 柏林',
    '德国与波兰签署少数民族联合声明，承诺保护彼此境内的少数民族。',
    '11月5日，德国与波兰签署关于少数民族的联合声明，承诺对德国境内的波兰少数民族与波兰境内的德意志少数民族给予公正待遇与保护。声明发生在德波关系表面缓和、但但泽与走廊问题仍紧张的背景下。\n\n声明是外交文件，不等于两国矛盾解决；1939年德国入侵波兰。具体条款、执行与后续交涉须据两国外交档案。本条只记签署。',
    'novGeNov',
    '1937年11月事件汇编记11月5日德波少数民族联合声明；声明文本与执行记录未逐条核对。',
    ['novGeNov'], ['hitler']),
  recordNov('eternal-jew', 8, '文化', '“永恒的犹太人”展览在慕尼黑开幕', '德国 · 慕尼黑',
    '纳粹政权在慕尼黑举办“永恒的犹太人”展览，传播反犹主义。',
    '11月8日，纳粹政权在慕尼黑举办“永恒的犹太人”（Der ewige Jude）展览，以漫画、照片与所谓“人种研究”把犹太人描绘成危险与异质群体。展览与“堕落艺术展”相配合，是纳粹反犹宣传的重要工具。\n\n展览是纳粹文化政策与反犹主义的表现，不等于所有参观者接受其宣传；具体展品、参观人数与后续政策须据档案。本条只记开幕。',
    'novGeNov',
    '1937年11月事件汇编记11月8日“永恒的犹太人”展览在慕尼黑开幕；展品与宣传材料未逐条核对。',
    ['novGeNov'], ['hitler']),
  recordNov('conscription-callup', 10, '军事', '德国征召1893—1900年出生男性体检', '德国 · 柏林',
    '德国宣布征召1893年至1900年出生的男性进行体检，评估兵役资格。',
    '11月10日，德国宣布征召1893年至1900年出生的男性进行医学检查，以评估其服兵役的适合性。此举扩大兵员基础，与纳粹德国重整军备、准备战争的政策相连。\n\n征召体检是军事动员节点，不等于所有被检查者当天入伍；具体征召人数、兵役法与实施进度须据德国国防军档案。本条只记宣布。',
    'novGeNov',
    '1937年11月事件汇编记11月10日德国征召1893—1900年出生男性体检；兵役档案与征召统计未逐条核对。',
    ['novGeNov'], ['hitler']),
]

// ===== 12 月（原 germanyDecember1937.ts） =====
// December 1937 in Nazi Germany: passport restrictions for Jews, new Autobahn
// sections, and Ludendorff's death.
const germanyDecemberSources = {
  decGeDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
}

type SourceIdDec = keyof typeof germanyDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec37-ge-${id}`, year: 1937, month: 12, country: 'germany', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['germany', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const germanyDecemberEvents: HistoryEvent[] = [
  recordDec('jewish-passports', 16, '政治', '纳粹德国限制向犹太人发放护照', '德国 · 柏林',
    '纳粹当局把向犹太人发放护照限制在移民、经济需要、重病或死亡等例外情形。',
    '12月16日，纳粹德国限制向犹太人发放护照，只允许移民、符合德国经济利益、重病或死亡等例外情形。此举进一步限制犹太人离开德国的渠道，是纳粹反犹政策的一部分。\n\n限制护照是行政性迫害措施，不等于所有犹太人当天被禁止离境；具体执行、例外与后果须据德国警察与外交部档案。本条只记限制。',
    'decGeDec',
    '1937年12月事件汇编记12月16日纳粹限制向犹太人发放护照；命令原文与执行记录未逐条核对。',
    ['decGeDec'], ['hitler']),
  recordDec('autobahn-sections', 17, '经济', '德国开通218公里高速公路新路段', '德国',
    '纳粹德国开通六段共218公里的高速公路，宣传交通建设成就。',
    '12月17日，纳粹德国开通六段共218公里的高速公路（Autobahn）新路段。高速公路建设是纳粹政权创造就业、展示现代化与准备军事运输的重要工程。\n\n开通路段是基础设施节点，不等于德国高速公路网当天建成或全部用于民用；具体路线、造价与军事用途须据德国交通档案。本条只记开通。',
    'decGeDec',
    '1937年12月事件汇编记12月17日六段共218公里高速公路开通；工程档案与宣传材料未逐条核对。',
    ['decGeDec'], ['hitler']),
  recordDec('ludendorff-death', 20, '政治', '鲁登道夫去世', '德国 · 慕尼黑',
    '第一次世界大战德军将领埃里希·鲁登道夫去世，享年72岁。',
    '12月20日，德国将军埃里希·鲁登道夫在慕尼黑去世，享年72岁。他在第一次世界大战中曾任德军最高统帅部军需总监，战后参与1923年慕尼黑啤酒馆政变，后来与纳粹运动保持距离。\n\n鲁登道夫的去世是德国军事史节点，不等于纳粹政权与其关系当天改变；葬礼与政治评价须据传记与档案。本条只记去世。',
    'decGeDec',
    '鲁登道夫条目与1937年12月事件汇编记12月20日去世、享年72岁；病史与葬礼记录未逐条核对。',
    ['decGeDec'], ['hitler']),
]

// ===== 全面抗战主线内联条目（原 legacy1937.ts，2 条） =====
const legacyGe1937: HistoryEvent[] = [
  legacyEvent(1937, 'germany', 4, '1937年4月26日', '格尔尼卡遭轰炸', '西班牙内战中的空袭震惊世界。', '支援佛朗哥的[[germany|德国]]秃鹰军团与意大利空军轰炸西班牙格尔尼卡，造成平民伤亡。毕加索随后创作《格尔尼卡》，使其成为反战艺术的重要象征。', '战役', ['hitler'], 'iwm'),
  legacyEvent(1937, 'germany', 11, '1937年11月5日', '霍斯巴赫会议', '纳粹领导层讨论扩张计划。', '[[hitler|希特勒]]与德国军政高层会谈，阐述扩张目标。会谈记录在战后成为研究纳粹战争计划的重要资料。', '政治', ['hitler'], 'iwm'),
]

export const geSources1937: Record<string, { name: string; url: string }> = {
  ...germanyJanuarySources,
  ...janInlineGeSources,
  ...germanyFebruarySources,
  ...germanyMarchSources,
  ...germanyAprilSources,
  ...germanyMaySources,
  ...germanyJuneSources,
  ...germanyJulySources,
  ...germanyAugustSources,
  ...germanySeptemberSources,
  ...germanyOctoberSources,
  ...germanyNovemberSources,
  ...germanyDecemberSources,
}

export const geEvents1937: HistoryEvent[] = [
  ...germanyJanuaryEvents,
  ...janInlineGeEvents,
  ...germanyFebruaryEvents,
  ...germanyMarchEvents,
  ...germanyAprilEvents,
  ...germanyMayEvents,
  ...germanyJuneEvents,
  ...germanyJulyEvents,
  ...germanyAugustEvents,
  ...germanySeptemberEvents,
  ...germanyOctoberEvents,
  ...germanyNovemberEvents,
  ...germanyDecemberEvents,
  ...legacyGe1937,
]
