import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1920, 'italy')

export const itSources1920 = {
  itBiennio: { name: '英文维基百科 · Biennio Rosso', url: 'https://en.wikipedia.org/wiki/Biennio_Rosso' },
  itFasci: { name: '英文维基百科 · Fasci Italiani di Combattimento', url: 'https://en.wikipedia.org/wiki/Fasci_Italiani_di_Combattimento' },
  itRapallo: { name: '英文维基百科 · Treaty of Rapallo (1920)', url: 'https://en.wikipedia.org/wiki/Treaty_of_Rapallo_(1920)' },
}

export const itEvents1920: HistoryEvent[] = [
  record('factory-occupations-red-biennium', 9, '社会', '红色两年高潮，工人占领北方工厂', '菲亚特车间里的工人委员会把革命恐慌带给资产阶级。',
    '9月，米兰、都灵等地金属加工工人因工资谈判破裂发起占领工厂运动，约40万工人接管菲亚特等大企业车间，自行组织生产、武装护厂并建立工人委员会，葛兰西主导的都灵工厂委员会运动成为核心。焦利蒂政府拒绝企业主大规模镇压的请求，转而以劳资妥协和工资仲裁降温，占领持续约四周后和平结束。运动虽未演成革命，却使工厂主、地主和中产阶级深感“布尔什维克威胁”，转而资助黑衫武装作为秩序防线，法西斯因此获得关键的阶级基础。',
    'itBiennio', monthOnlyNote, { location: '都灵 · 米兰 · 意大利北部工业三角区' }),
  record('rapallo-treaty-fiume-settled', 11, '外交', '拉巴洛条约解决阜姆争端，邓南遮遭驱逐', '外交妥协进一步喂饱了“残缺的胜利”民族主义。',
    '11月12日，意大利与南斯拉夫王国在拉巴洛签约，确认阜姆为独立的自由市、伊斯特拉半岛归意大利，达尔马提亚沿岸大部归南斯拉夫，正式否定了[[dannunzio|邓南遮]]对阜姆的占领。邓南遮拒绝撤军并向意大利政府宣战，12月24日至28日皇家海军炮击阜姆（“血腥圣诞节”），其“卡尔纳罗摄政”垮台、本人出逃。条约虽以理性方式划定边界，却被民族主义舆论骂作出卖胜利，自由派政府的威信继续流失，法西斯运动则继承了阜姆的街头政治遗产。',
    'itRapallo', secondaryNote, { day: 12, location: '拉巴洛 · 阜姆', actors: ['dannunzio'] }),
  record('fascist-squadrismo-expansion', 10, '政治', '黑衫武装在波河平原快速扩张', '地主资产阶级资助的法西斯战斗团成为乡村新秩序。',
    '下半年，[[mussolini|墨索里尼]]的法西斯战斗团从米兰城市边缘转向艾米利亚、波河平原和托斯卡纳乡村，各地大地主、工厂主和军官提供资金、卡车与武器，黑衫队（squadristi）以蓖麻油灌身、棍棒殴打和突袭工会大厅为手段，系统性摧毁社会党市政机构、农民合作社和劳工之家。政府警察和军队对黑衫暴力多取默许甚至合作态度，到年底法西斯支部和武装小队已遍布北方各省，街头力量对比的逆转使1922年进军罗马成为可能。',
    'itFasci', monthOnlyNote, { location: '艾米利亚-罗马涅 · 波河平原 · 托斯卡纳', actors: ['mussolini'] }),
]
