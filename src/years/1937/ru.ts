import type { Category, HistoryEvent, CountryId } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年苏联：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月（原 ussrJanuary1937.ts） =====
// Dates describe the recorded act, not every event mentioned in a document.
// Intelligence assessments and coerced trial allegations are not proven facts.
const ussrJanuarySources = {
  janSuCensusStudy: { name: '俄罗斯科学院历史研究所 ·《封存半世纪：1937年全苏人口普查》（1996）', url: 'https://istmat.org/files/uploads/31167/zhiromskaya._polveka_po_grifom_sekretno.pdf' },
  janSuCensusRosstat: { name: '俄罗斯国家统计局 · 1937、1939与1959年普查史', url: 'https://26.rosstat.gov.ru/storage/mediabank/1937-39%D0%B3%D0%B3_303379_413141.pdf' },
  janSuTree: { name: '俄罗斯总统图书馆 · 1937年1月1日工会大厦新年树活动', url: 'https://www.prlib.ru/history/2074168' },
  janSuOmsk: { name: '鄂木斯克州文化部门 · 一月历史文化纪年', url: 'https://kultura55.ru/news/yanvar' },
  janSuAcademyPay: { name: '俄罗斯科学院网站转载《莫斯科共青团员报》· 科学人员工资制度史', url: 'https://www.ras.ru/digest/showdnews.aspx?id=9807cdcd-7127-4a34-a331-0ec1243838f7' },
  janSuIntelligence3: { name: '俄罗斯总统图书馆 / 军事档案馆 · 乌里茨基1937年1月3日报告', url: 'https://www.prlib.ru/item/1297621' },
  janSuDavies: { name: '美国国务院 FRUS · 驻苏大使戴维斯报告（文件337）', url: 'https://history.state.gov/historicaldocuments/frus1933-39/d337' },
  janSuBread: { name: '库斯塔奈《我们的报纸》· 档案史家纳塔利娅·兹多罗韦茨的地方纪年', url: 'https://archive.ng.kz/modules/newspaper/article.php?numberid=705&storyid=25824' },
  janSuGladkov: { name: '《我们的遗产》· 亚历山大·格拉德科夫1937年1月日记（2013年第107期）', url: 'https://www.nn.media/magazine/107/397/' },
  janSuFeuchtwanger: { name: '俄罗斯科学院哲学研究所 · 西方知识分子访苏研究（2024）', url: 'https://civstudies.iphras.ru/article/download/10226/5565/13487' },
  janSuTerrorChronology: { name: '《Index / 审查档案》· 1937—1938年大恐怖档案年表', url: 'http://www.index.org.ru/journal/26/ter26.html' },
  janSuFrance10: { name: '俄罗斯总统图书馆 / 军事档案馆 · 谢苗诺夫1937年1月10日报告', url: 'https://www.prlib.ru/item/1297732' },
  janSuNavalReply: { name: '美国国务院 FRUS · 对苏购舰图纸与设备答复（文件400）', url: 'https://history.state.gov/historicaldocuments/frus1933-39/d400' },
  janSuNavalReplyEmbassy: { name: '美国国务院 FRUS · 致苏联大使特罗扬诺夫斯基的答复（文件401）', url: 'https://history.state.gov/historicaldocuments/frus1933-39/d401' },
  janSuSpain14: { name: '俄罗斯总统图书馆 / 社会政治史档案馆 · 1937年1月14日西班牙问题决议', url: 'https://www.prlib.ru/item/1297907' },
  janSuConstitutionStudy: { name: '叶莲娜·达尼洛娃 ·《俄罗斯共和国第三部宪法》档案研究（2013）', url: 'https://aurora-journals.com/library_read_article.php?id=721' },
  janSuRsfsrConstitution: { name: 'GARANT法律数据库 · 1937年1月21日俄罗斯共和国宪法纪年', url: 'https://constitution.garant.ru/history/ussr-rsfsr/1937/' },
  janSuRsfsrResolution: { name: 'GARANT法律数据库 · 第十七次苏维埃代表大会宪法批准决议', url: 'https://constitution.garant.ru/history/ussr-rsfsr/1937/1591772/' },
  janSuDanzig23: { name: '俄罗斯总统图书馆 / 军事档案馆 · 1937年1月23日但泽问题材料', url: 'https://www.prlib.ru/item/1297613' },
  janSuPurchase25: { name: '美国国务院 FRUS · 卡普公司对苏出口申请会谈（文件402）', url: 'https://history.state.gov/historicaldocuments/frus1933-39/d402' },
  janSuCurrency26: { name: '《共青团真理报》· 1937年1月26日内务人民委员部秘密基金决议报道', url: 'https://www.kp.ru/daily/27388.3/4581811/' },
  janSuGermany27: { name: '俄罗斯总统图书馆 / 军事档案馆 · 苏里茨1937年1月27日外交报告', url: 'https://www.prlib.ru/item/1297637' },
  janSuFilmHoliday: { name: 'Chapaev俄罗斯电影史数据库 ·《度假》（На отдыхе）', url: 'https://chapaev.media/films/178' },
  janSuNikonov28: { name: '俄罗斯总统图书馆 / 军事档案馆 · 尼科诺夫1937年1月28日报告', url: 'https://www.prlib.ru/item/1297720' },
  janSuBdt: { name: '托夫斯托诺戈夫大剧院 · 官方历史演出年表', url: 'https://bdt.spb.ru/o-teatre/spektakli-bdt-1919-1955-godov.php' },
  janSuUkraineConstitution: { name: '世界宪法资料库 · 乌克兰共和国1937年宪法批准决议与文本', url: 'https://worldconstitutions.ru/?p=587' },
  janSuUkraineStudy: { name: '乌克兰《Viche》· 1937年宪法与最高苏维埃制度史（2011）', url: 'https://veche.kiev.ua/journal/2608/' },
  janSuRomania31: { name: '俄罗斯总统图书馆 / 军事档案馆 · 奥斯特洛夫斯基1937年1月31日报告', url: 'https://www.prlib.ru/item/1297738' },
  janSuThreats31: { name: '俄罗斯总统图书馆 / 军事档案馆 · 1937年1月31日德国军政关系报告', url: 'https://www.prlib.ru/item/1297692' },
  janSuJapan31: { name: '俄罗斯总统图书馆 / 军事档案馆 · 1937年1月31日德日关系与日本内阁危机报告', url: 'https://www.prlib.ru/item/1297736' },
}

