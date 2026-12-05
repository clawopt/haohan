import type { HistoryEvent } from '../../data'
import { createRecorder, secondaryNote } from '../factory'

const record = createRecorder(1919, 'italy')

export const itSources1919 = {
  itOrlando: { name: '英文维基百科 · Vittorio Emanuele Orlando', url: 'https://en.wikipedia.org/wiki/Vittorio_Emanuele_Orlando' },
  itFiume: { name: '英文维基百科 · Impresa di Fiume', url: 'https://en.wikipedia.org/wiki/Italian_regency_of_Carnaro' },
}

export const itEvents1919: HistoryEvent[] = [
  record('orlando-walkout-paris', 4, '外交', '奥兰多因阜姆问题退出和会', '“残缺的胜利”情绪把民族主义推向沸点。',
    '4月24日，意大利首相奥兰多因三巨头拒绝把亚得里亚海港口阜姆和达尔马提亚沿岸按伦敦密约许诺给意大利，愤而率团退出巴黎和会、返回罗马，企图以此施压。但英法美不为所动，奥兰多十余天后被迫悄然返会，意大利既未拿到阜姆、又在和会上颜面尽失。国内舆论把参战牺牲与和会冷遇对照，渲染“残缺的胜利”，自由派政府的威望严重受损，极端民族主义获得了攻击民主政治的口实。',
    'itOrlando', secondaryNote, { day: 24, location: '巴黎' }),
  record('dannunzio-fiume', 9, '政治', '邓南遮率义勇军占领阜姆', '诗人冒险家的黑衫政治预演了法西斯夺权。',
    '9月12日，民族主义诗人[[dannunzio|邓南遮]]率领约两千名哗变士兵、敢死队员和民族主义者从威尼斯出发，兵不血刃占领协约国拟交给南斯拉夫的阜姆港，建立“卡尔纳罗摄政”政权，以黑衫制服、阳台演说、群众欢呼和古罗马式礼仪统治该城。意大利政府被迫派军舰封锁、年底才将其驱逐，但这场冒险把“残缺的胜利”转化为街头政治能量，其组织形式和审美风格被[[mussolini|墨索里尼]]的法西斯运动全面吸收，成为1922年进军罗马的彩排。',
    'itFiume', secondaryNote, { day: 12, location: '阜姆', actors: ['dannunzio', 'mussolini'] }),
]
