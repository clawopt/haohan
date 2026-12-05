import type { Category, HistoryEvent, CountryId } from '../../data'
import { legacyEvent } from '../legacy'

// 1937 年日本：1—12 月逐月记录按国家合并；各月 record 闭包与事件 id（jan37/feb37… 前缀及 legacy 规则）逐字保留。
// ===== 1 月内联条目（原 january1937.ts japan 块，共 20 条） =====
const janInlineJpSources = {
  jan1937Timeline: { name: '昭和12年（1937年）日本年表', url: 'https://kagebome.com/showa12/' },
  janCotton: { name: 'R Discovery · 日美棉业协定（1937年1月22日）', url: 'https://discovery.researcher.life/article/american-japanese-cotton-goods-agreement/b5029a60119833e38f83f4b540860e35' },
  janEmden: { name: '《Manawatu Times》1937年1月2日 · 埃姆登号远东巡航', url: 'https://paperspast.natlib.govt.nz/newspapers/MT19370102.2.16.7' },
  janFrus1937: { name: '美国国务院 ·《美国对外关系文件》1937年远东卷', url: 'https://history.state.gov/historicaldocuments/frus1937v03/ch1subch1' },
  janHirotaSpeech: { name: '国立公文书馆 · 广田首相议会演说（12-1-21）施政方针', url: 'https://www.digital.archives.go.jp/item/1427248' },
  janJacar: { name: '日本亚洲历史资料中心 · 昭和12年1月政治年表', url: 'https://jacar.go.jp/english/exhibition/glossary_en/tochikiko-henten/table/history.html' },
  janJacarNewspaper: { name: '日本亚洲历史资料中心 ·《新世界朝日新闻》1937年1月21日', url: 'https://www.jacar.archives.go.jp/das/meta/J21022159600' },
  janJapan: { name: '日本国立国会图书馆 · 宇垣组阁失败（含1月29日手稿）', url: 'https://www.ndl.go.jp/modern/e/cha4/description08.html' },
  janManchukuoTime: { name: '国立天文台 ·《理科年表》日本の標準時', url: 'https://official.rikanenpyo.jp/posts/6495' },
  janManchuriaPlan: { name: '中国历史研究院 · 日本“以战养战”与满洲产业开发', url: 'http://hrczh.cass.cn/ywdt/zt/pplsxwzy/202502/t20250218_5846110.shtml' },
  janNagoyaLibrary: { name: '名古屋市图书馆 · 昭和12年金鯱鳞片盗难事件', url: 'https://www.library.city.nagoya.jp/oshirase/topics_tenji/entries/20170817_03.html' },
  janNavalTreaty: { name: '澳大利亚外交与贸易部 · 历史文件：海军条约的失效', url: 'https://www.dfat.gov.au/about-us/publications/historical-documents/Pages/volume-01/33-memorandum-prepared-by-delegation-to-imperial-conference-1' },
  janNdlChronology: { name: '日本国立国会图书馆 ·《史料にみる日本の近代》年表', url: 'https://www.ndl.go.jp/modern/utility/chronology.html' },
  janQuezon: { name: '《The Argus》1937年2月3日 · 奎松访问日本', url: 'https://trove.nla.gov.au/newspaper/article/249852129' },
  janShanghaiMemorial: { name: 'JACAR · 海军省《上海事变五周年纪念行事》1937年1月7日', url: 'https://www.jacar.archives.go.jp/das/meta/C05110594600' },
  janShochiku: { name: '松竹 · 作品数据库《秋怨》（1937年1月10日公映）', url: 'https://www.shochiku.co.jp/cinema/database/01909/' },
  janYamamoto: { name: '朝日电视台 · 三鹰市山本有三纪念馆（《路傍之石》连载）', url: 'https://www.tv-asahi.co.jp/t-site/backnumber/0132/' },
}

