import type { Category, HistoryEvent, CountryId } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年法国：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月（原 franceJanuary1937.ts） =====
const frusJan = (volume: number, document: number, name: string) => ({
  name: `美国国务院 FRUS · 1937年第${volume}卷文件${document}：${name}`,
  url: `https://history.state.gov/historicaldocuments/frus1937v0${volume}/d${document}`,
})
const newsJan = (issueDay: number, article: string, name: string) => ({
  name: `新加坡国家图书馆 ·《Pinang Gazette》1937年1月${issueDay}日：${name}`,
  url: `https://eresources.nlb.gov.sg/newspapers/digitised/article/pinangazette193701${String(issueDay).padStart(2, '0')}-1.2.${article}`,
})
const franceJanuarySources = {
  janFrGodart: { name: 'French History · 1937年戈达尔印度支那调查研究，37卷2期，第142页起', url: 'https://academic.oup.com/fh/article/37/2/142/7087088' },
  janFrGodartReport: { name: 'L’Harmattan · 戈达尔《印度支那调查报告，1937年1月1日—3月14日》书目', url: 'https://www.torrossa.com/en/resources/an/5129135' },
  janFrAviation: { name: 'ACAM-SAFRAN航空工业史 · 1936—1937年各工厂重组日期', url: 'https://acam-safran.fr/histoire-de-messier/historique-messier/1920-a-1945/' },
  janFrFarman: { name: '1000 Aircraft Photos · Johan Visschedijk：Farman F.224首次试飞', url: 'https://www.1000aircraftphotos.com/Contributions/Braas/5266.htm' },
  janFrBudget: newsJan(4, '7', '众议院接受参议院预算和税制修订'),
  janFrDefence: newsJan(6, '32', '达拉第与达夫·库珀会见'),
  janFrEdenThanks: newsJan(6, '5', '德尔博公布艾登致谢电文'),
  janFrPoland: newsJan(8, '25', '波兰议会批准法国军备贷款'),
  janFrPicasso: { name: '芝加哥艺术博物馆 ·《弗朗哥的梦与谎言》第二版，1月8—9日创作、6月7日完成', url: 'https://www.artic.edu/artworks/192686/the-dream-and-lie-of-franco-plate-ii' },
  janFrPicassoFirst: { name: '克利夫兰艺术博物馆 ·《弗朗哥的梦与谎言》第一版，1月8日', url: 'https://www.clevelandart.org/art/1973.137.5' },
  janFrJouvet: { name: 'Les Archives du spectacle ·《纸牌城堡》1月9日首演，转引BnF演出目录', url: 'https://lesarchivesduspectacle.net/s/10905-Le-Chateau-de-cartes' },
  janFrJouvetBnf: { name: '法国国家图书馆 ·《纸牌城堡》演出记录FRBNF39496599', url: 'https://catalogue.bnf.fr/ark:/12148/cb39496599w' },
  janFrCiliga: { name: 'La Bataille socialiste · 齐利加《我亲历的苏联司法侦讯》，1937年1月10日刊文转录', url: 'https://bataillesocialiste.wordpress.com/documents-historiques/1937-01-linstruction-judiciaire-en-urss-comme-je-lai-vue-ciliga/' },
  janFrMorocco9: frusJan(1, 120, '1月9日莱热会谈与法国海军观察安排'),
  janFrMorocco11: frusJan(1, 122, '1月11日勒布伦承认未掌握德军登陆实据'),
  janFrMoroccoCheck: frusJan(1, 123, '美国驻丹吉尔外交官质疑登陆传闻'),
  janFrMorocco12: frusJan(1, 127, '1月12日肖当认为摩洛哥事件可以结束'),
  janFrLuiset: newsJan(16, '33', '12日法国武官取得西属摩洛哥通行证'),
  janFrAdmiral: newsJan(13, '18', '12日法国远东海军指挥官飞往西贡'),
  janFrChildren: { name: 'Célia Keren ·《法国总工会救助西班牙儿童》，Le Mouvement Social，2018年第264期', url: 'https://shs.cairn.info/journal-le-mouvement-social1-2018-3-page-15?lang=en' },
  janFrChildrenFull: { name: '《法国总工会救助西班牙儿童》论文全文及同期报刊、档案引注', url: 'https://shs.cairn.info/article/E_LMS_264_0015/pdf?lang=en' },
  janFrBastid: frusJan(2, 204, '15日电报追述14日巴斯蒂德贸易会谈'),
  janFrMoutet: newsJan(19, '35', '15日穆泰谈德国殖民地要求'),
  janFrParisFilm: { name: 'SensCritique · 让·舒《巴黎》，法国上映日期1937年1月15日', url: 'https://www.senscritique.com/film/paris/19806118/details' },
  janFrBonnet: newsJan(19, '11', '17日公布乔治·博内出任驻美大使'),
  janFrRailHours: { name: 'Europeana / BnF · 铁路工人联合会《1937年1月18日法令的四十小时制实施说明》', url: 'https://www.europeana.eu/sk/item/794/ark__12148_bpt6k9766656g' },
  janFrRailNews: newsJan(22, '28', '19日公布铁路四十小时工作制签署消息'),
  janFrBombing: newsJan(19, '6.2', '法国舰船遇袭报道'),
  janFrNavyOrders: newsJan(20, '39', '19日对法国巡航军舰下达还击指示'),
  janFrBlum20: frusJan(1, 31, '20日布鲁姆会谈与对德政策'),
  janFrSenate: { name: '法国参议院档案 · 财政委员会1937年1月20日会议，原卷PDF第7—12页', url: 'https://archives.senat.fr/pdf/01_ArchivesEnLigne/PVcommission_III/14S/FR_SENAT_014S_0124.pdf' },
  janFrStatistics: { name: 'NUMDAM · 巴黎统计学会1937年1月20日会议原刊，第33—39页', url: 'https://www.numdam.org/article/JSFS_1937__78__33_0.pdf' },
  janFrMetro: { name: '巴黎大众运输公司RATP · 蒙帕纳斯站史：1937年1月21日旧14号线开通', url: 'https://www.ratp.fr/en/decouvrir/coulisses/au-quotidien/un-jour-une-station-montparnasse-bienvenue-hommage-au-pere-du' },
  janFrVolunteers: frusJan(1, 131, '21日参议院表决、22日官方公报刊行'),
  janFrVolunteersDecree: { name: '吉布提官方公报 · 1937年2月18日实施法令，标题注明1月21日授权法', url: 'https://www.journalofficiel.dj/texte-juridique/decret-n-18-fevrier-1937-application-des-dispositions-de-la-loi-du-21-janvier-1937-autorisant-le-gouvernement-a-prendre-toutes-mesures-utiles-afin-dempecher-le-depart-de-volontaires-pour-l/' },
  janFrDoret22: newsJan(23, '4', '22日多雷抵阿拉哈巴德'),
  janFrDoret24: newsJan(25, '33', '24日法国方面确认多雷途中迫降'),
  janFrPotash: { name: 'Carreau Rodolphe矿业遗产协会 · 阿尔萨斯国有钾盐矿1937年1月23日法律', url: 'https://www.carreau-rodolphe.com/la-potasse/' },
  janFrPotashCheck: { name: '《矿业年鉴》· 安德烈·方东传记与1月23日钾盐产业法', url: 'https://annales.org/archives/x/fanton.html' },
  janFrNavachine: { name: 'Maitron · Lucien Frémont传记所记1月23日纳瓦欣遇害', url: 'https://fusilles-40-44.maitron.fr/fremont-lucien-charles-georges/' },
  janFrNavachineDifference: { name: '《大屠杀历史评论》· Justin Godart研究注释所记1月24日纳瓦欣遇害', url: 'https://shs.cairn.info/revue-d-histoire-de-la-shoah-2007-2-page-341?lang=fr' },
  janFrBlumLyon: frusJan(1, 33, '25日电报追述24日布鲁姆里昂演说'),
  janFrAlexandretta24: newsJan(25, '32', '24日法土代表达成原则协议'),
  janFrCredit25: newsJan(26, '15', '25日英法财政官员在伦敦商议信贷'),
  janFrBorderControl: frusJan(1, 132, '25日马西利解释国际边境监督提案'),
  janFrEna: { name: '加布里埃尔·佩里基金会 · 1937年1月26日解散“北非之星”', url: 'https://gabrielperi.fr/la-vie-est-a-nous/' },
  janFrEnaCheck: { name: '历史学者Alain Ruscio ·“北非之星”成立与1937年解散的历史', url: 'https://anpnpa.fr/il-y-a-cent-ans-naissait-letoile-nord-africaine-alain-ruscio/' },
  janFrAlexandretta27: { name: '联合国日内瓦档案 · 亚历山大勒塔卷宗，目录所引1937年1月27日国联理事会决议', url: 'https://archives.ungeneva.org/syria-sandjak-of-alexandretta' },
  janFrAlexandrettaStudy: { name: '伊诺努基金会 · 1937年1月27日亚历山大勒塔问题年表', url: 'https://www.ismetinonu.org.tr/en/today-in-history-27-january/' },
  janFrPepe: { name: '英国电影协会BFI ·《Pépé le Moko》作品目录，1937年1月28日上映', url: 'https://collections-search.bfi.org.uk/web/Details/ChoiceFilmWorks/150041183' },
  janFrPepeCheck: { name: 'SensCritique ·《Pépé le Moko》法国上映日期与演职员', url: 'https://www.senscritique.com/film/pepe_le_moko/452916/details' },
  janFrRailLoan: newsJan(30, '10', '29日法国铁路与英国银行达成贷款'),
  janFrCustoms: frusJan(2, 217, '30日圣皮埃尔和密克隆酒类管制交涉'),
  janFrTrawler: newsJan(12, '29', '11日关于法国拖网渔船碰撞的报道'),
  janFrLebanonDifference: { name: 'January 1937历史年表 · 4日恢复黎巴嫩宪法，转引The Chronology of World War II', url: 'https://a.osmarks.net/content/wikipedia_en_all_maxi_2020-08/A/January_1937' },
}
type SourceIdJan = keyof typeof franceJanuarySources
const pressEvidenceJan = '单一同期报刊依据：已读国家图书馆的电讯日期与目录摘录，原报版面和电讯全文未校读；事件只采用摘录明确支持的行为，不将预期、消息来源判断或计划写成已完成的事实。'
const frusEvidenceJan = '单一同期外交文书：已读FRUS官方全文转录，未校读电报原件；外交官记录的会谈、意见与提案分别理解，转述、估计及政策意向不当作已经实现的结果。'
const industryEvidenceJan = '单一航空工业史依据：已读ACAM-SAFRAN工厂重组日期清单，原接管令与公司登记未校读；日期指该清单所记工厂归入新体系的节点，不等同于所有集团统一成立日或全面完成国有化。'
const senateEvidenceJan = '同期委员会原始会议记录：已下载并读取财政委员会1月20日会议，PDF第7—12页；OCR有错字，日期与本议题关键语句可辨。只描述委员会处理意见，不等同于议会两院最终通过、资金到账或当日新创设制度。'

