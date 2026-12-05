import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1917, 'france')

export const frSources1917 = {
  frNivelle: { name: '英文维基百科 · Nivelle offensive', url: 'https://en.wikipedia.org/wiki/Nivelle_offensive' },
  frMutiny: { name: '英文维基百科 · French Army mutinies', url: 'https://en.wikipedia.org/wiki/French_Army_mutinies' },
  frPetain: { name: '英文维基百科 · Philippe Pétain', url: 'https://en.wikipedia.org/wiki/Philippe_P%C3%A9tain' },
  frClemenceau: { name: '英文维基百科 · Georges Clemenceau', url: 'https://en.wikipedia.org/wiki/Georges_Clemenceau' },
}

export const frEvents1917: HistoryEvent[] = [
  record('nivelle-offensive-disaster', 4, '战役', '尼韦尔攻势惨败', '“四十八小时突破”的承诺变成十万人伤亡的屠场。',
    '4月16日，尼韦尔以“猛烈、暴力、迅速”的承诺在贵妇小径一线发动大规模攻势，宣称四十八小时内突破德军防线。但德军早已通过俘虏和空中侦察掌握计划，依托纵深阵地和机枪大量杀伤进攻法军，开战一周法军伤亡即逾十万、进展微乎其微。攻势的灾难性失败让尼韦尔被解职，前线士兵对高层指挥的信任彻底崩塌，厌战情绪在堑壕里迅速蔓延。',
    'frNivelle', secondaryNote, { day: 16, location: '法国 · 贵妇小径' }),
  record('army-mutinies', 5, '社会', '法军大规模兵变', '士兵拒绝送死，哗变席卷上百个团队。',
    '5月起，在尼韦尔攻势的创伤和“妇女日”反战宣传影响下，法军兵变从西线几个师迅速蔓延，先后波及上百个步兵团，士兵拒绝继续执行自杀式冲锋、要求休假和改善待遇，少数单位甚至出现士兵委员会。兵变没有投向德军，而是对无效指挥的消极抵抗，政府封锁消息、避免德军察觉，同时紧急换帅并以铁腕与怀柔两手处置，约五百人被判死刑、数十人实际处决。',
    'frMutiny', monthOnlyNote, { location: '法国西线各集团军驻地' }),
  record('petain-restores-morale', 5, '军事', '贝当接任总司令重振军心', '以防御、轮休和后勤重建部队信任。',
    '5月15日，[[petain|贝当]]接替尼韦尔出任法军总司令，他中止代价高昂的大规模进攻，提出“等待坦克和美军”的稳健方针，同时改善伙食、保障定期休假、整顿医疗和前线交通，并亲自走访近九十个师倾听士兵诉求。到秋天兵变基本平息，法军在10月凡尔登局部反攻中小胜、恢复了部分信心，贝当因此被视为把法国陆军从崩溃边缘拉回的人物。',
    'frPetain', secondaryNote, { day: 15, location: '法国 · 贡比涅总司令部', actors: ['petain'] }),
  record('clemenceau-cabinet', 11, '政治', '“老虎”克列孟梭组阁主战', '失败主义抬头之际，铁腕总理把战争坚持到底。',
    '11月16日，76岁的[[clemenceau|克列孟梭]]受命组阁，这位绰号“老虎”的强硬派亲自兼掌陆军部，对内逮捕约瑟夫·卡约等主和派、压制和平运动和罢工，对外全力支持福煦争取协约国统一指挥、配合英军和陆续抵达的美军。他的上台结束了白里安以来内阁频繁更迭的动荡，把法国的战争意志重新凝聚到“战斗到底”的轨道上，为1918年的反攻和胜利奠定了政治基础。',
    'frClemenceau', secondaryNote, { day: 16, location: '巴黎', actors: ['clemenceau'] }),
]