function recordJanInline(
  id: string, day: number | undefined, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], factions: string[], source: keyof typeof janInlineJpSources,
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
const janInlineJpEvents: HistoryEvent[] = [
  overseasJanInline('japan', recordJanInline('hirota-resigns', 23, '政治', '广田弘毅内阁集体辞职', '日本 · 东京',
    '政局转入寻找新首相的阶段，陆军在组阁中发挥阻断作用。',
    '日本国立国会图书馆的档案说明记载，23日广田弘毅内阁集体辞职。此前1月21日的“剖腹问答”使军部与政党的对立公开化；25日宇垣一成奉命组阁，但陆军拒绝推荐陆军大臣，使组阁遇到障碍。\n\n美国驻日大使格鲁当天向国务院发回电报，报告内阁辞职；据其电报，直接原因是陆军大臣拒绝与政党方面妥协。\n\n23日是辞职的提出日，不能与下一届内阁正式就任日混同。宇垣受命与放弃分别在25日、29日另列。',
    ['hirotakoki'], ['japan-army'], 'janJapan', {
      date: '1937年1月23日',
      references: ['janFrus1937'],
      evidenceNote: '国立国会图书馆与 JACAR 记内阁集体辞职；格鲁电报的要点据美国外交文件，本档案未逐字核对电报原件。',
    })),
  overseasJanInline('japan', recordJanInline('ugaki-commission', 25, '政治', '宇垣一成奉命组织新内阁', '日本 · 东京',
    '凌晨受命；陆军拒绝推荐大臣，组阁面临制度性障碍。',
    '日本国立国会图书馆说明，25日凌晨宇垣一成奉命组阁，陆军中以石原莞尔等为核心的力量反对其出任首相，军方决定不推荐新陆军大臣。\n\n由于现役军官担任军部大臣的制度，缺少陆军大臣使组阁无法完成。这里记录受命与障碍，不把尚未成立的“宇垣内阁”写成一个已经执政的政府。',
    ['ugakikazushige'], ['japan-army'], 'janJapan', { date: '1937年1月25日' })),
  overseasJanInline('japan', recordJanInline('ugaki-declines', 29, '政治', '宇垣一成上呈辞退组阁命令的手稿', '日本 · 东京',
    '未能取得陆军大臣人选，正式放弃组阁；说明受到审查限制。',
    '29日宇垣一成正式放弃组阁。国会图书馆保存其辞退组阁命令的手稿，并展示同日《报知新闻》号外。\n\n档案说明还记载，宇垣的助手向记者谈到其对陆军阻挠的批评，该报道被审查机关禁止刊出。日期直接来自有署日的手稿，不必用后来回忆推定。',
    ['ugakikazushige'], ['japan-army'], 'janJapan', {
      date: '1937年1月29日',
      actions: [aJanInline('ugakikazushige', '提交放弃组阁的文书，说明陆军拒荐大臣导致组阁失败。')],
      evidenceNote: '国立国会图书馆保存并展示1937年1月29日手稿（宇垣一成文书第150号）及同日号外。',
    })),
  overseasJanInline('japan', recordJanInline('japan-yamamoto-robou', 1, '文化', '山本有三《路傍之石》在《朝日新闻》开始连载', '日本 · 东京',
    '长篇小说从元旦开始连载，描写少年在贫困与教育制度中的成长。',
    '1937年1月1日，山本有三的长篇小说《路傍之石》开始在《朝日新闻》连载。作品以少年爱川吾一的成长经历为线索，描写贫困、学校教育与社会阶层；连载持续到同年，成为昭和初期读者广泛接触的文学作品。\n\n本条记录连载开始日，不把后来单行本出版、戏剧改编或电影化的日期混入。作品是文学创作，不是当天发生的社会事件。',
    [], ['asahi-shimbun'], 'janYamamoto', {
      date: '1937年1月1日',
      references: ['jan1937Timeline'],
      evidenceNote: '三鹰市山本有三纪念馆资料记《路傍之石》于1937年在《朝日新闻》连载；1月1日这一起始日见1937年日本年表。',
    })),
  overseasJanInline('japan', recordJanInline('japan-manchukuo-time', 1, '政治', '日本与满洲国统一标准时间', '日本、满洲国、关东州',
    '满洲国和关东州从1月1日起改用日本中央标准时，与日本本土一致。',
    '1937年1月1日，满洲国和关东州把标准时间从东经120度基准的+8时改为日本中央标准时+9时，与日本本土统一。此前满洲国使用自己的标准时，与日本相差一小时。\n\n统一时间便利铁路、通信、军事与行政协调，也象征日本把满洲纳入其帝国秩序。本条记录标准时变更的制度节点，不把它写成军事占领当天的行动。',
    [], [], 'janManchukuoTime', {
      date: '1937年1月1日',
      evidenceNote: '国立天文台《理科年表》记满洲国、关东州于1937年1月起使用日本中央标准时；具体法令文本未在本条展开。',
    })),
  overseasJanInline('japan', recordJanInline('japan-nagoya-kinshachi', 6, '社会', '名古屋城金鯱鳞片被盗一事被发现', '日本 · 名古屋 · 名古屋城',
    '天守阁金鯱的58枚金鳞被发现剥落，犯人在1月下旬被捕。',
    '1937年1月，名古屋城天守阁上的金鯱（一对金色鲸形装饰）遭到盗窃。名古屋市图书馆的资料记事件发生在1月4日；另一些年表记1月6日发现58枚鳞片被盗，犯人在1月27日前后被捕。\n\n盗窃发生在天守阁维修脚手架搭建期间，犯人夜间攀爬屋顶剥取金鳞。本条保留盗窃、发现与逮捕的日期差异，不把它们写成同一天；金鯱后来在1945年名古屋空袭中与天守一同烧失，现存金鯱为1959年复原。',
    [], [], 'janNagoyaLibrary', {
      date: '1937年1月6日（发现日；一说4日或7日）', precision: 'disputed',
      references: ['jan1937Timeline'],
      evidenceNote: '名古屋市图书馆资料记盗窃发生在1月4日；1937年日本年表记1月6日发现、1月27日逮捕；另有地方史文章记7日发现。本条以“发现日”为主，并保留差异。',
    })),
  overseasJanInline('japan', recordJanInline('japan-import-license', 8, '经济', '大藏省公布进口许可制', '日本 · 东京',
    '进口商品需经许可，贸易与外汇管理进一步收紧。',
    '1937年1月8日，日本大藏省公布实施进口许可制。进口商品需经主管部门许可，政府借此控制外汇支出、限制非必需进口，并把资源导向军事与重工业相关物资。\n\n这是日本在准战时经济体制下加强贸易统制的一步，不意味着当天所有进口立即停止；具体商品的许可范围与实施细节另见相关省令。',
    [], ['japan-finance'], 'janJacar', {
      date: '1937年1月8日',
      actions: [aJanInline('japan-finance', '公布进口许可制，将进口纳入许可管理。')],
      evidenceNote: 'JACAR 年表“1937年01月”栏记大藏省于1月8日公布实施进口许可制。',
    })),
  overseasJanInline('japan', recordJanInline('japan-us-cotton', 22, '经济', '日美棉业协定签署，限制日本棉布对美出口', '美国（日美棉业代表）',
    '1937年日本棉布对美出口以1.55亿平方码为基础配额，协定为期两年。',
    '1937年1月22日，日美两国棉纺织业代表签署协定，限制日本棉布对美出口。1937年的基础配额为1.55亿平方码，协定为期两年。\n\n这是行业间的出口限制安排，不是两国政府间的正式条约；日本年表有的把签署日记为1月24日，可能混淆了签字、公布或生效日期。本条采用同时期《科学》杂志的1月22日记载，并保留差异。',
    [], [], 'janCotton', {
      date: '1937年1月22日（一说24日）', precision: 'disputed',
      references: ['jan1937Timeline'],
      evidenceNote: '《科学》杂志1937年报道记1月22日签字；1937年日本年表记1月24日，差异未进一步核定。',
    })),
  overseasJanInline('japan', recordJanInline('japan-manchuria-plan', 25, '经济', '关东军确定《满洲产业开发五年计划纲要》', '中国东北 · 关东军',
    '计划以煤、钢铁、汽车、飞机等重工业为重点，伪满洲国随后在春季开始执行。',
    '1937年1月25日，关东军确定《满洲产业开发五年计划纲要》的最后方案，计划大规模开发中国东北的煤、钢铁、汽车、飞机等重工业，并把资源开发与军事需求结合。伪满洲国在同年3月或4月开始执行，1938年又因全面侵华战争扩大而修订。\n\n本条记录计划纲要的确定日，不把1月1日写成计划开始实施日；实施时间在春季，具体执行进度另见满洲国经济档案。',
    [], ['kwantung-army'], 'janManchuriaPlan', {
      date: '1937年1月25日',
      references: ['janJacar'],
      actions: [aJanInline('kwantung-army', '确定满洲产业开发五年计划纲要。')],
      evidenceNote: '中国历史研究院文章记1937年1月关东军制订纲要；相关研究记最后方案于1月25日确定、伪满洲国3月开始执行；JACAR 另记1937年4月实施第一次产业开发五年计划。实施月份有3月、4月两说，本条不强行统一。',
    })),
  overseasJanInline('japan', recordJanInline('japan-army-chiefs', 26, '军事', '陆军三长官会议决定拒绝为宇垣内阁提供陆军大臣', '日本 · 东京 · 陆军省',
    '陆军以不推荐陆军大臣的方式阻止宇垣组阁。',
    '1月26日，日本陆军三长官会议决定拒绝为宇垣一成内阁推荐陆军大臣。由于军部大臣现役武官制，缺少陆军大臣使组阁无法完成。\n\n宇垣在1月25日受命组阁，试图通过天皇授权绕过陆军，但陆军态度强硬。宇垣最终在1月29日放弃组阁。本条记录陆军三长官会议的决定，不把会议出席者的每句话写成已核实的逐字记录。',
    [], ['japan-army'], 'janJapan', {
      date: '1937年1月26日',
      references: ['jan1937Timeline'],
      actions: [aJanInline('japan-army', '在陆军三长官会议上决定拒绝推荐陆军大臣。')],
      evidenceNote: '国立国会图书馆说明陆军拒绝推荐陆军大臣、宇垣组阁失败；1月26日三长官会议这一具体日期见1937年日本年表，会议记录未在本条逐字引用。',
    })),
  overseasJanInline('japan', recordJanInline('japan-nagoya-arrest', 27, '社会', '名古屋城金鯱盗窃案嫌疑人被捕', '日本 · 名古屋',
    '警方逮捕涉嫌盗窃金鯱鳞片的嫌疑人，案件进入审讯阶段。',
    '1月27日，警方逮捕了涉嫌盗窃名古屋城金鯱鳞片的嫌疑人。此前的1月6日，天守阁金鯱的58枚金鳞被发现缺失；盗窃发生在维修脚手架搭建期间。\n\n逮捕日期在不同资料中有1月27日、28日两种说法，本条采用1月27日并保留差异。犯人姓名与审讯细节未在本档案中展开。',
    [], [], 'jan1937Timeline', {
      date: '1937年1月27日',
      references: ['janNagoyaLibrary'],
      evidenceNote: '1937年日本年表记1月27日逮捕；另有地方史文章记1月28日逮捕。',
    })),
  overseasJanInline('japan', recordJanInline('japan-shanghai-memorial', 28, '军事', '日本海军安排上海事变五周年纪念活动', '日本 · 东京（靖国神社等）',
    '海军省通知各所属长官，于1月28日举行上海事变五周年纪念；东京方面包括参拜靖国神社。',
    '1937年1月7日，日本海军省官房发出通知，要求各所属长官于1月28日举行上海事变五周年纪念活动。东京方面的活动包括上午参拜靖国神社等；上海的海军陆战队也举行相关纪念。\n\n1月28日是1932年一·二八事变（上海事变）五周年。本条记录纪念活动的安排与实施日，不把纪念活动写成新的军事冲突；具体参加人数与仪式细节未在本档案中展开。',
    [], ['japanese-navy'], 'janShanghaiMemorial', {
      date: '1937年1月28日',
      evidenceNote: 'JACAR 所收海军省《官房第63号 12.1.7 上海事変5周年記念行事に関する件》记实施日为1月28日；具体仪式与参加人数未在本条展开。',
    })),
  overseasJanInline('japan', recordJanInline('japan-hayashi-commission', 29, '政治', '林铣十郎奉命组织新内阁', '日本 · 东京',
    '宇垣放弃组阁后，天皇命令林铣十郎组阁。',
    '1月29日，宇垣一成放弃组阁；同日，林铣十郎接受组阁命令。林内阁在2月2日正式成立，随后在3月31日解散众议院、4月举行大选。\n\n本条记录1月29日的组阁命令，不把2月2日内阁成立或4月大选的结果提前到当天。',
    [], [], 'janNdlChronology', {
      date: '1937年1月29日',
      evidenceNote: '国立国会图书馆年表记1月29日宇垣辞退组阁、林铣十郎受命组阁。',
    })),
  overseasJanInline('japan', recordJanInline('japan-quezon-visit', 31, '外交', '菲律宾总统奎松访问日本', '日本 · 东京',
    '奎松从1月31日起访问日本三天，与日本官员会谈。',
    '1937年1月31日，菲律宾自治邦总统曼努埃尔·奎松抵达日本访问，行程持续到2月2日。他与日本政府官员会谈，讨论日菲关系与地区局势；日本方面把他视为第一位访问日本的菲律宾总统。\n\n奎松在访日期间强调菲律宾对美国的忠诚，同时试图缓和日本对菲律宾的压力。本条记录访问的开始日与外交背景，不把会谈中的每项承诺写成已经落实的协议。',
    [], [], 'janQuezon', {
      date: '1937年1月31日',
      references: ['jan1937Timeline'],
      evidenceNote: '1937年2月3日澳大利亚报纸报道奎松访日与日本外相有田的评论；1月31日至2月2日的行程见1937年日本年表及奎松传记资料。',
    })),
  overseasJanInline('japan', recordJanInline('japan-naval-treaty', 1, '军事', '华盛顿、伦敦海军条约失效，日本进入“无条约时代”', '日本 · 东京',
    '日本1934年通告废除华盛顿条约，限制海军军备的条约体系在1936年底结束。',
    '日本在1934年12月29日通告废除《华盛顿海军条约》，条约在1936年12月31日失效；1930年《伦敦海军条约》也于同日到期，1936年新签的《伦敦海军条约》没有日本参加。从1937年1月起，主要海军国家进入没有条约限制的造舰竞争，日本称之为“无条约时代”。\n\n这并不意味着日本在1月1日当天开始造舰，而是限制体系的终止。日本随后继续扩大海军预算，并在1937年走上全面侵华战争。本条记录条约失效的制度节点，不把它写成某艘军舰当天下水。',
    [], ['japanese-navy'], 'janNavalTreaty', {
      date: '1937年1月1日',
      evidenceNote: '澳大利亚外交与贸易部历史文件记日本1934年12月29日通告废除华盛顿条约，条约于1936年底失效；中文研究亦记1937年1月起进入无条约时代。',
    })),
  overseasJanInline('japan', recordJanInline('japan-film-shuen', 10, '文化', '松竹影片《秋怨》公映', '日本 · 东京等地',
    '深田修造执导、野田高梧编剧的有声片由松竹发行，1月10日公映。',
    '松竹电影数据库记载，深田修造执导、野田高梧编剧的《秋怨》于1937年1月10日公映。影片为十卷有声片，由松竹大船摄影所制作，原作是片冈铁兵，主演包括三宅邦子、坪内美子、德大寺伸、矶野秋雄。\n\n本条记录公映日期与制作信息，不根据片名或梗概推断影片的社会反响。当时的日本电影处在有声化与制片厂体系扩张的阶段，《秋怨》是这一产业环境中的一部作品。',
    [], ['shochiku'], 'janShochiku', {
      date: '1937年1月10日',
      actions: [],
      evidenceNote: '松竹官方作品数据库记“公开日：1937年1月10日”，并记十卷、全发声、导演与编剧。',
    })),
  overseasJanInline('japan', recordJanInline('japan-emden-yokohama', 18, '外交', '德国训练巡洋舰“埃姆登”号驶入横滨港', '日本 · 横滨港',
    '德国海军训练舰访问日本，舰长随后拜访日本海军大臣。',
    '1937年1月18日，德国海军训练巡洋舰“埃姆登”号驶入横滨港。该舰当时正在远东海域执行训练巡航；1月20日，舰长拜访日本海军大臣，进行礼节性会谈。\n\n这次访问发生在德国与日本关系逐步接近的背景下，但不是正式同盟谈判。本条记录军舰到港与礼节拜访，不把访问写成双方已经达成军事协议。',
    [], [], 'janEmden', {
      date: '1937年1月18日',
      references: ['jan1937Timeline'],
      evidenceNote: '1937年1月2日澳大利亚报纸预告“埃姆登”号将赴远东巡航；1月18日抵横滨、1月20日舰长拜访海军大臣见1937年日本年表。具体会谈内容未载。',
    })),
  overseasJanInline('japan', recordJanInline('japan-diet-reopens', 21, '政治', '第七十帝国议会复会，预算与军部问题成焦点', '日本 · 东京 · 帝国议会',
    '议会复会即面对预算、军部干预政治与政党对立等难题。',
    '1937年1月21日，第七十帝国议会复会。报纸预告本届议会一开幕就将面对预算、军部与政党关系等“前所未闻的重要问题”，朝野冲突一触即发。当天众议院发生滨田国松与寺内寿一的“剖腹问答”。\n\n本条记录议会复会这一制度性节点，不把随后内阁辞职的结果提前到当天；具体议事日程与表决结果须另查议事记录。',
    [], ['japanese-diet'], 'janJacarNewspaper', {
      date: '1937年1月21日',
      evidenceNote: 'JACAR 所收《新世界朝日新闻》1937年1月21日头版记“第七十帝国议会今日复会”；具体议程与表决结果未在本条展开。',
    })),
  overseasJanInline('japan', recordJanInline('japan-hirota-speech', 21, '政治', '广田弘毅在第七十帝国议会发表施政方针演说', '日本 · 东京 · 帝国议会',
    '首相在议会复会时发表施政方针，军部与政党的矛盾随后公开化。',
    '1937年1月21日，广田弘毅在第七十帝国议会发表施政方针演说。国立公文书馆保存的演说资料标注日期为“12-1-21”，即昭和12年1月21日。\n\n同日，众议院发生滨田国松与寺内寿一的“剖腹问答”，政党与军部的对立公开化。本条记录演说日期与制度场合，不把次日或此后的内阁辞职写成同一天；演说全文与议会问答须另查议事记录。',
    ['hirotakoki'], ['japanese-diet'], 'janHirotaSpeech', {
      date: '1937年1月21日',
      evidenceNote: '国立公文书馆《广田首相议会演说（12-1-21）施政方针》条目记1月21日；部分年表把施政方针演说记在1月22日，本条以档案署日为准。',
    })),
  overseasJanInline('japan', recordJanInline('japan-harakiri', 21, '政治', '滨田国松与寺内寿一的“剖腹问答”激化政党与军部对立', '日本 · 东京 · 帝国议会',
    '政友会议员滨田国松在众议院质询陆军大臣寺内寿一，追问军部对议会政治的态度。',
    '1月21日，立宪政友会议员滨田国松在众议院质询陆军大臣寺内寿一。双方的交锋被称为“剖腹问答”（腹切り問答）：滨田以切腹作比喻，要求寺内以政治责任担保发言的诚意，并批评军部干涉议会政治；寺内则要求滨田收回言论。\n\n这场质询使政党与军部的对立公开化，广田弘毅内阁在两天后集体辞职。本条记录质询本身与政治后果的起点，不把寺内的所有发言或内阁辞职写成同一天。',
    [], ['japan-army', 'japanese-diet'], 'janJacar', {
      date: '1937年1月21日',
      actions: [aJanInline('japan-army', '陆军大臣寺内寿一在议会与滨田国松交锋，要求收回质询。')],
      evidenceNote: 'JACAR 年表记1937年1月21日“腹切り問答”；具体问答措辞与议事记录未在本条逐字引用。',
    })),
]
// ===== 2 月（原 japanFebruary1937.ts） =====
// February 1937 in Japan: the Hayashi cabinet takes office, the Bank of Japan
// changes leadership, and the Kwantung Army and the government push new
// policies toward North China and Manchuria.
const japanFebruarySources = {
  febJpHayashi: { name: '日本国立国会图书馆 · 近代日本档案：宇垣内阁流产与林铣十郎组阁', url: 'https://www.ndl.go.jp/modern/e/cha4/description08.html' },
  febJpJacar: { name: 'JACAR · 日本战时与战后时期年表：1937年2月', url: 'https://www.jacar.go.jp/english/exhibition/glossary_en/tochikiko-henten/table/history.html' },
  febJpBoj: { name: '日本银行 · 第十四代总裁池田成彬', url: 'https://www.boj.or.jp/about/outline/history/pre_gov/sousai14.htm' },
  febJpChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  febJpPujie: { name: 'Wikipedia · Pujie（溥杰）', url: 'https://en.wikipedia.org/wiki/Pujie' },
}

