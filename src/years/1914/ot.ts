import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1914, 'ottoman')

export const otSources1914 = {
  otAlliance: { name: '英文维基百科 · Ottoman–German alliance', url: 'https://en.wikipedia.org/wiki/Ottoman%E2%80%93German_alliance' },
  otBlackSea: { name: '英文维基百科 · Black Sea Raid', url: 'https://en.wikipedia.org/wiki/Black_Sea_Raid' },
  otSarikamish: { name: '英文维基百科 · Battle of Sarikamish', url: 'https://en.wikipedia.org/wiki/Battle_of_Sarikamish' },
}

export const otEvents1914: HistoryEvent[] = [
  record('secret-german-alliance', 8, '政治', '奥斯曼与德国秘密结盟', '青年土耳其党在大战中倒向同盟国。',
    '8月2日，奥斯曼帝国在[[enverpasha|恩维尔]]主导下与德国秘密签订同盟条约，约定俄国参战时奥斯曼予以支持。面对英国扣建两艘本国订购的战舰、德国却把逃出地中海的“戈本”“布雷斯劳”两舰“赠予”奥斯曼的反差，舆论被推向同盟国，帝国由此放弃中立、绑定德国的军事与财政体系。',
    'otAlliance', secondaryNote, { day: 2, location: '君士坦丁堡', actors: ['enverpasha'] }),
  record('black-sea-raid', 10, '军事', '奥斯曼舰队突袭俄国黑海港口', '一艘军舰的炮击把帝国正式拖入大战。',
    '10月29日，编入奥斯曼海军的德国“戈本”号等舰只在恩维尔默许、海军司令苏雄指挥下突然炮击塞瓦斯托波尔、敖德萨等俄国黑海港口，击沉俄舰、炸毁岸上设施。俄国于11月2日宣战，英法随即跟进，奥斯曼帝国正式加入同盟国作战，高加索、达达尼尔与中东多条战线由此打开。',
    'otBlackSea', secondaryNote, { day: 29, location: '黑海' }),
  record('sarikamish-disaster', 12, '战役', '萨勒卡默什战役土军近乎覆没', '恩维尔强攻高加索，严寒造成毁灭性损失。',
    '12月22日起，[[enverpasha|恩维尔]]亲自指挥奥斯曼第三集团军在高加索雪山中向俄军据守的萨勒卡默什发起合围，部队缺乏冬装与补给、在零下数十度的山地中冻饿交加，到1915年1月反攻时损失逾八成、仅残部突围。惨败重创奥斯曼东线军力，也为随后安纳托利亚东部的族群冲突与亚美尼亚人悲剧埋下背景。',
    'otSarikamish', monthOnlyNote, { location: '高加索 · 萨勒卡默什', actors: ['enverpasha'] }),
]