function recordJan(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJan, evidenceNote: string,
  references: SourceIdJan[] = [], extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jan37-fr-${id}`, year: 1937, month: 1, day, country: 'france',
    date: day ? `1937年1月${day}日` : '1937年1月（未定日）',
    precision: day ? 'day' : 'month', archive: true, category, title, location,
    summary, detail, source, evidenceNote, references,
    entities: ['france'], factions: [], topicIds: [], ...extra,
  }
}

const franceJanuaryEvents: HistoryEvent[] = [
  recordJan('godart-saigon', 1, '政治', '戈达尔抵达西贡，开始印度支那殖民地调查', '法属印度支那 · 西贡',
    '法国人民阵线政府派出调查员，当地工人和民族主义者借到访表达诉求。',
    '1月1日，载有贾斯坦·戈达尔的“Explorateur Grandidier”号抵达西贡。研究以码头示威者迎接调查团的场景开篇，讨论法国政府关于殖民地改革的承诺与越南居民政治诉求之间的矛盾。\n\n戈达尔的调查报告覆盖1月1日至3月14日。本条记录到港和调查启动，不提前写入整个行程结论，也不把改革倡议等同于殖民统治结束。',
    'janFrGodart', '单一学术研究：已读可检索的论文开篇摘录，明确1 January到港；全文因访问验证未取得。报告书目交叉支持调查起止日期，只采用两者直接支持的到港与调查行为。', ['janFrGodartReport']),
  recordJan('northern-factories', 1, '经济', 'CAMS与阿米奥部分工厂归入法国北方航空工业体系', '法国 · 萨特鲁维尔与考德贝克',
    '飞机制造业重组继续推进，工厂接管分批进行。',
    'ACAM-SAFRAN航空工业史把CAMS萨特鲁维尔工厂和阿米奥考德贝克工厂归入北方航空工业体系的日期列为1月1日。\n\n重组并非在一个日期完成。该清单还将波泰、ANF-Mureaux和布雷盖工厂的相关节点列在3—4月，不能一并提前至元旦，也不能把这条工厂清单当作集团成立法令。',
    'janFrAviation', industryEvidenceJan),
  recordJan('farman-first-flight', 2, '经济', '法尔芒F.224大型客机首次试飞', '法国 · 法尔芒试飞场',
    '卢西安·库佩驾驶为法国航空订制的四发动机客机原型机。',
    '专业飞机影像档案记载，卢西安·库佩于1月2日驾驶第一架Farman F.224完成首次飞行。法国航空此前订制这一四发动机、约四十座的客机。\n\n首次试飞是研发节点，不等于法国航空当天接收或投入定期客运；档案所列民用注册还要到5月才发出。本条不推断订单的最终履行情况。',
    'janFrFarman', '单一专业航空史：已读Johan Visschedijk说明，明确首次飞行为January 2。试飞日志未校读，地点只保留法国试飞场，不补写具体机场。'),
  recordJan('budget-vote', 2, '经济', '法国众议院接受参议院修订的预算与税制方案', '法国 · 巴黎 · 众议院',
    '同期路透电讯记预算表决为467票对75票。',
    '巴黎1月2日路透电讯记载，众议院以467票对75票接受经参议院修订的预算，同时接受参议院版本的税制改革法案。\n\n这里是对两院协调后文本的表决消息，不把当年全部税收效果或财政收支最终结果写成当天已知，也不据报纸4日出版把表决移至4日。',
    'janFrBudget', pressEvidenceJan),
  recordJan('daladier-cooper', 4, '外交', '达拉第在巴黎会见英国陆军大臣达夫·库珀', '法国 · 巴黎',
    '英法防务主管在库珀私人访法期间会面。',
    '1月6日报刊所收英国无线电消息明确记载，库珀在“星期一”会见法国国防部长达拉第；该周星期一为1月4日。\n\n消息没有提供会谈逐字记录或签约内容，因此只记双方会见，不把私人访问写成达成了新的军事同盟。',
    'janFrDefence', '同期消息用星期一定位，按1937年1月日历对应4日；已读目录摘录，原文与会谈记录未校读。'),
  recordJan('eden-message', 5, '外交', '德尔博公布艾登对法国支持地中海声明的致谢', '法国 · 巴黎 · 外交部',
    '英方感谢法国外交部长对英意声明的表态。',
    '伦敦1月5日英国无线电消息记法国外交部长德尔博在巴黎公布艾登的致谢电文。电文回应德尔博此前就1月2日英意地中海声明作出的表态。\n\n5日对应电文公布的消息，不是英意声明签署日，也不表示法国在当天加入了该声明。',
    'janFrEdenThanks', pressEvidenceJan),
  recordJan('polish-loan', 6, '军事', '波兰议会批准法国军备贷款', '波兰 · 华沙',
    '法国贷款用于波兰军备建设，其中大部分计划购买法国装备。',
    '华沙1月6日电讯记波兰议会一致批准法国贷款，贝克在议会说明款项用于军备。报道将约五分之四列为计划购买法国武器的部分。\n\n这是法国军备出口与对波援助的批准环节，不是装备已经运抵波兰的记录；贷款额和比例为同期报道数字，未与借款合同逐项复核。',
    'janFrPoland', pressEvidenceJan),
  recordJan('picasso-franco', 8, '文化', '毕加索在巴黎创作《弗朗哥的梦与谎言》版画', '法国 · 巴黎',
    '1月8—9日的反战讽刺创作，第二版后来于6月完成。',
    '1月8—9日，毕加索创作讽刺弗朗哥的版画。克利夫兰馆藏明确第一版的1月8日日期，芝加哥艺术博物馆将第二版记为1月8—9日创作、6月7日完成。\n\n创作发生在巴黎，作者的西班牙国籍不改变活动地点。后来印制、筹款和在巴黎博览会展示属于后续阶段；《格尔尼卡》也不能提前到1月完成。',
    'janFrPicasso', '两家博物馆馆藏记录交叉支持1月8—9日创作阶段；第二版6月完成，不能把完整组画发行与所有画面都归入1月。馆藏按作者国籍标“西班牙”，本条按巴黎创作地收录。', ['janFrPicassoFirst'],
    { date: '1937年1月8—9日', precision: 'range', endDay: 9 }),
  recordJan('jouvet-premiere', 9, '文化', '茹韦执导《纸牌城堡》在阿泰内剧院首演', '法国 · 巴黎 · 阿泰内剧院',
    '史蒂夫·帕瑟的三幕剧进入巴黎舞台。',
    '1月9日，史蒂夫·帕瑟的《Le Château de cartes》在阿泰内剧院首演，路易·茹韦执导，演员包括阿尔弗雷德·亚当、皮埃尔·雷诺阿等。\n\n专业演出目录明确列出首演日期并转引法国国家图书馆目录。本条只写首演与制作信息，不据此推断票房、观众数量或整季演期。',
    'janFrJouvet', '单一演出目录链：已读Les Archives du spectacle完整记录，定日与BnF目录号明确；BnF原目录及首演节目单未取得，两个链接不算独立交叉验证。', ['janFrJouvetBnf']),
  recordJan('ciliga-article', 10, '政治', '巴黎刊物发表齐利加对苏联司法侦讯的亲历批评', '法国 · 巴黎 ·《无产阶级革命》',
    '《La Révolution prolétarienne》第238期刊出《我亲历的苏联司法侦讯》。',
    '1月10日刊物第238期发表安特·齐利加关于苏联司法侦讯方法的文章。公开转录的书目信息给出期号与日期，文章开头说明只讨论作者直接观察到的侦讯方法。\n\n本条是文章在法国刊出的记录，描述一种批评声音进入法国公共讨论。作者亲历叙述不自动证明每一项转述，也不把苏联狱中经历写成1月10日在巴黎发生。',
    'janFrCiliga', '可检索的历史文本转录依据：仅取得题名、期号、日期和开篇摘录，网页全文与1937年原刊未校读；内容只限摘录明确支持的议题，原件待核。'),
  recordJan('lebrun-morocco', 11, '外交', '勒布伦向美国大使说明摩洛哥登陆传闻缺乏实据', '法国 · 巴黎',
    '法国总统批评报刊渲染危机，称没有德军部队登陆的可靠信息。',
    '1月11日下午，勒布伦会见布利特，谈论摩洛哥局势。布利特当日电报记总统明确承认法国政府没有德军部队登陆的真实信息，并认为巴黎报刊将小事渲染成严重危机。\n\n同日丹吉尔外交电报也不支持军事活动的耸动传闻。本条记录法国总统的判断和对信息可靠性的承认，不把外交官对法国宣传动机的猜测当作已证实的政府计划。',
    'janFrMorocco11', frusEvidenceJan, ['janFrMoroccoCheck']),
  recordJan('luiset-pass', 12, '外交', '法国驻丹吉尔武官获准在西属摩洛哥通行', '摩洛哥 · 丹吉尔及西属地区',
    '西班牙当局给吕伊塞上尉签发通行许可，包括梅利利亚与休达。',
    '巴黎1月12日路透电讯记，法国驻丹吉尔武官吕伊塞获得贝格贝德签发的安全通行许可，可进入西属摩洛哥，包括梅利利亚与休达。\n\n通行证与军事占领不同。本条记录许可消息，未找到武官逐日行程，因此不补写他当天已经完成检查或抵达某座港口。',
    'janFrLuiset', pressEvidenceJan),
  recordJan('chautemps-morocco', 12, '外交', '肖当向布利特表示摩洛哥危机可以结束', '法国 · 巴黎',
    '国务部长认为德国作出保证后，可将这一事件视为结束。',
    '1月12日上午，肖当同布利特谈论摩洛哥事件，认为法国方面让报刊过度激动是失误，但对希特勒向法国大使作出声明感到满意。\n\n电报明确记述这次会谈及“可以视为结束”的判断。本条不将法国部长的判断写成法德签署了新条约，也不把德方保证等同于之后所有政策均遵守这一承诺。',
    'janFrMorocco12', frusEvidenceJan),
  recordJan('admiral-saigon', 12, '军事', '法国远东海军指挥官从曼谷飞往西贡', '暹罗 · 曼谷 → 法属印度支那 · 西贡',
    '海军指挥官为迎接新任印度支那总督而启程。',
    '曼谷1月12日的同期通讯记，法国远东海域海军指挥官当天上午飞往西贡，以迎接预计于星期四到达的新任印度支那总督。\n\n本条只记录明确的飞行启程。总督到港是预告，不据预告另造14日已经到任的事件，也不补写军舰调动或作战行动。',
    'janFrAdmiral', pressEvidenceJan),
  recordJan('children-arrival', 13, '社会', '法国总工会接待从西班牙撤离的179名儿童', '法国 · 旺德尔港',
    '来自马德里的儿童经瓦伦西亚转移，到达法国后接受食宿和医疗观察。',
    '1月13日夜间，179名儿童抵达旺德尔港，其中70名女孩、109名男孩。法国总工会及西班牙儿童接待委员会安排他们进入La Mauresque营地，由当地工会提供饮食和医疗观察。\n\n研究引用1月15日《Le Peuple》的报道。原报标题写180人，正文研究统计为179人，本条保留这项差别；随后寄宿家庭分配属于后续过程，不写成到港当天已完成。',
    'janFrChildrenFull', '已读学术论文开篇及原始资料引注；到港日为13日，报道日为15日。179人及性别分项采用论文，原报道标题180人与之有差别，未独立校读报纸。', ['janFrChildren']),
  recordJan('bastid-trade', 14, '经济', '巴斯蒂德与布利特讨论法国进口许可和法美贸易', '法国 · 巴黎',
    '法国商务部长承诺检查水果进口许可中的问题，寻求进一步减少贸易壁垒。',
    '1月14日，巴斯蒂德邀请布利特会谈，询问美方对贸易协定执行的具体不满。布利特以苹果和梨的进口许可为例，部长承认许可制度存在问题并表示会调查。\n\n15日电报用“昨天”确定会谈日。双方还讨论扩大贸易协定和谈判地点；承诺调查与完成整改不同，也不据部长的贸易数字强行认定哪方获益更多。',
    'janFrBastid', frusEvidenceJan),
  recordJan('moutet-colonies', 15, '政治', '殖民部长穆泰公开回应德国殖民地要求', '法国 · 巴黎',
    '穆泰在《巴黎回声报》采访中谈德国殖民地诉求及经济讨论。',
    '巴黎1月15日电讯记，殖民部长马里于斯·穆泰在接受《Echo de Paris》采访时，对德国要求殖民地和与其进行一般经济讨论发表强硬评论。\n\n现有目录摘录支持采访发生与议题，未提供完整问答，因此不编造逐字引语、殖民地让步方案或内阁最终决定。',
    'janFrMoutet', pressEvidenceJan),
  recordJan('paris-film', 15, '文化', '让·舒执导的影片《巴黎》在法国上映', '法国 · 法国院线',
    '这部法国剧情片的资料库上映日期为1月15日。',
    '电影资料库将让·舒执导的《Paris》法国上映日列为1月15日，作品为法国剧情长片。\n\n本条只记录上映，不将拍摄年份、其他国家放映或后来重映合为同一天，也不从观众网站推断1937年的票房及社会反响。',
    'janFrParisFilm', '单一电影资料库：已读题名、导演、国别与法国上映日期，原首映广告和发行档案未校读，日期仍待原件复核。'),
  recordJan('sncao-factories', 16, '经济', '法国西方航空工业体系接收布雷盖与卢瓦尔—纽波特工厂', '法国 · 南特、圣纳泽尔、伊西莱穆利诺',
    '航空制造业的分批重组推进到西部工厂。',
    'ACAM-SAFRAN工业史把SNCAO体系包括布雷盖南特—布格奈工厂及卢瓦尔—纽波特的圣纳泽尔、伊西莱穆利诺工厂这一节点列在1月16日。\n\n本条按工厂清单记录归入新体系，不视为每家企业所有资产同日转移，不提前写入其他集团2—4月的接管节点。',
    'janFrAviation', industryEvidenceJan),
  recordJan('aid-conference', 16, '社会', '巴黎召开援助西班牙伤者、孤儿与难民的国际会议', '法国 · 巴黎',
    '1月16—17日会议确认儿童接待委员会在儿童安置协调中的角色。',
    '1月16—17日，援助西班牙共和国的国际协调组织在巴黎召开关于伤者、寡妇、孤儿和难民的会议。儿童救助研究引用会议记录与决议，说明法国儿童接待委员会取得了协调安置的角色。\n\n会议并非法国政府宣战或军事援助协定。本文保留两日会期，不拆成两个缺乏独立依据的每日事件，也不把未来收容总人数写成会议当天已安置人数。',
    'janFrChildrenFull', '单一学术研究引用La contemporaine人权联盟档案F Δ Rés.798/62，folder 3，f.19，明确16—17日会期；已读注释，原会议记录未校读。', ['janFrChildren'],
    { date: '1937年1月16—17日', precision: 'range', endDay: 17 }),
  recordJan('bonnet-ambassador', 17, '外交', '法国公布乔治·博内出任驻美国大使', '法国 · 巴黎',
    '原商务部长、众议员博内将接替德·拉布莱。',
    '巴黎1月17日路透电讯宣布博内获任驻华盛顿大使，计划于2月赴任。\n\n本条记录任命公布，不把2月出发、到达或递交国书提前到17日。关于法美战争债务的报道题目也不能证明法国当天已经付款。',
    'janFrBonnet', pressEvidenceJan),
  recordJan('railway-hours', 18, '社会', '法国签署铁路四十小时工作制实施法令', '法国 · 巴黎 · 铁路系统',
    '铁路行业的工时实施办法形成，实际施行日期属于后续阶段。',
    '法国国家图书馆所藏铁路工人联合会说明册，其标题明确为“1937年1月18日法令”的四十小时制度实施解释。19日同期电讯则报道总统签署消息，并称将在5月实施。\n\n采用原说明册题名所指18日作为法令署日，19日为签署消息日。1月不是铁路已经全面改为四十小时工作周的日期，也不把预计吸收的失业人数写成已经就业。',
    'janFrRailHours', '官方馆藏题名与同期消息交叉：18日法令见BnF/Europeana，19日消息见路透。法令原文和5月实际执行情况未校读，故不补写实施细则。', ['janFrRailNews']),
  recordJan('ships-bombed', 18, '军事', '法国舰船在地中海遭不明飞机投弹袭击', '地中海 · 西班牙近海',
    '次日电讯追述一艘法国驱逐舰遇袭，并未确认袭击飞机国籍。',
    '巴黎1月19日的消息报道法国拖船和驱逐舰遭不明国籍飞机投弹，称未被命中。20日刊出的巴黎19日电讯进一步用“昨天”明确驱逐舰遇袭日为18日。\n\n因此将事件定位在18日，国籍仍未确认。目录没有舰名和作战日志，不补写德国、意大利或某一西班牙阵营发动了袭击。',
    'janFrNavyOrders', '定日来自19日电讯明确追述昨天；另一条19日消息支持投弹与未命中。两条均为同一报刊链，不算独立来源；原海军日志待核。', ['janFrBombing']),
  recordJan('naval-response', 19, '军事', '法国巡航军舰获指示准备还击明确针对自身的攻击', '法国 · 巴黎 → 西班牙近海法国舰艇',
    '法国海军在前一日遇袭后调整巡航舰艇的应对指示。',
    '巴黎1月19日电讯记，法国巡航军舰被指示，对显然针对其自身的攻击做好还击准备。消息明确将此与前一天驱逐舰遇袭相联系。\n\n这是命令消息，不意味着法舰当天实际交火、击落飞机或向某国宣战。袭击者国籍依旧未知。',
    'janFrNavyOrders', pressEvidenceJan),
  recordJan('blum-bullitt', 20, '外交', '布鲁姆与布利特讨论西班牙冲突及法德接近条件', '法国 · 巴黎',
    '法国总理把西班牙问题的缓和视为更广泛欧洲合作的前提。',
    '1月20日，布鲁姆同布利特长谈，表示法国将继续贸易对话，但在西班牙局势改善前谨慎提出更大范围的合作方案。他希望先限制军火和志愿人员流入，再讨论撤离已在西班牙的外国人员。\n\n电报也记其准备24日演说。计划与实际发表分开；部长关于各国飞机性能的判断不作为本文确认的技术排名。',
    'janFrBlum20', frusEvidenceJan),
  recordJan('senate-armament', 20, '军事', '参议院财政委员会同意国防开支授权草案', '法国 · 巴黎 · 参议院财政委员会',
    '委员会讨论军用航空生产能力，并同意有关开支授权草案。',
    '1月20日财政委员会审查国防开支授权草案。记录提及4.7亿法郎航空批量生产信贷，议员追问航空制造落后是否会影响使用，随后记“草案获采纳”。\n\n这是委员会意见，不是两院最终法律通过或飞机交付。本条不将某议员“部分工作已执行”的说明扩写成全部计划已完成。',
    'janFrSenate', senateEvidenceJan),
  recordJan('senate-artists', 20, '文化', '参议院财政委员会暂缓核准非雇员艺术家失业救助经费', '法国 · 巴黎',
    '委员会要求先取得巴黎市管理专项资金的监察报告。',
    '1月20日委员会在整理1936年追加经费时，对图像、造型、戏剧和音乐等非雇员艺术家的专项失业救助拨款，决定等待财政监察报告后处理。\n\n原拨款来自1936年11月19日法令。这里记录审议暂缓，既不是当天新创设救助，也不能写成所有艺术家援助当天被取消。',
    'janFrSenate', senateEvidenceJan),
  recordJan('senate-insurance', 20, '社会', '参议院财政委员会要求补充阿尔萨斯—洛林社会保险资料', '法国 · 巴黎',
    '涉及残疾及老年保险机构预算缺口的补助暂待进一步说明。',
    '1月20日财政委员会记录，劳动部第66 bis章涉及阿尔萨斯—洛林残疾及老年社会保险机构补助。委员[[senatormilan|米兰]]要求更多资料，该项暂缓处理。\n\n这条反映社会保障经费如何接受议会监督，不表示当日创设全国养老保险，也不把暂缓审议写成受益人当天停止领取所有款项。',
    'janFrSenate', senateEvidenceJan),
  recordJan('statistics-meeting', 20, '文化', '巴黎统计学会讨论法国统计工作的四十年发展', '法国 · 巴黎',
    '亨利·邦勒履新，米歇尔·于贝尔报告法国国家统计的发展。',
    '1月20日21时，巴黎统计学会召开会议，阿道夫·朗德里主持亨利·邦勒及新理事机构就职。会议列有于贝尔“法国国家统计四十年，1896—1936”报告，邦勒演说讨论统计教学、部门统计和资金不足。\n\n邦勒在1936年12月已获选，1月20日是履新会议。记录刊在2月期刊，不能据出版月把会议移到2月。',
    'janFrStatistics', '已下载并阅读同期原刊第33—39页，会议日、开会时刻、履新及报告题目清楚；本条不将演说引用的更早统计数字归入1937年新调查。'),
  recordJan('metro-line14', 21, '社会', '巴黎旧14号地铁首段在比安弗尼与旺夫门之间通车', '法国 · 巴黎',
    '新线路连接巴黎西南部，后来成为13号线的一部分。',
    '1月21日，巴黎旧14号线的比安弗尼—旺夫门区段投入服务。RATP站史指出，这一开通带来了比安弗尼与蒙帕纳斯站之间的换乘通道建设需求。\n\n这条线路后来并入13号线，与1998年开通的自动驾驶14号线不同。两站1942年合并命名和1968年移动步道安装不提前到1937年。',
    'janFrMetro', '运营机构RATP站史明确通车日、区段与后续沿革；已读正文，1937年原公告未校读。'),
  recordJan('hanriot-reorganisation', 21, '经济', '昂里奥布尔日工厂归入法国中央航空工业体系', '法国 · 布尔日',
    '航空制造业重组的一项工厂节点，法尔芒工厂尚待后续归入。',
    'ACAM-SAFRAN工业史把昂里奥布尔日工厂归入SNCAC的日期记为1月21日，同一清单把法尔芒布洛涅—比扬古工厂的节点列为3月1日。\n\n本条只记录布尔日工厂，避免把集团各工厂接管写成同一天，也不根据“国有体系”推断当天所有补偿已经支付。',
    'janFrAviation', industryEvidenceJan),
  recordJan('volunteers-publication', 22, '政治', '法国官方公报刊行限制赴西班牙志愿者的授权法', '法国 · 巴黎 ·《官方公报》',
    '21日参议院表决后的法律于22日刊行，实施措施仍待后续法令。',
    '布利特1月22日电报明确记载：参议院“昨天”一致通过授权法，众议院此前也一致通过，该法律刊于“今晨”的《Journal Officiel》。\n\n法律授权政府在其他国家采取同类措施的条件下限制招募、过境及境外征募法国公民。22日是官方公报刊行日，21日为参议院最终表决日，2月实施法令不能提前。',
    'janFrVolunteers', frusEvidenceJan, ['janFrVolunteersDecree']),
  recordJan('doret-allahabad', 22, '文化', '法国飞行员多雷在巴黎—东京航程中抵达阿拉哈巴德', '英属印度 · 阿拉哈巴德',
    '远距离飞行尝试在恶劣天气影响下继续向东。',
    '阿拉哈巴德1月22日电讯记，多雷到达、补充燃油并用餐，此前在布林迪西至卡拉奇之间因天气损失约十五小时。\n\n消息关于下一站阿恰布是计划，不作为到达证据。本条只记录已经抵达的航段，未将这一途中进展写成巴黎—东京全程纪录已经完成。',
    'janFrDoret22', pressEvidenceJan),
  recordJan('potash-law', 23, '经济', '法国法律确定阿尔萨斯国有钾盐矿的长期制度', '法国 · 巴黎与阿尔萨斯矿区',
    '国有钾盐矿法律地位和钾盐产业组织获得制度安排。',
    '1月23日法律确定阿尔萨斯国有钾盐矿的长期制度，并组织法国钾盐产业。矿业遗产资料区分1921年购买授权、1924年国家实际收购和1937年法律框架。\n\n因此不把所有矿井开采起点或全部私人企业国有化写成23日。《矿业年鉴》的工程师传记也明确提及这部法律。',
    'janFrPotash', '矿业遗产史与《矿业年鉴》传记交叉支持法律名称和23日署日；原法全文未校读，不补写未核实条款或当日产量。', ['janFrPotashCheck']),
  recordJan('navachine-murder', 23, '政治', '经济学者纳瓦欣在巴黎遇害', '法国 · 巴黎 · 布洛涅森林一带',
    '与极右翼“兜帽党”活动相关的案件，遇害日期有23日与24日两说。',
    '1月，德米特里·纳瓦欣在巴黎遇害。Maitron人物研究将事件记为23日，关于戈达尔的学术文章注释则写24日。\n\n相关研究将案件与极右翼地下组织“兜帽党”联系。本条保留日期冲突，不重复计数；未校读侦查卷宗和同期现场报道，不推定幕后外国政府指使或未经证实的间谍身份。',
    'janFrNavachine', '日期有异：Maitron可检索正文记23日，学术研究注释记24日。两者已取得摘录，原司法档案未校读；以23日作为展示位置，保留待核精度，不能计作可靠定日。', ['janFrNavachineDifference'],
    { date: '1937年1月23日或24日（待核）', precision: 'disputed' }),
  recordJan('blum-lyon', 24, '外交', '布鲁姆在里昂发表欧洲和平政策演说', '法国 · 里昂',
    '法国总理在英法协调背景下公开谈欧洲局势。',
    '1月24日，布鲁姆在里昂发表演说。20日会谈电报记其准备这次讲话，25日日内瓦电报明确追述“昨天在里昂的演说”，由计划与实际发生两阶段确认日期。\n\n本文没有取得演说逐字稿，外交官认为其与英方政策趋同只是观察。不能据此编造讲话原句或认定法德和平协议已经达成。',
    'janFrBlumLyon', '两份不同外交官的同期文书交叉支持24日演说：20日为预告，25日为实际追述。已读全文转录，原讲话稿待核。', ['janFrBlum20']),
  recordJan('alexandretta-principles', 24, '外交', '法国与土耳其代表就亚历山大勒塔达成原则协议', '瑞士 · 日内瓦',
    '代表形成有待本国确认的地区地位方案。',
    '日内瓦1月24日路透电讯记法土代表达成原则协议，土耳其代表以待本国确认的方式接受。报道提出地区在国联保障下享有内部行政自主。\n\n这还是原则方案，不能等同于1938年成立哈塔伊共和国、1939年并入土耳其，也不能把5月正式条约签署提前至1月。',
    'janFrAlexandretta24', pressEvidenceJan),
  recordJan('doret-forced-landing', 24, '文化', '法国方面确认多雷远程飞行途中迫降', '中国 · 上海方面发布消息',
    '巴黎—东京尝试未能按计划继续，具体迫降地点尚未在摘录中明确。',
    '1月24日上海电讯记，法国方面确认多雷途中迫降。同组消息对23日和24日从河内起飞的记载互有差别。\n\n这里只记录24日法国方面确认迫降的消息，不据冲突的起飞报道推定具体迫降时刻、机场或事故原因，也不把这次尝试写成成功到达东京。',
    'janFrDoret24', '同期报刊目录依据：上海24日电讯明确确认迫降；河内起飞日期和时刻在同组消息有异，未取得电讯全文。采用确认消息日，迫降具体发生日、地点仍待核。'),
  recordJan('london-credit-talks', 25, '经济', '英法财政官员在伦敦商议法国短期信贷', '英国 · 伦敦',
    '双方讨论借款期限、规模和条件，贷款仍在谈判中。',
    '伦敦1月25日电讯记，法国与英国财政官员正在伦敦讨论英方信贷条件，焦点包括九个月或一年期限、金额及利率。\n\n本条为谈判节点。其他消息中估计的五千万英镑不是最终签约额；29日法国铁路贷款是随后明确的安排，不能倒写成25日已签成同样合同。',
    'janFrCredit25', pressEvidenceJan),
  recordJan('international-control', 25, '外交', '马西利说明法国愿接受国际边境监督的安排', '瑞士 · 日内瓦',
    '法国拟让国际机构监督从法国进入西班牙的军火和志愿人员。',
    '1月25日，法国外交官马西利向美国驻瑞士公使说明，法国已同意让国际委员会在法国境内监督军火及志愿人员过境，并请求葡萄牙作出同类安排。\n\n他还解释海上检查的拟议机制。本条记录外交说明与提案，不表示所有监督站当天已运行，更不提前写入后来海上巡逻的实际部署。',
    'janFrBorderControl', frusEvidenceJan),
  recordJan('ena-dissolution', 26, '政治', '法国人民阵线政府解散阿尔及利亚民族主义组织“北非之星”', '法国 · 巴黎及北非之星组织网络',
    '殖民地独立运动与法国人民阵线政府发生冲突。',
    '1月26日，法国政府解散“Étoile nord-africaine”，即“北非之星”。该组织在法国本土移民群体中发展，主张阿尔及利亚民族解放。\n\n基金会年表给出日期，历史学者Ruscio交叉支持1937年由人民阵线政府解散。3月另组政党是后续活动，不把同一组织的更名与重新成立提前到1月26日。',
    'janFrEna', '基金会逐日年表与专业历史研究交叉：前者支持26日，后者支持政府和年份；原解散令未校读，党派之间责任和动机不据立场性叙述推定。', ['janFrEnaCheck']),
  recordJan('alexandretta-council', 27, '外交', '国联理事会通过亚历山大勒塔地位的基本原则', '瑞士 · 日内瓦 · 国际联盟',
    '法国与土耳其争议进入拟定地区法规和保障条约的阶段。',
    '1月27日国联理事会通过有关亚历山大勒塔的基本原则。联合国日内瓦档案的相关卷宗目录明确引述这项决议及其第7段，并将后续法规和条约分别列为档案议题。\n\n地区内部自主与完全独立国家不同。伊诺努基金会年表用“独立”概括，本条采用更谨慎的基本原则表述；不将1938—1939年的建国或并入土耳其写成当日结果。',
    'janFrAlexandretta27', '官方档案目录的可检索题名明确27 January 1937理事会决议；基金会年表交叉支持日期。原决议全文未校读，不补写逐条制度；基金会对后来建国的日期表述不采用。', ['janFrAlexandrettaStudy']),
  recordJan('pepe-le-moko', 28, '文化', '让·迦本主演的《Pépé le Moko》上映', '法国 · 法国院线',
    '朱利安·杜维威执导的犯罪剧情片以阿尔及尔卡斯巴为故事背景。',
    '1月28日，《Pépé le Moko》在法国上映，朱利安·杜维威执导，让·迦本与米蕾伊·巴兰出演。BFI作品目录将上映日期列为1937-01-28，法国电影资料库也给出同一日期。\n\n影片故事中的犯罪活动不是当日真实历史事件。本条记录文化作品上映，不据后来经典地位推断首日票房或观众反应。',
    'janFrPepe', 'BFI官方作品目录可检索日期与法国电影资料库相合；已读目录摘录，BFI全文和1937年首映广告未校读。', ['janFrPepeCheck']),
  recordJan('railway-credit', 29, '经济', '法国铁路与英国银行集团达成贷款安排', '法国 · 巴黎 / 英国 · 伦敦',
    '同期报道记十个月贷款，最终金额尚待公布。',
    '巴黎1月29日电讯记，法国铁路与英国银行集团达成贷款。报道明确期限约十个月，同时说明金额将在以后宣布。\n\n因此不把报道估计的四千万至四千五百万英镑写成唯一确定金额，也不把贷款安排与8月成立法国国家铁路公司相混。2月参议院会谈进一步追述铁路借款，但不另造1月付款日期。',
    'janFrRailLoan', pressEvidenceJan),
  recordJan('st-pierre-alcohol', 30, '经济', '法国外交部与殖民部就圣皮埃尔酒类管制协调', '法国 · 巴黎 / 圣皮埃尔和密克隆',
    '涉及进口限制、禁止蒸馏厂与对美走私问题的法令仍在讨论。',
    '1月30日布利特电报记，法国外交部收到殖民部关于两项酒类法令的意见，承诺监控进口量并不允许设立蒸馏厂，外交部尝试修改相关条文。\n\n美方要求在答复殖民部前继续沟通。本条记录部长部门间协调及对美交涉，不把拟议法令视为当天已颁布，不给“前几天”的博内会谈臆定日期。',
    'janFrCustoms', frusEvidenceJan),
  recordJan('trawler-collision', undefined, '社会', '法国拖网渔船“卢尔德圣母”号碰撞，七人死亡', '英吉利海峡',
    '1月11日消息报道法国渔船与英国轮船相撞，事故确切日待核。',
    '伦敦1月11日英国无线电消息记，法国蒸汽拖网渔船Notre Dame de Lourdes与英国轮船Theemes在海峡相撞，法国渔船二十名船员中七人死亡。\n\n现有目录摘录没有明确事故发生日，故保留月级精度。1月11日是消息署日，不能直接变成事故日；船名拼写与海事原始记录仍待复核。',
    'janFrTrawler', '单一同期报刊目录依据，事故与死亡数字来自明确摘录；原海事调查未校读，不能以报道日替代发生日，所以作为月级记录收录。'),
]

// ===== 1 月内联条目（原 january1937.ts france 块，共 4 条） =====
const janInlineFrSources = {
  ...franceJanuarySources,
  janFranceLaw: { name: 'Cairn · 阿尔及利亚在法国与西班牙之间（1936—1939）', url: 'https://shs.cairn.info/article/MATE_099_0051/pdf?lang=fr' },
  janFrenchTV: { name: '法国历史年表 · 1937年1月4日电视每日播出', url: 'https://unpeudhistoire.fr/histoire-france%26annee-1937.html' },
  janLebanon: { name: 'Libnanews · 黎巴嫩独立年表', url: 'https://en.libnanews.com/the-chronology-of-independence-of-lebanon/' },
  janMorocco: { name: 'Yabiladi · 1937年摩洛哥危机：法国与德国', url: 'https://en.yabiladi.com/articles/details/145624/germany-france-almost-fought-because.html' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineFrSources,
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
const janInlineFrEvents: HistoryEvent[] = [
  overseasJanInline('france', recordJanInline('france-tv', 4, '文化', '法国开始每天播出电视节目', '法国 · 巴黎',
    '年表将每日20:00—20:30播出的起点记为1月4日，仍属早期电视服务。',
    '1937年1月4日，法国电视服务开始每日晚间播出，所引年表记20:00—20:30。年表同时称私人接收机约一百台，但原始接收机统计和节目单尚未校读。\n\n本条记录每日晚间播出阶段，不把1935年的早期播出混为同一天。所引来源只明确支持晚间时段，中午与周日的具体节目安排不作补写。',
    [], [], 'janFrenchTV', {
      date: '1937年1月4日',
      evidenceNote: '单一一般年表依据：已读该年表1月4日条目，仅采用其直接支持的晚间半小时播出；原广播档案未校读。该年表其他条目有年代混淆，故本条定日仍待更强原始来源复核，不据它补写其他节目时段。',
    })),
  overseasJanInline('france', recordJanInline('france-morocco', 9, '军事', '法国外交部说明摩洛哥警戒与海军观察安排', '法国 · 巴黎 / 摩洛哥近海',
    '莱热向美国大使说明海军观察与对西班牙方面的警告，德军登陆传闻尚未证实。',
    '1月9日上午，法国外交部秘书长莱热同布利特谈论摩洛哥局势。电报记录法方担心德国借援助佛朗哥在西属摩洛哥建立据点，已向西班牙方面发出警告，并安排军舰观察登陆情况。\n\n电报中的三百人、三千人属于法方情报说法。11日法国总统承认没有德军部队登陆的可靠信息，丹吉尔外交官也质疑传闻。因此这条记录9日的会谈与观察安排，不把10日前后的一般概述写成精确集结日，也不认定德国已经登陆。',
    [], [], 'janFrMorocco9', {
      date: '1937年1月9日',
      references: ['janFrMorocco11', 'janFrMoroccoCheck', 'janMorocco'],
      evidenceNote: '已读FRUS文件120、122、123全文转录：9日会谈明确，11日同时出现反证。军事观察安排与未经证实的登陆情报分开；原海军出航日志未校读，具体部署日不补写。',
    })),
  overseasJanInline('france', recordJanInline('france-volunteers-law', 21, '外交', '法国参议院通过限制赴西班牙志愿者的授权法', '法国 · 巴黎 · 参议院',
    '政府获授权在其他国家采取同类措施的条件下限制招募、过境和境外征募。',
    '1月21日，法国参议院一致通过有关赴西班牙及西属摩洛哥志愿者的授权法。22日布利特电报明确写参议院“昨天”通过，众议院此前已通过，法律于22日官方公报刊行。\n\n这项法律给予政府采取措施的权力，并有其他国家采取同类行动的条件；具体实施法令在2月。参议院表决、法律刊行和边境限制实际施行属于不同阶段。',
    ['blum'], [], 'janFrVolunteers', {
      date: '1937年1月21日',
      actions: [aJanInline('blum', '政府取得对招募与过境采取后续措施的法律授权。')],
      references: ['janFrVolunteersDecree', 'janFranceLaw'],
      evidenceNote: '同期外交文书与官方公报实施法令题名交叉：FRUS131明确21日参议院表决、22日公报刊行；2月实施另列。已读电报全文转录，1月原法律全文未校读。',
    })),
  overseasJanInline('france', recordJanInline('france-lebanon', undefined, '政治', '法国托管当局恢复黎巴嫩宪法，具体日有异', '黎巴嫩 · 贝鲁特',
    '1937年1月恢复宪政的记录存在4日与24日两说，暂保留月级精度。',
    '1937年1月，法国托管当局恢复黎巴嫩宪法。Libnanews年表将全面恢复记为24日，另一历史年表转引战争编年著作记为4日。\n\n现有资料不足以证明两日期分别对应“部分恢复”和“全面恢复”，暂保留月级精度。黎巴嫩仍处法国委任统治时期，宪法恢复与独立不同。',
    [], [], 'janLebanon', {
      date: '1937年1月（恢复日有4日、24日两说，待核）',
      precision: 'month',
      references: ['janFrLebanonDifference'],
      evidenceNote: '日期有异：已读Libnanews年表24日与另一年表4日的记载，托管当局原决定及其公布日未校读。不能确认两者属于不同恢复阶段，降为月级并保留分歧，不认定任一日为已核实定日。',
    })),
]
// ===== 2 月（原 franceFebruary1937.ts） =====
// February 1937 in France: the Popular Front government pauses social reform,
// closes the Spanish border, and continues rearmament and industrial
// reorganization.
const franceFebruarySources = {
  febFrSncase: { name: 'Gérard Hartmann · SNCASE的成立与早期生产（2005）', url: 'http://www.hydroretro.net/etudegh/sncase.pdf' },
  febFrMarch: { name: 'Wikipedia · February 1937（2月7日巴黎左翼游行）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febFrPause: { name: '南特遗产 · 1937年2月13日布鲁姆广播“暂停”与2月21日南特之行', url: 'https://patrimonia.nantes.fr/fiches-encyclopediques/21-fevrier-1937-visite-de-leon-blum-a-nantes/' },
  febFrAnouilh: { name: 'Wikipedia · February 1937（《无行李的旅人》首演）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febFrBorder: { name: 'Wikipedia · February 1937（法国关闭西班牙边境）', url: 'https://en.wikipedia.org/wiki/February_1937' },
  febFrMaginot: { name: 'Wikipedia · February 1937（法国新防务计划延长马奇诺防线）', url: 'https://en.wikipedia.org/wiki/February_1937' },
}

type SourceIdFeb = keyof typeof franceFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdFeb, evidenceNote: string,
  references: SourceIdFeb[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `feb37-fr-${id}`, year: 1937, month: 2, country: 'france', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceFebruaryEvents: HistoryEvent[] = [
  recordFeb('sncase', 1, '经济', 'SNCASE在法国东南部成立', '法国 · 马赛、巴黎',
    '法国飞机制造业国有化重组，东南航空制造公司正式成立。',
    '2月1日，法国东南航空制造公司（SNCASE）通过国有化与合并正式成立，整合了Lioré et Olivier、Potez、CAMS、Romano与SPCA等公司。\n\n这是1936—1937年法国航空工业国有化重组的组成部分。公司成立是法律与组织节点，不等于所有工厂、人员和生产线当天完成移交；各厂接管在此前此后分批进行。',
    'febFrSncase',
    'Hartmann研究明确SNCASE于1937年2月1日正式成立；法国航空工业的国有化法令与各厂移交日期另见1月条目，不合并。',
    [], []),
  recordFeb('paris-march', 7, '政治', '巴黎左翼四万人游行纪念1934年2月6日', '法国 · 巴黎',
    '左翼团体举行大规模游行，布鲁姆在雨中检阅队伍。',
    '2月7日，约四万名左翼人士在巴黎游行，纪念1934年2月6日右翼示威引发的政治危机。法国总理莱昂·布鲁姆站在雨中检阅游行队伍。\n\n游行展示人民阵线支持者的动员能力，也发生在政府面临经济与外交压力的时期。人数为当时报道的估计，不能当作精确统计。',
    'febFrMarch',
    '日期、人数与布鲁姆检阅见1937年2月事件汇编及所引报纸；人数为估计值，未核对警方统计。',
    [], ['blum']),
  recordFeb('blum-pause', 13, '政治', '布鲁姆广播宣布社会改革“暂停”', '法国 · 巴黎',
    '布鲁姆在广播中宣布暂停部分社会改革，以应对军备与财政压力。',
    '2月13日，法国总理莱昂·布鲁姆通过广播宣布社会改革的“暂停”（la pause）。政府面对重整军备的巨额开支与经济压力，难以同时继续推进人民阵线此前的社会改革。\n\n“暂停”是政策方向的调整，不等于所有改革当天停止或全部取消；具体措施随后在预算与议会审议中逐步体现。',
    'febFrPause',
    '南特遗产专题明确2月13日广播“暂停”及其与军备、财政压力的关系；广播全文与政府公报未逐字核对。',
    [], ['blum']),
  recordFeb('anouilh-premiere', 16, '文化', '《无行李的旅人》在巴黎首演', '法国 · 巴黎 · 马图兰剧院',
    '让·阿努伊的剧作《无行李的旅人》在巴黎马图兰剧院首演。',
    '2月16日，让·阿努伊的剧作《无行李的旅人》（Le Voyageur sans bagage）在巴黎马图兰剧院首演。\n\n剧作讲述一名失忆的第一次世界大战老兵寻找身份、面对多个家庭争夺的故事，涉及记忆、身份与战后社会。本条记录首演，不把后来的剧作评价当作首演当晚的反应。',
    'febFrAnouilh',
    '日期、剧院与剧名见1937年2月事件汇编；首演节目单与剧评未逐条核对。',
    [], []),
  recordFeb('spain-border', 21, '外交', '法国关闭与西班牙的边境', '法国 · 比利牛斯边境',
    '法国政府关闭边境，以阻止外国战斗人员和武器进入西班牙内战。',
    '2月21日，法国政府关闭与西班牙的边境，以阻止外国战斗人员和武器进入西班牙内战。\n\n这一措施与法国此前支持“不干涉”政策的立场一致，但边境关闭的执行程度与对难民的影响在不同地区并不相同。本条记录政府决定，不把关闭边境写成对西班牙内战的全面封锁。',
    'febFrBorder',
    '日期与措施见1937年2月事件汇编；法国内政部与外交部执行通令未核对，边境实际执行情况未展开。',
    [], ['blum']),
  recordFeb('blum-nantes', 21, '政治', '布鲁姆访问南特', '法国 · 南特',
    '布鲁姆在南特就政府政策与社会改革发表讲话。',
    '2月21日，法国总理莱昂·布鲁姆访问南特。此前一周，他已在广播中宣布社会改革的“暂停”；南特之行发生在政府调整政策、面对军备与财政压力的背景下。\n\n访问是政治沟通活动，具体讲话内容与地方接待情况须据当时的报道；本条不把访问写成新的政策决定。',
    'febFrPause',
    '南特遗产专题记2月21日访问；讲话全文与地方报道未逐条核对。',
    [], ['blum']),
  recordFeb('maginot-extension', 27, '军事', '法国通过新防务计划，延长马奇诺防线', '法国',
    '法国政府通过新的防务计划，扩大马奇诺防线及相关防御建设。',
    '2月27日，法国政府通过新的防务计划，延长马奇诺防线。计划发生在欧洲局势紧张、法国重整军备的背景下，与政府此前的国防开支授权和航空工业重组相联系。\n\n防务计划的通过不等于防线工程当天完成；具体路线、预算与施工进度须据工程档案。本条记录计划通过。',
    'febFrMaginot',
    '日期与计划方向见1937年2月事件汇编；法国国防部档案与工程预算未核对，正文不写具体延长段落。',
    [], ['blum']),
]

// ===== 3 月（原 franceMarch1937.ts） =====
// March 1937 in France: the Popular Front faces the Clichy shooting, a defense
// loan and naval patrols, while industry and education mark quieter changes.
const franceMarchSources = {
  marFrChrono: { name: 'Un peu d’Histoire · 法国1937年大事记', url: 'https://www.unpeudhistoire.fr/histoire-france%26annee-1937.html' },
  marFrMarch: { name: 'Wikipedia · March 1937', url: 'https://en.wikipedia.org/wiki/March_1937' },
  marFrClichy: { name: 'Gauche MIP · 1937年3月16日克利希反法西斯游行遭警察枪击', url: 'https://www.gauchemip.org/spip.php?article21634' },
}

type SourceIdMar = keyof typeof franceMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMar, evidenceNote: string,
  references: SourceIdMar[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `mar37-fr-${id}`, year: 1937, month: 3, country: 'france', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceMarchEvents: HistoryEvent[] = [
  recordMar('steamer-mine', 1, '军事', '法国轮船“玛丽-泰蕾兹·勒博尔涅”号触雷', '西班牙 · 帕拉莫斯附近海域',
    '法国轮船在同一雷区触雷，勉强驶入帕拉莫斯港。',
    '3月1日，法国轮船“玛丽-泰蕾兹·勒博尔涅”号在西班牙帕拉莫斯附近触雷。这里正是此前英国邮轮“兰多弗里城堡”号受损的同一海域。船只受损后仍驶入帕拉莫斯港。\n\n水雷来源与布设方在资料中未明确，不能据此认定某一方蓄意攻击法国船只。事件显示西班牙内战外溢对中立国航运的威胁；伤亡与船体损伤细节未在所引资料中展开。',
    'marFrMarch',
    '1937年3月事件汇编记3月1日法国轮船触雷并驶入帕拉莫斯；水雷来源与伤亡数字未由该资料说明。',
    [], []),
  recordMar('ppa-founded', 11, '政治', '哈吉在阿尔及尔创立阿尔及利亚人民党', '法属阿尔及利亚 · 阿尔及尔',
    '梅萨利·哈吉创建阿尔及利亚人民党，推动阿尔及利亚民族独立。',
    '3月11日，梅萨利·哈吉在阿尔及尔创立阿尔及利亚人民党（PPA）。该党继承“北非之星”的民族主义路线，要求阿尔及利亚摆脱法国殖民统治、实现独立。\n\n阿尔及利亚当时是法国殖民地，PPA 的成立是殖民统治下民族主义组织化的节点。法国当局随后对 PPA 进行压制，党的活动与殖民当局的镇压须分别理解；本条只记成立这一行为。',
    'marFrChrono',
    'Un peu d’Histoire 法国年表记3月11日哈吉在阿尔及尔创建PPA；阿尔及利亚殖民档案与党的成立文件未逐条核对。',
    [], []),
  recordMar('defense-loan', 12, '经济', '法国发行国防公债', '法国',
    '法国政府发行国防公债，为重整军备筹措资金。',
    '3月12日，法国发行国防公债，为重整军备筹措资金。公债发行发生在欧洲局势紧张、法国军费上升的背景下，与人民阵线政府此前的国防开支和航空工业国有化相联系。\n\n公债发行是财政与军事准备的节点，不等于认购额当天已经完成或全部用于国防。具体利率、期限与认购结果须据法国财政部与银行档案；本条只记发行行为。',
    'marFrChrono',
    'Un peu d’Histoire 法国年表记3月12日发行国防公债；公债条款与认购统计未逐项核对。',
    [], ['blum']),
  recordMar('spanish-patrol', 14, '军事', '法国海军参加四国巡逻西班牙海域', '西班牙周边海域',
    '法国与英、德、意海军开始分区巡逻，阻止武器和志愿者进入西班牙。',
    '3月14日零时起，法国、英国、德国和意大利的海军开始巡逻西班牙海域，执行“不干涉”安排。法国负责部分地中海与比斯开湾海域，巡逻目的是阻止外国武器和志愿者进入西班牙内战。\n\n法国是“不干涉”政策的主要推动者之一，但巡逻并未真正阻断德国、意大利对佛朗哥的援助，也未阻止苏联对共和国的援助。本条只记法国海军参加巡逻的开始。',
    'marFrMarch',
    '1937年3月事件汇编记3月14日四国海军巡逻开始；法国海军分区与舰船记录未逐项核对。',
    [], ['blum']),
  recordMar('clichy-shooting', 16, '政治', '克利希反法西斯游行遭警察枪击', '法国 · 巴黎近郊克利希',
    '警察向反对极右集会的游行人群开枪，造成死伤。',
    '3月16日，法国极右组织“法兰西社会党”（原火十字团）在巴黎近郊克利希举行集会。左翼政党与工会号召反对集会，人群在会场外围与警方对峙，警察开枪，造成数人死亡、约两百人受伤。\n\n克利希枪击事件发生在人民阵线政府执政期间，加深了左翼对政府与内政部长多莫瓦的不信任，也成为人民阵线内部矛盾激化的标志之一。死亡人数在不同资料中有4人、5人等表述，本条不取单一数字。',
    'marFrClichy',
    'Gauche MIP专题与Un peu d’Histoire年表均记3月16日克利希枪击；死亡人数有4人与5人表述，伤者约200人，具体名单与调查结论未逐条核对。',
    ['marFrChrono'], ['blum']),
  recordMar('de-chambrun-shot', 17, '外交', '前法国驻意大利大使德·尚布伦遇刺受伤', '法国 · 巴黎',
    '一名女子枪击前驻意大使夏尔·德·尚布伦，击中其大腿。',
    '3月17日，法国前驻意大利大使夏尔·德·尚布伦在巴黎被一名女子枪击，大腿受伤。袭击者称德·尚布伦破坏了她与墨索里尼的友谊，事件带有个人与政治交织的色彩。\n\n德·尚布伦是法国对意外交的资深人物，遇刺事件发生在法意关系紧张、西班牙内战外溢的时期。袭击者的动机供述不等于已经证实的外交阴谋；本条只记枪击与受伤。',
    'marFrMarch',
    '1937年3月事件汇编记3月17日德·尚布伦遇刺与袭击者动机；法国警方与法院记录未核对。',
    [], []),
  recordMar('zay-circular', 22, '社会', '教育部长扎伊发布关于学生过劳问题的通函', '法国 · 巴黎',
    '教育部长让·扎伊就学生过劳与应试压力发布通函。',
    '3月22日，法国教育部长让·扎伊发布通函，针对学生过劳与“填鸭式”应试教育提出改进要求。通函要求学校关注课业负担与考试压力，调整教学安排。\n\n这是人民阵线时期教育改革的一项行政措施，属于教育管理层面的调整，不等于学制或课程体系当天已经全面改革。通函的具体条款、适用范围与执行情况须据教育部档案。',
    'marFrChrono',
    'Un peu d’Histoire 法国年表记3月22日扎伊通函；通函全文与各校执行情况未逐条核对。',
    [], []),
  recordMar('citroen-traction', 24, '经济', '雪铁龙推出前轮驱动7CV“Traction Avant”', '法国 · 巴黎',
    '雪铁龙展示首款量产前轮驱动轿车7CV“Traction Avant”。',
    '3月24日，雪铁龙展示7CV“Traction Avant”轿车，这是该公司首款量产的前轮驱动车型。前轮驱动、承载式车身与独立悬挂等技术使这款车成为1930年代法国汽车工业的代表作之一。\n\n车展或发布是产品亮相节点，不等于当天已经完成量产与交付。车型的生产周期、产量与二战期间的使用情况须据雪铁龙企业史；本条只记发布。',
    'marFrChrono',
    'Un peu d’Histoire 法国年表记3月24日雪铁龙展示7CV Traction Avant；企业史与量产记录未逐项核对。',
    [], []),
]

// ===== 4 月（原 franceApril1937.ts） =====
// April 1937 in France: the Normandie sets a transatlantic record, the
// Popular Front government reshuffles prefects, and the press reports Guernica.
const franceAprilSources = {
  aprFrChrono: { name: 'Un peu d’Histoire · 法国1937年大事记', url: 'https://www.unpeudhistoire.fr/histoire-france%26annee-1937.html' },
  aprFrApril: { name: 'Wikipedia · April 1937', url: 'https://en.wikipedia.org/wiki/April_1937' },
  aprFrNormandie: { name: 'Wikipedia · SS Normandie', url: 'https://en.wikipedia.org/wiki/SS_Normandie' },
}

type SourceIdApr = keyof typeof franceAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdApr, evidenceNote: string,
  references: SourceIdApr[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `apr37-fr-${id}`, year: 1937, month: 4, country: 'france', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceAprilEvents: HistoryEvent[] = [
  recordApr('normandie-record', 5, '经济', '“诺曼底”号创大西洋横渡速度纪录', '法国 · 勒阿弗尔 → 美国 · 纽约',
    '法国邮轮“诺曼底”号以平均30.98节横渡大西洋，创下新纪录。',
    '4月5日，法国邮轮“诺曼底”号以平均30.98节的速度完成大西洋横渡，创下新的跨大西洋速度纪录。该船是1930年代法国商船队的旗舰，以流线型船体与装饰艺术风格内部设计著称。\n\n速度纪录是航运与工程节点，不等于法国航运业整体超过英美；纪录的认证、航程与载客情况须据航运档案。本条只记这次横渡。',
    'aprFrNormandie',
    '“诺曼底”号条目与1937年4月事件汇编记4月5日30.98节纪录；航运记录与认证文件未逐条核对。',
    ['aprFrApril'], []),
  recordApr('obelisk-listed', 13, '文化', '巴黎协和广场方尖碑列入历史古迹清单', '法国 · 巴黎',
    '协和广场的卢克索方尖碑被列入法国历史古迹清单。',
    '4月13日，巴黎协和广场的卢克索方尖碑被列入法国历史古迹清单。方尖碑由埃及赠予法国，1836年竖立在协和广场，是巴黎城市景观与法埃文化交流的重要标志。\n\n列入清单是文物保护与行政认定，不等于方尖碑当天发生物理变化；具体分类文件、保护范围与修复记录须据法国文化部档案。本条只记列级。',
    'aprFrChrono',
    'Un peu d’Histoire法国年表记4月13日方尖碑列级；法国历史古迹档案与列级文件未逐条核对。',
    ['aprFrApril'], []),
  recordApr('moulin-appointment', 24, '政治', '让·穆兰被任命为巴黎编外省长', '法国 · 巴黎',
    '让·穆兰被任命为巴黎编外省长，进入法国地方行政高层。',
    '4月24日，让·穆兰被任命为巴黎“编外省长”（préfet hors cadre）。穆兰此后在法国地方行政与抵抗运动中扮演重要角色，1943年任法国抵抗运动全国委员会主席，同年被盖世太保逮捕并死于酷刑。\n\n1937年的任命是行政职务节点，不等于穆兰当天已经进入抵抗运动领导层；其战时经历在此后展开。具体任命文件、职务范围与后续调动须据法国行政档案。',
    'aprFrChrono',
    'Un peu d’Histoire法国年表记4月24日穆兰被任命为巴黎编外省长；任命文件与职务记录未逐条核对，战时经历不写入本条。',
    [], []),
  recordApr('belgium-locarno', 24, '外交', '法国同意比利时退出洛迦诺安全义务', '法国 · 巴黎',
    '法国与英国允许比利时解除《洛迦诺条约》中的相互安全义务。',
    '4月24日，法国与英国允许比利时退出《洛迦诺条约》所规定的安全义务。比利时寻求恢复中立地位，避免被卷入法德冲突；法国同意解除对比利时的军事义务，比利时则重申独立与中立。\n\n这一安排改变了1925年洛迦诺体系下的西欧安全结构，也削弱了法国在德国西翼的集体安全安排。具体换文与条约文本须据法国外交部档案；本条只记法国的同意。',
    'aprFrApril',
    '1937年4月事件汇编记4月24日英法允许比利时退出洛迦诺安全义务；法国外交部换文未逐条核对。',
    [], ['blum']),
  recordApr('ce-soir-guernica', 30, '文化', '《今晚报》头版报道格尔尼卡轰炸', '法国 · 巴黎',
    '阿拉贡主办的《今晚报》在头版报道格尔尼卡轰炸，配以现场消息。',
    '4月30日，法国作家路易·阿拉贡主办的《今晚报》（Ce soir）在头版报道德国秃鹰军团轰炸西班牙格尔尼卡的消息。报道把巴斯克城镇被毁与平民伤亡带入法国公众视野，成为法国左翼舆论关注西班牙内战的重要节点。\n\n报纸报道是新闻与舆论事件，不等于法国政府当天改变“不干涉”政策；报道内容、消息来源与读者反应须据报纸原版。本条只记头版报道。',
    'aprFrChrono',
    'Un peu d’Histoire法国年表记4月30日《今晚报》头版报道格尔尼卡轰炸；报纸原版与阿拉贡编辑记录未逐条核对。',
    ['aprFrApril'], []),
]

// ===== 5 月（原 franceMay1937.ts） =====
// May 1937 in France: the Paris world's fair opens, Toulouse erupts in
// political violence, and the Duke of Windsor prepares to marry in France.
const franceMaySources = {
  mayFrMay: { name: 'Wikipedia · May 1937', url: 'https://en.wikipedia.org/wiki/May_1937' },
  mayFrExpo: { name: '国际展览局 · 1937年巴黎世界博览会', url: 'https://support.bie-paris.org/site/en/1937-paris' },
  mayFrWindsor: { name: 'Wikipedia · Edward VIII', url: 'https://en.wikipedia.org/wiki/Edward_VIII' },
}

type SourceIdMay = keyof typeof franceMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdMay, evidenceNote: string,
  references: SourceIdMay[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `may37-fr-${id}`, year: 1937, month: 5, country: 'france', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceMayEvents: HistoryEvent[] = [
  recordMay('windsor-engagement', 4, '社会', '温莎公爵与沃利斯在法国重逢并订婚', '法国',
    '退位后的爱德华八世与沃利斯·辛普森在法国重逢，宣布订婚。',
    '5月4日，退位后的英国前国王爱德华八世（温莎公爵）与沃利斯·辛普森在法国重逢，并宣布订婚。两人分别六个月后见面，婚礼预定于6月3日在法国蒙斯的康代城堡举行。\n\n订婚是王室社会新闻与英国退位危机的后续，不等于英国政府或王室已经接纳这段婚姻；爱德华退位后失去王位，婚礼也未获英国王室正式承认。具体婚礼安排与家族反应须据当时报道与王室档案。',
    'mayFrWindsor',
    '1937年5月事件汇编记5月4日两人在法国重逢并订婚、婚礼预定6月3日；爱德华八世条目用于核对退位背景，婚礼细节未逐条核对。',
    ['mayFrMay'], []),
  recordMay('toulouse-riot', 9, '政治', '图卢兹政治冲突引发骚乱', '法国 · 图卢兹',
    '右翼游行与左翼对抗，图卢兹骚乱造成五十余人受伤。',
    '5月9日，法国图卢兹发生政治骚乱。右翼团体在圣女贞德雕像前游行，高呼“法国人的法国”，攻击人民阵线政府“听命于莫斯科”；左翼团体与之对抗，冲突造成五十余人受伤。\n\n图卢兹骚乱是人民阵线时期政治极化的表现，与克利希枪击等事件共同加剧社会紧张。伤者数字为当时报道估计，具体责任与警方处置须据地方档案；本条只记骚乱与伤者规模。',
    'mayFrMay',
    '1937年5月事件汇编记5月9日图卢兹右翼游行与骚乱、50余人受伤；伤者数字为估计值，警方记录未逐条核对。',
    ['mayFrMay'], ['blum']),
  recordMay('paris-expo', 25, '文化', '巴黎国际艺术与技术博览会开幕', '法国 · 巴黎',
    '1937年巴黎世界博览会向公众开放，主题为艺术与技术。',
    '5月25日，1937年巴黎国际艺术与技术博览会（Exposition Internationale des Arts et Techniques）向公众开放。博览会于5月24日由法国总统勒布伦宣布开幕，展期持续到11月25日；德国与苏联展馆在开幕时已基本完工，许多其他国家展馆仍在收尾。\n\n博览会是法国人民阵线时期规模最大的国际文化活动，也成为各国展示工业、艺术与意识形态的舞台。参观人数、展馆评价与财政结果须据博览会档案；本条只记开放。',
    'mayFrExpo',
    '国际展览局资料记5月25日对公众开放、5月24日总统宣布开幕与11月25日闭幕；展馆完工情况见同一资料，未逐条核对。',
    ['mayFrMay'], ['blum']),
]

// ===== 6 月（原 franceJune1937.ts） =====
// June 1937 in France: the Windsor wedding on French soil, La Grande Illusion,
// and the fall of the Blum government.
const franceJuneSources = {
  junFrJune: { name: 'Wikipedia · June 1937', url: 'https://en.wikipedia.org/wiki/June_1937' },
  junFrWindsor: { name: 'Wikipedia · Edward VIII', url: 'https://en.wikipedia.org/wiki/Edward_VIII' },
  junFrGrand: { name: 'Wikipedia · La Grande Illusion', url: 'https://en.wikipedia.org/wiki/La_Grande_Illusion' },
  junFrDoumergue: { name: 'Wikipedia · Gaston Doumergue', url: 'https://en.wikipedia.org/wiki/Gaston_Doumergue' },
  junFrBlum: { name: 'Wikipedia · Léon Blum', url: 'https://en.wikipedia.org/wiki/L%C3%A9on_Blum' },
  junFrChautemps: { name: 'Wikipedia · Camille Chautemps', url: 'https://en.wikipedia.org/wiki/Camille_Chautemps' },
}

type SourceIdJun = keyof typeof franceJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJun, evidenceNote: string,
  references: SourceIdJun[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jun37-fr-${id}`, year: 1937, month: 6, country: 'france', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceJuneEvents: HistoryEvent[] = [
  recordJun('windsor-wedding-france', 3, '社会', '温莎公爵婚礼在法国康代城堡举行', '法国 · 蒙斯 · 康代城堡',
    '英国退位国王爱德华八世与沃利斯·辛普森在法国举行婚礼。',
    '6月3日，英国退位国王爱德华八世与沃利斯·辛普森在法国蒙斯的康代城堡举行婚礼。婚礼在法国私人宅邸举行，规模很小，英国王室成员未出席；法国地方当局与媒体对婚礼进行了安排与报道。\n\n婚礼地点在法国，不等于法国政府赋予这场婚姻外交或王室地位；婚礼是英国退位危机的私人后续。具体宾客、法国警方安排与媒体报道须据当地档案；本条只记婚礼。',
    'junFrWindsor',
    '爱德华八世条目与1937年6月事件汇编记6月3日康代城堡婚礼；法国地方档案与婚礼宾客未逐条核对。',
    ['junFrJune'], []),
  recordJun('grand-illusion', 8, '文化', '《大幻影》在法国上映', '法国',
    '让·雷诺阿执导的《大幻影》上映，以一战战俘营探讨阶级与战争。',
    '6月8日，让·雷诺阿执导的《大幻影》（La Grande Illusion）在法国上映。影片以第一次世界大战期间的德国战俘营为背景，通过法国军官、贵族、犹太军官与德国军官的关系，探讨阶级、民族与战争的意义。\n\n影片上映是法国电影史上的重要节点，不等于其反战信息当天被所有观众接受；影片在德国被禁，具体票房与评论须据电影档案。本条只记上映。',
    'junFrGrand',
    '《大幻影》条目与1937年6月事件汇编记6月8日法国上映；影片原版、票房与审查记录未逐条核对。',
    ['junFrJune'], []),
  recordJun('doumergue-death', 18, '政治', '前总统杜梅格去世', '法国 · 奥德省',
    '法国前总统加斯东·杜梅格去世，享年73岁。',
    '6月18日，法国前总统加斯东·杜梅格去世，享年73岁。他曾于1924—1931年任法国总统，1934年2月危机后出任总理并组建国民联合政府。\n\n杜梅格的去世是第三共和国政治人物的历史节点，不等于其政治路线当天终结；葬礼与政治评价须据当时报道。本条只记去世。',
    'junFrDoumergue',
    '杜梅格条目与1937年6月事件汇编记6月18日去世；葬礼与政治评价未逐条核对。',
    ['junFrJune'], []),
  recordJun('blum-resigns', 21, '政治', '布鲁姆因参议院拒绝特别权力辞职', '法国 · 巴黎',
    '法国参议院拒绝授予布鲁姆政府特别财政权力，布鲁姆辞职。',
    '6月21日，法国总理莱昂·布鲁姆因参议院拒绝授予政府处理财政危机的特别权力而辞职。人民阵线政府面对财政赤字、资本外流与重整军备压力，参议院的否决使布鲁姆无法继续执政。\n\n布鲁姆辞职是人民阵线由盛转衰的关键节点，不等于人民阵线当天解体；肖当随后组阁，社会党与激进党继续合作但内部矛盾加深。具体参议院表决与财政方案须据议会记录。',
    'junFrBlum',
    '布鲁姆条目与1937年6月事件汇编记6月21日因参议院拒绝特别权力辞职；参议院表决记录与财政方案未逐条核对。',
    ['junFrJune'], ['blum']),
  recordJun('chautemps-pm', 22, '政治', '卡米耶·肖当出任法国总理', '法国 · 巴黎',
    '布鲁姆辞职后，卡米耶·肖当接任总理并组建新政府。',
    '6月22日，卡米耶·肖当接替布鲁姆出任法国总理，第三次领导政府。新政府继续由人民阵线各党组成，但面临财政危机、西班牙内战与劳工冲突等压力。\n\n肖当就任是人民阵线内部权力交接，不等于政策方向完全改变；其政府后来在1938年3月辞职。具体内阁组成、财政政策与议会支持须据法国议会档案。本条只记就任。',
    'junFrChautemps',
    '肖当条目与1937年6月事件汇编记6月22日就任总理；内阁名单与政策文件未逐条核对。',
    ['junFrJune'], []),
]

// ===== 7 月（原 franceJuly1937.ts） =====
// July 1937 in France: a Paris hotel and café strike and the Spanish pavilion
// at the Paris exposition, where Picasso's Guernica went on display.
const franceJulySources = {
  julFrJuly: { name: 'Wikipedia · July 1937', url: 'https://en.wikipedia.org/wiki/July_1937' },
  julFrGuernica: { name: 'Wikipedia · Guernica (Picasso)', url: 'https://en.wikipedia.org/wiki/Guernica_(Picasso)' },
}

type SourceIdJul = keyof typeof franceJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdJul, evidenceNote: string,
  references: SourceIdJul[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `jul37-fr-${id}`, year: 1937, month: 7, country: 'france', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceJulyEvents: HistoryEvent[] = [
  recordJul('paris-hotel-strike', 9, '经济', '巴黎旅馆与咖啡馆工人罢工要求五天工作制', '法国 · 巴黎',
    '巴黎旅馆与咖啡馆工人罢工，要求实行五天工作制。',
    '7月9日，巴黎旅馆与咖啡馆工人开始罢工，要求实行五天工作制。罢工发生在人民阵线政府执政、1936年马提尼翁协议后劳工运动高涨的背景下。\n\n罢工是服务业劳工争取工时与待遇的行动，不等于五天工作制当天已经全面实施；具体行业、参与人数与谈判结果须据工会与政府档案。本条只记罢工开始。',
    'julFrJuly',
    '1937年7月事件汇编记7月9日巴黎旅馆与咖啡馆工人罢工、要求五天工作制；参与人数与结束日期未逐条核对。',
    ['julFrJuly'], ['blum']),
  recordJul('spanish-pavilion', 12, '文化', '巴黎世博会西班牙馆开幕，《格尔尼卡》展出', '法国 · 巴黎',
    '西班牙共和国馆在巴黎世博会上开幕，毕加索的《格尔尼卡》悬挂在入口大厅。',
    '7月12日，巴黎国际艺术与技术博览会的西班牙共和国馆开幕，毕加索的大型壁画《格尔尼卡》悬挂在入口大厅。作品以4月26日德军轰炸格尔尼卡为题材，用立体主义手法表现平民的苦难。\n\n《格尔尼卡》展出是艺术与政治结合的标志性事件，不等于西班牙内战的国际干预当天改变；作品后来在世界各地巡展，成为反战象征。具体展陈、观众反应与作品尺寸须据展览档案；本条只记开幕与展出。',
    'julFrGuernica',
    '《格尔尼卡》条目与1937年7月事件汇编记7月12日西班牙馆开幕、画作悬挂入口大厅；展览档案与观众记录未逐条核对。',
    ['julFrJuly'], []),
]

// ===== 8 月（原 franceAugust1937.ts） =====
// August 1937 in France: a memorial to the Meuse-Argonne, a protest over the
// Shanghai bombing, and the death of composer Albert Roussel.
const franceAugustSources = {
  augFrAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
}

type SourceIdAug = keyof typeof franceAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdAug, evidenceNote: string,
  references: SourceIdAug[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `aug37-fr-${id}`, year: 1937, month: 8, country: 'france', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceAugustEvents: HistoryEvent[] = [
  recordAug('meuse-argonne-memorial', 1, '社会', '默兹-阿戈讷美军纪念碑落成', '法国 · 蒙福孔',
    '纪念第一次世界大战默兹-阿戈讷战役的美军纪念碑在法国落成。',
    '8月1日，默兹-阿戈讷美军纪念碑在法国蒙福孔落成。纪念碑纪念1918年默兹-阿戈讷攻势中阵亡的美国士兵，是美法战时同盟记忆的一部分。\n\n纪念碑落成是战争纪念与美法关系事件，不等于当时欧洲局势已经缓和；具体设计、出席者与纪念活动须据纪念碑档案。本条只记落成。',
    'augFrAugust',
    '1937年8月事件汇编记8月1日默兹-阿戈讷美军纪念碑落成；仪式与设计档案未逐条核对。',
    ['augFrAugust'], []),
  recordAug('protest-shanghai-bombing', 16, '外交', '法国就上海租界遭轰炸向中国提出抗议', '中国 · 上海',
    '法国政府就上海法租界与国际公共租界遭空袭、千余人死亡向中国政府提出抗议。',
    '8月16日，法国就上海法租界与国际公共租界遭空袭、千余人死亡向中国政府提出抗议。此前中国空军攻击日本军舰时，炸弹误落租界平民区，造成大量外侨与华人伤亡。\n\n抗议是领事保护与外交交涉，不等于法国改变对中日战争的中立立场；事件也反映淞沪会战中平民与租界的危险处境。具体伤亡、责任与赔偿须据法国领事档案；本条只记抗议。',
    'augFrAugust',
    '1937年8月事件汇编记8月16日法国就上海租界空袭伤亡向中国提出抗议；伤亡数字与领事档案未逐条核对。',
    ['augFrAugust'], []),
  recordAug('roussel-death', 23, '文化', '作曲家阿尔贝·鲁塞尔去世', '法国 · 鲁瓦扬',
    '法国作曲家阿尔贝·鲁塞尔去世，享年68岁。',
    '8月23日，法国作曲家阿尔贝·鲁塞尔去世，享年68岁。他是20世纪初法国重要作曲家，作品包括交响曲、室内乐与歌剧《帕德玛瓦蒂》，风格兼有印象主义与古典形式。\n\n鲁塞尔的去世是法国音乐史节点，不等于其作品当天停止演出；葬礼、作品评价与音乐教育贡献须据音乐史资料。本条只记去世。',
    'augFrAugust',
    '鲁塞尔条目与1937年8月事件汇编记8月23日去世、享年68岁；病史与葬礼记录未逐条核对。',
    ['augFrAugust'], []),
]

// ===== 9 月（原 franceSeptember1937.ts） =====
// September 1937 in France: the death of Pierre de Coubertin and the Nyon
// agreement on Mediterranean patrols.
const franceSeptemberSources = {
  sepFrSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
}

type SourceIdSep = keyof typeof franceSeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdSep, evidenceNote: string,
  references: SourceIdSep[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `sep37-fr-${id}`, year: 1937, month: 9, country: 'france', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceSeptemberEvents: HistoryEvent[] = [
  recordSep('coubertin-death', 2, '文化', '顾拜旦去世', '瑞士 · 日内瓦',
    '现代奥林匹克运动创始人皮埃尔·德·顾拜旦去世，享年74岁。',
    '9月2日，现代奥林匹克运动创始人皮埃尔·德·顾拜旦在瑞士日内瓦去世，享年74岁。他主张以体育促进国际理解，1896年促成第一届现代奥运会在雅典举行，并设计了奥林匹克五环旗。\n\n顾拜旦的去世是体育史节点，不等于奥林匹克运动当天停止；其思想、争议与奥运会的后续发展须据奥林匹克档案。本条只记去世。',
    'sepFrSept',
    '顾拜旦条目与1937年9月事件汇编记9月2日去世、享年74岁；病史与葬礼记录未逐条核对。',
    ['sepFrSept'], []),
  recordSep('nyon-agreement', 14, '外交', '法国参与达成尼尔荣协议', '瑞士 · 尼尔荣',
    '法国与英国等国达成尼尔荣协议，建立地中海反潜艇巡逻机制。',
    '9月14日，法国与英国等国在瑞士尼尔荣达成协议，建立地中海巡逻区，授权巡逻舰艇对袭击商船的潜艇进行反击；法国与英国承担主要巡逻责任。协议针对西班牙内战期间“不明潜艇”袭击中立国商船的问题。\n\n协议是欧洲海军合作应对地中海危机的节点，不等于袭击当天停止或西班牙内战外溢结束。具体巡逻分区、舰艇与协议文本须据法国海军与外交部档案。本条只记协议达成。',
    'sepFrSept',
    '1937年9月事件汇编记9月14日尼尔荣协议；法国海军巡逻记录与协议文本未逐条核对。',
    ['sepFrSept'], ['blum']),
]

// ===== 10 月（原 franceOctober1937.ts） =====
// October 1937 in France: the Yugoslav pact, the death of Babar's creator,
// Reims Cathedral's reconsecration, and a French freighter sunk off Spain.
const franceOctoberSources = {
  octFrOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
}

type SourceIdOct = keyof typeof franceOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdOct, evidenceNote: string,
  references: SourceIdOct[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `oct37-fr-${id}`, year: 1937, month: 10, country: 'france', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceOctoberEvents: HistoryEvent[] = [
  recordOct('yugoslavia-pact', 12, '外交', '法国与南斯拉夫延长互助条约', '法国 · 巴黎 / 南斯拉夫 · 贝尔格莱德',
    '法国与南斯拉夫将1927年互助条约延长五年。',
    '10月12日，法国与南斯拉夫将1927年签订的互助条约延长五年。条约是法国在东欧集体安全体系的一部分，面对德国与意大利扩张的压力。\n\n延长条约是外交节点，不等于法国当天获得新的军事承诺或南斯拉夫得到实际援助；具体条款与后续执行须据两国外交档案。本条只记延长。',
    'octFrOct',
    '1937年10月事件汇编记10月12日法国与南斯拉夫延长互助条约五年；条约文本与谈判记录未逐条核对。',
    ['octFrOct'], ['blum']),
  recordOct('brunhoff-death', 16, '文化', '《大象巴巴》作者让·德·布伦霍夫去世', '法国 · 巴黎',
    '法国作家、插画家让·德·布伦霍夫去世，享年37岁。',
    '10月16日，法国作家、插画家让·德·布伦霍夫因肺结核去世，享年37岁。他创作了著名儿童图画书《大象巴巴》（Babar the Elephant），以简洁线条与温暖叙事闻名。\n\n布伦霍夫的去世是儿童文学史节点，不等于“巴巴”系列当天停止出版；其子后来继续创作该系列。具体作品版本与版权须据出版档案。本条只记去世。',
    'octFrOct',
    '让·德·布伦霍夫条目与1937年10月事件汇编记10月16日去世、享年37岁；病史与出版记录未逐条核对。',
    ['octFrOct'], []),
  recordOct('reims-reconsecration', 18, '文化', '兰斯大教堂重新祝圣', '法国 · 兰斯',
    '在第一次世界大战中严重受损的兰斯大教堂重新祝圣。',
    '10月18日，法国兰斯大教堂在第一次世界大战中严重受损后重新祝圣。教堂在1914—1918年间遭炮击与火灾，战后经过长期修复；重新祝圣标志着修复的重要阶段。\n\n重新祝圣是文化遗产修复与法德战争记忆的节点，不等于教堂所有修复工程当天完成；具体修复范围、资金与后续工程须据建筑档案。本条只记祝圣。',
    'octFrOct',
    '1937年10月事件汇编记10月18日兰斯大教堂重新祝圣；修复档案与仪式记录未逐条核对。',
    ['octFrOct'], []),
  recordOct('oued-mellah-sunk', 24, '军事', '法国货轮“乌埃德·梅拉”号被炸沉', '地中海 · 巴塞罗那以东',
    '法国货轮“乌埃德·梅拉”号在巴塞罗那以东被不明国籍飞机炸沉。',
    '10月24日，法国货轮“乌埃德·梅拉”号在西班牙巴塞罗那以东海域被一架不明国籍飞机轰炸沉没。事件发生在西班牙内战外溢、地中海航运频繁遭袭的背景下。\n\n袭击方身份在资料中未明确，不能据此认定某一国蓄意攻击法国船只；具体调查与外交交涉须据法国海军与外交部档案。本条只记击沉。',
    'octFrOct',
    '1937年10月事件汇编记10月24日“乌埃德·梅拉”号在巴塞罗那以东被不明国籍飞机炸沉；袭击方与调查记录未逐条核对。',
    ['octFrOct'], []),
]

// ===== 11 月（原 franceNovember1937.ts） =====
// November 1937 in France: the Windsor trip cancellation and the closing of
// the Paris world's fair.
const franceNovemberSources = {
  novFrNov: { name: 'Wikipedia · November 1937', url: 'https://en.wikipedia.org/wiki/November_1937' },
  novFrExpo: { name: '国际展览局 · 1937年巴黎世界博览会', url: 'https://support.bie-paris.org/site/en/1937-paris' },
}

type SourceIdNov = keyof typeof franceNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdNov, evidenceNote: string,
  references: SourceIdNov[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `nov37-fr-${id}`, year: 1937, month: 11, country: 'france', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceNovemberEvents: HistoryEvent[] = [
  recordNov('windsor-cancels-us-trip', 5, '社会', '温莎公爵取消访美计划', '法国 / 美国',
    '温莎公爵在启程前一天取消访美计划，称外界对访问目的存在“严重误解”。',
    '11月5日，温莎公爵在计划启程前往美国的前一天取消访问。他通过英美新闻协会发表声明，称外界对访问目的存在“严重误解”；此行原计划与商人查尔斯·贝多一起进行。\n\n取消访问是温莎公爵退位后公共生活争议的一部分，不等于他当天离开法国或放弃所有公开活动；具体行程、赞助者与英国政府态度须据当时报道与档案。本条只记取消。',
    'novFrNov',
    '1937年11月事件汇编记11月5日温莎公爵取消访美、称存在“严重误解”；声明原文与行程记录未逐条核对。',
    ['novFrNov'], []),
  recordNov('paris-expo-closes', 25, '文化', '巴黎国际博览会闭幕', '法国 · 巴黎',
    '1937年巴黎国际艺术与技术博览会闭幕，展期近六个月。',
    '11月25日，1937年巴黎国际艺术与技术博览会闭幕。博览会于5月25日向公众开放，展期近六个月，德国与苏联展馆的对峙、西班牙馆的《格尔尼卡》等成为重要记忆。\n\n闭幕是文化与外交展示的节点，不等于法国经济或国际地位当天改善；参观人数、财政结果与展馆拆除须据博览会档案。本条只记闭幕。',
    'novFrExpo',
    '国际展览局资料记1937年巴黎博览会11月25日闭幕；参观人数与财政结果未逐条核对。',
    ['novFrNov'], ['blum']),
]

// ===== 12 月（原 franceDecember1937.ts） =====
// December 1937 in France: the Nobel Prize for Martin du Gard, the banning of
// the French Social Party, Ravel's death, and a one-day public strike.
const franceDecemberSources = {
  decFrDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
}

type SourceIdDec = keyof typeof franceDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, source: SourceIdDec, evidenceNote: string,
  references: SourceIdDec[] = [], actors: string[] = [],
): HistoryEvent {
  return {
    id: `dec37-fr-${id}`, year: 1937, month: 12, country: 'france', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['france', ...actors])], source, references, topicIds: [], evidenceNote,
  }
}

const franceDecemberEvents: HistoryEvent[] = [
  recordDec('martin-du-gard-nobel', 10, '文化', '罗杰·马丁·杜加尔获诺贝尔文学奖', '瑞典 · 斯德哥尔摩',
    '法国作家罗杰·马丁·杜加尔获得1937年诺贝尔文学奖。',
    '12月10日，法国作家罗杰·马丁·杜加尔获得1937年诺贝尔文学奖，代表作是长篇小说《蒂博一家》。他的作品以现实主义手法描写家庭、宗教与社会变迁。\n\n获奖是法国文学与国际声誉的节点，不等于作品当天被所有读者接受；颁奖词、作品评价与后续影响须据诺贝尔档案。本条只记获奖。',
    'decFrDec',
    '1937年诺贝尔奖资料与12月事件汇编记12月10日马丁·杜加尔获文学奖；颁奖词与作品评价未逐条核对。',
    ['decFrDec'], []),
  recordDec('french-social-party-ban', 22, '政治', '法国社会党被禁止', '法国 · 巴黎',
    '法国政府禁止法兰西社会党，领导人被法院判处罚款。',
    '12月22日，法国政府禁止法兰西社会党（Parti social français），领导人弗朗索瓦·德·拉罗克等被法院判处罚款，理由是该党实际上重建了已被解散的政治联盟。\n\n禁令是法国人民阵线时期对极右组织的打压，不等于极右运动当天消失；该党后来改组并继续活动。具体判决、组织规模与后续演变须据法国法院与警察档案。本条只记禁令。',
    'decFrDec',
    '1937年12月事件汇编记12月22日法兰西社会党被禁、领导人被判罚款；法院判决与组织档案未逐条核对。',
    ['decFrDec'], ['blum']),
  recordDec('ravel-death', 28, '文化', '作曲家拉威尔去世', '法国 · 巴黎',
    '法国作曲家莫里斯·拉威尔去世，享年62岁。',
    '12月28日，法国作曲家莫里斯·拉威尔在巴黎去世，享年62岁。他以《波莱罗》《达夫尼与克罗埃》《G大调钢琴协奏曲》等作品闻名，是20世纪初法国音乐的重要人物。\n\n拉威尔的去世是音乐史节点，不等于其作品当天停止演出；病史、葬礼与作品评价须据音乐史资料。本条只记去世。',
    'decFrDec',
    '拉威尔条目与1937年12月事件汇编记12月28日去世、享年62岁；病史与葬礼记录未逐条核对。',
    ['decFrDec'], []),
  recordDec('public-strike', 29, '经济', '法国十二万公职人员罢工', '法国 · 全国',
    '法国约12万名公职人员举行为期一天的罢工，随后达成和解。',
    '12月29日，法国约12万名公职人员举行总罢工，要求改善工资与工作条件。罢工持续一天后达成和解；此时人民阵线政府面临财政危机与劳工不满。\n\n罢工是法国劳工运动的节点，不等于公职人员诉求当天全部解决；具体工会、诉求与和解条款须据工会与政府档案。本条只记罢工与结束。',
    'decFrDec',
    '1937年12月事件汇编记12月29日约12万公职人员罢工、一天后和解；工会档案与和解条款未逐条核对。',
    ['decFrDec'], ['blum']),
]

// ===== 全面抗战主线内联条目（原 legacy1937.ts，1 条） =====
const legacyFr1937: HistoryEvent[] = [
  legacyEvent(1937, 'france', 6, '1937年6月22日', '布鲁姆政府辞职', '人民阵线政府面临政治与经济压力。', '法国人民阵线政府首脑莱昂·布鲁姆辞职。国内政治分歧与欧洲外交危机共同影响法国的战前政策。', '政治', [], 'iwm'),
]

export const frSources1937: Record<string, { name: string; url: string }> = {
  ...franceJanuarySources,
  ...janInlineFrSources,
  ...franceFebruarySources,
  ...franceMarchSources,
  ...franceAprilSources,
  ...franceMaySources,
  ...franceJuneSources,
  ...franceJulySources,
  ...franceAugustSources,
  ...franceSeptemberSources,
  ...franceOctoberSources,
  ...franceNovemberSources,
  ...franceDecemberSources,
}

export const frEvents1937: HistoryEvent[] = [
  ...franceJanuaryEvents,
  ...janInlineFrEvents,
  ...franceFebruaryEvents,
  ...franceMarchEvents,
  ...franceAprilEvents,
  ...franceMayEvents,
  ...franceJuneEvents,
  ...franceJulyEvents,
  ...franceAugustEvents,
  ...franceSeptemberEvents,
  ...franceOctoberEvents,
  ...franceNovemberEvents,
  ...franceDecemberEvents,
  ...legacyFr1937,
]