type SourceIdFeb = keyof typeof japanFebruarySources
function recordFeb(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdFeb,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `feb37-jp-${id}`, year: 1937, month: 2, country: 'japan', day,
    date: `1937年2月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记任命、声明或会面的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanFebruaryEvents: HistoryEvent[] = [
  recordFeb('hayashi-cabinet', 2, '政治', '林铣十郎内阁成立', '日本 · 东京',
    '在陆军支持下，林铣十郎接替广田弘毅组阁。',
    '2月2日，林铣十郎在陆军支持下成立内阁，接替1月底辞职的广田弘毅内阁。此前宇垣一成奉命组阁，因陆军拒绝推荐陆军大臣而失败；林铣十郎随后受命组阁。\n\n林内阁试图建立超党派色彩的内阁，要求阁员脱离政党，但政党与军部之间的矛盾并未消失。内阁在数月后解散众议院并举行大选，随后于6月辞职。',
    ['hirohito'], 'febJpHayashi', {
      topicIds: ['japanese-cabinets'],
      references: ['febJpJacar'],
      evidenceNote: '国立国会图书馆与JACAR年表均记2月2日林内阁成立；组阁过程与宇垣失败见1月条目。内阁后来的解散与辞职不写入本条日期。',
    }),
  recordFeb('pujie-engagement', 2, '社会', '溥杰与嵯峨浩在东京举行订婚仪式', '日本 · 东京 · 伪满洲国“大使馆”',
    '伪满洲国皇弟溥杰与日本贵族嵯峨浩订婚，婚礼预定4月举行。',
    '2月2日，伪满洲国皇帝溥仪的弟弟溥杰与日本侯爵嵯峨实胜之女嵯峨浩，在东京的伪满洲国“大使馆”举行订婚仪式。婚礼预定于4月3日举行。\n\n这桩婚姻发生在日本扶植伪满洲国、强化所谓“日满一体”的背景下，具有政治象征意义。本条只记订婚仪式，不把预定婚礼写成2月已经完成。',
    [], 'febJpPujie', {
      evidenceNote: '日期、地点与预定婚期见溥杰条目及所引Lebra研究；日文原始报纸与订婚仪式记录未逐条核对。',
    }),
  recordFeb('kwantung-plan', 7, '军事', '关东军制定1937年度治安肃正计划纲要', '中国东北',
    '关东军制定年度“治安肃正”计划，加紧对东北抗日武装的讨伐。',
    '2月7日，日本关东军司令部制定《1937年度关东军治安肃正计划纲要》，加紧对东北抗日武装的“讨伐”。\n\n“治安肃正”是日本在伪满洲国统治下对抗日力量进行军事镇压与地方控制的计划。人民网大事记只记计划制定，未列具体作战部署与实施结果，本条不补写后来各次“讨伐”的战况。',
    ['kwantung-army'], 'febJpChronology', {
      references: ['febJpJacar'],
      evidenceNote: '单一大事记条目给出2月7日与计划名称；计划全文与关东军实施记录未逐条核对。',
    }),
  recordFeb('boj-governor', 9, '经济', '池田成彬就任日本银行总裁', '日本 · 东京',
    '池田成彬接任日本银行总裁，进入昭和十二年的金融管理阶段。',
    '2月9日，池田成彬就任日本银行第十四代总裁。日本银行官方履历记其在任时间为1937年2月至7月。\n\n池田就任时，日本正面对军费扩张、外汇管理与金融梗塞的压力。总裁更替是人事节点，不能据此推断当天已经改变货币政策。',
    [], 'febJpBoj', {
      references: ['febJpJacar'],
      evidenceNote: '日本银行官方总裁履历支持任期起点与人物；JACAR年表记2月9日就任。具体任命仪式与同日金融决策未展开。',
    }),
  recordFeb('boj-statement', 10, '经济', '日本银行声明将在金融梗塞时进行买入操作', '日本 · 东京',
    '日本银行就金融梗塞时的市场操作作出公开声明。',
    '2月10日，日本银行发表声明，表示在出现金融梗塞时将进行买入操作（买操作）。JACAR年表把这项声明记在池田成彬就任总裁之后。\n\n声明属于金融管理工具的表态，不等于当天已经向市场实际投放资金；具体操作规模、对象与实施时间未由所引年表说明。',
    [], 'febJpJacar', {
      evidenceNote: 'JACAR年表仅记“金融梗塞时进行买操作”的声明；未读日本银行原公告，因此不写操作金额与具体票据种类。',
    }),
  recordFeb('north-china-policy', 20, '外交', '日本政府发出《第三次处理华北纲要》', '日本 · 东京',
    '日本政府提出新的华北政策纲要，继续推进对华北的侵略与渗透。',
    '2月20日，日本政府发出《第三次处理华北纲要》。这是日本在侵占中国东北后，针对华北局势制定的又一份政策文件。\n\n人民网大事记只记纲要的发出日期与名称，未列条款内容。纲要延续了日本对华北的特殊化要求，但具体条款与执行情况须另据日本外交文书核对；本条不据后来的战争进程补写纲要细节。',
    [], 'febJpChronology', {
      evidenceNote: '单一大事记条目给出2月20日与文件名；纲要原文未逐条校读，正文只作方向性表述。',
    }),
]

// ===== 3 月（原 japanMarch1937.ts） =====
// March 1937 in Japan: the Hayashi cabinet dissolves the House of
// Representatives, the army pushes a five-year industrial plan, and the
// Manchurian succession and consumer businesses make news.
const japanMarchSources = {
  marJpMarch: { name: 'Wikipedia · March 1937', url: 'https://en.wikipedia.org/wiki/March_1937' },
  marJpYear: { name: 'Wikipedia · 1937 in Japan', url: 'https://en.wikipedia.org/wiki/1937_in_Japan' },
  marJpDisc: { name: '国立公文书馆 · 众议院解散诏书（昭和12年3月31日）', url: 'https://www.digital.archives.go.jp/file/145185' },
  marJpJacar: { name: 'JACAR · 日本战时与战后时期年表：1937年3月', url: 'https://www.jacar.go.jp/exhibition/glossary/tochikiko-henten/table/history.html' },
  marJpExpo: { name: 'Wikipedia · Nagoya Pan-Pacific Peace Exposition', url: 'https://en.wikipedia.org/wiki/Nagoya_Pan-Pacific_Peace_Exposition' },
  marJpMarui: { name: 'Wikipedia · Marui', url: 'https://en.wikipedia.org/wiki/Marui' },
  marJpPujie: { name: 'Wikipedia · Pujie', url: 'https://en.wikipedia.org/wiki/Pujie' },
}

type SourceIdMar = keyof typeof japanMarchSources
function recordMar(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdMar,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `mar37-jp-${id}`, year: 1937, month: 3, country: 'japan', day,
    date: `1937年3月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记法令、会议或活动的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanMarchEvents: HistoryEvent[] = [
  recordMar('manchukuo-succession', 1, '政治', '伪满洲国公布帝位继承法', '伪满洲国 · 新京',
    '伪满洲国公布帝位继承法，溥杰被列为皇位第一顺位继承人。',
    '3月1日，伪满洲国公布帝位继承法，规定皇帝溥仪无子时由弟弟溥杰继承皇位。溥仪结婚十四年没有子女，这项法律把溥杰确定为第一顺位继承人。\n\n伪满洲国是日本在东北扶植的傀儡政权，帝位继承法的制定与日本控制“满洲”的政治安排相关。本条只记法律公布与继承顺序，不把伪满洲国写成得到中国承认的独立国家。',
    [], 'marJpMarch', {
      references: ['marJpPujie'],
      evidenceNote: '1937年3月事件汇编记3月1日伪满洲国公布帝位继承法、溥杰为第一顺位；溥杰条目用于核对人物关系，法律原文未逐条校读。',
    }),
  recordMar('nagoya-expo', 15, '文化', '名古屋泛太平洋和平博览会开幕', '日本 · 名古屋',
    '名古屋举办泛太平洋和平博览会，展期持续到5月31日。',
    '3月15日，名古屋泛太平洋和平博览会在日本名古屋开幕，展期持续至5月31日。博览会以“和平”与泛太平洋交流为名，展示工业、交通、殖民地和城市发展等内容。\n\n博览会发生在日本扩大对华侵略、加强对外宣传的时期。“和平”是主办方的名称与口号，不等于当时日本对外政策转向和平；展品的宣传性质与参观人数须另据博览会资料。',
    [], 'marJpExpo', {
      references: ['marJpYear'],
      evidenceNote: '1937年日本条目记3月15日至5月31日名古屋泛太平洋和平博览会；展品目录与参观统计未逐项核对。',
    }),
  recordMar('industry-plan', 29, '经济', '陆军省制定《重要产业五年计划要纲》', '日本 · 东京',
    '陆军省整备局制定重要产业五年计划，推动军需生产扩充。',
    '3月29日，日本陆军省整备局制定《重要产业五年计划要纲》，提出扩充重要产业与生产能力，以适应军备扩张和长期战争准备的需要。JACAR年表把“产业五年计划、生产力扩充计划”列为1937年3月的主要事项。\n\n该计划是陆军推动国家总动员与经济统制的一环，具体产业目标、预算与实施进度须据计划全文和后续阁议文件。本条记录计划制定，不把计划目标写成当年已经完成的产量。',
    [], 'marJpJacar', {
      evidenceNote: 'JACAR年表记1937年3月产业五年计划与生产力扩充计划制定；计划要纲的29日日期见同一机构年表条目，全文与实施记录未逐条核对。',
    }),
  recordMar('marui-founded', 30, '经济', '丸井在东京中野创业', '日本 · 东京 · 中野',
    '丸井以分期付款信用商店的形式在中野开业。',
    '3月30日，丸井（Marui）在东京中野以分期付款信用商店的形式创业。丸井后来发展为日本知名的零售集团，以车站附近店面和信用卡、分期付款业务著称。\n\n本条记录创业日期与业态，不把后来的连锁规模、销售额或品牌形象提前到1937年。创业时的资本、店面与经营方式须据企业史资料。',
    [], 'marJpMarui', {
      references: ['marJpYear'],
      evidenceNote: '1937年日本条目与丸井企业条目均记3月30日中野创业；创业时的资本与经营细节未逐项核对。',
    }),
  recordMar('diet-dissolved', 31, '政治', '林铣十郎内阁解散众议院', '日本 · 东京',
    '林铣十郎内阁在预算与政党对立中解散众议院，随后举行大选。',
    '3月31日，林铣十郎内阁依据《帝国宪法》第七条发布诏书，解散众议院。此前林内阁试图建立超党派内阁，要求阁员脱离政党，预算审议与政党关系持续紧张。解散后日本于4月30日举行大选，执政阵营失利，林内阁于5月31日辞职。\n\n解散众议院是林内阁与政党矛盾激化的结果，不等于内阁当天已经倒台。诏书只是解散令，选举结果与内阁辞职在此后发生；本条只记解散这一宪法程序。',
    ['hirohito'], 'marJpDisc', {
      references: ['marJpYear'], topicIds: ['japanese-cabinets'],
      evidenceNote: '国立公文书馆藏3月31日众议院解散诏书明确日期与署名；大选与内阁辞职日期见1937年日本条目，不写入本条日期。',
    }),
  recordMar('boj-law', 31, '经济', '日本银行条例改正公布', '日本 · 东京',
    '日本公布改正后的日本银行条例，扩大日本银行的工业金融职能。',
    '3月31日，日本公布改正后的《日本银行条例》，并定于7月1日施行。改正条例为日本银行进入工业金融开辟道路，废止参与会，新设参与理事制度。\n\n这次条例改正是日本金融统制与军需产业融资体系调整的一部分。公布与施行日期不同，具体融资对象、额度和实施效果须据日本银行与政府文件；本条只记公布与制度变化。',
    [], 'marJpJacar', {
      evidenceNote: 'JACAR年表记日本银行条例改正于3月31日公布、7月1日施行，并说明参与会废止与参与理事新设；条例原文未逐条校读。',
    }),
]

// ===== 4 月（原 japanApril1937.ts） =====
// April 1937 in Japan: the Manchurian succession marriage, a long-distance
// flight to Europe, the four-ministers' China policy, and the general election.
const japanAprilSources = {
  aprJpMarch: { name: 'Wikipedia · April 1937', url: 'https://en.wikipedia.org/wiki/April_1937' },
  aprJpElection: { name: '选举情报局 · 第20回众议院议员总选举（1937年4月30日）', url: 'https://senkyoinfo.jp/national/shugiin/20' },
  aprJpChronology: { name: '人民网 · 抗战大事记·1937年', url: 'http://dangshi.people.com.cn/n/2015/0429/c85037-26926310.html' },
  aprJpPujie: { name: 'Wikipedia · Pujie', url: 'https://en.wikipedia.org/wiki/Pujie' },
  aprJpKamikaze: { name: 'Wikipedia · Kamikaze (aircraft)', url: 'https://en.wikipedia.org/wiki/Kamikaze_(aircraft)' },
}

type SourceIdApr = keyof typeof japanAprilSources
function recordApr(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdApr,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `apr37-jp-${id}`, year: 1937, month: 4, country: 'japan', day,
    date: `1937年4月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记仪式、飞行或会议的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanAprilEvents: HistoryEvent[] = [
  recordApr('pujie-wedding', 3, '社会', '溥杰与嵯峨浩在东京举行婚礼', '日本 · 东京',
    '伪满洲国皇弟溥杰与日本贵族嵯峨浩结婚，强化“日满一体”的政治象征。',
    '4月3日，伪满洲国皇帝溥仪的弟弟溥杰与日本侯爵嵯峨实胜之女嵯峨浩在东京举行婚礼，仪式采用神道形式。两人于2月2日订婚，婚礼按预定日期举行。\n\n这桩婚姻发生在日本扶植伪满洲国、推动“日满一体”的背景下，具有政治象征意义。婚礼是仪式节点，不等于两人的家庭生活或伪满洲国政治地位当天发生变化；相关评价须与日本殖民政策分开理解。',
    ['hirohito'], 'aprJpPujie', {
      references: ['aprJpMarch'],
      evidenceNote: '1937年4月事件汇编与溥杰条目均记4月3日婚礼；神道仪式细节见所引同期报道，婚礼全文记录未逐条核对。',
    }),
  recordApr('kamikaze-europe', 9, '文化', '“神风”号成为首架飞抵欧洲的日本飞机', '日本 → 英国 · 克罗伊登',
    '日本“神风”号飞机完成从日本到欧洲的飞行，抵达伦敦克罗伊登机场。',
    '4月9日，日本“神风”号飞机抵达英国伦敦克罗伊登机场，成为第一架从日本飞抵欧洲的日本制造飞机。这次飞行是战前日本航空技术与远程飞行宣传的重要事件，飞行路线与经停地点跨越亚洲和欧洲多国。\n\n远程飞行成功是航空与宣传节点，不等于日本民航或军事航空已经具备同样的常态运输能力。机组、飞行时长与经停记录须据航空史资料；本条只记抵达欧洲这一结果。',
    [], 'aprJpKamikaze', {
      references: ['aprJpMarch'],
      evidenceNote: '1937年4月事件汇编记4月9日“神风”号抵达克罗伊登、为首架飞抵欧洲的日本飞机；机组与航线细节未逐项核对。',
    }),
  recordApr('four-ministers', 16, '外交', '日本四相会议决定对华策略', '日本 · 东京',
    '外、陆、海、藏四相会议决定《对中国实施的策略》和《指导华北方针》。',
    '4月16日，日本外务、陆军、海军、大藏四相会议决定《对中国实施的策略》和《指导华北方针》。这两份文件把日本在华北的特殊化要求、经济开发与政治控制进一步系统化，是七七事变前日本对华政策的重要节点。\n\n四相会议的决定是日本政府内部的政策文件，不等于中国方面已经接受或国际社会已经承认。文件条款与执行情况须据日本外交文书；本条只记会议与文件名称，不据后来的战争进程补写细节。',
    [], 'aprJpChronology', {
      evidenceNote: '人民网抗战大事记记4月16日四相会议决定两份文件；日本外交文书与外务省会议记录未逐条核对。',
    }),
  recordApr('general-election', 30, '政治', '第20回众议院议员总选举举行', '日本 · 全国',
    '林铣十郎内阁解散众议院后举行大选，执政阵营失利。',
    '4月30日，日本举行第20回众议院议员总选举。此前林铣十郎内阁于3月31日解散众议院；选举中执政阵营未能取得优势，立宪民政党等政党获得较多席位。林内阁在选举后于5月31日辞职，近卫文麿随后组阁。\n\n选举结果是对林内阁超党派路线的否定，不等于日本政党政治已经稳定；军部对政府的压力仍在加强。具体议席、投票率与各党得票须据选举记录。',
    ['hirohito'], 'aprJpElection', {
      references: ['aprJpMarch'], topicIds: ['japanese-cabinets'],
      evidenceNote: '选举情报局与1937年日本条目记4月30日第20回总选举；议席与得票数据见选举记录，内阁辞职日期另见相关条目。',
    }),
]

// ===== 5 月（原 japanMay1937.ts） =====
// May 1937 in Japan: the Hayashi cabinet resigns and the Nagoya exposition
// closes, clearing the way for the Konoe cabinet.
const japanMaySources = {
  mayJpResign: { name: '日本首相官邸 · 第33代林铣十郎内阁', url: 'https://www.kantei.go.jp/jp/rekidainaikaku/033.html' },
  mayJpYear: { name: 'Wikipedia · 1937 in Japan', url: 'https://en.wikipedia.org/wiki/1937_in_Japan' },
  mayJpExpo: { name: 'Wikipedia · Nagoya Pan-Pacific Peace Exposition', url: 'https://en.wikipedia.org/wiki/Nagoya_Pan-Pacific_Peace_Exposition' },
}

type SourceIdMay = keyof typeof japanMaySources
function recordMay(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdMay,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `may37-jp-${id}`, year: 1937, month: 5, country: 'japan', day,
    date: `1937年5月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记内阁辞职或活动闭幕的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanMayEvents: HistoryEvent[] = [
  recordMay('hayashi-resigns', 31, '政治', '林铣十郎内阁总辞职', '日本 · 东京',
    '在选举失利与政党、军部矛盾中，林铣十郎内阁总辞职。',
    '5月31日，林铣十郎内阁总辞职。林内阁于2月成立，3月31日解散众议院，4月30日大选后执政阵营失利，政党与军部矛盾加剧。内阁辞职后，近卫文麿于6月1日奉命组阁，6月4日正式成立近卫内阁。\n\n林内阁辞职是日本政党政治与军部压力交织的结果，不等于日本对华政策当天发生根本转向。近卫内阁成立后的政策走向须另据其施政方针与后续事件；本条只记辞职。',
    ['hirohito'], 'mayJpResign', {
      references: ['mayJpYear'], topicIds: ['japanese-cabinets'],
      evidenceNote: '首相官邸历任内阁页记林内阁任期结束；1937年日本条目记5月31日辞职、6月1日近卫奉命组阁。具体辞职声明与阁议记录未逐条核对。',
    }),
  recordMay('nagoya-expo-closes', 31, '文化', '名古屋泛太平洋和平博览会闭幕', '日本 · 名古屋',
    '持续两个多月的名古屋泛太平洋和平博览会闭幕。',
    '5月31日，名古屋泛太平洋和平博览会在开幕两个多月后闭幕。博览会于3月15日开幕，以“和平”与泛太平洋交流为名，展示工业、交通、殖民地和城市发展等内容。\n\n博览会闭幕是展期结束，不等于日本对外政策转向和平；其展品、参观人数与宣传效果须据博览会资料。本条只记闭幕日期。',
    [], 'mayJpExpo', {
      references: ['mayJpYear'],
      evidenceNote: '名古屋博览会条目与1937年日本条目记展期3月15日至5月31日；闭幕后展品处置与参观统计未逐项核对。',
    }),
]

// ===== 6 月（原 japanJune1937.ts） =====
// June 1937 in Japan: the first Konoe cabinet takes office.
const japanJuneSources = {
  junJpKonoe: { name: '日本首相官邸 · 第34代近卫文麿内阁', url: 'https://www.kantei.go.jp/jp/rekidainaikaku/034.html' },
  junJpJacar: { name: 'JACAR · 近卫文麿', url: 'https://www.jacar.archives.go.jp/das/term/00000384' },
}

type SourceIdJun = keyof typeof japanJuneSources
function recordJun(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdJun,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jun37-jp-${id}`, year: 1937, month: 6, country: 'japan', day,
    date: `1937年6月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记组阁或内阁成立的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanJuneEvents: HistoryEvent[] = [
  recordJun('konoe-cabinet', 4, '政治', '第一次近卫内阁成立', '日本 · 东京',
    '近卫文麿接替林铣十郎组阁，成立第一次近卫内阁。',
    '6月4日，近卫文麿接替5月31日辞职的林铣十郎，成立第一次近卫内阁，时年46岁。广田弘毅任外相。近卫在组阁时提出“平衡物资供求、平衡国际收支和发展生产力”的财政经济原则，但在军部压力与政党政治之间处境困难。\n\n近卫内阁成立一个月后，卢沟桥事变爆发，日本进入全面侵华战争。近卫本人后来发表“不以国民政府为对手”的声明；本条只记6月4日组阁，不把后来的战争决策提前到当天。',
    ['hirohito'], 'junJpKonoe', {
      references: ['junJpJacar'], topicIds: ['japanese-cabinets'],
      evidenceNote: '首相官邸历任内阁页与JACAR记6月4日第一次近卫内阁成立、广田弘毅任外相；内阁施政方针与后续战争决策未逐条核对。',
    }),
]

// ===== 7 月（原 japanJuly1937.ts） =====
// July 1937 in Japan: the cabinet decides to send troops to North China and
// the Tungchow mutiny exposes tensions in the Japanese puppet regime.
const japanJulySources = {
  julJpMarco: { name: 'Wikipedia · Marco Polo Bridge Incident', url: 'https://en.wikipedia.org/wiki/Marco_Polo_Bridge_Incident' },
  julJpTungchow: { name: 'Wikipedia · Tungchow mutiny', url: 'https://en.wikipedia.org/wiki/Tungchow_mutiny' },
}

type SourceIdJul = keyof typeof japanJulySources
function recordJul(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdJul,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `jul37-jp-${id}`, year: 1937, month: 7, country: 'japan', day,
    date: `1937年7月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记内阁决定或事件的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanJulyEvents: HistoryEvent[] = [
  recordJul('troop-decision', 11, '政治', '日本内阁决定向华北增兵', '日本 · 东京',
    '日本内阁会议决定向华北派遣军队，并发表关于派兵的政府声明。',
    '7月11日，日本内阁会议决定向华北派遣军队，并发表关于向华北派兵的政府声明。卢沟桥事变后，日本政府内部围绕“不扩大”与“增兵”展开争论，最终选择增兵，把局部冲突扩大为对华北的军事进攻。\n\n内阁决定是日本战争升级的关键节点，不等于当天已经完成大规模动员；具体派兵规模、部队番号与后续作战须据日本陆军与内阁档案。本条只记内阁决定。',
    [], 'julJpMarco', {
      topicIds: ['full-resistance'],
      evidenceNote: 'Marco Polo Bridge Incident条目记7月11日内阁决定派兵与政府声明；日本内阁会议记录与陆军动员文件未逐条核对。',
    }),
  recordJul('tungchow-mutiny', 29, '军事', '通州事件', '中国 · 河北 · 通州',
    '伪冀东防共自治政府保安队反正，袭击通州日军与日本侨民。',
    '7月29日，伪冀东防共自治政府所属保安队在通州反正，袭击通州的日本守军、特务机关与日本侨民，造成包括平民在内的大量死亡。事件发生在日军进攻北平、平津局势崩溃之际。\n\n通州事件是日本扶植的伪政权内部矛盾与华北抗战交织的结果。日本方面后来把事件作为宣传材料，强调侨民受害；中方与研究者则关注保安队反正的抗日性质。具体伤亡与责任须据中日双方档案，本条不采用单方宣传结论。',
    [], 'julJpTungchow', {
      topicIds: ['full-resistance'],
      evidenceNote: 'Tungchow mutiny条目记7月29日保安队反正与袭击；中日双方档案与伤亡统计存在差异，未取单一数字。',
    }),
]

// ===== 8 月（原 japanAugust1937.ts） =====
// August 1937 in Japan: mobilization for the Shanghai campaign, the Shanghai
// Expeditionary Army, and the founding of Canon.
const japanAugustSources = {
  augJpAugust: { name: 'Wikipedia · August 1937', url: 'https://en.wikipedia.org/wiki/August_1937' },
  augJpCanon: { name: 'Wikipedia · Canon Inc.', url: 'https://en.wikipedia.org/wiki/Canon_Inc.' },
  augJpShanghaiArmy: { name: 'Wikipedia · Shanghai Expeditionary Army', url: 'https://en.wikipedia.org/wiki/Shanghai_Expeditionary_Army' },
}

type SourceIdAug = keyof typeof japanAugustSources
function recordAug(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdAug,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `aug37-jp-${id}`, year: 1937, month: 8, country: 'japan', day,
    date: `1937年8月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记动员、编成或创业的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanAugustEvents: HistoryEvent[] = [
  recordAug('canon-founded', 10, '经济', '精机光学研究所成立，为佳能前身', '日本 · 东京',
    '精机光学研究所成立，后来发展为佳能公司。',
    '8月10日，精机光学研究所在东京成立，是佳能公司的前身。该机构最初从事相机研究与制造，后来以“Canon”品牌生产相机与办公设备，成为日本精密光学工业的代表企业之一。\n\n创业是日本工业史节点，不等于佳能品牌当天已经确立或产品已经上市；公司名称、产品与股权变化须据企业史。本条只记研究所成立。',
    [], 'augJpCanon', {
      references: ['augJpAugust'],
      evidenceNote: '佳能企业条目与1937年8月事件汇编记8月10日精机光学研究所成立；创业资金与早期产品未逐条核对。',
    }),
  recordAug('shanghai-expeditionary-army', 15, '军事', '日本编成上海派遣军', '日本 · 东京',
    '日本组建上海派遣军，准备投入上海作战。',
    '8月15日，日本组建上海派遣军，由松井石根任司令官，准备投入上海作战。此前日军已在上海与中国军队交战，上海派遣军的编成使日本把上海方向的冲突升级为大规模战役。\n\n上海派遣军编成是淞沪会战扩大的关键节点，不等于当天已完成登陆或作战部署；部队编成、登陆时间与作战经过须据日本陆军档案。本条只记编成。',
    [], 'augJpShanghaiArmy', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '上海派遣军条目与1937年8月事件汇编记8月15日编成、松井石根任司令官；编成命令与登陆记录未逐条核对。',
    }),
  recordAug('general-mobilization', 16, '军事', '日本下令总动员', '日本 · 东京',
    '日本下令军事总动员，扩大对华战争动员范围。',
    '8月16日，日本下令军事总动员，扩大对华战争的动员范围。此前日本已向华北增兵并编成上海派遣军，总动员令使日本进入更大规模的战时体制。\n\n总动员是日本战争升级的节点，不等于所有动员措施当天完成；具体动员范围、兵力与军工生产须据日本陆军与内阁档案。本条只记命令。',
    ['hirohito'], 'augJpAugust', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年8月事件汇编记8月16日日本下令军事总动员；动员令原文与实施记录未逐条核对。',
    }),
]

// ===== 9 月（原 japanSeptember1937.ts） =====
// September 1937 in Japan: the naval blockade of China and the capture of
// Datong.
const japanSeptemberSources = {
  sepJpSept: { name: 'Wikipedia · September 1937', url: 'https://en.wikipedia.org/wiki/September_1937' },
}

type SourceIdSep = keyof typeof japanSeptemberSources
function recordSep(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdSep,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `sep37-jp-${id}`, year: 1937, month: 9, country: 'japan', day,
    date: `1937年9月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记封锁或占领的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanSeptemberEvents: HistoryEvent[] = [
  recordSep('china-coast-blockade', 5, '军事', '日本宣布封锁中国海岸', '中国沿海',
    '日本宣布封锁中国海岸，仅保留外国享有条约权利的港口。',
    '9月5日，日本宣布封锁中国海岸，范围覆盖除外国享有条约权利的港口之外的整个中国海岸线。封锁旨在切断中国的海上补给与对外贸易，配合日军在华北、上海的进攻。\n\n封锁是日本对华战争升级的节点，不等于中国海上运输当天完全停止；外国租界港口与走私渠道仍在运作。具体封锁范围、执行舰艇与效果须据日本海军档案。本条只记宣布封锁。',
    [], 'sepJpSept', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年9月事件汇编记9月5日日本宣布封锁中国海岸、条约港口除外；日本海军封锁令与执行记录未逐条核对。',
    }),
  recordSep('datong-falls', 13, '军事', '日军占领大同', '山西 · 大同',
    '日军占领山西大同，晋北防线被突破。',
    '9月13日，日军占领山西大同。此前日军沿平绥铁路推进，占领天镇、广灵等地，中国守军后退；大同失守使晋北防线被突破，日军得以继续南下进攻太原。\n\n大同失守是太原会战前的重要节点，不等于山西全境当天沦陷；中国军队随后在平型关、忻口等地继续抵抗。具体战斗经过、守军番号与撤退路线须据战史档案。本条只记失守。',
    [], 'sepJpSept', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年9月事件汇编记9月13日日军占领大同；中国守军部署与战斗经过未逐条核对。',
    }),
]

// ===== 10 月（原 japanOctober1937.ts） =====
// October 1937 in Japan: a North Shanxi puppet government and the Tenth Army.
const japanOctoberSources = {
  octJpOct: { name: 'Wikipedia · October 1937', url: 'https://en.wikipedia.org/wiki/October_1937' },
}

type SourceIdOct = keyof typeof japanOctoberSources
function recordOct(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdOct,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `oct37-jp-${id}`, year: 1937, month: 10, country: 'japan', day,
    date: `1937年10月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记政权成立或部队编成的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanOctoberEvents: HistoryEvent[] = [
  recordOct('north-shanxi-government', 15, '政治', '伪晋北自治政府在大同成立', '山西 · 大同',
    '日本在大同扶植“晋北自治政府”，作为华北傀儡政权的一部分。',
    '10月15日，日本在大同扶植成立“晋北自治政府”，作为继伪冀东防共自治政府、伪察南自治政府之后的华北傀儡政权之一。政权名义上由当地人管理，实际受日本特务机关与驻军控制。\n\n伪政权成立是日本“分而治之”侵略政策的一部分，不等于当地中国军民停止抵抗；八路军与国民党军队继续在晋北作战。具体政权架构、官员与统治范围须据日本与华北档案。本条只记成立。',
    [], 'octJpOct', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年10月事件汇编记10月15日伪晋北自治政府在大同成立；政权档案与日本特务机关记录未逐条核对。',
    }),
  recordOct('tenth-army', 20, '军事', '日本编成第十军', '日本 · 东京',
    '日本组建第十军，准备投入上海方向的作战。',
    '10月20日，日本组建第十军，准备投入上海方向的作战。第十军后来在杭州湾登陆，与上海派遣军配合，迫使中国军队从淞沪战场撤退。\n\n第十军编成是淞沪会战后期日军扩大攻势的节点，不等于当天已完成登陆；具体编成、登陆时间与作战经过须据日本陆军档案。本条只记编成。',
    [], 'octJpOct', {
      topicIds: ['full-resistance', 'shanghai-war'],
      evidenceNote: '1937年10月事件汇编记10月20日日本第十军编成；编成命令与登陆记录未逐条核对。',
    }),
]

// ===== 11 月（原 japanNovember1937.ts） =====
// November 1937 in Japan: Italy joins the Anti-Comintern Pact.
const japanNovemberSources = {
  novJpNov: { name: 'Wikipedia · November 1937', url: 'https://en.wikipedia.org/wiki/November_1937' },
}

type SourceIdNov = keyof typeof japanNovemberSources
function recordNov(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdNov,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `nov37-jp-${id}`, year: 1937, month: 11, country: 'japan', day,
    date: `1937年11月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记条约签署或事件的发生日；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanNovemberEvents: HistoryEvent[] = [
  recordNov('anti-comintern-italy', 6, '外交', '意大利加入反共产国际协定', '意大利 · 罗马',
    '意大利加入德国与日本签订的反共产国际协定，三国轴心进一步形成。',
    '11月6日，意大利加入德国与日本于1936年签订的反共产国际协定。协定以反对共产国际为名，实际把德、意、日三国在反共与扩张政策上联系起来，形成“柏林—罗马—东京轴心”。\n\n意大利加入是三国轴心正式形成的节点，不等于三国当天签订全面军事同盟；具体协定文本、签字仪式与后续军事合作须据三国外交档案。本条只记加入。',
    [], 'novJpNov', {
      topicIds: ['full-resistance'],
      evidenceNote: '1937年11月事件汇编记11月6日意大利加入反共产国际协定；协定文本与三国交涉未逐条核对。',
    }),
]

// ===== 12 月（原 japanDecember1937.ts） =====
// December 1937 in Japan: recognition of Franco and a new commander for the
// Shanghai Expeditionary Army.
const japanDecemberSources = {
  decJpDec: { name: 'Wikipedia · December 1937', url: 'https://en.wikipedia.org/wiki/December_1937' },
}

type SourceIdDec = keyof typeof japanDecemberSources
function recordDec(
  id: string, day: number, category: Category, title: string, location: string,
  summary: string, detail: string, actors: string[], source: SourceIdDec,
  extra: Partial<HistoryEvent> = {},
): HistoryEvent {
  return {
    id: `dec37-jp-${id}`, year: 1937, month: 12, country: 'japan', day,
    date: `1937年12月${day}日`, precision: 'day', archive: true, category, title, location, summary, detail,
    entities: [...new Set(['japan', ...actors])], source, topicIds: [],
    evidenceNote: '日期指本条所记承认或任命的实际发生日期；未由资料支持的政策结果不作补写。',
    ...extra,
  }
}

const japanDecemberEvents: HistoryEvent[] = [
  recordDec('franco-recognition', 1, '外交', '日本承认佛朗哥政权', '日本 · 东京',
    '日本正式承认西班牙佛朗哥政权。',
    '12月1日，日本正式承认西班牙佛朗哥政权。此前德国、意大利已承认佛朗哥方面，日本此举与三国轴心及反共产国际立场一致。\n\n承认是外交姿态，不等于日本直接参加西班牙内战；具体承认文件与后续关系须据日本外务省档案。本条只记承认。',
    [], 'decJpDec', {
      evidenceNote: '1937年12月事件汇编记12月1日日本承认佛朗哥政权；承认文件与外交档案未逐条核对。',
    }),
  recordDec('asaka-command', 5, '军事', '朝香宫鸠彦王接任上海派遣军司令', '中国 · 上海',
    '昭和天皇的叔父朝香宫鸠彦王接任上海派遣军司令，指挥围攻南京的部队。',
    '12月5日，朝香宫鸠彦王接任日本上海派遣军司令，指挥围攻南京的部队。此前上海派遣军由松井石根指挥；朝香宫到任后，日军继续向南京推进。\n\n朝香宫的任命是南京作战指挥链的节点，不等于他当天作出所有作战决定；日军在南京的暴行与指挥责任须据战后审判与档案。本条只记任命。',
    ['hirohito'], 'decJpDec', {
      evidenceNote: '1937年12月事件汇编记12月5日朝香宫鸠彦王接任上海派遣军司令；任命文件与作战记录未逐条核对。',
    }),
]

// ===== 全面抗战主线内联条目（原 legacy1937.ts，2 条） =====
const legacyJp1937: HistoryEvent[] = [
  legacyEvent(1937, 'japan', 7, '1937年7月7日', '发动全面侵华战争', '卢沟桥的冲突扩展为全面战争。', '日本在卢沟桥制造事变，随后不断增兵，向华北、上海等地扩大侵略。[[china|中国]]的全面抗战由此开始。', '战役', ['china', 'hirohito'], 'china'),
  legacyEvent(1937, 'japan', 12, '1937年12月12日', '“帕奈号”事件', '日军击沉美国炮舰，引发外交危机。', '[[japan|日军]]飞机在长江击沉[[usa|美国]]炮舰“帕奈号”，造成伤亡。日本此后道歉并赔偿，该事件使美国公众更加关注日本在华侵略。', '外交', ['usa'], 'state'),
]

export const jpSources1937: Record<string, { name: string; url: string }> = {
  ...janInlineJpSources,
  ...japanFebruarySources,
  ...japanMarchSources,
  ...japanAprilSources,
  ...japanMaySources,
  ...japanJuneSources,
  ...japanJulySources,
  ...japanAugustSources,
  ...japanSeptemberSources,
  ...japanOctoberSources,
  ...japanNovemberSources,
  ...japanDecemberSources,
}

export const jpEvents1937: HistoryEvent[] = [
  ...janInlineJpEvents,
  ...japanFebruaryEvents,
  ...japanMarchEvents,
  ...japanAprilEvents,
  ...japanMayEvents,
  ...japanJuneEvents,
  ...japanJulyEvents,
  ...japanAugustEvents,
  ...japanSeptemberEvents,
  ...japanOctoberEvents,
  ...japanNovemberEvents,
  ...japanDecemberEvents,
  ...legacyJp1937,
]
