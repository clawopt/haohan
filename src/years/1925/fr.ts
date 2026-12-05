import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1925, 'france')

export const frSources1925 = {
  frArtDeco: { name: '英文维基百科 · Exposition Internationale des Arts Décoratifs et Industriels Modernes', url: 'https://en.wikipedia.org/wiki/Exposition_Internationale_des_Arts_D%C3%A9coratifs_et_Industriels_Modernes' },
  frSyria: { name: '英文维基百科 · Great Syrian Revolt', url: 'https://en.wikipedia.org/wiki/Great_Syrian_Revolt' },
  frBriand: { name: '英文维基百科 · Aristide Briand', url: 'https://en.wikipedia.org/wiki/Aristide_Briand' },
  frLocarno: { name: '英文维基百科 · Locarno Treaties', url: 'https://en.wikipedia.org/wiki/Locarno_Treaties' },
}

export const frEvents1925: HistoryEvent[] = [
  record('art-decoratifs-exhibition-names-art-deco', 4, '文化', '巴黎装饰艺术博览会开幕，“装饰艺术风”得名', '战争的创伤被几何线条和摩登材料包装成一种全新的生活美学。',
    '4月28日至10月，国际现代装饰与工业艺术博览会在巴黎塞纳河两岸开幕，专设展馆展示家具、玻璃、首饰、时装和建筑设计，参展国多达20余个，苏联馆的构成主义和法国设计师的几何化装饰同台争艳。这种拒绝新艺术运动卷曲藤蔓、崇尚对称几何、金属光泽和异国情调的风格，后来因博览会名称被概括为“装饰艺术”（Art Deco），并在1920至1930年代风靡全球，从纽约克莱斯勒大厦到上海外滩的摩天楼都打上它的印记。博览会也是法国战后文化自信的展示：在财政疲软、法郎动荡的当口，巴黎仍以世界审美首都的姿态定义时代风格，大众消费时代的设计产业和品牌营销模式就此成型。',
    'frArtDeco', secondaryNote, { day: 28, location: '巴黎' }),
  record('great-syrian-revolt-against-mandate', 7, '军事', '叙利亚大起义爆发，法国托管统治遭遇全面反抗', '德鲁兹山区的枪声点燃了从大马士革到阿勒颇的反法烽火。',
    '7月，法国驻叙利亚托管当局逮捕德鲁兹派代表团、炮击苏韦达镇，引发德鲁兹部族武装起义，战火迅速蔓延到大马士革、霍姆斯和阿勒颇郊区，民族主义者、部落武装和部分贝都因人联合成立临时政府，要求结束法国托管、实现独立。法军以数万人兵力、空军轰炸和村庄焦土政策镇压，1926年大马士革老城在轰炸中大面积焚毁，起义到1927年才被基本平息，估计数千至上万人死亡。起义暴露了法国“文明托管”叙事的暴力本质，迫使巴黎在1928年允许制宪、1930年名义上建立叙利亚共和国但保留实权，叙利亚民族国家意识在反法战争中成型。同一时期摩洛哥里夫起义也在1925年升级，法国被迫与西班牙联合用兵，两大殖民战场严重消耗着第三共和国的财政和兵力。',
    'frSyria', monthOnlyNote, { location: '叙利亚 · 苏韦达 · 大马士革' }),
  record('briand-returns-to-power', 11, '政治', '白里安复出组阁，法国政坛进入和解派周期', '财政危机轮番击倒短命内阁，老外交官带着洛迦诺方案回来掌舵。',
    '1925年法国在法郎贬值、资本外逃和叙利亚、里夫两场殖民战争的夹击下，赫里欧左翼联盟内阁和潘勒韦内阁先后倒台，政府更迭频繁、财政改革屡遭议会阻挠。11月，老牌政治家[[briand|阿里斯蒂德·白里安]]再度出任总理并长期兼掌外长，虽其内阁同样短命，他本人却在此后数年牢牢掌握外交主导权。白里安把对德和解、集体安全和国际联盟作为政策核心，与施特雷泽曼形成稳定的协作关系，两人频繁会晤、互称“我的朋友”，被民族主义右翼讥讽为天真。他的复出标志着普恩加莱鲁尔强硬路线之后法国外交的根本转向，洛迦诺公约和白里安—凯洛格非战公约都是这一转向的产物，但国内的财政乱局仍要等到1926年普恩加莱复出组阁才暂时止血。',
    'frBriand', monthOnlyNote, { location: '巴黎', actors: ['briand'] }),
  record('locarno-treaties-french-security-compromise', 12, '外交', '白里安签署洛迦诺公约，对德和解制度化', '法国用集体保证替代单边强制，东欧盟友却感到被悄然抛弃。',
    '12月1日，[[briand|白里安]]代表法国签署洛迦诺公约，以英意共同保证德法、德比边界和莱茵兰非军事区的安排，替代此前法国对德国单边施压的强硬路线，并同意德国加入国联。对法国公众而言，公约把世仇德国锁进和平解决争端的条约网络、还有英国作保，似乎是比鲁尔占领更可靠的安全投资；但波兰和捷克斯洛伐克敏锐地发现，德国东部边界只得到软弱的仲裁安排、没有西方大国担保，法国的东欧同盟体系因此出现明显落差。白里安与施特雷泽曼、奥斯丁·张伯伦共获诺贝尔和平奖，“洛迦诺精神”带来欧洲和解的短暂蜜月，也埋下法国安全承诺东重西轻、东欧小国被绥靖的结构性隐患。',
    'frLocarno', secondaryNote, { day: 1, location: '洛迦诺 · 巴黎', actors: ['briand'] }),
]
