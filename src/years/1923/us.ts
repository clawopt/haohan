import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1923, 'usa')

export const usSources1923 = {
  usRosewood: { name: '英文维基百科 · Rosewood Massacre', url: 'https://en.wikipedia.org/wiki/Rosewood_massacre' },
  usTime: { name: '英文维基百科 · Time (magazine)', url: 'https://en.wikipedia.org/wiki/Time_(magazine)' },
  usHarding: { name: '英文维基百科 · Warren G. Harding', url: 'https://en.wikipedia.org/wiki/Warren_G._Harding' },
  usTeapot: { name: '英文维基百科 · Teapot Dome scandal', url: 'https://en.wikipedia.org/wiki/Teapot_Dome_scandal' },
  usHubble: { name: '英文维基百科 · Edwin Hubble', url: 'https://en.wikipedia.org/wiki/Edwin_Hubble' },
}

export const usEvents1923: HistoryEvent[] = [
  record('rosewood-massacre', 1, '社会', '佛罗里达罗斯伍德种族屠杀，黑人城镇被夷平', '一名白人妇女的谎言点燃了整整一周的白人私刑暴力。',
    '1月1日起，佛罗里达州小镇罗斯伍德因一名白人妇女声称遭黑人逃犯袭击的未经证实指控，被周边白人民团和三K党徒包围搜捕，1月4日至7日暴力升级：武装白人焚烧黑人教堂、学校和几乎全部房屋，随意枪击居民，黑人居民躲进沼泽才得以逃生，整个繁荣的黑人定居点被彻底摧毁，官方长期以“种族骚乱”淡化、死亡人数讳莫如深。事件直到1990年代经新闻调查和幸存者诉讼才重见天日，1997年州政府正式向幸存者后裔赔偿。罗斯伍德与同年塔尔萨骚乱的记忆一起，成为揭开吉姆·克劳时代种族清洗历史的关键证词。',
    'usRosewood', secondaryNote, { day: 1, location: '佛罗里达州 · 罗斯伍德' }),
  record('time-magazine-first-issue', 3, '文化', '《时代》周刊创刊，新闻周刊模式诞生', '耶鲁同窗创办的“忙人读物”重新定义了大众新闻消费。',
    '3月3日，亨利·卢斯与布里顿·哈登两个耶鲁同窗在纽约创办的《时代》周刊出版创刊号，封面人物是时任众议院议长坎农，每份售价15美分。面对日报信息庞杂、都市读者无暇细读的市场，《时代》把一周新闻改写为简洁、结构化并带鲜明立场的叙事，首创“新闻杂志”体例，随后推出的“年度风云人物”更成为全球性的媒体仪式。它的成功开启了卢斯的媒体帝国（后来的《财富》《生活》），也塑造了20世纪美国中产阶级理解世界的方式，新闻采编与观点包装的边界从此被永久改写。',
    'usTime', secondaryNote, { day: 3, location: '纽约' }),
  record('harding-death-coolidge-succession', 8, '政治', '哈定病逝，柯立芝深夜继任总统', '父亲在油灯下主持的宣誓，开启“柯立芝繁荣”时代。',
    '8月2日，正在西海岸巡回演说途中的总统[[harding|沃伦·哈定]]在旧金山皇宫饭店因心脏病突发去世，副总统[[coolidge|卡尔文·柯立芝]]在佛蒙特州普利茅斯峡口的家族农舍接到消息，8月3日凌晨由担任治安法官的父亲主持、在一盏油灯下宣誓就任第30任总统。哈定任内裙带用人和贪腐传闻缠身，其去世恰在茶壶顶丑闻全面曝光之前，客观上使共和党避开了更大的政治地震。沉默寡言、信奉小政府和低税收的柯立芝顺利接掌权力，并在1924年大选以压倒性优势连任，美国随即进入以汽车、电器和股市投机为标志的“柯立芝繁荣”。',
    'usHarding', secondaryNote, { day: 2, location: '旧金山 · 佛蒙特州普利茅斯峡口', actors: ['harding', 'coolidge'], featured: true }),
  record('teapot-dome-hearings', 10, '政治', '茶壶顶丑闻听证会曝光，哈定政府腐案发酵', '内政部长出租海军油储油田换取贿赂，华盛顿信用跌至谷底。',
    '10月，参议院公共土地委员会在参议员托马斯·沃尔什主持下就茶壶顶油田租约举行公开听证，揭开哈定政府最大腐败案：内政部长福尔把怀俄明州茶壶顶和加利福尼亚州两处海军战略石油储备地，秘密租给辛克莱和多赫尼的石油公司，换取数十万美元无息“借款”和牲畜礼品。福尔1929年成为美国历史上第一位入狱的内阁部长，海军部长等多名高官引咎辞职或出庭受审。听证经报纸连篇报道成为全国性媒介事件，虽重创共和党和政府威信，却因柯立芝本人廉洁自持而未蔓延到新政府，美国进步主义时代对大企业与政治联姻的警惕被再次唤醒。',
    'usTeapot', monthOnlyNote, { location: '华盛顿 · 怀俄明州' }),
  record('hubble-andromeda-variable-plate', 10, '科技', '哈勃拍下仙女座“量天尺”照片，宇宙尺度被改写', '一块写着“VAR！”的照相底片，把银河系从整个宇宙降格为孤岛。',
    '10月6日，威尔逊山天文台的天文学家爱德温·哈勃在仙女座大星云的照相底片上，辨认出一颗造父变星并兴奋地在底片上标注“VAR！”；这类恒星的光变周期与光度存在严格关系，可作为测量天体距离的“标准烛光”。随后的计算表明仙女座远在银河系之外数十万光年，根本不是银河系内的气体星云，而是与银河系平起平坐的独立星系。1925年论文正式发表后，“岛宇宙”假说获胜，人类认知中的宇宙从单一银河系骤然扩展为包含无数星系的广阔时空，现代观测宇宙学由此奠基，哈勃随即在1929年进一步发现星系红移与距离的关系。',
    'usHubble', secondaryNote, { day: 6, location: '加利福尼亚州 · 威尔逊山天文台' }),
]
