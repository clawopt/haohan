import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1923, 'russia')

export const ruSources1923 = {
  ruLenin: { name: '英文维基百科 · Lenin’s Testament', url: 'https://en.wikipedia.org/wiki/Lenin%27s_Testament' },
  ruCongress12: { name: '英文维基百科 · 12th Congress of the Russian Communist Party (Bolsheviks)', url: 'https://en.wikipedia.org/wiki/12th_Congress_of_the_Russian_Communist_Party_(Bolsheviks)' },
  ruCurzon: { name: '英文维基百科 · Curzon Ultimatum', url: 'https://en.wikipedia.org/wiki/Curzon_Ultimatum' },
  ruScissors: { name: '英文维基百科 · Scissors Crisis', url: 'https://en.wikipedia.org/wiki/Scissors_Crisis' },
}

export const ruEvents1923: HistoryEvent[] = [
  record('lenin-testament-and-final-stroke', 3, '政治', '列宁第三次中风退出政务，《遗嘱》警告斯大林', '病榻口授的政治遗嘱成为党内接班之争的定时炸弹。',
    '1922年底至1923年初，[[lenin|列宁]]在病中口授《给代表大会的信》（即列宁遗嘱），批评[[stalin|斯大林]]大权独揽、建议把他从总书记职位上调开，同时对托洛茨基、季诺维也夫等人各有品评；3月9日列宁第三次中风，丧失说话和行动能力，从此彻底退出政治生活。遗嘱在党内高层小范围传阅，斯大林联合季诺维也夫、加米涅夫暂时压住公开诉求，得以保住总书记职位。领袖失语与接班悬置同时发生，布尔什维克党内的集体领导传统开始让位于机关权力，苏联政治的走向在病榻旁被悄悄改写。',
    'ruLenin', secondaryNote, { day: 9, location: '莫斯科 · 高尔基村', actors: ['lenin', 'stalin'] }),
  record('twelfth-party-congress-without-lenin', 4, '政治', '俄共十二大召开，首次没有列宁出席', '三驾马车借大会机器压制托洛茨基，总书记的人事网络成形。',
    '4月17日至25日，俄共（布）第十二次代表大会在莫斯科召开，这是十月革命后第一次没有[[lenin|列宁]]出席的党代会。[[stalin|斯大林]]、季诺维也夫、加米涅夫组成的“三驾马车”控制议程，集中抨击托洛茨基的经济主张和“军人习气”，托洛茨基在会上陷入孤立；大会还决定把各民族共和国的人事和监察权进一步收归中央。斯大林借总书记职权在各地党委和中央机关安插亲信，组织力量的天平从此不可逆地倾斜，党内争论仍在名义上保留，但权力运作的规则已被机关体系重新定义。',
    'ruCongress12', secondaryNote, { day: 17, location: '莫斯科', actors: ['stalin', 'lenin'] }),
  record('curzon-ultimatum-diplomatic-crisis', 5, '外交', '英国发出“寇松最后通牒”，苏俄遭遇外交危机', '大英帝国以战争威胁逼苏俄在波斯、印度宣传问题上让步。',
    '5月8日，英国外交大臣寇松向苏俄政府发出措辞强硬的照会，史称“寇松最后通牒”，指责苏俄在波斯、阿富汗和印度进行反英革命宣传、拖欠债务并虐待英国渔民，要求撤回相关外交人员、停止宣传并在十天内答复，否则废除英苏贸易协定。苏联国内掀起“面对最后通牒”的群众动员，外交人民委员部则采取既克制又分阶段谈判的策略，最终释放被扣英国渔船、作出部分让步，危机在6月和平化解。这是新经济政策时期苏俄与西方最严重的一次对抗，也印证了[[joffe|越飞]]等外交官“以喘息换生存”的务实路线。',
    'ruCurzon', secondaryNote, { day: 8, location: '莫斯科 · 伦敦' }),
  record('scissors-crisis-nep-tensions', 10, '经济', '“剪刀差”危机爆发，NEP工农联盟承压', '工业品贵、农产品贱，农民以拒售粮食投了市场一票。',
    '1923年秋苏联出现尖锐的工农业产品价格“剪刀差”：工业消费品价格因国营工业效率低下和流通环节臃肿而居高不下，农产品价格却因丰收和收购渠道不畅持续下跌，到10月两者比价差距达到顶点，农民出售粮食换不起工业品，纷纷缩减出售、囤积待价，国营商店的工业品大量积压、工厂资金链紧张。党和政府被迫采取降低工业品出厂价、整顿信贷和合作社、提高粮食收购价等措施，危机到1924年初逐步缓解。剪刀差暴露了新经济政策下小农经济与国营工业的结构性矛盾，此后成为斯大林派推行集体化和“剪刀差贡赋”理论的重要由头。',
    'ruScissors', monthOnlyNote, { location: '莫斯科 · 苏联全境' }),
]