type SourceIdJan = keyof typeof ussrJanuarySources
function recordJan(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJan, evidenceNote: string,
  references: SourceIdJan[] = [], actors: string[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jan37-su-${id}`, year: 1937, month: 1, day, country: 'ussr',
    date: `1937年1月${day}日`, precision: 'day', archive: true,
    category, title, location, summary, detail, source, evidenceNote, references,
    entities: [...new Set(['ussr', ...actors])], factions: [], topicIds: [],
    ...extra,
  }
}

const catalogueEvidenceJan = '单一官方馆藏目录：已核对总统图书馆的文书题名、署日、档案号和原件/复制件说明，未逐页校读原件扫描。只记录文书的形成及目录明确列出的主题，不把情报评价、传闻或外交预测写成已经发生的事实。'
const diaryEvidenceJan = '单一当事人日记：已读《我们的遗产》刊出的格拉德科夫日记正文及编者注，未校读手稿。日期按日记署日；转述他人的话、报纸消息和个人判断分别说明，不把传闻当作正式决定，不据此认定作品已经首演或出版。'

const ussrJanuaryEvents: HistoryEvent[] = [
  recordJan('census-forms', 1, '社会', '全国人口普查开始预填登记表', '苏联 · 全国',
    '普查员进入1月1日至5日的预填阶段，正式清点以5日午夜至6日零时为基准。',
    '1937年1月1日，全国人口普查进入预先填写登记表的阶段。俄罗斯科学院历史研究所的研究明确区分1月1—5日预填、1月6日单日清点，以及1月7—11日控制复查三个环节。\n\n预填表中的人口状况仍需按正式登记时点核定。本条记录调查作业开始，不表示全国人口总数已在1月1日确定，也不把同一人口普查拆成31次独立清点。',
    'janSuCensusStudy', '学术专著第5页与国家统计局地方机构普查史相互核对：采用预填阶段起点。正式清点日、复查期和初步结果形成时间分开。',
    ['janSuCensusRosstat']),
  recordJan('new-year-tree', 1, '文化', '莫斯科工会大厦举办儿童新年树活动', '苏联 · 莫斯科 · 工会大厦圆柱厅',
    '新年树在节庆政策转变后进入首都大型公共儿童活动，成为后来中央新年庆典的前身。',
    '1937年1月1日，莫斯科工会大厦圆柱厅举办儿童新年树活动。总统图书馆的历史说明引用1月2日《真理报》第6页对前一天活动的报道，记录了新年老人和舞台灯光等内容。\n\n这不是苏联历史上第一次儿童新年树：同一资料记载哈尔科夫在1935年12月31日已经举办。其意义在于1935年底节庆政策转变后，首都形成大型公共儿童庆典；本条不把1937年1月1日写成全国法定休假开始日。',
    'janSuTree', '总统图书馆的史料说明与鄂木斯克文化部门纪年相互核对；前者引《真理报》1937年1月2日第6页，原报版面未校读。采用活动日1月1日，刊出日另记。',
    ['janSuOmsk']),
  recordJan('academy-pay', 1, '经济', '科学院人员新的工资与学衔津贴制度开始适用', '苏联 · 科学院所属机构',
    '科学院网站转载的制度史将新的工资标准和院士、通讯院士津贴的适用起点记为1937年1月1日。',
    '俄罗斯科学院网站转载的科学人员待遇史，引用莫洛托夫向政治局提出的工资方案：从1937年1月1日起，为院士与通讯院士设置基本学衔津贴，并调整科学院所属研究机构人员工资。\n\n本条日期指报道所记制度适用期的开始，不能据此判断每个研究所何时发薪。原提案、政治局批准记录及实际工资册尚未核对，报道中的不同岗位金额不在本条中作为已核实数字扩写。',
    'janSuAcademyPay', '单一二手报道：已读俄罗斯科学院网站转载的《莫斯科共青团员报》文章，网站转载不等于原始法令。制度起点待原提案与工资档案进一步复核；不把追溯适用日写成批准日。'),
  recordJan('german-intelligence', 3, '军事', '红军情报局向伏罗希洛夫呈送德国战争准备材料', '苏联 · 红军情报局 → 国防人民委员',
    '乌里茨基附呈有关德国国内政治、经济及战争准备程度的情报材料。',
    '1937年1月3日，红军情报局负责人谢苗·乌里茨基向国防人民委员伏罗希洛夫呈送一份公文，附德国国内政治、经济状况与战争准备时间判断的情报材料。\n\n俄罗斯国家军事档案馆保存呈文原件及同时期经认证的德文译件，档案号РГВА，Ф.33987，Оп.3а，Д.1036，Л.14—20。可确认的是情报报告的形成，不据报告题名认定德国当日已完成某一战争计划。',
    'janSuIntelligence3', catalogueEvidenceJan),
  recordJan('umansky-davies', 3, '外交', '乌曼斯基向戴维斯建议把美苏交往重点放在未来', '美国 · 华盛顿 · 白宫外交招待会',
    '苏联使馆参赞在外交招待会上接触即将赴任的新大使，主张不要让既往争议主导关系。',
    '戴维斯后来提交国务院的报告记载，在1937年1月3日白宫外交招待会上，苏联驻美使馆参赞乌曼斯基主动与他交谈，建议把工作重点放在未来关系，避免只围绕过去的争议。\n\n这是戴维斯对一场接触的单方记录。报告还回顾其他不同日期的谈话，不把整份报告的全部内容都归到1月3日；更不能把这项建议写成双方已经解决债务争端。',
    'janSuDavies', '单一原始外交文书转录：已读FRUS文件337正文。报告署1月19日，却明确追述1月3日招待会；采用所记会谈日，而非发文日或2月9日收文日。'),
  recordJan('armor-purchase-memorandum', 4, '军事', '苏联使馆就舰用装甲板采购再次提交备忘录', '美国 · 华盛顿 · 苏联驻美使馆',
    '备忘录提出由阿姆托尔格公司与美国钢铁厂商交涉，采购供苏联舰艇使用的重型装甲。',
    '美国国务院1月13日致苏联大使特罗扬诺夫斯基的答复，明确提到使馆在1936年11月24日和1937年1月4日提交的备忘录。交涉涉及阿姆托尔格贸易公司与美国厂商谈判，购买供苏联战列舰与巡洋舰使用的重型装甲。\n\n本条记录1月4日备忘录所体现的再次交涉，原备忘录未收入FRUS正文，不能补写其金额、数量或合同条款。13日的原则答复和25日卡普公司的其他采购申请是后续不同活动。',
    'janSuNavalReplyEmbassy', '同期官方答复明确追述1月4日备忘录：已读FRUS文件401全文，编辑注说明1月4日原备忘录未刊印。因此仅取答复直接支持的日期与采购主题，不宣称读过备忘录原文。'),
  recordJan('kostanay-bakery', 5, '经济', '库斯塔奈提出兴建机械化面包厂的报告', '苏联 · 哈萨克共和国 · 库斯塔奈',
    '地区党组织就城市面包供应不足向上级提交建设建议。',
    '1937年1月5日，库斯塔奈地区党组织的阿·萨阿基扬向上级提交报告，建议建设机械化面包厂。地方报纸刊出的档案史家纪年明确记载该日期及提出建议的行为。\n\n文章以现有面包房产能不足解释这项诉求。本条只写报告与建设建议，不把建议当作已经批准、开工或投产；相关人口、需求和产能数字尚未通过原报告独立复核。',
    'janSuBread', '单一地方档案史家报道：已读署名纳塔利娅·兹多罗韦茨的纪年，未见原报告档案号与扫描。日期和建议主题按报道，建设结果未补写。'),
  recordJan('theatre-criticism', 5, '文化', '《苏维埃艺术》刊出对梅耶荷德剧院的批评', '苏联 · 莫斯科',
    '格拉德科夫日记记录收到报纸，剧院与评论机关的冲突进一步公开化。',
    '格拉德科夫1月5日日记写到，当天《苏维埃艺术》再次批评国立梅耶荷德剧院，并点名他本人。他在剧院读到了报纸，记述剧团对此的反应。\n\n本条记录报纸批评的刊出与剧院的即时反应。日记中的强烈评价属于作者个人立场；其所提1936年12月剧团会议不另改成1月5日会议，报纸原文也尚未复核。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('omsk-lecture-hall', 6, '文化', '鄂木斯克城市讲堂开放，首讲讨论新宪法', '苏联 · 鄂木斯克 · 党务教育馆',
    '城市讲堂在原商业俱乐部建筑开放，第一场讲座以“斯大林宪法”为题。',
    '鄂木斯克州文化部门的历史纪年把城市讲堂开放记在1937年1月6日。活动地点为党务教育馆，即原商业俱乐部；首场讲座主题是“斯大林宪法”。\n\n这是地方公共教育和政治宣传的机构性活动，不是当天制定新宪法。纪年没有列出讲者姓名、人数或讲稿，本条不补写这些细节。',
    'janSuOmsk', '单一地方官方纪年：已读文化部门日期条目，原始活动报道和讲稿未复核。采用机构开放日，不与全国普查日混为同一活动。'),
  recordJan('census-checks', 7, '社会', '人口普查进入控制复查阶段', '苏联 · 全国普查区',
    '单日清点后，普查作业安排在1月7日至11日复查登记完整性。',
    '人口普查在1月6日正式清点后，进入1月7—11日的控制复查阶段。俄罗斯科学院的专著把这一程序与此前的预填、单日清点区分开来，用以检查人口登记的完整性。\n\n本条记录一个连续作业阶段；史料未给出各普查区的逐日发现或修订数量，不能再补写为五条每天完成的独立结果。之后的政治调查与统计人员被捕也不能自动归入这五天。',
    'janSuCensusStudy', '学术研究正文第5页明确给出复查区间；未逐日核验各地实施情况。按跨日阶段记录，不表示全国每一区域每天都有同样进展。',
    [], [], { endDay: 11, precision: 'range', date: '1937年1月7日—11日' }),
  recordJan('gladkov-leaves-paper', 7, '文化', '格拉德科夫向《苏维埃艺术》表示停止合作', '苏联 · 莫斯科 · 《苏维埃艺术》编辑部',
    '剧院评论争议后，他前往编辑部，要求不再刊登自己的稿件。',
    '格拉德科夫1月7日日记记录，他与两名学生前往《苏维埃艺术》编辑部，领取批评剧院的报纸，并表示不再愿意合作，请编辑不要刊出他的评论。\n\n这是作者记述的合作中止行为，发生在1月5日的批评刊出后。他把此前工作称作六年，但劳动合同、辞职手续和编辑部答复未见独立材料，不能写成官方解除聘用决定。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('stalin-feuchtwanger', 8, '政治', '斯大林会见德国作家利翁·费希特万格', '苏联 · 莫斯科 · 克里姆林宫',
    '访苏作家与苏联领导人会谈，翌日报纸刊出会见照片。',
    '1937年1月8日，斯大林会见正在苏联访问的德国作家利翁·费希特万格。俄罗斯科学院哲学研究所的研究明确给出会谈日期，格拉德科夫1月9日日记也记录报纸报道了前一天的会见；日记刊物附有1月9日《真理报》照片。\n\n会见及报道可以确认，作家随后对苏联和政治审判的评价属于他的观察与立场。不能把作家的认可当作审判指控真实的独立证据；《莫斯科1937》的出版也不发生在这次会见日。',
    'janSuFeuchtwanger', '学术研究、当事人日记所记报纸消息及刊物所附同期照片相互核对。未逐字校读完整会谈记录，不补写具体对话或统一会谈时长。',
    ['janSuGladkov'], ['stalin']),
  recordJan('azerbaijan-deportation', 9, '政治', '内务人民委员部下达阿塞拜疆强制迁移指令', '苏联 · 阿塞拜疆共和国',
    '指令承接1936年12月的政府决定，规定把被当局划为不可靠的人群迁往伊朗及苏联偏远地区。',
    '大恐怖档案年表记载，1937年1月9日，苏联内务人民委员部依据1936年12月17日人民委员会决定，下达从阿塞拜疆迁出被当局划为“反革命分子”等人群的指令，涉及伊朗国籍者及部分家庭。\n\n这些标签是当局用于实施迁移的行政分类，不是本条对个人行为的事实认定。日期是下达指令的日期，不表示所有对象当天已被迁出；原指令全文与执行名册未复核，不扩写迁移人数。',
    'janSuTerrorChronology', '单一档案年表：已读《Index》整理的1月9日记录，原指令尚未逐字核对。1936年政府决定、1937年执行指令与实际迁移分开。'),
  recordJan('dariko-press-screening', 9, '文化', '《电影》报编辑部为《达里科》安排看片评论', '苏联 · 莫斯科 · 《电影》报编辑部',
    '格拉德科夫受邀观看格鲁吉亚电影，并当场口述评论。',
    '格拉德科夫1月9日日记记载，《电影》报编辑人员请他到编辑部观看格鲁吉亚电影《达里科》（Дарико），为接下来一期口述评论；他当天观看并完成口述。\n\n可确认的是编辑部看片和评论制作，不能把它当作全国公映或世界首映。日记对电影的个人评价、对稿件长度的约定也不等同于已刊报纸的实际内容。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('franco-soviet-report', 10, '外交', '驻法武官报告法苏军事合作会谈', '法国 · 苏联驻法武官处 → 苏联国防人民委员',
    '谢苗诺夫报告与法国总参谋部副首长关于对德战争情况下合作的谈话。',
    '1937年1月10日，苏联驻法武官尼古拉·谢苗诺夫向伏罗希洛夫形成报告，主题为与法国总参谋部副首长施韦斯古特讨论法苏军事合作，以及两国面对德国战争的行动问题。\n\n总统图书馆列出原件，档案号РГВА，Ф.33987，Оп.3а，Д.1027，Л.25—29。本条采用报告署日；目录并未把谈话本身的时间明确等同于报告日，也不能据此宣布两国已经签订新的作战协定。',
    'janSuFrance10', catalogueEvidenceJan),
  recordJan('omsk-art-exhibition', 12, '文化', '鄂木斯克首届州级美术展开放', '苏联 · 鄂木斯克',
    '地方文化纪年记展览从1月12日持续至2月3日。',
    '1937年1月12日，鄂木斯克举办首届州级美术展。当地文化部门纪年记录展期为1月12日至2月3日，并给出参展艺术家和作品的概数。\n\n本条只取开幕日，跨到2月的展期在正文说明，不把展览开放的每一天重复录成新事件。目录未附作品清单、原始展览图录或开幕报道，具体参展人数与件数不作进一步扩写。',
    'janSuOmsk', '单一地方官方纪年：已核对开放日和展期；未复核原展览图录。记录开幕，不把延续展出误作逐日新增活动。'),
  recordJan('naval-plans-reply', 13, '军事', '美国答复苏联购舰图纸与设备交涉', '美国 · 华盛顿 → 卡普进出口公司',
    '答复称海军部门无法承担图纸准备工作，同时说明私人设计与出口须受军事保密限制。',
    '1937年1月13日，美国国务院答复卡普进出口公司关于获取“列克星敦”“科罗拉多”“密西西比”等军舰非机密设计、图纸和设备，以便对苏出口的请求。答复说海军部人手不足，无法承担所要求的图纸准备工作。\n\n正文同时指出，在遵守1917年《间谍法》有关国防信息限制的前提下，私人设计师和企业不存在一概禁止对苏设计或出售舰船设备的条约与法律。本条记录答复及限制，不代表苏联当天获得完整图纸、出口许可证或军舰交付。',
    'janSuNavalReply', '已读FRUS文件400全文。日期为美国答复署日，苏联采购请求提出更早；不把法律上未一概禁止出口写成具体采购已获批准。'),
  recordJan('boris-rehearsal', 13, '文化', '梅耶荷德剧院为《鲍里斯·戈杜诺夫》排练皮缅场景', '苏联 · 莫斯科 · 国立梅耶荷德剧院',
    '格拉德科夫记录阿卜杜洛夫首次在该剧院参与皮缅角色排练。',
    '格拉德科夫1月13日日记记录《鲍里斯·戈杜诺夫》排练在剧院门厅进行，阿卜杜洛夫首次在国立梅耶荷德剧院排练皮缅角色，导演指导其动作与舞台表现。\n\n这是有明确日期的创作过程记录。日记称演员此前秋季已经加入剧团，不写成当天入团；排练也不意味着该制作已经首演。对建设经费的谈话属于另一事项，未当作拨款档案录入。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('spain-politburo', 14, '外交', '政治局就西班牙海上监督和黄金议题作出决议', '苏联 · 莫斯科',
    '档案保存涉及国际海上监督及伦敦不干涉委员会黄金讨论的决议。',
    '1937年1月14日，联共（布）政治局形成关于西班牙水域国际海上监督，以及伦敦不干涉委员会讨论西班牙黄金问题的决议。总统图书馆列出决议原件及李维诺夫手迹，档案号РГАСПИ，Ф.17，Оп.166，Д.568，Л.66。\n\n目录能够支持决议日期与议题。正文细节尚未从扫描逐字核对，不据此虚拟投票内容、舰队部署或黄金运输日期，更不写成当天西班牙黄金首次到达苏联。',
    'janSuSpain14', catalogueEvidenceJan),
  recordJan('kazakhstan-population-report', 14, '社会', '哈萨克统计机关报告此前农村人口的大幅减少', '苏联 · 哈萨克共和国',
    '萨马托夫的报告讨论1930年代前半期农村人口变化，成为研究饥荒与迁移的重要材料。',
    '俄罗斯科学院《封存半世纪》专著第44页引用哈萨克国民经济核算机关负责人萨马托夫署1937年1月14日的报告。报告回顾1930—1933年农村人口大幅减少，以及此后人口变化。\n\n报告中的人口减少不等于全部是死亡人数，还涉及迁移及统计口径。日期是回顾性报告形成日，不是饥荒或所有人口损失发生日；本条不把文书中的减少数直接换算成当天死亡人数。',
    'janSuCensusStudy', '单一学术档案引文：已核对专著第44页报告署日、作者与主题；未见原报告扫描。区分人口存量变化、死亡、迁移和回顾性上报。'),
  recordJan('rsfsr-congress-open', 15, '政治', '俄罗斯共和国第十七次特别苏维埃代表大会开幕', '苏联 · 莫斯科',
    '大会开始讨论共和国宪法草案，1月21日完成批准。',
    '1937年1月15日，俄罗斯苏维埃联邦社会主义共和国第十七次特别苏维埃代表大会开幕。达尼洛娃的档案研究记录大会召开与宪法讨论，大学研究的文献表也列出1月15日晚第一次会议的加里宁报告。\n\n俄罗斯共和国宪法的批准在1月21日，与1936年12月5日已通过的苏联宪法是两个不同法律层次。本条记录开幕，不把后续批准结果提前写成开幕当天已经通过。',
    'janSuConstitutionStudy', '单一学术档案研究：已读大会日期与宪法准备经过，研究引用国家档案与同期报纸；未逐页校读大会速记原本。',
    ['janSuRsfsrConstitution']),
  recordJan('vishnevsky-mediation', 15, '文化', '格拉德科夫向维什涅夫斯基提出与梅耶荷德合作的设想', '苏联 · 莫斯科',
    '会谈尝试缓和剧院与剧作家矛盾，并讨论创作西班牙题材剧目的可能。',
    '格拉德科夫1月15日日记记录，他前往剧作家弗谢沃洛德·维什涅夫斯基家中，介绍梅耶荷德剧院的处境，提出修复双方关系，并设想由维什涅夫斯基写西班牙题材剧目、梅耶荷德执导。\n\n日记记下对方愿意考虑的态度，但作者承认自己夸大了代表剧团的权限。不能据这场谈话写成双方正式签约、剧本完成或制作开始；这是一次创作与合作意向的接触。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('theatre-affiliation-proposal', 16, '文化', '梅耶荷德向格拉德科夫谈及改变剧院隶属关系的设想', '苏联 · 莫斯科',
    '导演在私人谈话中设想借助军方支持，摆脱艺术事务机关对剧院的控制。',
    '格拉德科夫1月16日日记记述，梅耶荷德在私人谈话中设想让剧院转入军事系统，成为实验性红军剧院，以改变与艺术事务机关的关系。\n\n日记中的军队人事变动说法属于当时传闻，不能据此认定图哈切夫斯基已经取代伏罗希洛夫，或军方批准了隶属变更。本条只记录导演表达的方案，强调它尚非行政决定。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('theatre-authorities', 17, '文化', '梅耶荷德与艺术事务委员会负责人发生剧目争执', '苏联 · 莫斯科 · 艺术事务委员会',
    '导演就剧院何时推出苏联题材剧目与克尔任采夫交涉，随后向格拉德科夫转述。',
    '格拉德科夫1月17日日记记录，梅耶荷德赴艺术事务委员会见克尔任采夫，返回排练后谈到双方就苏联题材剧目的安排产生争执，涉及剧本《娜塔莎》是否已提交的问题。\n\n格拉德科夫未亲自出席该次交涉，因此争执细节是导演的即时转述。可支持当天交涉的记载，不能把转述的对话当作逐字会议记录，更不能写成剧院当天已被关闭。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('bukharin-editor-announcement', 18, '政治', '报纸公布布哈林离开《消息报》编辑岗位的消息', '苏联 · 莫斯科',
    '格拉德科夫记下编辑署名消失及随后出现的官方消息。',
    '格拉德科夫1月18日日记记载，前一天《消息报》已不再有布哈林的编辑署名，当天官方公布了他被撤去编辑职务的消息。\n\n本条明确采用日记所记消息公布日，未核对任免决定原件，也不据报纸署名变化推断准确任免时刻。作者关于居家监视等说法是传闻，不作为1月18日已被正式逮捕的证据。',
    'janSuGladkov', '单一当事人日记：已读1月18日条目。日期指作者所记官方消息公布，不等同于任免决定署日；原报和决定原件未校读。'),
  recordJan('davies-arrival', 19, '外交', '克列斯廷斯基接见到任的美国驻苏大使戴维斯', '苏联 · 莫斯科 · 外交人民委员部',
    '戴维斯抵达莫斯科后会见副外交人民委员，提交国书副本并请求安排正式呈递。',
    'FRUS文件337记载，戴维斯1月19日上午抵达莫斯科，当日下午与使馆秘书亨德森一同拜访副外交人民委员克列斯廷斯基，交出国书副本并请求安排向加里宁正式呈递。随后他又拜访斯托莫尼亚科夫。\n\n李维诺夫当时在日内瓦，报告明确说明由副委员接见。交出副本、请求预约与正式向国家元首呈递国书不能混为一项；报告提及可能的后续日期，不证明那些预约已经实现。',
    'janSuDavies', '单一原始外交文书转录：已读FRUS文件337的到任与会见段落，采用明示的1月19日。文件还含1月21日的后续叙述，不能机械把所有段落按页头署日归日。'),
  recordJan('trial-announcement', 20, '政治', '报纸刊出“平行中心”案将于23日开庭的消息', '苏联 · 莫斯科',
    '格拉德科夫记下检察机关消息与被告名单，公审前的宣传开始展开。',
    '格拉德科夫1月20日日记记载，报纸刊出苏联检察机关关于“平行中心”案件的消息，宣布1月23日开始审判，并列出皮亚塔科夫、拉狄克、索科利尼科夫等被告。\n\n本条是案件公告的刊出，正式开庭仍在23日。新闻中的指控不构成被告确曾从事相关活动的事实证明；原检察公告与报纸版面尚未直接校读。',
    'janSuGladkov', '单一当事人日记所记报纸消息：采用消息刊出日1月20日。没有把指控或作者关于被告的认识当作定罪依据。'),
  recordJan('rsfsr-constitution', 21, '政治', '俄罗斯共和国通过1937年宪法', '苏联 · 莫斯科 · 特别苏维埃代表大会',
    '第十七次特别代表大会批准新的共和国宪法，把联盟宪法框架落实到共和国。',
    '1937年1月21日，俄罗斯共和国第十七次特别苏维埃代表大会批准新宪法。GARANT法律纪年明确列出批准决议日期，档案研究记录了最后会议及表决经过，美国大使的外交报告也提到1月21日为大会最后一次会议。\n\n这是俄罗斯加盟共和国的宪法，不是把苏联宪法重新制定一次。文本规定的代表机构与权利宣示，也不意味着当日已举行新制选举或在实际生活中全部实现。',
    'janSuRsfsrConstitution', '法律批准纪年、学术档案研究与同期外交报告交叉核对。采用批准日1月21日；新机构选举和条文实际执行另查。',
    ['janSuRsfsrResolution', 'janSuConstitutionStudy', 'janSuDavies']),
  recordJan('danzig-report', 23, '军事', '红军情报局呈报德国与波兰的但泽交涉材料', '苏联 · 红军情报局 → 国防人民委员',
    '乌里茨基向伏罗希洛夫附呈情报文件汇编。',
    '1937年1月23日，乌里茨基向伏罗希洛夫提交呈文，附有关德国与波兰就但泽问题谈判的情报文件汇编。总统图书馆记载呈文原件及经认证的同时期德文译件，档案号РГВА，Ф.33987，Оп.3а，Д.1036，Л.27—36。\n\n本条记录苏联军情材料的呈送。报告所讨论的交涉可能早于呈文日期，不把材料形成日等同于德波谈判日，更不据此断言已达成某项协议。',
    'janSuDanzig23', catalogueEvidenceJan),
  recordJan('trial-editorial', 24, '政治', '《真理报》刊出攻击莫斯科审判被告的社论', '苏联 · 莫斯科',
    '格拉德科夫日记记录《卑劣者中的最卑劣者》社论与报纸集中报道。',
    '格拉德科夫1月24日日记记载，《真理报》刊出题为“Подлейшие из подлых”的社论，可译作《卑劣者中的最卑劣者》，各报集中登载审判材料。\n\n这条记录的是审判期间的宣传活动。标题中的谴责来自报纸，并非本长卷对被告的事实判断；报纸集中刊载材料也不能代表每一位民众真实持有同样意见。',
    'janSuGladkov', '单一当事人日记记录：已核对社论题名与1月24日署日，原报全文未读。宣传文本与案件真实性分开。'),
  recordJan('vultee-license-request', 25, '军事', '卡普公司提出向苏联出口两架Vultee飞机的许可申请', '美国 · 华盛顿 · 国务院',
    '公司代表同时讨论对苏出口拆解舰船的障碍。',
    '1937年1月25日，卡普进出口公司的沃尔夫与罗兹到美国国务院军械管制办公室，提出出口两架Vultee飞机到苏联的许可申请，并讨论拆解舰船出口问题。美国官员格林在同日备忘录中记录了这次接触。\n\n公司代表说造船企业仍希望得到更直接的政府态度说明。格林建议企业自行写信询问；备忘录没有宣布许可证获批、飞机起飞或舰船交付，不能补写为当天完成采购。',
    'janSuPurchase25', '单一原始会谈备忘录转录：已读FRUS文件402全文；明确区分提出出口申请、法律意见、企业顾虑与实际交付。'),
  recordJan('nkvd-secret-funds', 26, '经济', '政治局要求内务人民委员部移交秘密基金中的贵重财物', '苏联 · 莫斯科 · 内务与财政人民委员部',
    '报道援引政治局P45/205记录，称贵金属、宝石与部分外汇应交财政机关。',
    '《共青团真理报》关于内务人民委员部秘密基金的报道，援引政治局记录P45/205，记1937年1月26日通过征询形成决定，要求把报告所列秘密基金中的部分贵重财物交财政人民委员部。\n\n本条属于财政管理决定的报道，尚未核验原始决议和交接账簿。报道涉及不同基金、汇率及估价，金额不直接合并；决定移交也不等于财物已在当天全部到账。',
    'janSuCurrency26', '单一新闻报道转引档案：已读日期与P45/205引用，原件未核验。未采信宝石估价、基金总额或报道对个人人物动机的推断。'),
  recordJan('yezhov-rank', 27, '政治', '叶若夫获授国家安全总委员衔', '苏联 · 莫斯科',
    '档案年表记政治局批准有关决议草案，翌日报纸刊出授衔消息。',
    '大恐怖档案年表记载，1937年1月27日，政治局批准关于授予内务人民委员叶若夫国家安全总委员衔的中央执行委员会决议草案，同时记有雅戈达转入预备役的决定。格拉德科夫1月28日日记记录报纸已刊出这些消息。\n\n本条把1月27日决议环节与1月28日刊报分开，不把雅戈达转入预备役写成当日被捕。授衔也不能代替内务人民委员任命；叶若夫在1936年已经担任该职。',
    'janSuTerrorChronology', '档案年表与当事人翌日所记报纸消息相互核对：采用决议日期1月27日；原决议和原报未逐字校读。',
    ['janSuGladkov']),
  recordJan('surits-report', 27, '外交', '驻德代表苏里茨报告德苏政治与贸易关系', '德国 · 苏联驻德代表处 → 苏联外交人民委员部',
    '外交报告讨论德国对外政策及苏德政治、贸易经济关系。',
    '1937年1月27日，苏联驻德代表雅科夫·苏里茨向副外交人民委员克列斯廷斯基发送信息报告，涉及德国对外政策与苏德政治、贸易经济关系。总统图书馆保存目录中列的是复制件，档案号РГВА，Ф.33987，Оп.3а，Д.1036，Л.85—97。\n\n可确认的是外交报告形成及其讨论主题。未读原件全文前，不推导具体贸易额、谈判承诺或政策转向，也不把苏联代表的判断当成德国政府已经实施的决定。',
    'janSuGermany27', catalogueEvidenceJan),
  recordJan('repertoire-conference', 27, '文化', '全苏剧目会议开幕，克尔任采夫作报告', '苏联 · 莫斯科 · 艺术事务委员会',
    '格拉德科夫记述自己到场听取开幕报告。',
    '格拉德科夫1月27日日记记录，他到艺术事务委员会参加全苏剧目会议开幕，听取克尔任采夫报告后离开。这是围绕剧院剧目管理的全国性会议活动。\n\n作者对报告的负面评价属于个人感受。日记未在该段转录会议决议、与会者名单或全部会期，本条不自行拟定“新规”，也不声称作者全程参加。',
    'janSuGladkov', diaryEvidenceJan),
  recordJan('holiday-film', 27, '文化', '列宁格勒电影制片厂喜剧《度假》首映', '苏联 · 电影公映',
    '埃杜阿尔德·约翰逊执导的影片在电影史数据库中记1月27日首映。',
    '俄罗斯电影史数据库Chapaev把列宁格勒电影制片厂的喜剧《На отдыхе》（此处译作《度假》）首映日记为1937年1月27日。导演为埃杜阿尔德·约翰逊，编剧列有叶夫根尼·施瓦茨和尼古拉·奥列伊尼科夫。\n\n影片讲述在度假地隐瞒职业身份的人物故事。数据库注明存世版本缺第六卷；本条未观看完整拷贝，也未查到首映城市、影院和原始广告，因此只采用数据库的公映日期，不扩写发行规模。',
    'janSuFilmHoliday', '单一专业电影资料库：已核对作品页首映日、制片厂及主创字段；原始首映广告与拷贝未复核。'),
  recordJan('nikonov-report', 28, '军事', '尼科诺夫报告德日协定与德国对罗马尼亚的计划', '苏联 · 红军情报局 → 国防人民委员',
    '情报局副负责人向伏罗希洛夫提交专项报告。',
    '1937年1月28日，红军情报局副负责人阿·尼科诺夫向伏罗希洛夫提交题为《论德日条约及德国法西斯对罗马尼亚的计划》的报告。总统图书馆记载原件，档案号РГВА，Ф.33987，Оп.3а，Д.1036，Л.52—54。\n\n本条以苏联军情分析为事件。题名中的措辞来自文书，具体计划的真实性、确定程度和执行日期需要其他材料支持，不把报告变成同日已发生的德国行动。',
    'janSuNikonov28', catalogueEvidenceJan),
  recordJan('bdt-big-day', 29, '文化', '列宁格勒大剧院首演基尔申的《大日子》', '苏联 · 列宁格勒 · 大剧院',
    '阿列克谢·季基执导的新制作进入剧院演出记录。',
    '托夫斯托诺戈夫大剧院官方历史年表记载，1937年1月29日首演弗拉基米尔·基尔申的《Большой день》（此处译作《大日子》）。该制作由阿列克谢·季基执导，阿·博苏拉耶夫负责舞台设计，瓦·奥兰斯基作曲。\n\n本条采用机构自身的演出日期和主创信息。未读剧本或当年的评论，不补写剧情、观众反应和场次，也不把作者、导演此后的被捕归到首演当天。',
    'janSuBdt', '单一剧院官方演出年表：已核对1937年条目中的作品、导演与1月29日首演日；原节目单未复核。'),
  recordJan('nkvd-census-report', 29, '社会', '内务人民委员部报送特殊普查对象的初步统计', '苏联 · 莫斯科 · 内务人民委员部 → 中央统计机关',
    '采萨尔斯基向克拉瓦尔提交由内务系统登记的人口初步结果。',
    '俄罗斯科学院《封存半世纪》专著第105页转引采萨尔斯基1937年1月29日致中央国民经济核算机关负责人克拉瓦尔的信，报告内务系统不同类别普查对象的初步结果；第109页所列统计表也署1月29日。\n\n这是特殊登记对象的结果上报，不能与1月6日全国清点混为同一行为。表下注明部分地区成人数据未报齐、部分数字采用推算，且材料不供公开发表；本条不据这些表格推出完整全国人口或把所有内务系统登记者都当作囚犯。',
    'janSuCensusStudy', '已读学术专著第105页的信件引文及第109页表格署日和注释；引用档案РГАЭ，Ф.1562，Оп.329，Д.143，Л.148—153。原件未校读，初步统计、缺报与推算限制保留。'),
  recordJan('ukraine-constitution', 30, '政治', '乌克兰共和国通过1937年宪法', '苏联 · 乌克兰共和国 · 基辅',
    '第十四次特别苏维埃代表大会批准新的共和国宪法。',
    '1937年1月30日，乌克兰共和国第十四次特别苏维埃代表大会在基辅批准新宪法。宪法资料库转录的批准决议明示地点与署日，《Viche》的制度史研究也记同一日期。\n\n新宪法建立最高苏维埃等制度框架；第一届共和国最高苏维埃选举在1938年，不能写成1月30日新议会已经完成选举。资料库的部分译文有共和国与联盟缩写混淆，本条仅使用可交叉核对的批准日期、机构与制度概述。',
    'janSuUkraineConstitution', '批准决议转录与乌克兰制度史研究相互核对；未校读原法律公报，转录中的明显缩写和译名问题不照搬。',
    ['janSuUkraineStudy']),
  recordJan('red-square-rally', 30, '社会', '莫斯科红场举行围绕审判的群众集会', '苏联 · 莫斯科 · 红场',
    '格拉德科夫随剧院队列参加集会，记录赫鲁晓夫等人讲话。',
    '格拉德科夫1月30日日记记载，他当天随国立梅耶荷德剧院队列参加红场集会，记录赫鲁晓夫、什维尔尼克和科马罗夫从列宁陵墓台上讲话。编者注把这一集会放在莫斯科审判宣传背景中。\n\n可确认作者所记参加和讲话者，不据日记推算人群规模、所有人的真实态度或强制动员比例。集会宣传与被告是否有罪属于两个不同层面的材料。',
    'janSuGladkov', '单一参加者日记与编者注：已读1月30日条目。对集会人数、民意和动员方式没有独立证据，不作推算。'),
  recordJan('german-japanese-assessments', 31, '军事', '红军情报局集中报告德日关系与德国军政局势', '苏联 · 红军情报局 → 国防人民委员',
    '两份同日呈文分别讨论德国军政关系、对外威胁和日本内阁危机。',
    '1937年1月31日，乌里茨基向伏罗希洛夫形成两份相关报告：一份涉及希特勒与德国军队关系及对西班牙、但泽、捷克斯洛伐克的威胁判断；另一份涉及德日关系、德国军队重整及日本政府危机。\n\n总统图书馆分别列出РГВА，Ф.33987，Оп.3а，Д.1036，Л.100与Л.83—84的原件。本条合并展示同一机构同日相近主题的分析，避免按报告中的每个国家再增加一条事件。情报预测不等于当日发生的战争或外交协议。',
    'janSuThreats31', catalogueEvidenceJan, ['janSuJapan31']),
  recordJan('romania-report', 31, '外交', '驻罗马尼亚代表向李维诺夫报告当地局势', '罗马尼亚 · 苏联代表处 → 苏联外交人民委员部',
    '奥斯特洛夫斯基形成罗马尼亚国内形势与对外政策的报告。',
    '1937年1月31日，苏联驻罗马尼亚代表米·奥斯特洛夫斯基向外交人民委员李维诺夫提交关于罗马尼亚局势与对外政策的报告。总统图书馆的目录记复制件，档案号РГВА，Ф.33987，Оп.3а，Д.1034，Л.15—32。\n\n日期是苏联外交报告的署日，不是其中全部罗马尼亚政务活动的日期。没有校读正文前，本条不概括具体外交承诺、边界安排或贸易成果。',
    'janSuRomania31', catalogueEvidenceJan),
]

// ===== 1 月内联条目（原 january1937.ts ussr 块，共 4 条） =====
const janInlineRuSources = {
  ...ussrJanuarySources,
  janCensus: { name: '伊利诺伊大学 · Seventeen Moments：The Lost Census', url: 'https://seventeenmoments.web.illinois.edu/1939-2/the-lost-census/' },
  janCensusPaper: { name: '剑桥《历史学刊》· 1937年人口普查与斯大林统治的限度', url: 'https://core-cms.prod.aop.cambridge.org/core/journals/historical-journal/article/abs/1937-census-and-the-limits-of-stalinist-rule/EA2018DAD588327DE868929E99DE206F' },
  janMoscowTrial: { name: 'FRAME · 莫斯科公审（1936—1938）', url: 'https://propagandaarchive.org/case-studies/moscow-show-trials-1936-1938/' },
  janPurgeDecree: { name: '彼尔姆纪念 · 1937—1938年大恐怖简明年表', url: 'https://www.pmem.ru/index.php?id=1573' },
  janVerdict: { name: '《Wairarapa Age》1937年2月1日 · 莫斯科审判宣判报道', url: 'https://paperspast.natlib.govt.nz/newspapers/WAG19370201.2.37' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineRuSources,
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
const janInlineRuEvents: HistoryEvent[] = [
  overseasJanInline('ussr', recordJanInline('ussr-census', 6, '社会', '苏联1937年人口普查完成单日清点', '苏联 · 全国',
    '首次以单日清点为主，登记约1.62亿人，低于预期；结果随后被封存。',
    '1937年1月，苏联举行1926年以来首次全国人口普查。普查在1月1日至5日发放表格，以1月5日午夜至6日零时的人口为登记时点，并在1月6日完成单日清点。这是苏联历史上唯一一次单日普查，也是首次、最后一次在普查中询问宗教信仰。\n\n初步结果约1.62亿人，低于官方预期。结果没有按原计划公布，负责统计的官员后来被逮捕，普查被宣布为“破坏性”的，1939年又进行了新的普查。本条只记录普查的实施与结果处理，不把1937—1938年大清洗的全部数字归到这一天。',
    [], [], 'janCensus', {
      date: '1937年1月6日',
      references: ['janCensusPaper', 'janSuCensusStudy'],
      evidenceNote: '俄罗斯联邦国家统计局资料记普查为1月1—5日、1月6日单日清点；剑桥《历史学刊》论文记1937年1月举行。人口数按档案研究约为1.62亿，具体尾数不作绝对化。',
    })),
  overseasJanInline('ussr', recordJanInline('ussr-closed-trial', 8, '政治', '苏联司法与检察机关限制涉密案件中的控辩参与', '苏联 · 莫斯科',
    '通函指示军事法庭对可能泄露军事、外交或国家机密的案件，原则上在控辩双方不参加的情况下审理。',
    '1937年1月8日，苏联司法人民委员部与苏联检察机关发出通函。据大恐怖档案年表，军事法庭审理可能泄露军事、外交或国家机密的案件时，原则上不由控辩双方参加。这类案件包括以叛国、间谍、破坏或恐怖活动等罪名提出的指控。\n\n本条记录通函及对程序参与的限制，不把受限程序自动概括成当天所有审判都不公开，也不把所列罪名当作被告确有相应行为的证明。指令发出、具体案件受理与审结日期分别处理。',
    [], ['soviet-court'], 'janPurgeDecree', {
      date: '1937年1月8日',
      actions: [aJanInline('soviet-court', '按通函限制涉密案件中的控辩参与。')],
      references: ['janSuTerrorChronology'],
      evidenceNote: '已读《Index》档案年表的1月8日条目，另保留“彼尔姆纪念”年表入口；通函原件未逐字校读。控辩不参加与法庭是否向公众开放是不同问题。',
    })),
  overseasJanInline('ussr', recordJanInline('ussr-trial-open', 23, '政治', '第二次莫斯科审判开庭，17人被控“反苏托洛茨基中心”', '苏联 · 莫斯科 · 工会大厦圆柱厅',
    '皮亚塔科夫、拉狄克、索科利尼科夫等受审，被控破坏工厂铁路并为德国、日本从事间谍活动。',
    '1937年1月23日，苏联最高法院军事法庭在莫斯科工会大厦圆柱厅开庭，审理被称为“反苏托洛茨基中心”的案件。被告共17人，包括重工业副人民委员皮亚塔科夫、拉狄克、索科利尼科夫、谢列布里亚科夫等。起诉书指控他们组织破坏活动、炸毁工厂和铁路，并为德国和日本提供情报。\n\n审判在公开场合进行，但被告的供述是在大清洗的审讯压力下取得的。本条把开庭与被告名单作为可确认的事实，不把起诉书中的罪名当作已经证实的罪行；审判持续到1月30日。',
    [], ['soviet-court'], 'janMoscowTrial', {
      endDay: 30, precision: 'range', date: '1937年1月23日—30日',
      actions: [aJanInline('soviet-court', '开庭审理17名被告，听取起诉与供述。')],
      evidenceNote: '审判起止日按常见记载为1月23—30日；开庭地点与被告名单见FRAME资料及苏联审判研究。',
    })),
  overseasJanInline('ussr', recordJanInline('ussr-trial-verdict', 30, '政治', '莫斯科审判宣判：13人死刑，拉狄克等4人监禁', '苏联 · 莫斯科',
    '法庭判处13人枪决、4人监禁；死刑在2月1日执行。',
    '1月30日，军事法庭对“反苏托洛茨基中心”案宣判：皮亚塔科夫等13人被判死刑，拉狄克、索科利尼科夫、阿诺德被判十年监禁，斯特罗伊洛夫被判八年。死刑于2月1日执行。\n\n当时通讯社的电讯有的以莫斯科1月29日为发稿日，因此不同资料对“宣判日”有1月29日与30日两种记法。本条采用审判通常的结束日1月30日，并在说明中保留差异；执行日2月1日不属于1月档案，只在正文交代。',
    [], ['soviet-court'], 'janVerdict', {
      date: '1937年1月30日',
      actions: [aJanInline('soviet-court', '宣判13人死刑、4人监禁。')],
      evidenceNote: '《Wairarapa Age》1937年2月1日转引莫斯科1月29日电讯，记13人死刑、拉狄克与索科利尼科夫等十年、斯特罗伊洛夫八年；与1月30日结束的通行记载相差一日。',
    })),
]
// ===== 2 月（原 ussrFebruary1937.ts） =====
// February 1937 in the USSR: the second Moscow trial's sentences are carried
// out, Pushkin's centenary is staged nationwide, and the February–March
// Central Committee plenum opens the way to mass repression.
const ussrFebruarySources = {
  febSuTrials: { name: 'Wikipedia · Moscow trials（第二次莫斯科审判与1937年2月1日执行）', url: 'https://en.wikipedia.org/wiki/Moscow_trials' },
  febSuPushkin: { name: 'ФЭБ · 1937年苏联普希金逝世百年纪念活动记录', url: 'http://feb-web.ru/feben/pushkin/serial/v37/v372492-.htm?cmd=2' },
  febSuPushkinCity: { name: 'Wikipedia · February 1937（儿童村改名普希金市）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febSuPlenum: { name: '1000 Dokumente · 斯大林在1937年2月23日—3月5日中央全会上的报告', url: 'https://www.1000dokumente.de/Dokumente/I._V._Stalin,_%C3%9Cber_die_M%C3%A4ngel_der_Parteiarbeit_und_die_Ma%C3%9Fnahmen_zur_Liquidierung_der_trotzkistischen_und_sonstigen_Doppelz%C3%BCngler' },
  febSuBukharin: { name: 'Wikipedia · Nikolai Bukharin（1937年2月27日被捕）', url: 'https://en.wikipedia.org/wiki/Nikolai_Bukharin' },
}

type SourceIdFeb = keyof typeof ussrFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdFeb, evidenceNote: string,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `feb37-su-${id}`, year: 1937, month: 2, country: 'ussr', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: ['ussr'], source, topicIds: [], evidenceNote, ...extra,
  }
}

const ussrFebruaryEvents: HistoryEvent[] = [
  recordFeb('executions', 1, '政治', '第二次莫斯科审判死刑判决执行', '苏联 · 莫斯科',
    '“反苏托洛茨基中心”案十三名被告被执行死刑。',
    '1月23日至30日，苏联最高法院军事审判庭审理“反苏托洛茨基中心”案，17名被告被控破坏、间谍与阴谋推翻苏维埃政权。1月30日宣判13人死刑、4人监禁，死刑于2月1日执行。\n\n被执行者包括谢列布里亚科夫、穆拉洛夫等老布尔什维克。审判中的指控与供述是在大清洗背景下取得的，不能当作已证实的犯罪事实；本条只记判决执行这一司法与政治镇压节点。',
    'febSuTrials',
    '二次审判的起止、判决与2月1日执行见莫斯科审判研究综述；具体执行地点与名单细节未逐项核对原始档案。',
    { references: [], entities: ['ussr', 'stalin'] }),
  recordFeb('pushkin-centenary', 10, '文化', '普希金逝世百年纪念大会在莫斯科大剧院举行', '苏联 · 莫斯科 · 大剧院',
    '苏联党政高层出席普希金逝世一百周年纪念大会，纪念活动在全国展开。',
    '2月10日，苏联在莫斯科大剧院举行亚历山大·普希金逝世一百周年纪念大会，斯大林等党政高层出席。纪念活动包括群众集会、纪念碑碑文更新、展览、出版与广播，普希金被塑造为民族文化的象征。\n\n百年纪念是苏联文化政治的重要事件：国家以空前的规模推广经典文学，同时把诗人形象纳入统一的文化叙事。本条记录纪念大会，不把官方塑造的形象等同于当时的全部文学评价。',
    'febSuPushkin',
    'ФЭБ专题文献记2月10日晚大剧院纪念大会及全国活动；俄文资料与中文转述对细节有差异，正文只取大会日期与基本性质。',
    { references: ['febSuPushkinCity'] }),
  recordFeb('pushkin-rename', 10, '文化', '儿童村正式改名普希金市', '苏联 · 列宁格勒州',
    '原沙皇村/儿童村在普希金百年纪念日更名为普希金市。',
    '2月10日，列宁格勒郊区的儿童村（原沙皇村）在普希金逝世一百周年纪念活动中正式更名为普希金市。\n\n更名把诗人纪念与地方行政身份结合起来。本条记录更名行为，不把更名写成城市建立或所有居民生活当天发生变化。',
    'febSuPushkinCity',
    '日期与更名见1937年2月事件汇编；苏联最高苏维埃或地方行政命令原文未逐字校读。',
    { references: ['febSuPushkin'] }),
  recordFeb('plenum', 23, '政治', '联共（布）中央全会开幕', '苏联 · 莫斯科',
    '中央全会讨论党的工作与“托洛茨基分子”问题，为大规模肃反提供政治依据。',
    '2月23日，联共（布）中央全会开幕，会议持续至3月5日。斯大林作《论党的工作缺点和消灭托洛茨基及其他两面派分子的办法》报告，会议把肃清“托洛茨基分子”和“两面派”作为中心议题之一。\n\n全会为此后的大规模镇压提供意识形态与政治依据。会议原定2月19日开幕，因政治局委员奥尔忠尼启泽去世推迟。本条记录全会开幕，不把全会期间的讨论与3月以后的全部镇压行动混为一天。',
    'febSuPlenum',
    '1000 Dokumente与俄文会议文献均记2月23日—3月5日；奥尔忠尼启泽去世与开幕推迟见相关研究，具体死因存在争议，正文不展开。',
    ),
  recordFeb('bukharin-arrest', 27, '政治', '布哈林与李可夫被捕', '苏联 · 莫斯科',
    '中央全会期间，布哈林与李可夫被开除出党并逮捕。',
    '2月27日，在联共（布）中央全会期间，尼古拉·布哈林与阿列克谢·李可夫被开除出党并逮捕。两人都是老布尔什维克，此前已被排除在党和政府的重要职务之外。\n\n布哈林与李可夫后来在1938年的“二十一人审判”中被判死刑。本条记录1937年2月27日的逮捕，不把后来的审判与处决提前到当天，也不把审判中的指控当作已证实的事实。',
    'febSuBukharin',
    '维基百科布哈林条目记2月27日在中央全会后被捕；俄文资料与《The Nation》文章支持同一日期。逮捕令与审讯档案未逐页核对。',
    { references: [] }),
]

// ===== 3 月（原 ussrMarch1937.ts） =====
// March 1937 in the USSR: the February–March Central Committee plenum closes,
// Stalin frames the case for mass repression, and the Red Army reports on
// German rearmament.
const ussrMarchSources = {
  marSuStalin: { name: 'J. Stalin · Mastering Bolshevism（1937年3月3日报告与3月5日结论）', url: 'https://dai.mun.ca/PDFs/radical/MasteringBolshevism.pdf' },
  marSuPlenum: { name: '1000 Dokumente · 斯大林在1937年2月23日—3月5日中央全会上的报告', url: 'https://www.1000dokumente.de/Dokumente/I._V._Stalin,_%C3%9Cber_die_M%C3%A4ngel_der_Parteiarbeit_und_die_Ma%C3%9Fnahmen_zur_Liquidierung_der_trotzkistischen_und_sonstigen_Doppelz%C3%BCngler' },
  marSuChronicle: { name: '«Большой террор»: 1937–1938. Краткая хроника', url: 'http://history.org.ua/LiberUA/BTer1937_1938/BTer1937_1938.pdf' },
  marSuPrlib: { name: '俄罗斯总统图书馆 · 1937年3月22日红军情报局报告', url: 'https://www.prlib.ru/en/section/1298149?page=4' },
}

type SourceIdMar = keyof typeof ussrMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMar, evidenceNote: string,
  references: SourceIdMar[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `mar37-su-${id}`, year: 1937, month: 3, country: 'ussr', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrMarchEvents: HistoryEvent[] = [
  recordMar('stalin-report', 3, '政治', '斯大林在中央全会作“论党的工作缺点”报告', '苏联 · 莫斯科',
    '斯大林在2—3月中央全会上作报告，要求清除“托洛茨基分子”和“两面派”。',
    '3月3日，斯大林在联共（布）中央全会上作报告《论党的工作缺点和消灭托洛茨基及其他两面派分子的办法》。报告把党内分歧与“间谍”“破坏”联系起来，要求加强党内清洗与警惕。\n\n报告为1937—1938年的大规模镇压提供政治与意识形态依据。报告中的指控不能当作已证实的犯罪事实；全会讨论、决议与后来的抓捕行动须分别理解。',
    'marSuStalin',
    '报告英文版标明1937年3月3日报告、3月5日结论；俄文会议文献与1000 Dokumente用于核对会议性质，报告全文未逐字对照俄文原件。',
    ['marSuPlenum'], ['stalin']),
  recordMar('plenum-closes', 5, '政治', '联共（布）中央全会闭幕', '苏联 · 莫斯科',
    '持续十一天的中央全会闭幕，会议把肃清“托洛茨基分子”列为中心议题。',
    '3月5日，联共（布）中央全会闭幕。全会于2月23日开幕，原定2月19日开会，因政治局委员奥尔忠尼启泽去世推迟。会议讨论党的工作、布哈林与李可夫问题，并把肃清“托洛茨基分子”和“两面派”作为中心议题之一。\n\n全会闭幕标志着大规模肃反的政治准备进入新阶段，但具体抓捕、审判与名单形成在此后数月才全面展开。奥尔忠尼启泽的死因在官方公告与后来的研究中有不同说法，本条不展开。',
    'marSuPlenum',
    '1000 Dokumente与俄文编年史记2月23日—3月5日全会；奥尔忠尼启泽去世与开幕推迟见相关研究，死因存在争议。',
    ['marSuChronicle'], ['stalin']),
  recordMar('red-army-report', 22, '军事', '红军情报局报告德国新建部队情况', '苏联 · 莫斯科',
    '红军情报局局长乌里茨基向国防人民委员伏罗希洛夫报告德国新编军事单位。',
    '3月22日，苏联红军情报局局长谢苗·乌里茨基向国防人民委员克利门特·伏罗希洛夫提交报告，汇报德国新编军事单位的情况。报告属于苏联对德国重整军备的情报评估，保存在俄罗斯国家军事档案馆。\n\n这份报告是苏联军方掌握德国扩军动态的证据之一，不等于苏联当天已经决定某项军事对策。报告的具体内容、来源与准确性须据档案原文；本条只记文件日期与主题。',
    'marSuPrlib',
    '俄罗斯总统图书馆“1937年”档案展览页记3月22日乌里茨基报告与馆藏来源；报告全文与德军编制数据未逐页核对。',
    ['marSuChronicle'], ['stalin']),
]

// ===== 4 月（原 ussrApril1937.ts） =====
// April 1937 in the USSR: the second five-year plan is declared complete and
// Soviet literature loses Ilya Ilf.
const ussrAprilSources = {
  aprSuApril: { name: 'Wikipedia · April 1937', url: 'https://en.wikipedia.org/wiki/April_1937' },
  aprSuIlf: { name: 'Wikipedia · Ilya Ilf', url: 'https://en.wikipedia.org/wiki/Ilya_Ilf' },
  aprSuPlan: { name: 'Wikipedia · Five-year plans for the national economy of the Soviet Union', url: 'https://en.wikipedia.org/wiki/Five-year_plans_for_the_national_economy_of_the_Soviet_Union' },
}

type SourceIdApr = keyof typeof ussrAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdApr, evidenceNote: string,
  references: SourceIdApr[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `apr37-su-${id}`, year: 1937, month: 4, country: 'ussr', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrAprilEvents: HistoryEvent[] = [
  recordApr('ilf-death', 13, '文化', '作家伊利亚·伊尔夫去世', '苏联 · 莫斯科',
    '《十二把椅子》合著者伊利亚·伊尔夫病逝，年仅39岁。',
    '4月13日，苏联作家伊利亚·伊尔夫在莫斯科去世，年仅39岁。他与叶夫根尼·彼得罗夫合著《十二把椅子》《金牛犊》等讽刺小说，以流浪汉冒险与对社会弊病的讽刺著称。\n\n伊尔夫的去世是苏联文学史的节点，不等于其作品当天停止传播；他与彼得罗夫的合著关系、作品版本与文学评价须分别理解。具体死因与葬礼记录未在所引资料中展开。',
    'aprSuIlf',
    '维基百科伊尔夫条目记4月13日去世与代表作；苏联文学史研究与作品原文未逐条核对。',
    ['aprSuApril'], []),
  recordApr('five-year-plan-complete', 25, '经济', '苏联宣布第二个五年计划主要目标提前完成', '苏联 · 莫斯科',
    '苏联政府宣布第二个五年计划的目标提前完成，尽管部分工业部门仍然落后。',
    '4月25日，苏联宣布第二个五年计划的主要目标已提前完成，时间比原计划提前九个月到一年。官方宣传把这一结果视为社会主义工业化与集体化的胜利。\n\n“提前完成”是官方宣布，不等于所有工业部门都达到计划指标；当时国家控制的报刊也曾报道部分行业落后。计划目标、统计口径与实际产量须据苏联经济档案与研究，本条只记宣布行为。',
    'aprSuApril',
    '1937年4月事件汇编记4月25日苏联宣布五年计划目标提前完成；具体指标、统计口径与行业差异未逐项核对。',
    ['aprSuPlan'], ['stalin']),
]

// ===== 5 月（原 ussrMay1937.ts） =====
// May 1937 in the USSR: the military purge begins with Tukhachevsky's arrest,
// Arctic exploration scores a success, and Trotsky announces a new
// International.
const ussrMaySources = {
  maySuMay: { name: 'Wikipedia · May 1937', url: 'https://en.wikipedia.org/wiki/May_1937' },
  maySuTukh: { name: 'Wikipedia · Mikhail Tukhachevsky', url: 'https://en.wikipedia.org/wiki/Mikhail_Tukhachevsky' },
  maySuNorthPole: { name: 'Wikipedia · North Pole-1', url: 'https://en.wikipedia.org/wiki/North_Pole-1' },
  maySuTrotsky: { name: 'Wikipedia · Leon Trotsky', url: 'https://en.wikipedia.org/wiki/Leon_Trotsky' },
  maySuRudz: { name: 'Wikipedia · Jānis Rudzutaks', url: 'https://en.wikipedia.org/wiki/J%C4%81nis_Rudzutaks' },
}

type SourceIdMay = keyof typeof ussrMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMay, evidenceNote: string,
  references: SourceIdMay[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `may37-su-${id}`, year: 1937, month: 5, country: 'ussr', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrMayEvents: HistoryEvent[] = [
  recordMay('japan-spies-executed', 20, '政治', '苏联处决44名被指为日本间谍者', '苏联 · 莫斯科',
    '苏联宣布处决44名被指控为日本从事间谍活动的人。',
    '5月20日，苏联宣布处决44名被指控为日本从事间谍活动的人。这一行动发生在大清洗扩大化的背景下，审判与处决程序高度保密，被告的辩护权有限。\n\n“日本间谍”是当时官方提出的指控，不能当作已经独立证实的犯罪事实。具体名单、审判程序与证据须据苏联档案；本条只记官方宣布的处决行为。',
    'maySuMay',
    '1937年5月事件汇编记5月20日苏联处决44名被指为日本间谍者；名单与审判档案未逐条核对，指控不作事实认定。',
    ['maySuMay'], ['stalin']),
  recordMay('north-pole-1', 21, '文化', '苏联建立“北极-1”浮冰漂流站', '北冰洋',
    '苏联考察队在北冰洋建立“北极-1”科学漂流站。',
    '5月21日，苏联在北冰洋建立“北极-1”浮冰漂流站。考察队由伊万·帕帕宁领导，四名队员在浮冰上开展气象、海洋与地磁观测，并在冰上生活了九个月。\n\n“北极-1”是苏联北极研究与宣传的重要成就，不等于苏联对北极的主权主张已经得到国际承认。考察数据、漂流路线与撤离过程须据苏联科考档案；本条只记建站。',
    'maySuNorthPole',
    'North Pole-1条目与1937年5月事件汇编记5月21日建站；科考数据与漂流记录未逐项核对。',
    ['maySuMay'], []),
  recordMay('tukhachevsky-arrest', 22, '军事', '图哈切夫斯基元帅被捕', '苏联 · 莫斯科',
    '红军元帅图哈切夫斯基被秘密逮捕，随后被控阴谋推翻政府并为德国间谍。',
    '5月22日，苏联红军元帅米哈伊尔·图哈切夫斯基被秘密逮捕。他此前被解除副国防人民委员职务，调任伏尔加军区司令，赴任途中被捕并押回莫斯科。审讯由内务人民委员部主导，图哈切夫斯基后来在6月的秘密审判中被控阴谋推翻政府并为德国从事间谍活动。\n\n图哈切夫斯基是红军现代化的重要推动者，其被捕是1937年军队大清洗的关键节点。审判中的供述与指控不能当作已证实的犯罪事实；审判与处决在6月进行，本条只记逮捕日期。',
    'maySuTukh',
    '图哈切夫斯基条目记5月22日秘密逮捕与审讯经过；俄文档案与审判记录未逐页核对，6月审判与处决不写入本条日期。',
    ['maySuMay'], ['stalin']),
  recordMay('fourth-international', 23, '政治', '托洛茨基提出建立第四国际', '墨西哥 · 科约阿坎',
    '流亡中的托洛茨基提出建立第四国际，以对抗斯大林领导的共产国际。',
    '5月23日，流亡墨西哥的列夫·托洛茨基提出建立第四国际，以对抗斯大林领导的第三国际（共产国际）。他主张以新的国际组织团结各国革命者，反对官僚化的苏联领导层。\n\n第四国际的正式成立在1938年，5月的提议属于筹备与宣传阶段，不等于组织当天已经建立。托洛茨基的处境、支持者规模与各国支部须据托洛茨基档案；本条只记提议。',
    'maySuTrotsky',
    '托洛茨基条目记1937年5月提出第四国际、1938年正式成立；具体会议与支持者名单未逐条核对。',
    ['maySuMay'], []),
  recordMay('rudzutaks-arrest', 24, '政治', '鲁祖塔克被捕', '苏联 · 莫斯科',
    '老布尔什维克鲁祖塔克被逮捕，被控托洛茨基主义与为德国从事间谍活动。',
    '5月24日，苏联政治家扬·鲁祖塔克被逮捕，被控托洛茨基主义与为德国从事间谍活动。他曾任联共（布）中央政治局委员、人民委员会副主席和交通人民委员，是大清洗中受到清洗的高级干部之一。\n\n鲁祖塔克的被捕与图哈切夫斯基案同期，属于1937年军队与党政高层清洗的一部分。指控内容不能当作已证实的犯罪事实；审判、判决与处决须另据档案。本条只记逮捕。',
    'maySuRudz',
    '鲁祖塔克条目与1937年5月事件汇编记5月24日逮捕及指控；审判与处决记录未逐条核对。',
    ['maySuMay'], ['stalin']),
]

// ===== 6 月（原 ussrJune1937.ts） =====
// June 1937 in the USSR: the secret military trial and executions, a
// trans-polar flight, and another high-level suicide.
const ussrJuneSources = {
  junSuTukh: { name: 'РИА Новости · 图哈切夫斯基与“军人案”', url: 'https://ria.ru/20100208/208260454.html' },
  junSuANT: { name: 'Wikipedia · Tupolev ANT-25', url: 'https://en.wikipedia.org/wiki/Tupolev_ANT-25' },
  junSuCherv: { name: 'Wikipedia · Alexander Chervyakov', url: 'https://en.wikipedia.org/wiki/Alexander_Chervyakov' },
  junSuJune: { name: 'Wikipedia · June 1937', url: 'https://en.wikipedia.org/wiki/June_1937' },
}

type SourceIdJun = keyof typeof ussrJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJun, evidenceNote: string,
  references: SourceIdJun[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jun37-su-${id}`, year: 1937, month: 6, country: 'ussr', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrJuneEvents: HistoryEvent[] = [
  recordJun('tukhachevsky-trial', 11, '军事', '图哈切夫斯基等红军将领秘密受审', '苏联 · 莫斯科',
    '最高法院特别法庭秘密审判图哈切夫斯基等八名红军高级将领，随后判处死刑。',
    '6月11日，苏联最高法院特别法庭对图哈切夫斯基、亚基尔、乌博列维奇、科尔克、普里马科夫、普特纳、费尔德曼、埃德曼八名红军高级将领进行秘密审判，指控他们组织“反苏托洛茨基军事组织”并为德国从事间谍活动。审判在一天内结束，当晚23时35分宣判死刑。\n\n审判中的供述是在内务人民委员部审讯与酷刑下取得的，不能当作已证实的犯罪事实；八人于6月12日凌晨被处决。本条只记审判与判决，不把后来的平反或历史评价混入当日。',
    'junSuTukh',
    'РИА Новости记6月11日23时35分宣判、6月12日晨处决；审判记录与供述原文未逐页核对，指控不作事实认定。',
    ['junSuJune'], ['stalin']),
  recordJun('ant25-polar-flight', 20, '文化', '苏联 ANT-25 完成跨越北极的飞行', '苏联 → 美国 · 华盛顿州温哥华',
    '契卡洛夫机组驾驶 ANT-25 飞越北极，抵达美国华盛顿州。',
    '6月20日，苏联飞行员瓦列里·契卡洛夫、格奥尔基·拜杜科夫与亚历山大·别利亚科夫驾驶图波列夫 ANT-25 飞机，从莫斯科起飞，飞越北极后抵达美国华盛顿州温哥华附近的皮尔逊机场。这次飞行旨在测试跨极地航线的可行性。\n\n跨极飞行是苏联航空与宣传的重大成就，不等于跨极商业航线当天已经开通；飞行距离、时间与经停须据航空记录。本条只记抵达。',
    'junSuANT',
    'ANT-25条目与1937年6月事件汇编记6月20日飞越北极并抵达温哥华；飞行日志与机组记录未逐条核对。',
    ['junSuJune'], []),
  recordJun('chervyakov-death', 16, '政治', '白俄罗斯领导人切尔维亚科夫去世', '苏联 · 明斯克',
    '白俄罗斯共产党领导人切尔维亚科夫在清洗压力下自杀。',
    '6月16日，白俄罗斯共产党（布）中央委员会书记亚历山大·切尔维亚科夫去世，官方说法为自杀。他在大清洗中受到指控，面临被捕与审判的压力。\n\n切尔维亚科夫的死在官方记录与后来的研究中有不同解释，不能简单写成“畏罪自杀”；其政治处境与大清洗背景须据档案。本条只记去世日期与身份，不把指控当作事实。',
    'junSuCherv',
    '切尔维亚科夫条目与1937年6月事件汇编记6月16日去世、官方说法为自杀；死亡证明与内务部档案未逐条核对。',
    ['junSuJune'], ['stalin']),
]

// ===== 7 月（原 ussrJuly1937.ts） =====
// July 1937 in the USSR: railway sabotage executions and a record trans-polar
// flight by the ANT-25.
const ussrJulySources = {
  julSuJuly: { name: 'Wikipedia · July 1937', url: 'https://en.wikipedia.org/wiki/July_1937' },
  julSuANT: { name: 'Wikipedia · Tupolev ANT-25', url: 'https://en.wikipedia.org/wiki/Tupolev_ANT-25' },
}

type SourceIdJul = keyof typeof ussrJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJul, evidenceNote: string,
  references: SourceIdJul[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jul37-su-${id}`, year: 1937, month: 7, country: 'ussr', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrJulyEvents: HistoryEvent[] = [
  recordJul('railway-sabotage-executions', 10, '政治', '西伯利亚处决24名“破坏铁路者”', '苏联 · 西伯利亚',
    '苏联在西伯利亚处决24名被指控破坏铁路的人。',
    '7月10日，苏联在西伯利亚处决24名被指控破坏铁路的人。这一行动发生在大清洗扩大化的背景下，审判与处决程序高度保密，被告的辩护权有限。\n\n“破坏铁路”是当时官方提出的指控，不能当作已经独立证实的犯罪事实。具体名单、审判程序与证据须据苏联档案；本条只记处决行为。',
    'julSuJuly',
    '1937年7月事件汇编记7月10日西伯利亚处决24名被指破坏铁路者；名单与审判档案未逐条核对，指控不作事实认定。',
    ['julSuJuly'], ['stalin']),
  recordJul('ant25-record', 14, '文化', 'ANT-25 完成莫斯科至美国的长距离飞行', '苏联 · 莫斯科 → 美国 · 加州圣哈辛托',
    '格罗莫夫机组驾驶 ANT-25 完成6306英里飞行，创下新距离纪录。',
    '7月14日，苏联飞行员米哈伊尔·格罗莫夫与两名机组驾驶图波列夫 ANT-25 飞机，完成从莫斯科到美国加州圣哈辛托的6306英里飞行，创下新的长距离飞行纪录。此前的6月，契卡洛夫机组已完成跨越北极的飞行。\n\n长距离飞行是苏联航空技术与宣传的成就，不等于跨极商业航线当天已经开通；飞行路线、时间与机组记录须据航空档案。本条只记抵达与纪录。',
    'julSuANT',
    'ANT-25条目与1937年7月事件汇编记7月14日6306英里飞行纪录；飞行日志与机组记录未逐条核对。',
    ['julSuJuly'], []),
]

// ===== 8 月（原 ussrAugust1937.ts） =====
// August 1937 in the USSR: the Sino-Soviet pact, a trade extension with the
// United States, and a Soviet freighter sunk in the Mediterranean.
const ussrAugustSources = {
  augSuAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
  augSuPact: { name: 'Wikipedia · Sino-Soviet Non-Aggression Pact', url: 'https://en.wikipedia.org/wiki/Sino-Soviet_Non-Aggression_Pact' },
}

type SourceIdAug = keyof typeof ussrAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdAug, evidenceNote: string,
  references: SourceIdAug[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `aug37-su-${id}`, year: 1937, month: 8, country: 'ussr', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrAugustEvents: HistoryEvent[] = [
  recordAug('trade-pact-extension', 6, '经济', '苏美同意延长贸易协定一年', '苏联 · 莫斯科 / 美国 · 华盛顿',
    '苏联与美国同意将两国贸易协定延长一年。',
    '8月6日，苏联与美国同意将两国贸易协定延长一年。协定涉及两国贸易待遇与结算安排，是1930年代苏美有限经济合作的延续。\n\n延长协定是经济外交节点，不等于两国政治关系全面改善；具体贸易额、条款与后续谈判须据两国档案。本条只记延长。',
    'augSuAugust',
    '1937年8月事件汇编记8月6日苏美同意延长贸易协定一年；协定文本与贸易数据未逐条核对。',
    ['augSuAugust'], ['stalin']),
  recordAug('sino-soviet-pact', 21, '外交', '苏联与中国签订互不侵犯条约', '中国 · 南京',
    '苏联与中国签订互不侵犯条约，承诺不以武力侵犯对方。',
    '8月21日，苏联与中国在南京签订《中苏互不侵犯条约》。条约规定双方不以武力互相侵犯，不参加针对对方的第三国同盟，并在对方遭到第三国侵略时保持中立。\n\n条约使中国在全面抗战初期获得苏联外交支持与后续军事援助，但苏联并未对日宣战，条约也不是军事同盟。具体条款、换文与苏联援华物资须据条约文本与外交档案；本条只记签订。',
    'augSuPact',
    '中苏互不侵犯条约条目记8月21日签订；条约全文与苏联援华记录未逐条核对。',
    ['augSuAugust'], ['stalin']),
  recordAug('timiryazev-sunk', 30, '军事', '苏联货轮“季米里亚泽夫”号被击沉', '地中海 · 阿尔及利亚 · 德利斯附近',
    '苏联货轮“季米里亚泽夫”号在地中海被鱼雷击沉，30名船员获救。',
    '8月30日，苏联货轮“季米里亚泽夫”号在地中海阿尔及利亚德利斯附近被鱼雷击沉，30名船员被渔船救起。事件发生在西班牙内战期间“不明潜艇”袭击中立国商船的背景下。\n\n袭击方与鱼雷来源在资料中未完全明确，不能据此认定某一国蓄意攻击苏联船只；具体调查与外交交涉须据档案。本条只记击沉与救援。',
    'augSuAugust',
    '1937年8月事件汇编记8月30日“季米里亚泽夫”号被鱼雷击沉、30名船员获救；袭击方与调查记录未逐条核对。',
    ['augSuAugust'], ['stalin']),
]

// ===== 9 月（原 ussrSeptember1937.ts） =====
// September 1937 in the USSR: attacks on Soviet shipping in the Mediterranean
// and another purge victim among senior diplomats.
const ussrSeptemberSources = {
  sepSuSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
}

type SourceIdSep = keyof typeof ussrSeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep37-su-${id}`, year: 1937, month: 9, country: 'ussr', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrSeptemberEvents: HistoryEvent[] = [
  recordSep('blagoev-sunk', 3, '军事', '苏联货轮“布拉戈耶夫”号在地中海被击沉', '地中海 · 希腊附近',
    '苏联货轮“布拉戈耶夫”号在希腊附近被袭击沉没。',
    '9月3日，苏联货轮“布拉戈耶夫”号在希腊附近的地中海被袭击沉没。此前8月30日苏联货轮“季米里亚泽夫”号已被鱼雷击沉，苏联舆论指责意大利实施袭击。\n\n袭击方与鱼雷来源在资料中未完全明确，不能据此认定某一国蓄意攻击苏联船只；具体调查与外交交涉须据档案。本条只记击沉。',
    'sepSuSept',
    '1937年9月事件汇编记9月3日“布拉戈耶夫”号在希腊附近被击沉；袭击方与调查记录未逐条核对。',
    ['sepSuSept'], ['stalin']),
  recordSep('pravda-blames-italy', 4, '外交', '《真理报》指责意大利袭击苏联船只', '苏联 · 莫斯科',
    '《真理报》指责意大利应对苏联货轮被击沉负责，并警告将让“法西斯匪徒”付出代价。',
    '9月4日，苏联《真理报》指责意大利应对8月30日“季米里亚泽夫”号被击沉负责，并警告“政府将让法西斯匪徒付出沉重代价”。苏联舆论把地中海袭击与意大利支持佛朗哥、袭击中立国船只联系起来。\n\n报纸指责是宣传与外交施压，不等于苏联当天已经采取军事报复；意大利随后否认责任。具体报道原文与两国交涉须据档案。本条只记报纸表态。',
    'sepSuSept',
    '1937年9月事件汇编引《真理报》9月4日表态；报纸原文与苏意外交交涉未逐条核对。',
    ['sepSuSept'], ['stalin']),
  recordSep('karakhan-death', 20, '政治', '外交官卡拉汉在大清洗中被处决', '苏联 · 莫斯科',
    '苏联外交官列夫·卡拉汉在大清洗中被处决。',
    '9月20日，苏联外交官列夫·卡拉汉在大清洗中被处决。他曾任副外交人民委员、驻土耳其大使等职，是苏联早期外交的重要人物。\n\n卡拉汉之死是1937年大清洗的一部分，具体指控与审判过程须据苏联档案；不能把当时的“间谍”“托派”指控当作已证实的事实。本条只记死亡日期与身份。',
    'sepSuSept',
    '1937年9月事件汇编记9月20日卡拉汉在大清洗中被处决；审判档案与指控内容未逐条核对，指控不作事实认定。',
    ['sepSuSept'], ['stalin']),
]

// ===== 10 月（原 ussrOctober1937.ts） =====
// October 1937 in the USSR: another batch of executions in the Great Purge.
const ussrOctoberSources = {
  octSuOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
}

type SourceIdOct = keyof typeof ussrOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct37-su-${id}`, year: 1937, month: 10, country: 'ussr', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrOctoberEvents: HistoryEvent[] = [
  recordOct('purge-executions', 21, '政治', '苏联处决62人', '苏联 · 莫斯科',
    '苏联在大清洗中处决62人，具体名单与指控未公开。',
    '10月21日，苏联在大清洗中处决62人。处决发生在大规模镇压的高峰期，审判与处决程序高度保密，被告的辩护权有限。\n\n“反革命”“间谍”等指控是当时官方提出的，不能当作已经独立证实的犯罪事实。具体名单、审判程序与执行地点须据苏联档案；本条只记处决行为。',
    'octSuOct',
    '1937年10月事件汇编记10月21日苏联处决62人；名单与审判档案未逐条核对，指控不作事实认定。',
    ['octSuOct'], ['stalin']),
]

// ===== 11 月（原 ussrNovember1937.ts） =====
// November 1937 in the USSR: the Revolution anniversary parade and another
// purge victim.
const ussrNovemberSources = {
  novSuNov: { name: 'Wikipedia · November 1937', url: 'https://en.wikipedia.org/wiki/November_1937' },
}

type SourceIdNov = keyof typeof ussrNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov37-su-${id}`, year: 1937, month: 11, country: 'ussr', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrNovemberEvents: HistoryEvent[] = [
  recordNov('gorkic-death', 1, '政治', '南斯拉夫共产党领导人戈尔基奇在大清洗中死亡', '苏联 · 莫斯科',
    '南斯拉夫共产党总书记米兰·戈尔基奇在大清洗中被处决。',
    '11月1日，南斯拉夫共产党总书记米兰·戈尔基奇在大清洗中死亡，通常认为被处决。他长期在莫斯科活动，是共产国际体系中的南斯拉夫共产党领导人。\n\n戈尔基奇之死是1937年大清洗波及外国共产党人的案例，具体指控与审判过程须据苏联档案；不能把当时的“间谍”“托派”指控当作已证实的事实。本条只记死亡日期与身份。',
    'novSuNov',
    '1937年11月事件汇编记11月1日戈尔基奇在大清洗中死亡；审判档案与指控内容未逐条核对，指控不作事实认定。',
    ['novSuNov'], ['stalin']),
  recordNov('revolution-parade', 7, '政治', '莫斯科举行十月革命二十周年游行', '苏联 · 莫斯科',
    '约一百万人在莫斯科游行，纪念十月革命二十周年。',
    '11月7日，苏联在莫斯科举行约一百万人参加的游行，纪念十月革命二十周年。游行展示苏联的军事与经济成就，斯大林等领导人出席。\n\n游行是苏联政治宣传与动员的节点，不等于国内大清洗或经济困难当天缓解；具体阅兵规模、外国来宾与宣传内容须据苏联档案。本条只记游行。',
    'novSuNov',
    '1937年11月事件汇编记11月7日莫斯科约百万人游行、纪念十月革命二十周年；阅兵与宣传记录未逐条核对。',
    ['novSuNov'], ['stalin']),
]

// ===== 12 月（原 ussrDecember1937.ts） =====
// December 1937 in the USSR: the first elections to the Supreme Soviet under
// the 1936 constitution.
const ussrDecemberSources = {
  decSuDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
}

type SourceIdDec = keyof typeof ussrDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec37-su-${id}`, year: 1937, month: 12, country: 'ussr', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['ussr', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const ussrDecemberEvents: HistoryEvent[] = [
  recordDec('supreme-soviet-election', 12, '政治', '苏联举行最高苏维埃第一次选举', '苏联 · 全国',
    '苏联根据1936年宪法举行最高苏维埃第一次选举，官方公布投票率与得票率极高。',
    '12月12日，苏联根据1936年宪法举行最高苏维埃第一次选举。官方公布约9400万选民中有9100万人参加投票，联共（布）与无党派联盟提出的候选人几乎全部当选，官方称共产党获得99.3%的选票。\n\n选举是1936年宪法后的首次最高苏维埃选举，但在大清洗背景下，候选人提名与选举结果受到严格控制，不能视为竞争性多党选举。具体投票率、候选人名单与选举程序须据苏联档案。本条只记选举。',
    'decSuDec',
    '1937年12月事件汇编与苏联选举资料记12月12日选举、投票率与官方得票率；选举档案与候选人名单未逐条核对。',
    ['decSuDec'], ['stalin']),
]

// ===== 全面抗战主线内联条目（原 legacy1937.ts，1 条） =====
const legacyRu1937: HistoryEvent[] = [
  legacyEvent(1937, 'ussr', 8, '1937年8月21日', '中苏签订互不侵犯条约', '苏联随后向中国提供援助。', '[[china|中国]]与苏联签订互不侵犯条约。苏联在随后数年向中国提供贷款、飞机及军事援助，苏联志愿飞行员参与在华对日作战。', '外交', ['china', 'stalin'], 'state'),
]

export const ruSources1937: Record<string, { name: string; url: string }> = {
  ...ussrJanuarySources,
  ...janInlineRuSources,
  ...ussrFebruarySources,
  ...ussrMarchSources,
  ...ussrAprilSources,
  ...ussrMaySources,
  ...ussrJuneSources,
  ...ussrJulySources,
  ...ussrAugustSources,
  ...ussrSeptemberSources,
  ...ussrOctoberSources,
  ...ussrNovemberSources,
  ...ussrDecemberSources,
}

export const ruEvents1937: HistoryEvent[] = [
  ...ussrJanuaryEvents,
  ...janInlineRuEvents,
  ...ussrFebruaryEvents,
  ...ussrMarchEvents,
  ...ussrAprilEvents,
  ...ussrMayEvents,
  ...ussrJuneEvents,
  ...ussrJulyEvents,
  ...ussrAugustEvents,
  ...ussrSeptemberEvents,
  ...ussrOctoberEvents,
  ...ussrNovemberEvents,
  ...ussrDecemberEvents,
  ...legacyRu1937,
]
